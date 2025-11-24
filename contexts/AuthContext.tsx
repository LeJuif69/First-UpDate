import React, { createContext, useState, useContext, useEffect, ReactNode } from 'react';
import * as authService from '../services/authService';
import { User, Creation } from '../types';
import { supabase, isSupabaseConnected } from '../services/supabaseClient';
import { Provider } from '@supabase/supabase-js';

interface AuthContextType {
    currentUser: User | null;
    loading: boolean;
    login: (email: string, password: string) => Promise<User>;
    adminLogin: (email: string, password: string) => Promise<User>;
    loginWithProvider: (provider: Provider) => Promise<any>;
    signup: (name: string, email: string, password: string, role: 'Élève' | 'Artiste') => Promise<User>;
    logout: () => Promise<void>;
    enrollInCourse: (formulaId: string) => Promise<User | void>;
    saveUserCreation: (creation: Omit<Creation, 'id' | 'date'>) => Promise<User | void>;
    updateUser: (data: Partial<User>) => Promise<User | void>;
    updatePreferences: (preferences: User['preferences']) => Promise<User | void>;
    requestPasswordReset: (email: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [currentUser, setCurrentUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Toujours configurer l'écouteur Supabase.
        // Si Supabase n'est pas connecté, `supabase` sera nul, et aucun écouteur ne sera attaché.
        // `currentUser` restera nul, et `loading` deviendra faux, ce qui est le comportement correct.
        if (!isSupabaseConnected || !supabase) {
            setLoading(false);
            return;
        }

        const fetchInitialUser = async () => {
            const { data: { session } } = await supabase.auth.getSession();
            if (session?.user) {
                const profile = await authService.getUserProfile(session.user);
                setCurrentUser(profile);
            }
            setLoading(false);
        };

        fetchInitialUser();

        const { data: authListener } = supabase.auth.onAuthStateChange(async (event, session) => {
            const user = session?.user ?? null;
            if (user) {
                const profile = await authService.getUserProfile(user);
                setCurrentUser(profile);
            } else {
                setCurrentUser(null);
            }
            // Assurer que le chargement est terminé après le premier événement d'authentification
            if (loading) setLoading(false);
        });

        return () => {
            authListener?.subscription.unsubscribe();
        };
    }, [loading]);

    const login = async (email: string, password: string) => {
        const user = await authService.login(email, password);
        setCurrentUser(user);
        return user;
    };

    const adminLogin = async (email: string, password: string) => {
        const user = await authService.login(email, password);
        if (user.role !== 'Admin') {
            await authService.logout();
            setCurrentUser(null);
            throw new Error("Accès refusé. Rôle non administrateur.");
        }
        setCurrentUser(user);
        return user;
    };

    const loginWithProvider = async (provider: Provider) => {
        // Après la redirection OAuth, onAuthStateChange s'occupera de définir l'utilisateur.
        return await authService.loginWithProvider(provider);
    };

    const signup = async (name: string, email: string, password: string, role: 'Élève' | 'Artiste') => {
        const user = await authService.signup(name, email, password, role);
        setCurrentUser(user);
        return user;
    };

    const logout = async () => {
        await authService.logout();
        setCurrentUser(null);
    };

    const enrollInCourse = async (formulaId: string) => {
        if (!currentUser) throw new Error("Vous devez être connecté pour vous inscrire.");
        const updatedUser = await authService.enrollInCourse(currentUser, formulaId);
        setCurrentUser(updatedUser);
        return updatedUser;
    };

    const saveUserCreation = async (creation: Omit<Creation, 'id' | 'date'>) => {
        if (!currentUser) throw new Error("Utilisateur non connecté.");
        const updatedUser = await authService.addCreation(currentUser, creation);
        setCurrentUser(updatedUser);
        return updatedUser;
    };

    const updateUser = async (data: Partial<User>) => {
        if (!currentUser) throw new Error("Utilisateur non connecté.");
        const updatedUser = await authService.updateUserData(currentUser, data);
        setCurrentUser(updatedUser);
        return updatedUser;
    };

    const updatePreferences = async (preferences: User['preferences']) => {
        if (!currentUser || !preferences) throw new Error("Utilisateur non connecté.");
        const updatedUser = await authService.updateUserPreferences(currentUser, preferences);
        setCurrentUser(updatedUser);
        return updatedUser;
    };

    const requestPasswordReset = async (email: string) => {
        await authService.requestPasswordReset(email);
    };

    const value = { currentUser, loading, login, adminLogin, signup, logout, enrollInCourse, saveUserCreation, loginWithProvider, updateUser, updatePreferences, requestPasswordReset };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = (): AuthContextType => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};