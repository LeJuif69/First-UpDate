import React from 'react';
import { Link } from 'react-router-dom';
import MetaTags from '../components/MetaTags';

const NotFoundPage: React.FC = () => {
    return (
        <>
            <MetaTags title="Page non trouvée" />
            <div className="min-h-[calc(100vh-200px)] flex flex-col items-center justify-center text-center px-6">
                <h1 className="text-9xl font-playfair font-black text-alaiz-gold/30">404</h1>
                <h2 className="text-4xl md:text-5xl font-playfair font-bold text-alaiz-gold-light mt-4">Page non trouvée</h2>
                <p className="mt-6 text-lg text-alaiz-cream/80 max-w-md mx-auto">
                    Désolé, la page que vous recherchez n'existe pas ou a été déplacée.
                </p>
                <Link
                    to="/"
                    className="mt-10 inline-block bg-alaiz-gold text-alaiz-black font-bold text-lg px-10 py-4 rounded-full border-2 border-transparent hover:bg-transparent hover:text-alaiz-gold hover:border-alaiz-gold transition-all duration-300 transform hover:scale-105"
                >
                    Retour à l'accueil
                </Link>
            </div>
        </>
    );
};

export default NotFoundPage;
