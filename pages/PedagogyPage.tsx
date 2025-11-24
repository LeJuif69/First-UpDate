import React from 'react';
import { Link } from 'react-router-dom';
import Section from '../components/Section';
import MetaTags from '../components/MetaTags';
import BackButton from '../components/BackButton';

const PedagogyPage: React.FC = () => {
  return (
    <>
      <MetaTags
        title="Pédagogie | A LAIZ Prod"
        description="Cours, ateliers et masterclass de musique. Développez votre talent avec des professionnels passionnés."
      />

      <div className="pt-32 pb-16 bg-alaiz-gray/50">
        <div className="container mx-auto px-6">
          <div className="mb-4"><BackButton /></div>
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-playfair font-extrabold text-alaiz-gold-light">
              Pédagogie
            </h1>
            <p className="mt-4 text-xl text-alaiz-cream/80 max-w-3xl mx-auto">
              Partager la Passion, Révéler le Talent.
            </p>
          </div>
        </div>
      </div>

      <Section>
        <div className="max-w-4xl mx-auto text-center text-lg leading-relaxed text-alaiz-cream/90">
          <p>
            Nous croyons en la transmission du savoir. A LAIZ Prod propose des cours de musique (piano, chant, MAO), des ateliers thématiques et des masterclass animés par des artistes et pédagogues expérimentés. Notre approche est personnalisée et axée sur le plaisir d'apprendre.
          </p>
          <Link
            to="/contact"
            className="mt-8 inline-block bg-alaiz-gold text-alaiz-black font-bold text-lg px-10 py-4 rounded-full border-2 border-transparent hover:bg-transparent hover:text-alaiz-gold hover:border-alaiz-gold transition-all duration-300"
          >
            S'inscrire à un cours
          </Link>
        </div>
      </Section>

    </>
  );
};

export default PedagogyPage;
