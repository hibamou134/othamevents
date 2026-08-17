import logoImg from './assets/images/othamevents_logo_1786750551009.jpg';
import heroImg from './assets/images/hero_grand_hall_table_1786764217391.jpg';
import heroBanquetImg from './assets/images/hero_crystal_banquet_1786750559453.jpg';
import aboutCateringImg from './assets/images/about_catering_classy_1786897492211.jpg';
import weddingImg from './assets/images/wedding_classy_clean_1786897506354.jpg';
import anniversaryImg from './assets/images/anniversary_cake_plates_1786763837625.jpg';
import babyShowerImg from './assets/images/babyshower_clean_1786766475400.jpg';
import naissanceImg from './assets/images/naissance_moroccan_sweets_1786897528383.jpg';

export interface EventService {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  tag: string;
  details: string[];
}

export interface HighlightItem {
  id: string;
  title: string;
  description: string;
  iconName: 'cloche' | 'decor' | 'flower' | 'users' | 'map-pin';
}

export const BUSINESS_INFO = {
  name: 'Othamevents Traiteur',
  tagline: 'Créateurs de Moments Inoubliables',
  phone: '+212 6 61 55 55 08',
  phoneDisplay: '+212 6 61 55 55 08',
  phoneClean: '+212661555508',
  phoneTel: 'tel:+212661555508',
  whatsappUrl: 'https://wa.me/212661555508?text=Bonjour%20Othamevents%20Traiteur%2C%20je%20souhaite%20prendre%20rendez-vous%20pour%20mon%20%C3%A9v%C3%A9nement.',
  instagramHandle: '@othamevent_traiteur',
  instagramUrl: 'https://www.instagram.com/othamevent_traiteur/',
  serviceArea: 'Maroc',
  servicesList: [
    'Mariages',
    'Anniversaires',
    'Baby Showers',
    'Buffets de Naissance'
  ]
};

export const openWhatsAppAppointment = (serviceName?: string) => {
  const msg = serviceName 
    ? `Bonjour Othamevents Traiteur, je souhaite prendre rendez-vous pour organiser mon événement (${serviceName}).`
    : `Bonjour Othamevents Traiteur, je souhaite prendre rendez-vous pour échanger sur l'organisation de mon événement.`;
  const url = `https://wa.me/212661555508?text=${encodeURIComponent(msg)}`;
  window.open(url, '_blank');
};

export const openInstagramDirect = () => {
  window.open('https://www.instagram.com/othamevent_traiteur/', '_blank');
};

// Generated high-resolution luxury event images
export const IMAGES = {
  logo: logoImg,
  hero: heroImg,
  heroBanquet: heroBanquetImg,
  aboutCatering: aboutCateringImg,
  services: {
    mariages: weddingImg,
    anniversaires: anniversaryImg,
    babyShowers: babyShowerImg,
    buffetsNaissance: naissanceImg
  }
};

export const HIGHLIGHTS: HighlightItem[] = [
  {
    id: 'hl-1',
    title: 'TRAITEUR D’EXCEPTION',
    description: 'Des saveurs raffinées pour des événements uniques.',
    iconName: 'cloche'
  },
  {
    id: 'hl-2',
    title: 'DÉCORATION ÉLÉGANTE',
    description: 'Une mise en scène soignée qui sublime vos moments.',
    iconName: 'decor'
  },
  {
    id: 'hl-3',
    title: 'ÉVÉNEMENTS SUR MESURE',
    description: 'Chaque détail pensé selon vos envies et votre style.',
    iconName: 'users'
  },
  {
    id: 'hl-4',
    title: 'SERVICE AU MAROC',
    description: 'Nous nous déplaçons partout au Maroc pour vous servir.',
    iconName: 'map-pin'
  }
];

export const EVENTS_SERVICES: EventService[] = [
  {
    id: 'mariages',
    number: '01',
    title: 'MARIAGES',
    subtitle: 'La célébration d’une union inoubliable',
    description: 'Tables de cristal, lustres dorés et gastronomie marocaine & internationale d’excellence pour le plus beau jour de votre vie.',
    image: IMAGES.services.mariages,
    tag: 'Prestige & Tradition',
    details: [
      'Dîners de gala, buffets gastronomiques et art de la table en cristal',
      'Décoration florale soignée et service de maîtres d’hôtel d’élite'
    ]
  },
  {
    id: 'anniversaires',
    number: '02',
    title: 'ANNIVERSAIRES',
    subtitle: 'Des réceptions privées à votre image',
    description: 'Gâteaux haute couture sur mesure, somptueux plateaux de douceurs et buffets salés raffinés dans une ambiance tamisée.',
    image: IMAGES.services.anniversaires,
    tag: 'Élégance & Convivialité',
    details: [
      'Tables de desserts de prestige et pièces pâtissières artisanales',
      'Cocktails raffinés, pièces apéritives chaudes & froides'
    ]
  },
  {
    id: 'baby-showers',
    number: '03',
    title: 'BABY SHOWERS',
    subtitle: 'Une douce célébration à venir',
    description: 'Atmosphère délicate aux nuances pastel et dorées, douceurs artisanales et mise en scène féerique pour accueillir votre futur trésor.',
    image: IMAGES.services.babyShowers,
    tag: 'Douceur & Raffinement',
    details: [
      'Buffets sucrés thématiques et créations pâtissières personnalisées',
      'Présentoirs dorés, cristal et scénographie délicate sur mesure'
    ]
  },
  {
    id: 'buffets-naissance',
    number: '04',
    title: 'BUFFETS DE NAISSANCE',
    subtitle: 'Honorer les premières heures avec prestige',
    description: 'Buffets de bienvenue d’apparat aux plateaux ouvragés, gâteaux marocains fins et saveurs parfumées d’eau de fleur d’oranger.',
    image: IMAGES.services.buffetsNaissance,
    tag: 'Prestige & Partage',
    details: [
      'Plateaux d’argent et de cristal garnis de douceurs traditionnelles marocaines',
      'Mise en place intégrale sur le lieu de réception partout au Maroc'
    ]
  }
];
