import React from 'react';
import MetaTags from '../components/MetaTags';
import BackButton from '../components/BackButton';
import { isSupabaseConnected } from '../services/supabaseClient';
import { CheckCircleIcon, XIcon } from '../components/Icons';

// The execution environment makes process.env.API_KEY available if it's set.
// We check if it's a truthy value to determine connection status.
const isGeminiConnected = !!process.env.API_KEY;

const ActivationPage: React.FC = () => {

  const StatusIndicator: React.FC<{ connected: boolean; serviceName: string }> = ({ connected, serviceName }) => (
    <div className={`flex items-center gap-3 p-4 rounded-lg font-semibold ${connected ? 'bg-green-900/50 text-green-300' : 'bg-red-900/50 text-red-300'}`}>
      {connected ? <CheckCircleIcon className="w-6 h-6 flex-shrink-0" /> : <XIcon className="w-6 h-6 flex-shrink-0" />}
      <span>{serviceName}: {connected ? 'Connecté' : 'Non connecté (Mode Démo)'}</span>
    </div>
  );

  return (
    <>
      <MetaTags
        title="Activation"
        description="Comment activer le mode réel du site A Laiz Prod en configurant les services externes."
      />
      <div className="pt-32 pb-16">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="mb-8">
            <BackButton />
          </div>
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-6xl font-playfair font-extrabold text-alaiz-gold-light">Activation du Mode Réel</h1>
            <p className="mt-4 text-xl text-alaiz-cream/80 max-w-3xl mx-auto">
              Ce site peut fonctionner en mode "démo" avec des données fictives. Pour le connecter à de vrais services, suivez les étapes ci-dessous.
            </p>
          </div>

          <div className="bg-alaiz-gray p-8 rounded-lg border border-alaiz-gold/20">
            <h2 className="text-3xl font-playfair font-bold text-alaiz-gold-light mb-6">Statut Actuel des Services</h2>
            <div className="grid sm:grid-cols-2 gap-4 mb-10">
                <StatusIndicator connected={isSupabaseConnected} serviceName="Supabase (Données)" />
                <StatusIndicator connected={isGeminiConnected} serviceName="Google Gemini (IA)" />
            </div>

            <h2 className="text-3xl font-playfair font-bold text-alaiz-gold-light mb-6">Variables d'Environnement Requises</h2>
            <p className="text-alaiz-cream/80 mb-8">
              Pour que l'application fonctionne avec ses véritables fonctionnalités, vous devez configurer les variables d'environnement suivantes dans votre plateforme d'hébergement. L'application les détectera automatiquement au redémarrage.
            </p>

            <div className="space-y-8">
              {/* Supabase Section */}
              <div>
                <h3 className="text-2xl font-bold text-alaiz-gold mb-3">1. Supabase</h3>
                <p className="text-alaiz-cream/80 mb-4">Supabase gère la base de données et l'authentification. Créez un projet sur <a href="https://supabase.com/" target="_blank" rel="noopener noreferrer" className="text-alaiz-gold-light hover:underline">supabase.com</a> et trouvez ces clés dans "Project Settings &gt; API".</p>
                <div className="space-y-4">
                  <div>
                    <label className="block font-semibold text-alaiz-cream">SUPABASE_URL</label>
                    <pre className="mt-1 bg-alaiz-dark p-3 rounded-md text-alaiz-cream/80 text-sm overflow-x-auto"><code>https://your-project-ref.supabase.co</code></pre>
                  </div>
                  <div>
                    <label className="block font-semibold text-alaiz-cream">SUPABASE_ANON_KEY</label>
                    <pre className="mt-1 bg-alaiz-dark p-3 rounded-md text-alaiz-cream/80 text-sm overflow-x-auto"><code>eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3Mi...</code></pre>
                  </div>
                </div>
              </div>

              {/* Gemini Section */}
              <div>
                <h3 className="text-2xl font-bold text-alaiz-gold mb-3">2. Google Gemini API</h3>
                <p className="text-alaiz-cream/80 mb-4">L'API Gemini est utilisée pour les fonctionnalités d'IA (Gombiste IA, playlists, etc.). Obtenez votre clé depuis <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noopener noreferrer" className="text-alaiz-gold-light hover:underline">Google AI Studio</a>.</p>
                <div>
                  <label className="block font-semibold text-alaiz-cream">API_KEY</label>
                  <pre className="mt-1 bg-alaiz-dark p-3 rounded-md text-alaiz-cream/80 text-sm overflow-x-auto"><code>AIzaSy*******************</code></pre>
                </div>
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-alaiz-gold/20">
                <h3 className="text-2xl font-playfair font-bold text-alaiz-gold-light">Et ensuite ?</h3>
                <p className="mt-4 text-alaiz-cream/80">
                    Une fois ces variables configurées, redéployez votre application. Elle quittera automatiquement le mode démo pour utiliser les services en direct. Vous n'avez aucune modification de code à effectuer.
                </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ActivationPage;
