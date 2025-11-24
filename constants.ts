import type { Artist, Service, BlogPost, Testimonial, AcademyDiscipline, AcademyFormula, Event, PortfolioItem, Creation, LabelAbout, NewsItem, PressKit, BookingBlock } from './types';
import {
    PianoIcon, MusicIcon, EventsIcon, RentalIcon,
    PackIndividuelIcon, PackDuoIcon, FormationHybrideIcon, MoocIcon, MasterclassIcon, CertificationIcon,
    CheckCircleIcon
} from './components/Icons';

// --- Date Helpers for Dynamic Events ---
const today = new Date();
const currentYear = today.getFullYear();
const currentMonth = today.getMonth(); // 0-indexed

// Helper to format date to YYYY-MM-DD
const formatDate = (date: Date): string => {
    const d = new Date(date);
    let month = '' + (d.getMonth() + 1);
    let day = '' + d.getDate();
    const year = d.getFullYear();

    if (month.length < 2) month = '0' + month;
    if (day.length < 2) day = '0' + day;

    return [year, month, day].join('-');
}

const eventDate1 = new Date(currentYear, currentMonth, 12);
const eventDate2 = new Date(currentYear, currentMonth, 25);
const eventDate3 = new Date(currentYear, currentMonth + 1, 5);
// --- End Date Helpers ---


export const ALAIZ_DATA = {
  labelInfo: {
    name: "A Laiz Prod",
    slogan: "Tradition. Innovation. Émotion.",
    director: "Hervé Nanfang",
    publicationDirector: "Hervé Nanfang",
    legalForm: "Association (Loi 1901)",
    founded: 2010,
    address: "Rue Nachtigall, Quartier Melen, Yaoundé, Cameroun",
    emails: {
      contact: "contact@alaizopays.art",
      booking: "booking@alaizopays.art",
      training: "formation@alaizopays.art",
    },
    phones: ["+237 694 723 492", "+237 682 180 266"],
    website: "www.alaizopays.art",
    socials: {
        facebook: "https://www.facebook.com/alaizopays/",
        instagram: "https://www.instagram.com/alaiz_prod/",
        youtube: "https://www.youtube.com/@alaizprod",
        whatsapp: "https://wa.me/237694723492"
    }
  },
  hostingInfo: {
      name: "Vercel Inc.",
      address: "440 N Barranca Ave #4133, Covina, CA 91723, USA",
      contact: "privacy@vercel.com"
  },
  pageSlogans: {
    label: "Là où l'héritage musical rencontre l'avant-garde créative.",
    academy: "Formez l'artiste qui est en vous, avec excellence et passion.",
    blog: "Plongez au cœur de notre univers créatif et partagez notre passion.",
  },
  labelAbout: {
    mission: "Notre mission est de sculpter l'avenir de la musique afro-créative. Nous catalysons la carrière d'artistes visionnaires, en produisant des œuvres qui transcendent les frontières, honorent notre héritage et inspirent l'émotion pure.",
    histoire: "Né en 2010 de la passion d'Hervé Nanfang pour l'excellence musicale, A Laiz Prod a évolué d'un studio d'enregistrement confidentiel à Yaoundé en un label de renommée. Notre parcours est marqué par des productions audacieuses, des collaborations iconiques et un engagement indéfectible envers la formation de la prochaine génération de virtuoses. Nous sommes les architectes d'un son qui, tout en étant profondément enraciné au Cameroun, résonne sur la scène mondiale.",
    valeurs: ["Authenticité", "Excellence", "Innovation", "Transmission", "Communauté"]
  },
  news: [
      {
        title: "Nouveau Single : Léo T. enflamme les ondes avec 'Ma Go'",
        summary: "Le premier single de notre nouvelle signature Afro-pop, Léo T., est enfin disponible partout ! Un hit en puissance qui vous fera danser tout l'été.",
        date: "2024-06-01",
        link: "/blog/leo-t-ma-go-release"
      },
      {
        title: "Kemi Alade dévoile son EP 'Lagos Nights'",
        summary: "Plongez dans l'univers Amapiano-Soul de Kemi Alade avec son nouvel EP 5 titres. Une exploration sonore de la vie nocturne trépidante de Lagos.",
        date: "2024-05-10",
        link: "/blog/kemi-alade-lagos-nights-ep"
      },
      {
        title: "A Laiz Academy : Les inscriptions sont ouvertes !",
        summary: "Notre académie de musique ouvre ses portes pour la nouvelle saison. Cours de piano, chant, MAO... Réservez votre place dès maintenant.",
        date: "2024-04-25",
        link: "/academie"
      },
      {
        title: "The Douala Collective en concert exceptionnel au Jazz Café",
        summary: "Ne manquez pas le retour sur scène de The Douala Collective pour une soirée Afro-Jazz qui s'annonce inoubliable. Billets limités.",
        date: "2024-04-15",
        link: "/contact"
      },
      {
        title: "Les Étoiles du Gospel sortent un single live émouvant",
        summary: "Revivez la magie de leur dernier concert avec la sortie de 'Yesu Azali Awa', un single live capté lors du Festival des Voix Sacrées.",
        date: "2024-03-29",
        link: "/blog/etoiles-gospel-live-single"
      },
      {
        title: "DJ N'Goma collabore avec l'artiste ghanéen Kwame Appiah",
        summary: "Une rencontre au sommet entre l'Afro-Tech et le Highlife. Découvrez 'Accra Waves', le fruit de la collaboration entre DJ N'Goma et Kwame Appiah.",
        date: "2024-03-05",
        link: "/blog/ngoma-kwame-collab"
      }
  ],
  pressKit: {
      headline: "A Laiz Prod : Le Son de l'Afrique Moderne",
      short_text: "Téléchargez notre kit presse pour accéder aux biographies de nos artistes, à nos logos officiels et à une sélection de photos en haute résolution pour vos publications.",
      assets: ["alaiz_prod_logo_noir.png", "alaiz_prod_logo_or.png", "biographies_artistes_alaiz_prod_2024.pdf", "photos_presse_artistes.zip"]
  },
  bookingBlock: {
      title: "Booking & Partenariats",
      cta_text: "Demander un devis",
      contact_email: "booking@alaizopays.art"
  },
  // Données des artistes. Celles-ci sont utilisées en fallback si la connexion à la base de données échoue.
  artists: [
    {
      id: 1,
      name: "Hervé Nanfang",
      role: "Fondateur, Pianiste & Chanteur",
      bio: "Le cœur et l'âme d'A Laiz Prod. Un artiste polyvalent qui fusionne jazz, gospel et racines camerounaises.",
      imageUrl: "https://images.pexels.com/photos/3771120/pexels-photo-3771120.jpeg?auto=compress&cs=tinysrgb&w=800",
      isFounder: true,
      detailedBio: "Hervé Nanfang est un artiste musicien, pianiste, chanteur, auteur-compositeur et arrangeur camerounais. Passionné de musique depuis son plus jeune âge, il s'est formé au piano classique avant de se tourner vers le jazz et le gospel, des styles qui lui permettent d'exprimer sa foi et sa créativité. En 2010, il fonde A Laiz Prod avec la vision de créer une plateforme pour les artistes qui partagent ses valeurs d'excellence et d'authenticité.\n\nSa musique est un pont entre les continents, un dialogue entre les harmonies complexes du jazz, l'énergie spirituelle du gospel et les rythmes envoûtants de sa terre natale. Il est non seulement un artiste accompli mais aussi un pédagogue passionné, formant la nouvelle génération de musiciens au sein de l'A Laiz Academy.",
      discography: [
        { title: "Racines", year: 2022, type: 'Album', coverUrl: 'https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=400', audioSrc: 'https://cdn.pixabay.com/download/audio/2022/11/17/audio_3138fd9f49.mp3' },
        { title: "Renaissance", year: 2023, type: 'Single', coverUrl: 'https://images.pexels.com/photos/1484806/pexels-photo-1484806.jpeg?auto=compress&cs=tinysrgb&w=400', audioSrc: 'https://cdn.pixabay.com/download/audio/2022/01/24/audio_99b35b659c.mp3' },
      ],
      videos: [
        { title: "Renaissance (Clip Officiel)", youtubeId: '8_4Vt9yo-s8' }
      ],
      socials: {
        facebook: "https://www.facebook.com/hnanfang/",
        instagram: "https://www.instagram.com/hnanfang/",
        youtube: "https://www.youtube.com/@hnanfang"
      },
      genres: ["Gospel", "Jazz", "World Music"],
      pressQuote: "Une voix qui guérit, un piano qui raconte des histoires.",
      tags: ["pianiste", "chanteur", "compositeur", "fondateur"],
      bookingContact: {
        email: "booking@alaizopays.art",
        phone: "+237 694 723 492"
      }
    },
    {
      id: 2,
      name: "The Douala Collective",
      role: "Groupe Afro-Jazz",
      bio: "Un collectif de musiciens virtuoses explorant les frontières entre les rythmes camerounais et l'improvisation jazz.",
      imageUrl: "https://images.pexels.com/photos/167635/pexels-photo-167635.jpeg?auto=compress&cs=tinysrgb&w=800",
      detailedBio: "The Douala Collective est né de la rencontre de quatre musiciens exceptionnels de la scène de Douala. Leur projet : créer un son nouveau, résolument moderne mais profondément enraciné dans les traditions. Le groupe mélange les rythmes Bikutsi et Makossa avec les harmonies et la liberté du jazz modal.\n\nLeur musique est entièrement instrumentale, laissant la part belle à l'interaction et à l'improvisation. Sur scène, leur énergie est communicative, transformant chaque concert en une célébration vibrante de la créativité musicale.",
      discography: [
        { title: "Cross-Currents", year: 2023, type: 'Album', coverUrl: 'https://images.pexels.com/photos/1423600/pexels-photo-1423600.jpeg?auto=compress&cs=tinysrgb&w=400', audioSrc: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3' },
        { title: "Bikutsi Jam", year: 2024, type: 'Single', coverUrl: 'https://images.pexels.com/photos/210922/pexels-photo-210922.jpeg?auto=compress&cs=tinysrgb&w=400', audioSrc: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' }
      ],
      videos: [
        { title: "Live at Jazz Café", youtubeId: '3a-20-9444k' }
      ],
      socials: {
        facebook: "https://facebook.com/doualacollective",
        instagram: "https://instagram.com/doualacollective"
      },
      genres: ["Afro-Jazz", "Fusion", "Instrumental"],
      tags: ["live band", "collectif", "jazz fusion"]
    },
    {
      id: 3,
      name: "Kemi Alade",
      role: "Chanteuse Soul & Amapiano",
      bio: "La nouvelle voix de la scène Soul-Amapiano, Kemi Alade combine des mélodies envoûtantes et des rythmes irrésistibles.",
      imageUrl: "https://images.pexels.com/photos/3783471/pexels-photo-3783471.jpeg?auto=compress&cs=tinysrgb&w=800",
      detailedBio: "Originaire de Lagos mais basée à Yaoundé, Kemi Alade est une artiste qui incarne la nouvelle vague de la musique africaine. Influencée par des icônes comme Sade et Erykah Badu, elle a su créer un son unique en fusionnant la douceur de la Néo-Soul avec les basses profondes de l'Amapiano sud-africain.\n\nSes textes, chantés en anglais et en yoruba, explorent les thèmes de l'amour, de l'identité et de la vie urbaine. Signée chez A Laiz Prod en 2023, elle prépare son premier album qui promet de faire vibrer le continent.",
      discography: [
        { title: "Lagos Nights", year: 2024, type: 'EP', coverUrl: 'https://images.pexels.com/photos/1389429/pexels-photo-1389429.jpeg?auto=compress&cs=tinysrgb&w=400', audioSrc: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3' }
      ],
      videos: [],
      genres: ["Amapiano", "Soul", "Afro-fusion"],
      tags: ["chanteuse", "nouvelle scène", "afro"],
    },
    {
        id: 4,
        name: "Les Étoiles du Gospel",
        role: "Chorale Gospel",
        bio: "Une chorale puissante et inspirante qui revisite les grands standards du gospel avec une ferveur et une harmonie exceptionnelles.",
        imageUrl: "https://images.pexels.com/photos/1172207/pexels-photo-1172207.jpeg?auto=compress&cs=tinysrgb&w=800",
        detailedBio: "Fondée au sein de l'A Laiz Academy, 'Les Étoiles du Gospel' est une chorale composée des voix les plus prometteuses de la scène gospel camerounaise. Sous la direction d'Hervé Nanfang, l'ensemble vocal explore un répertoire varié, allant des spirituals traditionnels aux compositions contemporaines.\n\nLeur mission est de partager un message d'espoir et de joie à travers la puissance du chant choral. Chaque performance est un moment de communion intense, marqué par des harmonies vocales riches et une énergie spirituelle palpable.",
        discography: [
            { title: "Yesu Azali Awa (Live)", year: 2024, type: 'Single', coverUrl: 'https://images.pexels.com/photos/2272854/pexels-photo-2272854.jpeg?auto=compress&cs=tinysrgb&w=400', audioSrc: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3' }
        ],
        videos: [
            { title: "Festival des Voix Sacrées (Live)", youtubeId: 't3532s_i5Ng' }
        ],
        genres: ["Gospel", "Chorale", "Musique Sacrée"],
        tags: ["vocal", "chorale", "gospel contemporain"]
    },
    {
        id: 5,
        name: "DJ N'Goma",
        role: "DJ & Producteur Afro-Tech",
        bio: "Le pionnier de la scène Afro-Tech de Yaoundé, mélangeant rythmes traditionnels et sons électroniques hypnotiques.",
        imageUrl: "https://images.pexels.com/photos/625644/pexels-photo-625644.jpeg?auto=compress&cs=tinysrgb&w=800",
        detailedBio: "DJ N'Goma est plus qu'un simple DJ ; c'est un architecte sonore. Il passe ses journées à sampler des instruments traditionnels comme le balafon ou le N'goni pour les intégrer dans des productions électroniques pointues. Son style, l'Afro-Tech, est un mélange hypnotique de techno minimale et de polyrythmies africaines.\n\nRésident des nuits les plus prisées de la capitale, il est également un producteur recherché pour ses rythmiques uniques. Sa collaboration avec A Laiz Prod vise à pousser encore plus loin les limites de la fusion entre tradition et modernité.",
        discography: [
            { title: "Accra Waves", year: 2024, type: 'Single', coverUrl: 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=400', audioSrc: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3' }
        ],
        videos: [],
        genres: ["Afro-Tech", "Electro", "House"],
        tags: ["dj", "producteur", "musique électronique"]
    },
    {
        id: 6,
        name: "Léo T.",
        role: "Chanteur Afro-pop",
        bio: "La nouvelle sensation Afro-pop qui fait danser tout le Cameroun avec ses mélodies accrocheuses et son énergie solaire.",
        imageUrl: "https://images.pexels.com/photos/3777943/pexels-photo-3777943.jpeg?auto=compress&cs=tinysrgb&w=800",
        detailedBio: "Léo T. est la définition même de la 'good vibe'. Avec un sourire communicatif et un sens inné de la mélodie, il s'est rapidement imposé comme l'un des artistes les plus prometteurs de sa génération. Ses chansons, légères et entraînantes, parlent d'amour et de la joie de vivre sur des productions Afro-pop modernes et efficaces.\n\nDernière signature du label A Laiz Prod, son premier single 'Ma Go' est déjà un succès, annonçant un futur brillant pour ce jeune artiste talentueux.",
        discography: [
            { title: "Ma Go", year: 2024, type: 'Single', coverUrl: 'https://images.pexels.com/photos/995301/pexels-photo-995301.jpeg?auto=compress&cs=tinysrgb&w=400', audioSrc: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3' }
        ],
        videos: [],
        genres: ["Afro-pop", "Afrobeats"],
        tags: ["chanteur", "afropop", "hitmaker"]
    }
  ] as const,
  services: [
    { id: 1, title: "Production & Direction Artistique", description: "De l'arrangement à la post-production, nous sculptons votre son pour révéler son plein potentiel.", icon: MusicIcon },
    { id: 2, title: "Prestations Scéniques", description: "Concerts, événements privés, showcases. Des performances live inoubliables pour tous vos moments importants.", icon: EventsIcon },
    { id: 3, title: "Formation & Coaching d'Excellence", description: "Développez votre art avec nos formations en piano, chant et MAO au sein de l'A Laiz Academy.", icon: PianoIcon },
    { id: 4, title: "Studio d'Enregistrement", description: "Accédez à un espace de création et d'enregistrement professionnel entièrement équipé.", icon: RentalIcon },
  ],
  academy: {
    disciplines: [
      {
        id: 'piano',
        name: 'Piano & Claviers',
        imageUrl: 'https://images.pexels.com/photos/164745/pexels-photo-164745.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
        videoId: 't3532s_i5Ng',
        levels: [
          {
            level_name: "Débutant - Les Fondations",
            duration_weeks: 12,
            hours_per_week: 2,
            learning_objectives: [
              "Adopter une posture correcte et une bonne position des mains",
              "Lire les notes sur les clés de Sol et de Fa",
              "Comprendre et jouer les rythmes de base (rondes, blanches, noires, croches)",
              "Jouer les gammes majeures et mineures simples",
              "Construire et jouer les accords parfaits majeurs et mineurs",
              "Accompagner une mélodie simple avec des accords de base"
            ],
            syllabus: [
              { lesson: 1, title: "Découverte du clavier et posture", content: "Se familiariser avec le clavier, le nom des notes (système international et latin), la posture correcte du corps et des mains pour éviter les tensions." },
              { lesson: 2, title: "Initiation au rythme", content: "Introduction aux figures de notes et de silences. Exercices de frappé et de lecture rythmique simple." },
              { lesson: 3, title: "Lecture de notes - Clé de Sol", content: "Apprendre à identifier et à jouer les notes sur la portée en clé de Sol (main droite)." },
              { lesson: 4, title: "Lecture de notes - Clé de Fa", content: "Apprendre à identifier et à jouer les notes sur la portée en clé de Fa (main gauche)." },
              { lesson: 5, title: "Les gammes majeures", content: "Construction et doigté de la gamme de Do Majeur. Introduction à la structure des gammes majeures (tons et demi-tons)." },
              { lesson: 6, title: "Les accords de base (Majeurs)", content: "Construction des triades majeures. Enchaînement d'accords simples (I-IV-V)." },
              { lesson: 7, title: "Coordination des deux mains", content: "Exercices simples pour développer l'indépendance des mains. Jouer une mélodie à la main droite et des notes tenues à la main gauche." },
              { lesson: 8, title: "Les accords mineurs", content: "Construction des triades mineures. Introduction à la cadence parfaite mineure." },
              { lesson: 9, title: "Premiers accompagnements", content: "Apprendre à jouer des accompagnements simples (accords plaqués, arpèges basiques) sur des grilles d'accords." },
              { lesson: 10, title: "Lecture à vue et déchiffrage", content: "Techniques pour aborder une partition inconnue. Exercices de déchiffrage progressifs." },
              { lesson: 11, title: "Introduction à l'improvisation", content: "Explorer la gamme pentatonique et improviser ses premières mélodies sur un accord simple." },
              { lesson: 12, title: "Bilan et préparation du répertoire", content: "Révision des concepts. Préparation et interprétation de deux morceaux simples." }
            ],
            exercises: [
              { title: "Ex 1 - Indépendance des doigts", instructions: "Jouer l'exercice de Hanon n°1 lentement, en veillant à la régularité et à la force de chaque doigt.", solution: "Partition de l'exercice fournie en PDF." },
              { title: "Ex 2 - Enchaînement d'accords", instructions: "Jouer la progression I-vi-IV-V (Do-Lam-Fa-Sol) en accords plaqués à la main droite, en respectant le rythme.", solution: "Démonstration audio fournie." }
            ],
            recommended_repertoire: ["\"Imagine\" - John Lennon", "\"Someone Like You\" - Adele (version simplifiée)", "\"Malaïka\" - Miriam Makeba (mélodie et accords de base)"],
            resources: ["pdf:tableau_des_accords_majeurs_mineurs.pdf", "pdf:les_gammes_essentielles.pdf", "mp3:accompagnement_pop_simple.mp3"],
            assessment: { type: "Pratique (interprétation d'un morceau) + QCM de théorie", passing_criteria: "75% de réussite globale" }
          },
          {
            level_name: "Intermédiaire - Harmonie & Styles",
            duration_weeks: 16,
            hours_per_week: 3,
            learning_objectives: ["Maîtriser toutes les gammes majeures et mineures (harmonique, mélodique)", "Construire et utiliser les accords de septième (maj7, m7, 7, m7b5)", "Comprendre et jouer les cadences harmoniques courantes (II-V-I)", "Lire une grille d'accords (lead sheet) et réaliser un accompagnement simple", "S'initier à l'improvisation (gamme blues, modes)", "Aborder différents styles : Jazz, Blues, Gospel, Pop"],
            syllabus: [
              { lesson: 1, title: "Les renversements d'accords", content: "Apprendre à jouer les accords dans toutes leurs positions pour fluidifier les enchaînements." },
              { lesson: 2, title: "Les accords de septième", content: "Construction, sonorité et fonction des accords de 4 sons (maj7, m7, 7)." },
              { lesson: 3, title: "Le cycle des quintes", content: "Comprendre le cycle des quintes comme un outil pour l'harmonie et l'improvisation." },
              { lesson: 4, title: "La cadence II-V-I majeure", content: "La progression la plus importante du Jazz et du Gospel. Analyse et pratique dans plusieurs tonalités." },
              { lesson: 5, title: "Introduction au Blues", content: "La structure du Blues en 12 mesures, la gamme Blues et les 'blue notes'." },
              { lesson: 6, title: "Accompagnement Gospel et Pop", content: "Rythmiques et voicings spécifiques. Apprendre à créer un arrangement simple." },
              { lesson: 7, title: "Les gammes mineures", content: "Différences et utilisations des gammes mineures naturelle, harmonique et mélodique." },
              { lesson: 8, title: "La cadence II-V-I mineure", content: "Analyse et pratique de la résolution sur un accord mineur." },
              { lesson: 9, title: "Lecture de 'Lead Sheets'", content: "Comment interpréter une partition qui contient uniquement la mélodie et les chiffrages d'accords." },
              { lesson: 10, title: "Improvisation modale (bases)", content: "Introduction aux modes de la gamme majeure (ionien, dorien, etc.) et leur application." },
              { lesson: 11, title: "Technique avancée : arpèges et gammes en sextolets", content: "Exercices pour développer la vélocité et la précision." },
              { lesson: 12, title: "Les claviers modernes", content: "Introduction aux sons de piano électrique (Rhodes, Wurlitzer) et d'orgue Hammond. Utilisation de la molette de modulation et du pitch bend." }
            ],
            exercises: [
              { title: "Ex 1 - II-V-I dans toutes les tonalités", instructions: "Jouer la cadence II-V-I majeure en suivant le cycle des quintes, main gauche pour la basse, main droite pour les accords.", solution: "PDF avec les doigtés et voicings recommandés." },
              { title: "Ex 2 - Improvisation Blues", instructions: "Improviser une mélodie en utilisant la gamme Blues sur une grille de Blues en Sol, fournie en audio.", solution: "Exemple d'improvisation en MP3 pour inspiration." }
            ],
            recommended_repertoire: ["\"Autumn Leaves\" - Joseph Kosma", "\"No Woman, No Cry\" - Bob Marley", "\"Pata Pata\" - Miriam Makeba"],
            resources: ["pdf:grilles_jazz_standards_simples.pdf", "pdf:voicings_gospel_essentiels.pdf", "mp3:backing_track_blues_en_G.mp3"],
            assessment: { type: "Pratique (improvisation sur une grille + interprétation d'un standard)", passing_criteria: "Maîtrise technique et créativité" }
          },
          {
            level_name: "Avancé - Maîtrise & Création",
            duration_weeks: 20,
            hours_per_week: 4,
            learning_objectives: ["Maîtriser les techniques d'harmonie avancée (accords altérés, substitutions tritoniques)", "Analyser et jouer des standards de jazz complexes", "Développer une forte identité en improvisation", "Composer et arranger des morceaux originaux", "Comprendre et appliquer les polyrythmies et les mesures impaires", "Jouer en groupe et interagir avec d'autres musiciens"],
            syllabus: [
              { lesson: 1, title: "Harmonie avancée : les accords altérés", content: "Utilisation des tensions (b9, #9, #11, b13) sur les accords de dominante pour créer de la couleur et de la tension." },
              { lesson: 2, title: "La substitution tritonique", content: "Comprendre et appliquer la substitution d'un accord de dominante par celui situé à un triton." },
              { lesson: 3, title: "Analyse de standards complexes", content: "Étude harmonique de morceaux comme 'Giant Steps' (John Coltrane) ou 'Spain' (Chick Corea)." },
              { lesson: 4, title: "Techniques de réharmonisation", content: "Apprendre à remplacer les accords d'une grille existante pour lui donner une nouvelle couleur harmonique." },
              { lesson: 5, title: "Improvisation 'Out'", content: "Techniques pour jouer en dehors de l'harmonie de manière contrôlée et musicale." },
              { lesson: 6, title: "Polyrythmies et mesures asymétriques", content: "Introduction aux rythmes africains et des Balkans. Superposition de rythmes (3 sur 4) et travail en 5/4, 7/8." },
              { lesson: 7, title: "Arrangement pour petite formation", content: "Écrire des parties pour basse, batterie et un soliste à partir d'une composition au piano." },
              { lesson: 8, title: "Le jeu en groupe", content: "Ateliers pratiques : l'écoute, l'interaction, le rôle du pianiste dans un trio ou un quartet." }
            ],
            exercises: [
              { title: "Ex 1 - Réharmoniser 'Autumn Leaves'", instructions: "Proposer une nouvelle grille harmonique pour les 8 premières mesures du standard, en utilisant des substitutions et des accords de passage.", solution: "Plusieurs exemples de réharmonisation fournis pour comparaison." },
              { title: "Ex 2 - Composition", instructions: "Composer un thème de 16 mesures sur une grille d'accords modale (ex: 8 mesures en Do dorien, 8 mesures en Mib lydien).", solution: "Accompagnement personnalisé et analyse de la composition en cours." }
            ],
            recommended_repertoire: ["\"Giant Steps\" - John Coltrane", "\"Watermelon Man\" - Herbie Hancock", "Tout standard de Jazz au choix de l'élève"],
            resources: ["pdf:analyse_harmonique_giant_steps.pdf", "pdf:guide_des_substitutions.pdf", "mp3:backing_track_modal_C_dorian.mp3"],
            assessment: { type: "Concert de fin de cursus (interprétation d'un standard arrangé et d'une composition originale)", passing_criteria: "Obtention du Certificat de Maîtrise de l'A Laiz Academy" }
          }
        ]
      },
      {
        id: 'chant',
        name: 'Chant & Technique Vocale',
        imageUrl: 'https://images.pexels.com/photos/3783471/pexels-photo-3783471.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
        videoId: '3a-20-9444k',
        levels: [
          {
            level_name: "Débutant - Découverte de la Voix",
            duration_weeks: 12,
            hours_per_week: 2,
            learning_objectives: ["Comprendre et maîtriser la respiration diaphragmatique", "Adopter une posture saine pour le chant", "Chanter juste sur une tessiture confortable", "Développer une conscience de la résonance vocale", "Articuler clairement et travailler les voyelles", "Interpréter une chanson simple avec confiance"],
            syllabus: [
              { lesson: 1, title: "Anatomie de la voix et posture", content: "Comprendre le fonctionnement de l'appareil vocal (larynx, cordes vocales, etc.). Exercices de relaxation et d'alignement du corps." },
              { lesson: 2, title: "La respiration du chanteur", content: "Apprentissage de la respiration diaphragmatique. Exercices pour contrôler le flux d'air (soutien)." },
              { lesson: 3, title: "La justesse et l'écoute", content: "Exercices pour développer l'oreille musicale et chanter des notes précises. Travail sur des intervalles simples." },
              { lesson: 4, title: "Les résonateurs", content: "Découvrir où placer sa voix pour qu'elle sonne sans effort (résonance de masque, de poitrine)." },
              { lesson: 5, title: "Les voyelles et l'articulation", content: "Travail sur la pureté des voyelles et la clarté des consonnes pour une meilleure intelligibilité." },
              { lesson: 6, title: "Connexion voix-corps", content: "Utiliser le corps pour soutenir l'émotion et l'énergie du chant." }
            ],
            exercises: [
              { title: "Ex 1 - Le 'S' tenu", instructions: "Inspirer profondément par le diaphragme, puis expirer le plus lentement et régulièrement possible sur un son 'S'.", solution: "Démonstration audio avec objectif de durée (ex: 20 secondes)." },
              { title: "Ex 2 - Vocalises sur 5 notes", instructions: "Chanter des gammes de 5 notes (Do-Ré-Mi-Fa-Sol) sur différentes voyelles, en montant et descendant par demi-tons.", solution: "Accompagnement piano en MP3." }
            ],
            recommended_repertoire: ["\"Hallelujah\" - Leonard Cohen", "\"Three Little Birds\" - Bob Marley", "Une chanson traditionnelle simple au choix"],
            resources: ["pdf:routine_echauffement_vocal.pdf", "mp3:vocalises_debutant_piano.mp3"],
            assessment: { type: "Interprétation d'une chanson simple a cappella et avec accompagnement.", passing_criteria: "Justesse, rythme et posture corrects (70%)" }
          },
          {
            level_name: "Intermédiaire - Maîtrise & Interprétation",
            duration_weeks: 16,
            hours_per_week: 3,
            learning_objectives: ["Étendre sa tessiture vocale de manière saine", "Maîtriser les transitions entre voix de poitrine et voix de tête (passaggio)", "Introduire différentes qualités vocales (belting, twang, voix mixte)", "Développer l'interprétation et l'expression des émotions", "Chanter des harmonies simples et se placer dans un chœur", "S'initier à l'improvisation vocale (scat de base)"],
            syllabus: [],
            exercises: [],
            recommended_repertoire: [],
            resources: [],
            assessment: { type: "", passing_criteria: "" }
          }
        ]
      },
      {
        id: 'mao',
        name: 'MAO & Production',
        imageUrl: 'https://images.pexels.com/photos/3750777/pexels-photo-3750777.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
        levels: [
           {
            level_name: "Débutant - Home Studio",
            duration_weeks: 12,
            hours_per_week: 3,
            learning_objectives: ["Choisir et configurer son matériel (carte son, micro, clavier MIDI)", "Maîtriser les bases d'un séquenceur (DAW) : pistes, tempo, enregistrement", "Enregistrer une source audio (voix, guitare) et MIDI", "Comprendre et utiliser les effets de base (EQ, compression, réverbération)", "Programmer une rythmique simple avec une boîte à rythmes virtuelle", "Exporter son premier morceau au format MP3"],
            syllabus: [],
            exercises: [],
            recommended_repertoire: [],
            resources: [],
            assessment: { type: "", passing_criteria: "" }
          }
        ]
      },
       {
        id: 'musicologie',
        name: 'Musicologie & Culture',
        imageUrl: 'https://images.pexels.com/photos/164821/pexels-photo-164821.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
        levels: [
          {
            level_name: "Initiation - Histoire & Analyse",
            duration_weeks: 10,
            hours_per_week: 2,
            learning_objectives: ["Comprendre les grandes périodes de l'histoire de la musique occidentale", "Analyser une œuvre simple (forme, harmonie, orchestration)", "S'initier à l'ethnomusicologie et aux musiques du monde", "Découvrir les liens entre musique et société", "Développer une écoute critique et analytique"],
            syllabus: [],
            exercises: [],
            recommended_repertoire: [],
            resources: [],
            assessment: { type: "", passing_criteria: "" }
          }
        ]
      }
    ],
    formulas: [
        { id: 'indiv', name: "Pack Individuel", description: "Un suivi personnalisé avec un professeur pour une progression optimale.", price: { eur: 120, xaf: 80000 }, billingCycle: 'mois', icon: PackIndividuelIcon, features: ["1h de cours individuel / semaine", "Accès illimité aux ressources en ligne", "Suivi personnalisé par e-mail", "Participation aux ateliers de groupe"] },
        { id: 'duo', name: "Pack Duo", description: "Apprenez avec un ami ou un membre de votre famille et bénéficiez d'un tarif préférentiel.", price: { eur: 200, xaf: 130000 }, billingCycle: 'mois', icon: PackDuoIcon, features: ["1h de cours en duo / semaine", "Idéal pour les couples ou amis", "Mêmes avantages que le pack individuel", "Motivation accrue"] },
        { id: 'hybride', name: "Formation Hybride", description: "La flexibilité du MOOC alliée à l'efficacité des cours individuels pour un apprentissage complet.", price: { eur: 180, xaf: 120000 }, billingCycle: 'mois', icon: FormationHybrideIcon, features: ["Accès complet au MOOC", "2h de cours individuel / mois", "Le meilleur des deux mondes", "Plan de travail personnalisé"] },
        { id: 'mooc', name: "MOOC Complet", description: "Accédez à l'ensemble de nos cours vidéo et supports pédagogiques en ligne, à votre rythme.", price: { eur: 250, xaf: 165000 }, billingCycle: 'unique', icon: MoocIcon, features: ["Accès à vie à tous les niveaux", "Apprentissage 100% autonome", "Supports de cours téléchargeables", "Certificat de fin de formation"] },
        { id: 'masterclass', name: "Masterclass & Ateliers", description: "Des sessions intensives avec des artistes et experts renommés sur des thèmes spécifiques.", customPriceText: "Prix variable", icon: MasterclassIcon, features: ["Sessions ponctuelles", "Thèmes variés (improvisation, composition, etc.)", "Intervenants de haut niveau", "Places limitées"] },
        { id: 'certification', name: "Parcours Certifiant", description: "Un programme complet et exigeant pour les futurs professionnels de la musique.", customPriceText: "Sur devis", icon: CertificationIcon, features: ["Cursus de 2 ans", "Préparation aux métiers de la musique", "Stage en studio inclus", "Diplôme A Laiz Academy"] },
    ],
    whyChooseUs: [
        "Une pédagogie sur-mesure qui fusionne la rigueur de la théorie classique et la richesse des traditions afro-créatives.",
        "Des formateurs qui sont des artistes et professionnels actifs, vous offrant une expertise réelle et contemporaine.",
        "Un environnement d'apprentissage bienveillant et stimulant, conçu pour libérer votre créativité.",
        "Des parcours flexibles (individuel, duo, hybride, MOOC) adaptés à tous les âges, niveaux et ambitions.",
        "L'intégration au sein d'une communauté artistique vibrante, favorisant les rencontres et collaborations.",
        "Une immersion unique au cœur d'un label professionnel, avec des opportunités de stages et de projets concrets."
    ],
    admissionsProcess: {
        title: "Processus d'Admission",
        steps: [
            { title: "Prise de Contact", description: "Remplissez notre formulaire de contact ou appelez-nous pour discuter de vos objectifs. C'est l'occasion pour nous de comprendre votre parcours et vos attentes." },
            { title: "Session d'Évaluation", description: "Pour les niveaux intermédiaires et avancés, une courte session d'évaluation (15-20 min) avec un de nos formateurs nous permet de définir le parcours le plus adapté pour vous." },
            { title: "Choix de la Formule", description: "Nous vous conseillons sur la formule (individuel, duo, etc.) et le planning qui correspondent le mieux à vos besoins et à votre emploi du temps." },
            { title: "Inscription Finale", description: "Une fois la formule choisie, finalisez votre inscription en ligne et préparez-vous à commencer votre voyage musical avec nous." }
        ]
    }
  } as const,
  blogPosts: [
    {
      id: 1,
      title: "Les secrets d'un bon mix : 5 astuces de pro",
      author: "Hervé Nanfang",
      date: "2024-06-15",
      summary: "Le mixage est une étape cruciale qui peut transformer un bon morceau en un hit. Découvrez 5 astuces de notre ingénieur du son pour faire briller vos productions.",
      imageUrl: "https://images.pexels.com/photos/3750777/pexels-photo-3750777.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      category: 'Académie & Pédagogie',
      content: "## 1. L'équilibre fréquentiel\n\nChaque instrument doit avoir sa propre place dans le spectre des fréquences. Utilisez l'égalisation (EQ) pour sculpter chaque son. L'astuce est de **soustraire les fréquences indésirables** plutôt que de systématiquement en ajouter. Pensez 'découpage' plutôt que 'boost'. Un bon point de départ est de couper les basses fréquences inutiles sur les instruments qui n'en ont pas besoin (guitares, voix) avec un filtre passe-haut.\n\n## 2. La gestion de la dynamique\n\nLa compression est votre meilleure amie pour contrôler la dynamique d'une piste et lui donner du punch. Mais attention à ne pas en abuser ! Une compression trop forte peut écraser la vie d'un morceau. Apprenez à utiliser des **réglages subtils** pour lisser les pics de volume sans perdre l'émotion de la performance.\n\n### Astuce Pro : Compression parallèle\n\nEssayez la compression 'New York'. Dupliquez votre piste (par exemple, la batterie), compressez très fortement la copie, puis mélangez-la à faible volume avec la piste originale. Cela ajoute de la puissance tout en préservant les nuances.\n\n## 3. La profondeur avec la réverbération et le delay\n\nPour créer un espace tridimensionnel, utilisez la réverbération et le delay. Ne mettez pas la même réverbération sur tous les instruments. Utilisez différentes 'pièces' : une petite 'room' pour donner de la cohésion, une grande 'hall' pour la voix principale, un 'plate' sur la caisse claire...\n\nUtilisez le **pre-delay** sur votre réverbération pour que le son original se détache avant que l'effet n'arrive. Cela améliore considérablement la clarté.\n\n## 4. L'importance du panoramique\n\nNe laissez pas tous vos instruments au centre ! Le panoramique (panning) permet de placer les sons dans l'espace stéréo, de gauche à droite. Une bonne image stéréo donne une impression d'ampleur et de clarté. Gardez les éléments importants comme la basse, la grosse caisse et la voix principale plutôt au centre, et élargissez les guitares, claviers et chœurs.\n\n## 5. L'écoute de référence\n\nComparez constamment votre mix avec des morceaux de référence professionnels dans le même style. Cela vous aidera à calibrer votre oreille et à vous assurer que votre équilibre tonal et votre volume sont corrects. Écoutez sur différents systèmes : vos moniteurs de studio, un casque, des écouteurs, dans votre voiture... Un bon mix doit bien sonner partout !\n\nEn appliquant ces conseils, vous ferez un grand pas vers des mixages plus professionnels. N'oubliez pas que la pratique est la clé. Bon mixage !",
      likes: 42,
      status: 'published',
      tags: ['mixage', 'production', 'home studio', 'MAO']
    },
    {
      id: 2,
      title: "Retour sur le concert 'Jazz & Racines' au Jazz Club de Yaoundé",
      author: "L'équipe A Laiz Prod",
      date: "2024-05-20",
      summary: "Une soirée magique où les mélodies du jazz ont rencontré les rythmes envoûtants du Cameroun. Revivez avec nous les moments forts de ce concert inoubliable.",
      imageUrl: "https://images.pexels.com/photos/1484806/pexels-photo-1484806.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      category: 'Prestations Live',
      content: "Quelle soirée ! Le mois dernier, le Jazz Club de Yaoundé vibrait au son du concert 'Jazz & Racines', porté par Hervé Nanfang et The Douala Collective. Devant une salle comble, les musiciens ont livré une performance époustouflante, un véritable dialogue entre deux cultures.\n\nLe répertoire, audacieux mélange de standards de jazz réarrangés et de compositions originales inspirées du Makossa et du Bikutsi, a captivé l'audience du début à la fin. Des morceaux comme **'Ndol'a Sawa Blues'** ont démontré comment le langage du blues pouvait s'unir naturellement aux gammes pentatoniques africaines.\n\n### Un public conquis\n\nL'interaction entre les musiciens était palpable, chaque solo étant un moment de pure virtuosité et d'émotion. Le public ne s'y est pas trompé, réagissant avec chaleur à chaque improvisation et rappelant le groupe pour deux morceaux supplémentaires à la fin du set.\n\n> 'C'était plus qu'un concert, c'était un voyage. On a senti la connexion profonde entre les artistes et leur héritage', nous confiait un spectateur à la sortie.\n\n### Prochaines dates\n\nFort de ce succès, le groupe prépare déjà sa prochaine apparition. Restez connectés à notre page [Agenda](/contact#calendrier) pour ne pas manquer les futures dates ! Merci à tous d'être venus si nombreux. C'est votre énergie qui nourrit la nôtre.\n\n<iframe width=\"560\" height=\"315\" src=\"https://www.youtube.com/embed/8_4Vt9yo-s8\" title=\"YouTube video player\" frameborder=\"0\" allow=\"accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture\" allowfullscreen></iframe>\n\n*Vidéo d'un titre phare de l'album 'Racines'*",
      likes: 78,
      status: 'published',
      tags: ['live', 'concert', 'jazz', 'yaoundé']
    },
    {
      id: 3,
      title: "L'histoire du Makossa : Des origines à la scène mondiale",
      author: "Dr. Aïcha Diallo",
      date: "2024-04-10",
      summary: "Plongez dans l'histoire fascinante du Makossa, ce genre musical emblématique du Cameroun qui a conquis le monde. Un voyage des rues de Douala aux charts internationaux.",
      imageUrl: "https://images.pexels.com/photos/167636/pexels-photo-167636.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      category: 'Musique & Culture',
      content: "Le Makossa, qui signifie '(je) danse' en langue Douala, est bien plus qu'un genre musical. C'est l'âme de la ville de Douala, un rythme qui raconte l'histoire du Cameroun moderne.\n\nNé dans les années 1960, le Makossa puise ses racines dans l'**Ambas-bay**, une musique folklorique des peuples Sawa. Mais il s'est nourri d'influences multiples : le highlife ghanéen, la rumba congolaise, et même le funk et le jazz américains.\n\n### Les pionniers\n\nDes artistes comme **Manu Dibango** ont été les ambassadeurs mondiaux du genre. Son titre 'Soul Makossa' (1972) est devenu un hit planétaire, samplé par les plus grands, de Michael Jackson à Rihanna. D'autres légendes comme Eboa Lottin, Moni Bilé ou encore Sam Fan Thomas ont contribué à définir et à populariser ce son unique, caractérisé par sa ligne de basse syncopée et ses cuivres percutants.\n\n### L'évolution\n\nAu fil des décennies, le Makossa a évolué, intégrant des éléments de zouk ('Makossa Love') ou de hip-hop. Aujourd'hui, il continue d'inspirer une nouvelle génération d'artistes qui le fusionnent avec l'Afrobeats, l'Amapiano et d'autres sonorités contemporaines.\n\nChez A Laiz Prod, nous sommes fiers de cet héritage. Des groupes comme [The Douala Collective](/artiste/2) s'inspirent de ces rythmes pour créer le son de demain. Le Makossa n'est pas mort, il se réinvente sans cesse !",
      likes: 105,
      status: 'published',
      tags: ['makossa', 'cameroun', 'musique africaine', 'histoire']
    },
    {
      id: 4,
      title: "Vaincre le trac : conseils pour les musiciens avant de monter sur scène",
      author: "Hervé Nanfang",
      date: "2024-03-22",
      summary: "Le trac est une réaction naturelle, mais il ne doit pas vous paralyser. Voici quelques techniques pour transformer votre anxiété en énergie positive.",
      imageUrl: "https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      category: 'Académie & Pédagogie',
      content: "Tout artiste, même le plus expérimenté, ressent une forme de trac avant une performance. C'est le signe que vous vous souciez de ce que vous faites ! La clé n'est pas de l'éliminer, mais d'apprendre à le gérer.\n\n## Avant le concert\n\n**1. La préparation est reine :** Répétez, répétez, et répétez encore. Moins vous aurez à penser à la technique, plus vous pourrez vous concentrer sur l'expression et la connexion avec le public.\n\n**2. Visualisation positive :** Fermez les yeux et imaginez le concert se dérouler parfaitement. Visualisez le public applaudissant, sentez l'énergie de la scène. Votre cerveau ne fait pas bien la différence entre une expérience réelle et une expérience intensément imaginée.\n\n**3. Respiration contrôlée :** Pratiquez la respiration carrée. Inspirez pendant 4 secondes, retenez pendant 4 secondes, expirez pendant 4 secondes, retenez pendant 4 secondes. Répétez plusieurs fois pour calmer votre système nerveux.\n\n## Juste avant de monter sur scène\n\n**1. Échauffement physique :** Faites quelques étirements, sautez sur place. Libérer la tension physique aide à libérer la tension mentale.\n\n**2. Ancrage :** Concentrez-vous sur vos sensations physiques. Sentez vos pieds sur le sol, le poids de votre instrument. Cela vous ramène au moment présent.\n\n**3. Changez votre perspective :** Ne pensez pas 'J'ai peur d'être jugé'. Pensez 'Je suis excité de partager ma musique'. Le trac et l'excitation sont deux facettes de la même énergie. C'est vous qui décidez comment l'interpréter.\n\nN'oubliez pas, le public est de votre côté. Ils sont venus pour passer un bon moment. Connectez-vous à eux, souriez, et profitez de l'instant. La musique est un partage.",
      likes: 93,
      status: 'published',
      tags: ['performance', 'scène', 'conseils', 'artistes']
    },
    {
      id: 5,
      title: "A Laiz Academy ouvre ses inscriptions pour la nouvelle saison !",
      author: "L'équipe A Laiz Prod",
      date: "2024-03-01",
      summary: "Passionné de piano, chant ou production ? Découvrez nos programmes et rejoignez une communauté d'artistes passionnés.",
      imageUrl: "https://images.pexels.com/photos/4175054/pexels-photo-4175054.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      category: 'Actualités du Label',
      content: "La nouvelle saison de l'A Laiz Academy est officiellement lancée ! Que vous soyez un débutant complet rêvant de jouer vos premiers accords ou un musicien confirmé cherchant à perfectionner votre art, nous avons une formation pour vous.\n\n### Nos disciplines phares\n\n- **Piano & Claviers :** De la lecture de partitions à l'improvisation jazz et gospel.\n- **Chant & Technique Vocale :** Maîtrisez votre instrument le plus personnel, de la respiration à l'interprétation.\n- **MAO & Production :** Apprenez à composer, arranger et mixer vos propres morceaux avec les outils modernes.\n- **Musicologie & Culture :** Approfondissez votre compréhension de l'histoire et de la théorie musicale.\n\n### Une pédagogie unique\n\nChez nous, pas de cours ennuyeux ! Notre approche combine la rigueur théorique et le plaisir de la pratique. Nos professeurs sont des **artistes professionnels actifs** sur la scène musicale, prêts à partager leur expérience du terrain.\n\nLes places sont limitées pour garantir un suivi de qualité. N'attendez plus pour réaliser votre rêve musical !\n\n[Découvrez toutes nos formations sur la page Académie](/academie)",
      likes: 65,
      status: 'published',
      tags: ['académie', 'inscriptions', 'formation']
    },
    {
      id: 6,
      title: "L'Afro-Jazz : Quand deux continents se rencontrent",
      author: "Dr. Aïcha Diallo",
      date: "2024-02-18",
      summary: "L'Afro-Jazz n'est pas une simple fusion, c'est un dialogue musical riche et complexe. Explorez les origines et les figures emblématiques de ce genre vibrant.",
      imageUrl: "https://images.pexels.com/photos/8971153/pexels-photo-8971153.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      category: 'Musique & Culture',
      content: "Le jazz est né en Amérique, mais ses racines sont profondément africaines. L'Afro-Jazz est le fruit du retour de ces sonorités sur leur continent d'origine, où elles se sont mêlées aux traditions locales pour créer quelque chose de nouveau et d'excitant.\n\n## Les pionniers\n\nDans les années 50 et 60, des artistes comme le sud-africain **Hugh Masekela** ou le nigérian **Fela Kuti** (pionnier de l'Afrobeat, un cousin proche) ont commencé à injecter des rythmes, des gammes et des instruments africains dans le jazz. Ils ont utilisé le langage de l'improvisation jazz pour explorer et célébrer leur identité culturelle.\n\n## Les caractéristiques\n\nQu'est-ce qui définit l'Afro-Jazz ?\n- **Polyrythmie :** La superposition de plusieurs rythmes complexes, une caractéristique de nombreuses musiques africaines.\n- **Instrumentation :** L'utilisation d'instruments traditionnels (kora, balafon, djembé) aux côtés du saxophone, de la trompette et du piano.\n- **Harmonie modale :** Une approche harmonique souvent basée sur des modes et des drones, plutôt que sur les progressions d'accords complexes du bebop.\n\nL'Afro-Jazz est un genre en constante évolution, qui continue d'influencer des musiciens du monde entier. C'est un pilier de l'identité musicale d'A Laiz Prod, un pont entre tradition et modernité.",
      likes: 112,
      status: 'published',
      tags: ['afro-jazz', 'fusion', 'histoire', 'afrique']
    },
    {
      id: 7,
      title: "IA et Création Musicale : Révolution ou Menace ?",
      author: "L'équipe A Laiz Prod",
      date: "2024-07-01",
      summary: "L'intelligence artificielle transforme l'industrie musicale. Faut-il en avoir peur ou l'adopter comme un nouvel outil au service de la créativité ?",
      imageUrl: "https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      category: 'Innovation & IA',
      content: "## Un nouvel instrument dans l'orchestre\n\nL'arrivée de l'intelligence artificielle dans le domaine de la création musicale suscite autant d'enthousiasme que d'inquiétude. Chez A Laiz Prod, nous voyons l'IA non pas comme un remplaçant de l'artiste, mais comme un **partenaire créatif** puissant. Des outils comme notre propre Gombiste IA (actuellement en maintenance) permettent de prototyper rapidement des idées, de trouver l'inspiration ou de générer des textures sonores uniques.\n\n## Dépasser la peur du remplacement\n\nL'histoire de la musique est une suite d'innovations technologiques : l'invention du piano, l'arrivée de la guitare électrique, l'avènement des synthétiseurs et des samplers. Chaque fois, des craintes ont émergé, mais les artistes ont su s'approprier ces outils pour repousser les limites de leur art.\n\nL'IA n'est que la prochaine étape de cette évolution. Elle peut analyser des millions d'œuvres pour proposer des harmonies inédites, mais elle ne remplacera jamais l'intention, l'émotion et l'expérience humaine qui sont au cœur d'une grande chanson. Notre rôle, en tant que label, est d'accompagner nos artistes dans l'exploration de ces nouvelles frontières sonores.",
      likes: 0,
      status: 'draft',
      tags: ['ia', 'créativité', 'futur', 'technologie']
    }
  ] as const,
  testimonials: [
    { id: 1, author: "Jean-Claude B.", role: "Client - Mariage", quote: "La prestation live de Hervé Nanfang et son groupe a rendu notre mariage inoubliable. Un professionnalisme et une émotion rares. Merci !", type: 'client' },
    { id: 2, author: "Sarah M.", role: "Élève - Piano", quote: "En six mois à l'A Laiz Academy, j'ai plus progressé qu'en trois ans de cours classiques. La méthode est incroyable et les profs sont passionnants.", type: 'student' },
    { id: 3, author: "Fatou K.", role: "Cliente - Événement d'entreprise", quote: "The Douala Collective a apporté une touche de classe et d'authenticité à notre soirée de gala. Nos partenaires internationaux ont été conquis.", type: 'client' },
    { id: 4, author: "David E.", role: "Élève - MAO", quote: "Le cours de MAO m'a ouvert les yeux. Je peux enfin créer les sons que j'ai en tête. C'est une formation très concrète et de grande qualité.", type: 'student' },
    { id: 5, author: "Festival Afropulse", role: "Partenaire", quote: "Collaborer avec A Laiz Prod est un gage de qualité. Des artistes exceptionnels et une équipe de booking très professionnelle.", type: 'client' }
  ] as const,
  events: [
    {
      id: 1,
      title: "Concert 'Jazz & Racines'",
      date: formatDate(eventDate1),
      type: 'Concert',
      description: "Hervé Nanfang et The Douala Collective vous invitent à un voyage musical unique, aux confluents du jazz et des sonorités camerounaises.",
      time: '20:30',
      location: 'Jazz Club de Yaoundé'
    },
    {
      id: 2,
      title: "Masterclass 'Le Chant Gospel'",
      date: formatDate(eventDate2),
      type: 'Masterclass',
      description: "Une journée intensive pour explorer les techniques et l'esprit du chant gospel, animée par Hervé Nanfang.",
      time: '09:00 - 17:00',
      location: 'A Laiz Academy, Yaoundé',
      intervenant: "Hervé Nanfang"
    },
    {
      id: 3,
      title: "Scène Ouverte A Laiz Prod",
      date: formatDate(eventDate3),
      type: 'Événement Spécial',
      description: "Nos élèves et artistes partagent la scène pour une soirée de découvertes et de partage. Entrée libre.",
      time: '19:00',
      location: 'A Laiz Prod Studio'
    }
  ] as const,
  portfolio: [
    {
      id: 1,
      title: "Renaissance",
      year: 2023,
      cover_image: "https://images.pexels.com/photos/1484806/pexels-photo-1484806.jpeg?auto=compress&cs=tinysrgb&w=600&h=600&fit=crop",
      type: 'clip',
      artists: ["Hervé Nanfang"],
      description: "Le clip officiel du morceau 'Renaissance', tiré de l'album 'Racines'. Une ode visuelle à la résilience et au renouveau, tournée dans les paysages luxuriants de l'Ouest Cameroun.",
      credits: {
        producer: "A Laiz Prod",
        engineer: "Simon 'Sy' M.",
        director: "Kameni Films"
      },
      media: {
        video_url: "8_4Vt9yo-s8",
        audio_url: null
      },
      duration: "4:12",
      tags: ["gospel", "clip officiel", "nature"],
      license: "Tous droits réservés",
      downloadable_assets: ["dossier_presse_renaissance.pdf"],
      case_study: "Pour 'Renaissance', l'objectif était de traduire visuellement le thème de la renaissance personnelle et spirituelle. Nous avons opté pour un tournage en extérieur pour symboliser le retour aux sources. Le défi principal était la logistique dans des zones reculées. Le résultat est un clip authentique qui a cumulé plus de 100 000 vues en un mois, renforçant l'image d'Hervé Nanfang comme un artiste profondément connecté à ses racines."
    },
    {
        id: 2,
        title: "Cross-Currents",
        year: 2023,
        cover_image: "https://images.pexels.com/photos/1423600/pexels-photo-1423600.jpeg?auto=compress&cs=tinysrgb&w=600&h=600&fit=crop",
        type: 'album',
        artists: ["The Douala Collective"],
        description: "L'album qui redéfinit l'Afro-Jazz. 'Cross-Currents' est une exploration audacieuse des rythmes Makossa et Bikutsi à travers le langage harmonique du jazz moderne. Un dialogue musical captivant.",
        credits: {
            producer: "Hervé Nanfang",
            engineer: "David 'Davy' K.",
            director: "N/A"
        },
        media: {
            video_url: null,
            audio_url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3"
        },
        duration: "45:30",
        tags: ["afro-jazz", "album", "instrumental"],
        license: "A Laiz Prod / Sacem",
        downloadable_assets: ["livret_album_cross_currents.pdf"],
        case_study: "La production de 'Cross-Currents' visait à capturer l'énergie live du Douala Collective tout en offrant une qualité sonore de studio. Nous avons utilisé des techniques d'enregistrement 'live-in-studio', avec tous les musiciens jouant ensemble. L'album a été salué par la critique internationale, recevant une nomination aux 'Victoires du Jazz' en France, et a permis au groupe de se produire dans plusieurs festivals européens majeurs."
    }
  ] as const,
   publicCreations: [
    {
        id: 101,
        prompt: "Une piste de jazz entraînante pour une soirée cocktail",
        url: "https://cdn.pixabay.com/download/audio/2022/01/24/audio_99b35b659c.mp3",
        date: "2024-07-10T10:00:00Z",
        userName: "JazzFan33",
        likes: 15
    },
    {
        id: 102,
        prompt: "Beat Lo-fi pour se concentrer et travailler",
        url: "https://cdn.pixabay.com/download/audio/2024/05/29/audio_b4b3b3a2ce.mp3",
        date: "2024-07-09T15:30:00Z",
        userName: "StudyGirl",
        likes: 28
    },
    {
        id: 103,
        prompt: "Hymne gospel puissant avec des chœurs et un piano",
        url: "https://cdn.pixabay.com/download/audio/2022/11/17/audio_3138fd9f49.mp3",
        date: "2024-07-10T11:00:00Z",
        userName: "PraiseBeats",
        likes: 8
    }
  ] as const,
  livePageContent: {
    headline: "Des Performances Live Qui Marquent les Esprits",
    intro: "L'énergie brute, l'émotion palpable, la virtuosité à l'état pur. A Laiz Prod conçoit et produit des expériences live sur mesure, du concert intimiste en club de jazz à la grande scène de festival. Nos artistes transforment chaque événement en un moment inoubliable.",
    videos: [
      { title: "Live au Jazz Café - The Douala Collective", youtubeId: '3a-20-9444k', description: "Capture de l'énergie brute et de l'improvisation virtuose du collectif en condition live." },
      { title: "Festival des Voix Sacrées - Les Étoiles du Gospel", youtubeId: 't3532s_i5Ng', description: "Un moment de communion et de ferveur, démontrant la puissance vocale de notre chorale." },
      { title: "Hervé Nanfang - 'Renaissance' en session acoustique", youtubeId: '8_4Vt9yo-s8', description: "Une version intimiste et puissante, mettant en valeur le talent de pianiste et de chanteur d'Hervé Nanfang." }
    ],
    bookingIntro: "Prêt à offrir une expérience musicale d'exception à votre public ? Remplissez ce formulaire pour discuter de votre projet, qu'il s'agisse d'un événement privé, d'un festival, d'une programmation de salle ou d'une collaboration artistique."
  }
};
