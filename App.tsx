import React, { lazy, Suspense } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import PageWrapper from './components/PageWrapper';
import { MusicPlayerProvider, useMusicPlayer } from './contexts/MusicPlayerContext';
import MusicPlayer from './components/MusicPlayer';
import { CurrencyProvider } from './contexts/CurrencyContext';
import Chatbot from './components/Chatbot';
import { DataProvider } from './contexts/DataContext';
import ScrollToTopButton from './components/ScrollToTopButton';
import { InteractionProvider } from './contexts/InteractionContext';
import { AuthProvider } from './contexts/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Loader from './components/Loader';

// Lazy-load all page components for code splitting
const HomePage = lazy(() => import('./pages/HomePage'));
const LabelPage = lazy(() => import('./pages/LabelPage'));
const LivePrestationsPage = lazy(() => import('./pages/LivePrestationsPage'));
const MusicProductionPage = lazy(() => import('./pages/MusicProductionPage'));
const SoundEngineeringPage = lazy(() => import('./pages/SoundEngineeringPage'));
const PedagogyPage = lazy(() => import('./pages/PedagogyPage'));
const CulturalProjectsPage = lazy(() => import('./pages/CulturalProjectsPage'));
const CatalogBookingPage = lazy(() => import('./pages/CatalogBookingPage'));
const NewsPage = lazy(() => import('./pages/NewsPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const LoginPage = lazy(() => import('./pages/LoginPage'));
const SignupPage = lazy(() => import('./pages/SignupPage'));
const ForgotPasswordPage = lazy(() => import('./pages/ForgotPasswordPage'));
const ProfilePage = lazy(() => import('./pages/ProfilePage'));
const MentionsLegalesPage = lazy(() => import('./pages/MentionsLegalesPage'));
const PrivacyPolicyPage = lazy(() => import('./pages/PrivacyPolicyPage'));
const AdminLoginPage = lazy(() => import('./pages/AdminLoginPage'));
const AdminDashboardPage = lazy(() => import('./pages/AdminDashboardPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

const AppLayout: React.FC = () => {
  const { currentTrack } = useMusicPlayer();

  return (
    <div className={`min-h-screen bg-alaiz-black text-alaiz-cream font-montserrat flex flex-col ${currentTrack ? 'pb-24' : ''}`}>
      <Navbar />
      <main className="flex-grow">
        <Suspense fallback={
          <div className="min-h-[calc(100vh-300px)] flex items-center justify-center">
            <Loader />
          </div>
        }>
          <Routes>
            <Route path="/" element={<PageWrapper><HomePage /></PageWrapper>} />
            <Route path="/label" element={<PageWrapper><LabelPage /></PageWrapper>} />
            <Route path="/services/prestations-live" element={<PageWrapper><LivePrestationsPage /></PageWrapper>} />
            <Route path="/services/production-musicale" element={<PageWrapper><MusicProductionPage /></PageWrapper>} />
            <Route path="/services/sonorisation" element={<PageWrapper><SoundEngineeringPage /></PageWrapper>} />
            <Route path="/services/pedagogie" element={<PageWrapper><PedagogyPage /></PageWrapper>} />
            <Route path="/services/projets-culturels" element={<PageWrapper><CulturalProjectsPage /></PageWrapper>} />
            <Route path="/catalogue-booking" element={<PageWrapper><CatalogBookingPage /></PageWrapper>} />
            <Route path="/actualites" element={<PageWrapper><NewsPage /></PageWrapper>} />
            <Route path="/contact" element={<PageWrapper><ContactPage /></PageWrapper>} />

            {/* Routes d'authentification */}
            <Route path="/connexion" element={<PageWrapper><LoginPage /></PageWrapper>} />
            <Route path="/inscription" element={<PageWrapper><SignupPage /></PageWrapper>} />
            <Route path="/mot-de-passe-oublie" element={<PageWrapper><ForgotPasswordPage /></PageWrapper>} />

            {/* Routes protégées */}
            <Route path="/profil" element={<ProtectedRoute><PageWrapper><ProfilePage /></PageWrapper></ProtectedRoute>} />

            {/* Routes Admin */}
            <Route path="/admin/login" element={<PageWrapper><AdminLoginPage /></PageWrapper>} />
            <Route path="/admin/dashboard" element={<ProtectedRoute role="Admin"><PageWrapper><AdminDashboardPage /></PageWrapper></ProtectedRoute>} />

            {/* Routes légales */}
            <Route path="/mentions-legales" element={<PageWrapper><MentionsLegalesPage /></PageWrapper>} />
            <Route path="/politique-de-confidentialite" element={<PageWrapper><PrivacyPolicyPage /></PageWrapper>} />

            {/* Catch-all pour 404 */}
            <Route path="*" element={<PageWrapper><NotFoundPage /></PageWrapper>} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <MusicPlayer />
      <Chatbot />
      <ScrollToTopButton />
    </div>
  );
}

const App: React.FC = () => {
  return (
    <HashRouter>
      <DataProvider>
        <AuthProvider>
          <CurrencyProvider>
            <MusicPlayerProvider>
              <InteractionProvider>
                <AppLayout />
              </InteractionProvider>
            </MusicPlayerProvider>
          </CurrencyProvider>
        </AuthProvider>
      </DataProvider>
    </HashRouter>
  );
};

export default App;
