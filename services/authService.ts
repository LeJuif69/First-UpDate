import { supabase, isSupabaseConnected } from './supabaseClient';
import { User, Creation } from '../types';
import { AuthUser, Provider } from '@supabase/supabase-js';

// --- MOCK USER FOR FALLBACK MODE ---
const MOCK_USER: User = {
  id: 'mock-user-id-123',
  email: 'herve@test.com',
  name: 'Hervé Nanfang (Démo)',
  role: 'Élève',
  courses: ['indiv'],
  creations: [
    {
      id: 201,
      prompt: "Ma première création en mode démo",
      url: "https://cdn.pixabay.com/download/audio/2022/11/17/audio_3138fd9f49.mp3",
      date: new Date().toISOString(),
    }
  ],
  preferences: {
    notifications: {
      newBlog: true,
      newEvents: true,
      recommendations: true,
    }
  }
};


// --- SUPABASE AUTH ---

export const getUserProfile = async (authUser: AuthUser): Promise<User> => {
    if (!isSupabaseConnected || !supabase) throw new Error("Supabase n'est pas configuré pour l'authentification.");
    const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', authUser.id)
        .single();

    if (error) {
        console.error("Erreur de récupération du profil:", error);
        // Retourne un profil par défaut basé sur l'utilisateur authentifié si le profil est manquant
        return { id: authUser.id, email: authUser.email!, name: authUser.email!, role: 'Élève' };
    }
    return { ...data, email: authUser.email } as User;
}

export const login = async (email: string, password: string): Promise<User> => {
    if (!isSupabaseConnected || !supabase) {
        console.warn("Auth Service: Running in fallback mode. Simulating login.");
        await new Promise(res => setTimeout(res, 500)); // Simulate network delay
        if (email === MOCK_USER.email && password === 'password') {
            return MOCK_USER;
        } else {
            throw new Error("Email ou mot de passe invalide (mode démo).");
        }
    }
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw new Error(error.message);
    if (!data.user) throw new Error("Connexion échouée, aucun utilisateur retourné.");
    return await getUserProfile(data.user);
};

export const loginWithProvider = async (provider: Provider): Promise<void> => {
    if (!isSupabaseConnected || !supabase) {
       throw new Error("La connexion via des services tiers n'est pas disponible en mode démo.");
    }

    // By using `skipBrowserRedirect`, we get the OAuth URL back from Supabase.
    // This allows us to control the redirection behavior.
    const { data, error } = await supabase.auth.signInWithOAuth({
        provider,
        options: {
            redirectTo: window.location.href, // Use full URL for more robust redirection
            skipBrowserRedirect: true, // Important: we handle the redirect manually
        }
    });

    if (error) {
        throw new Error(error.message);
    }

    if (data.url) {
        // We redirect the top-level window. This is crucial for environments where
        // the app might be running in an iframe (like aistudio.google.com).
        // It breaks the app out of the iframe for the OAuth flow, preventing
        // "refused to connect" errors when the provider tries to redirect back.
        window.top.location.href = data.url;
    } else {
        throw new Error("Impossible d'obtenir l'URL d'authentification.");
    }

    // This function will not resolve to a value because of the redirect,
    // so its return type is Promise<void>. The caller should not expect a return value.
};

export const signup = async (name: string, email: string, password: string, role: 'Élève' | 'Artiste'): Promise<User> => {
    if (!isSupabaseConnected || !supabase) {
        console.warn("Auth Service: Running in fallback mode. Simulating signup.");
        await new Promise(res => setTimeout(res, 500));
        return {
            id: `mock-user-${Date.now()}`,
            email,
            name,
            role,
        };
    }
    const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { name, role } } // Ces données sont stockées dans auth.users.raw_user_meta_data
    });
    if (error) throw new Error(error.message);
    if (!data.user) throw new Error("Inscription échouée, aucun utilisateur retourné.");

    // Note : Un trigger Supabase devrait gérer la création de la ligne 'profiles' correspondante.
    // Nous attendons un peu pour donner au trigger le temps de s'exécuter, puis nous récupérons le profil.
    await new Promise(res => setTimeout(res, 500));
    return await getUserProfile(data.user);
};

export const logout = async (): Promise<void> => {
    if (!isSupabaseConnected || !supabase) {
        console.warn("Auth Service: Running in fallback mode. Simulating logout.");
        await new Promise(res => setTimeout(res, 300));
        return;
    }
    const { error } = await supabase.auth.signOut();
    if (error) throw new Error(error.message);
};

// Fonctions qui modifient les données
export const enrollInCourse = async (user: User, formulaId: string): Promise<User> => {
    if (!isSupabaseConnected || !supabase) {
        console.warn("Auth Service: Mocking enrollInCourse.");
        await new Promise(res => setTimeout(res, 200));
        const currentCourses = user.courses || [];
        if (currentCourses.includes(formulaId)) return user; // Déjà inscrit
        const updatedCourses = [...currentCourses, formulaId];
        return { ...user, courses: updatedCourses };
    }
    const currentCourses = user.courses || [];
    if (currentCourses.includes(formulaId)) return user; // Déjà inscrit
    const updatedCourses = [...currentCourses, formulaId];

    const { data, error } = await supabase.from('profiles').update({ courses: updatedCourses }).eq('id', user.id).select().single();
    if (error) throw new Error(error.message);
    return { ...data, email: user.email };
};

export const addCreation = async (user: User, creationData: Omit<Creation, 'id' | 'date'>): Promise<User> => {
    if (!isSupabaseConnected || !supabase) {
        console.warn("Auth Service: Mocking addCreation.");
        await new Promise(res => setTimeout(res, 200));
        const newCreation: Creation = { ...creationData, id: Date.now(), date: new Date().toISOString() };
        const updatedCreations = [newCreation, ...(user.creations || [])];
        return { ...user, creations: updatedCreations };
    }
    const newCreation: Creation = { ...creationData, id: Date.now(), date: new Date().toISOString() };
    const updatedCreations = [newCreation, ...(user.creations || [])];

    const { data, error } = await supabase.from('profiles').update({ creations: updatedCreations }).eq('id', user.id).select().single();
    if (error) throw new Error(error.message);
    return { ...data, email: user.email };
};

export const updateUserData = async (user: User, dataToUpdate: Partial<User>): Promise<User> => {
    if (!isSupabaseConnected || !supabase) {
        console.warn("Auth Service: Mocking updateUserData.");
        await new Promise(res => setTimeout(res, 200));
        return { ...user, ...dataToUpdate };
    }
    const { data: profileData, error } = await supabase.from('profiles').update(dataToUpdate).eq('id', user.id).select().single();
    if (error) throw new Error(error.message);
    return { ...profileData, email: user.email! };
};


export const updateUserPreferences = async (user: User, preferences: User['preferences']): Promise<User> => {
    return updateUserData(user, { preferences });
};

export const requestPasswordReset = async (email: string): Promise<void> => {
    if (!isSupabaseConnected || !supabase) {
       console.warn("Auth Service: Mocking requestPasswordReset.");
       await new Promise(res => setTimeout(res, 500));
       return;
    }
    const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: window.location.origin });
    if (error) throw new Error(error.message);
};