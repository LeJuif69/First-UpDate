import React from 'react';
import { Link } from 'react-router-dom';
import Section from '../components/Section';
import MetaTags from '../components/MetaTags';
import BackButton from '../components/BackButton';
import WatermarkedImage from '../components/WatermarkedImage'; // Supposons que ce composant existe et fonctionne
import { UserIcon } from '../components/Icons'; // Assurez-vous que cette icône existe

const LabelPage: React.FC = () => {
  // Données factices pour l'équipe - à remplacer par des données réelles plus tard
  const teamMembers = [
    {
      name: 'Hervé Nanfang',
      role: 'Fondateur, Directeur Artistique, Musicien',
      imageUrl: 'https://images.pexels.com/photos/3775164/pexels-photo-3775164.jpeg?auto=compress&cs=tinysrgb&w=800', // Remplacez par une vraie URL
    },
    {
      name: 'Flavie [Nom]',
      role: 'Artiste, Chanteuse',
      imageUrl: 'https://images.pexels.com/photos/3762875/pexels-photo-3762875.jpeg?auto=compress&cs=tinysrgb&w=800', // Remplacez par une vraie URL
    },
  ];

  return (
    <>
      <MetaTags
        title="Le Label | A LAIZ Prod - Tradition, Innovation, Émotion"
        description="Découvrez A LAIZ Prod, un projet culturel né de la passion d'Hervé Nanfang. Notre mission : construire des ponts entre le riche patrimoine culturel africain et les courants artistiques contemporains."
      />

      <div className="pt-32 pb-16 bg-alaiz-gray/50">
        <div className="container mx-auto px-6">
          <div className="mb-4"><BackButton /></div>
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-playfair font-extrabold text-alaiz-gold-light">
              A LAIZ Prod
            </h1>
            <p className="mt-4 text-xl text-alaiz-cream/80 max-w-3xl mx-auto">
              Tradition, Innovation, Émotion.
            </p>
          </div>
        </div>
      </div>

      <Section
        title="Notre Mission"
        subtitle="Bien plus qu'un simple label."
      >
        <div className="max-w-4xl mx-auto text-center text-lg leading-relaxed text-alaiz-cream/90 space-y-6">
          <p>
            Bien plus qu'un simple label, A LAIZ Prod est un projet culturel né de la passion d'Hervé Nanfang. Basés à Yaoundé, nous œuvrons pour la création et la diffusion de projets artistiques porteurs de sens.
          </p>
          <p>
            Notre mission est de construire des ponts entre le riche patrimoine culturel africain et les courants artistiques contemporains. Nous offrons une plateforme professionnelle aux artistes talentueux pour produire des œuvres de haute qualité.
          </p>
        </div>
      </Section>

      <div className="bg-alaiz-dark">
        <Section
          title="L'Équipe"
          subtitle="Les visages derrière la musique."
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {teamMembers.map((member) => (
              <div key={member.name} className="bg-alaiz-gray p-6 rounded-lg text-center">
                <WatermarkedImage
                  src={member.imageUrl}
                  alt={member.name}
                  className="w-48 h-48 rounded-full mx-auto object-cover mb-6 border-4 border-alaiz-gold/50"
                  loading="lazy"
                  decoding="async"
                />
                <h3 className="text-2xl font-playfair font-bold text-alaiz-gold-light">{member.name}</h3>
                <p className="text-alaiz-cream/80">{member.role}</p>
              </div>
            ))}
          </div>
        </Section>
      </div>

      <Section>
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-playfair font-bold text-alaiz-gold-light">
            Envie de collaborer ?
          </h2>
          <p className="mt-4 text-lg text-alaiz-cream/80 max-w-2xl mx-auto">
            Nous sommes toujours à la recherche de nouveaux talents et de projets inspirants.
          </p>
          <Link
            to="/contact"
            className="mt-8 inline-block bg-alaiz-gold text-alaiz-black font-bold text-lg px-10 py-4 rounded-full border-2 border-transparent hover:bg-transparent hover:text-alaiz-gold hover:border-alaiz-gold transition-all duration-300 transform hover:scale-105"
          >
            Contactez-nous
          </Link>
        </div>
      </Section>
    </>
  );
};

export default LabelPage;
