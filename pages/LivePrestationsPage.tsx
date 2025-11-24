import React from 'react';
import { Link } from 'react-router-dom';
import Section from '../components/Section';
import MetaTags from '../components/MetaTags';
import BackButton from '../components/BackButton';
import WatermarkedImage from '../components/WatermarkedImage';

const LivePrestationsPage: React.FC = () => {
  return (
    <>
      <MetaTags
        title="Prestations Live | A LAIZ Prod"
        description="Découvrez nos formules de prestations live : piano-bar (solo/duo) et orchestre (jazz, variétés). L'élégance et l'émotion pour tous vos événements."
      />

      <div className="pt-32 pb-16 bg-alaiz-gray/50">
        <div className="container mx-auto px-6">
          <div className="mb-4"><BackButton /></div>
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-playfair font-extrabold text-alaiz-gold-light">
              Prestations Live
            </h1>
            <p className="mt-4 text-xl text-alaiz-cream/80 max-w-3xl mx-auto">
              L'Âme de Votre Événement.
            </p>
          </div>
        </div>
      </div>

      <Section>
        <div className="max-w-4xl mx-auto text-center text-lg leading-relaxed text-alaiz-cream/90">
          <p>
            Vivez une expérience musicale unique avec les artistes du label A LAIZ Prod. Nous proposons des formules adaptées à tous types d'événements, avec un répertoire allant du jazz feutré aux variétés internationales.
          </p>
          <Link
            to="/contact"
            className="mt-8 inline-block bg-alaiz-gold text-alaiz-black font-bold text-lg px-10 py-4 rounded-full border-2 border-transparent hover:bg-transparent hover:text-alaiz-gold hover:border-alaiz-gold transition-all duration-300"
          >
            Demander un devis personnalisé
          </Link>
        </div>
      </Section>

      <div className="bg-alaiz-dark">
        <Section
          title="Nos Formules"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

            {/* Piano-Bar */}
            <div>
              <WatermarkedImage
                src="https://images.pexels.com/photos/164745/pexels-photo-164745.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
                alt="Duo piano-voix"
                className="rounded-lg shadow-xl mb-6"
                loading="lazy"
                decoding="async"
              />
              <h3 className="text-3xl font-playfair font-bold text-alaiz-gold-light">Piano-Bar (Solo / Duo Hervé & Flavie)</h3>
              <p className="mt-4 text-alaiz-cream/80">
                L'élégance intemporelle du piano et la chaleur d'une voix. Idéal pour les cocktails, réceptions et mariages, notre duo crée une atmosphère chic et conviviale.
              </p>
              <div className="mt-6 space-x-4">
                <Link to="/contact" className="inline-block bg-alaiz-gold text-alaiz-black font-semibold px-6 py-2 rounded-full hover:bg-alaiz-gold-light transition-colors">
                  Réserver cette formule
                </Link>
                <button className="font-semibold text-alaiz-gold hover:text-alaiz-gold-light transition-colors">
                  Écouter un extrait
                </button>
              </div>
            </div>

            {/* Orchestre */}
            <div>
              <WatermarkedImage
                src="https://images.pexels.com/photos/1472535/pexels-photo-1472535.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
                alt="Orchestre de jazz"
                className="rounded-lg shadow-xl mb-6"
                loading="lazy"
                decoding="async"
              />
              <h3 className="text-3xl font-playfair font-bold text-alaiz-gold-light">Orchestre & Groupes (Jazz, Variétés)</h3>
              <p className="mt-4 text-alaiz-cream/80">
                Pour faire vibrer votre public, optez pour l'énergie communicative de nos orchestres. Du trio jazz au grand ensemble, nos musiciens s'adaptent à vos besoins.
              </p>
              <div className="mt-6 space-x-4">
                <Link to="/contact" className="inline-block bg-alaiz-gold text-alaiz-black font-semibold px-6 py-2 rounded-full hover:bg-alaiz-gold-light transition-colors">
                  Réserver un orchestre
                </Link>
                <Link to="/catalogue-booking" className="font-semibold text-alaiz-gold hover:text-alaiz-gold-light transition-colors">
                  Découvrir nos musiciens
                </Link>
              </div>
            </div>

          </div>
        </Section>
      </div>
    </>
  );
};

export default LivePrestationsPage;
