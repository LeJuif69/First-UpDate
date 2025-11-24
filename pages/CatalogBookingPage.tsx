import React from 'react';
import { Link } from 'react-router-dom';
import Section from '../components/Section';
import MetaTags from '../components/MetaTags';
import BackButton from '../components/BackButton';

const CatalogBookingPage: React.FC = () => {
  return (
    <>
      <MetaTags
        title="Catalogue & Booking | A LAIZ Prod"
        description="Découvrez nos artistes et réservez une prestation. Bientôt disponible."
      />

      <div className="pt-32 pb-16 bg-alaiz-gray/50">
        <div className="container mx-auto px-6">
          <div className="mb-4"><BackButton /></div>
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-playfair font-extrabold text-alaiz-gold-light">
              Catalogue & Booking
            </h1>
            <p className="mt-4 text-xl text-alaiz-cream/80 max-w-3xl mx-auto">
              Découvrez nos talents.
            </p>
          </div>
        </div>
      </div>

      <Section>
        <div className="max-w-4xl mx-auto text-center text-lg leading-relaxed text-alaiz-cream/90">
          <p>
            Notre catalogue d'artistes et notre système de réservation en ligne seront bientôt disponibles. En attendant, vous pouvez nous contacter directement pour toute demande.
          </p>
          <Link
            to="/contact"
            className="mt-8 inline-block bg-alaiz-gold text-alaiz-black font-bold text-lg px-10 py-4 rounded-full border-2 border-transparent hover:bg-transparent hover:text-alaiz-gold hover:border-alaiz-gold transition-all duration-300"
          >
            Nous contacter
          </Link>
        </div>
      </Section>

    </>
  );
};

export default CatalogBookingPage;
