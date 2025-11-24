import React from 'react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import Section from '../components/Section';
import MetaTags from '../components/MetaTags';
import { MusicIcon, StudioIcon, SoundIcon } from '../components/Icons'; // Assurez-vous que ces icônes existent ou remplacez-les

const HomePage: React.FC = () => {
  return (
    <div>
      <MetaTags
        title="A LAIZ Prod - L'Excellence Musicale, de la Scène au Studio"
        description="Producteur de talents, créateur d'émotions. Découvrez nos services de prestations live, production, sonorisation et pédagogie au Cameroun et à l'international."
      />
      <Hero
        title="A LAIZ Prod"
        subtitle="L'Excellence Musicale, de la Scène au Studio."
        cta1={{ text: "Découvrir nos services", link: "/#nos-univers" }}
        cta2={{ text: "Réserver une prestation", link: "/contact" }}
      />

      <div id="nos-univers" className="min-h-screen flex items-center">
        <Section
          title="Nos Univers Musicaux"
          subtitle="Une expertise complète au service de l'art et de l'émotion."
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">

            {/* Prestations Live */}
            <div className="bg-alaiz-gray p-8 rounded-lg border border-transparent hover:border-alaiz-gold transition-all duration-300 transform hover:-translate-y-2">
              <div className="flex justify-center items-center mb-6">
                <MusicIcon className="w-16 h-16 text-alaiz-gold" />
              </div>
              <h3 className="text-2xl font-playfair font-bold text-alaiz-gold-light mb-4">Prestations Live</h3>
              <p className="text-alaiz-cream/80 mb-6">Du piano-bar intimiste à l'énergie de l'orchestre jazz, nos artistes créent des ambiances inoubliables pour vos événements. Une performance sur-mesure, une émotion authentique.</p>
              <Link to="/services/prestations-live" className="font-semibold text-alaiz-gold hover:text-alaiz-gold-light transition-colors">
                Voir nos formules &rarr;
              </Link>
            </div>

            {/* Production Musicale */}
            <div className="bg-alaiz-gray p-8 rounded-lg border border-transparent hover:border-alaiz-gold transition-all duration-300 transform hover:-translate-y-2">
              <div className="flex justify-center items-center mb-6">
                <StudioIcon className="w-16 h-16 text-alaiz-gold" />
              </div>
              <h3 className="text-2xl font-playfair font-bold text-alaiz-gold-light mb-4">Production Musicale</h3>
              <p className="text-alaiz-cream/80 mb-6">Notre studio et notre expertise en MAO sont au service de votre projet. Arrangements, enregistrement, mixage... nous donnons vie à votre vision artistique avec rigueur et créativité.</p>
              <Link to="/services/production-musicale" className="font-semibold text-alaiz-gold hover:text-alaiz-gold-light transition-colors">
                Visiter le studio &rarr;
              </Link>
            </div>

            {/* Sonorisation Événementielle */}
            <div className="bg-alaiz-gray p-8 rounded-lg border border-transparent hover:border-alaiz-gold transition-all duration-300 transform hover:-translate-y-2">
              <div className="flex justify-center items-center mb-6">
                <SoundIcon className="w-16 h-16 text-alaiz-gold" />
              </div>
              <h3 className="text-2xl font-playfair font-bold text-alaiz-gold-light mb-4">Sonorisation Événementielle</h3>
              <p className="text-alaiz-cream/80 mb-6">Un son clair et une acoustique parfaite pour vos conférences ou concerts. Nous assurons une prestation technique discrète et de haute qualité.</p>
              <Link to="/services/sonorisation" className="font-semibold text-alaiz-gold hover:text-alaiz-gold-light transition-colors">
                Obtenir un devis &rarr;
              </Link>
            </div>

          </div>
        </Section>
      </div>

      <div className="min-h-screen flex items-center bg-alaiz-dark">
        <Section
          title="A LAIZ Prod : Le Label"
          subtitle="Tradition. Innovation. Émotion."
        >
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-xl text-alaiz-cream/80 leading-relaxed">
              Fondé par Hervé Nanfang, A LAIZ Prod est un écosystème dédié à la promotion de l'art. Ancrés dans une tradition africaine riche et ouverts à l'innovation, nous accompagnons les artistes et les projets qui ont une âme.
            </p>
            <div className="mt-8">
              <Link to="/label" className="inline-block bg-transparent text-alaiz-gold font-bold text-lg px-10 py-4 rounded-full border-2 border-alaiz-gold hover:bg-alaiz-gold hover:text-alaiz-black transition-all duration-300">
                Lire notre histoire
              </Link>
            </div>
          </div>
        </Section>
      </div>

      <div className="min-h-screen flex items-center">
        <Section
          title="Catalogue & Booking"
          subtitle="Découvrez nos talents, réservez l'excellence."
        >
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-xl text-alaiz-cream/80 leading-relaxed">
              Parcourez notre catalogue d'artistes, écoutez nos dernières productions et réservez facilement une prestation. L'excellence est à portée de clic.
            </p>
            <div className="mt-8 space-x-4">
              <Link to="/catalogue-booking" className="inline-block bg-alaiz-gold text-alaiz-black font-bold text-lg px-10 py-4 rounded-full hover:bg-alaiz-gold-light transition-colors">
                Écouter nos artistes
              </Link>
              <Link to="/contact" className="inline-block bg-transparent text-alaiz-gold font-bold text-lg px-10 py-4 rounded-full border-2 border-alaiz-gold hover:bg-alaiz-gold hover:text-alaiz-black transition-all duration-300">
                Demander une réservation
              </Link>
            </div>
          </div>
        </Section>
      </div>

    </div>
  );
};

export default HomePage;
