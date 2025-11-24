import React from 'react';
import { Link } from 'react-router-dom';
import Section from '../components/Section';
import MetaTags from '../components/MetaTags';
import BackButton from '../components/BackButton';

const SoundEngineeringPage: React.FC = () => {
  return (
    <>
      <MetaTags
        title="Sonorisation Événementielle | A LAIZ Prod"
        description="Prestations de sonorisation professionnelle pour concerts, conférences et événements. Un son clair et une acoustique parfaite."
      />

      <div className="pt-32 pb-16 bg-alaiz-gray/50">
        <div className="container mx-auto px-6">
          <div className="mb-4"><BackButton /></div>
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-playfair font-extrabold text-alaiz-gold-light">
              Sonorisation Événementielle
            </h1>
            <p className="mt-4 text-xl text-alaiz-cream/80 max-w-3xl mx-auto">
              L'Excellence Acoustique, Discrétion Assurée.
            </p>
          </div>
        </div>
      </div>

      <Section>
        <div className="max-w-4xl mx-auto text-center text-lg leading-relaxed text-alaiz-cream/90">
          <p>
            Un son clair et une acoustique parfaite sont essentiels à la réussite de votre événement. Nous proposons des services de sonorisation haut de gamme (sans lumières) pour les conférences, les concerts, les mariages et autres événements. Notre équipe technique assure une prestation discrète et de haute qualité.
          </p>
          <Link
            to="/contact"
            className="mt-8 inline-block bg-alaiz-gold text-alaiz-black font-bold text-lg px-10 py-4 rounded-full border-2 border-transparent hover:bg-transparent hover:text-alaiz-gold hover:border-alaiz-gold transition-all duration-300"
          >
            Obtenir un devis
          </Link>
        </div>
      </Section>

    </>
  );
};

export default SoundEngineeringPage;
