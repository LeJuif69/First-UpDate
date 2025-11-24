import React from 'react';
import { Link } from 'react-router-dom';
import Section from '../components/Section';
import MetaTags from '../components/MetaTags';
import BackButton from '../components/BackButton';
import WatermarkedImage from '../components/WatermarkedImage';

const MusicProductionPage: React.FC = () => {
  return (
    <>
      <MetaTags
        title="Production Musicale | A LAIZ Prod"
        description="Services de production musicale : studio, MAO, arrangements, enregistrement, mixage et mastering. Donnons vie à votre vision artistique."
      />

      <div className="pt-32 pb-16 bg-alaiz-gray/50">
        <div className="container mx-auto px-6">
          <div className="mb-4"><BackButton /></div>
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-playfair font-extrabold text-alaiz-gold-light">
              Production Musicale
            </h1>
            <p className="mt-4 text-xl text-alaiz-cream/80 max-w-3xl mx-auto">
              Du Studio à la Scène.
            </p>
          </div>
        </div>
      </div>

      <Section>
        <div className="max-w-4xl mx-auto text-center text-lg leading-relaxed text-alaiz-cream/90">
          <p>
            Notre studio d'enregistrement et notre expertise en Musique Assistée par Ordinateur (MAO) sont au service de votre projet. Arrangements, enregistrement, mixage, mastering... nous vous accompagnons à chaque étape pour donner vie à votre vision artistique avec rigueur et créativité.
          </p>
          <Link
            to="/contact"
            className="mt-8 inline-block bg-alaiz-gold text-alaiz-black font-bold text-lg px-10 py-4 rounded-full border-2 border-transparent hover:bg-transparent hover:text-alaiz-gold hover:border-alaiz-gold transition-all duration-300"
          >
            Discutons de votre projet
          </Link>
        </div>
      </Section>

    </>
  );
};

export default MusicProductionPage;
