import React from 'react';
import { Link } from 'react-router-dom';
import Section from '../components/Section';
import MetaTags from '../components/MetaTags';
import BackButton from '../components/BackButton';

const NewsPage: React.FC = () => {
  return (
    <>
      <MetaTags
        title="Actualités | A LAIZ Prod"
        description="Suivez les dernières actualités de notre label, de nos artistes et de nos projets."
      />

      <div className="pt-32 pb-16 bg-alaiz-gray/50">
        <div className="container mx-auto px-6">
          <div className="mb-4"><BackButton /></div>
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-playfair font-extrabold text-alaiz-gold-light">
              Actualités
            </h1>
            <p className="mt-4 text-xl text-alaiz-cream/80 max-w-3xl mx-auto">
              Restez connectés à notre univers.
            </p>
          </div>
        </div>
      </div>

      <Section>
        <div className="max-w-4xl mx-auto text-center text-lg leading-relaxed text-alaiz-cream/90">
          <p>
            Notre section d'actualités est en cours de construction. Revenez bientôt pour découvrir nos derniers articles, interviews et annonces !
          </p>
          <Link
            to="/"
            className="mt-8 inline-block bg-alaiz-gold text-alaiz-black font-bold text-lg px-10 py-4 rounded-full border-2 border-transparent hover:bg-transparent hover:text-alaiz-gold hover:border-alaiz-gold transition-all duration-300"
          >
            Retour à l'accueil
          </Link>
        </div>
      </Section>

    </>
  );
};

export default NewsPage;
