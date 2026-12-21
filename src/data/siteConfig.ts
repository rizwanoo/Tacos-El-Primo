export type PageId = 'home' | 'menu' | 'our-food' | 'location';
export type Lang = 'en' | 'es';

export interface OperatingDay {
  id: string;
  dayEn: string;
  dayEs: string;
  hours: string;
  isOpen: boolean;
  noteEn?: string;
  noteEs?: string;
}

export interface InstagramMenuPost {
  id: string;
  code: string;
  url: string;
  labelEn: string;
  labelEs: string;
  descriptionEn: string;
  descriptionEs: string;
  previewImage: string;
  altEn: string;
  altEs: string;
}

export const BRAND_ASSETS = {
  logoOriginal: '/assets/images/tacos-el-primo/brand/tacos-el-primo-logo.jpg',
  heroTacos: '/src/assets/images/hero_tacos_carbon_1797850368645.jpg',
  charcoalGrill: '/src/assets/images/charcoal_grill_flames_1797850370766.jpg',
  streetTacos: '/src/assets/images/street_tacos_closeup_1797850369854.jpg',
  foodTruckNight: '/src/assets/images/food_truck_night_1797850371462.jpg',
  freshIngredients: '/src/assets/images/fresh_salsa_ingredients_1797850371012.jpg',
  tacoPrepHands: '/src/assets/images/taco_preparation_hands_1797850372360.jpg',
} as const;

export const SITE_CONFIG = {
  brandName: 'TACOS EL PRIMO',
  handle: '@tacoselprimo_01',
  category: {
    en: 'Food Truck',
    es: 'Food Truck',
  },
  tagline: '100% AL CARBON',
  social: {
    instagram: 'https://www.instagram.com/tacoselprimo_01/',
    tiktok: 'https://www.tiktok.com/@tacoselprimo_01',
  },
  instagramStats: {
    posts: '49',
    followers: '~2,883',
    following: '~733',
  },
  // Editable live location config — update `currentAddress` only when confirmed for a specific night
  liveLocation: {
    mode: 'story' as 'story' | 'confirmed',
    currentAddress: '',
    headlineEn: 'Check Story for Location.',
    headlineEs: 'Revisa la historia para la ubicación.',
    updatedNoteEn: 'Live location updates are shared directly on Instagram Stories (@tacoselprimo_01).',
    updatedNoteEs: 'La ubicación en vivo se comparte directamente en Historias de Instagram (@tacoselprimo_01).',
  },
  // Official operating schedule — exact verified times only
  operatingSchedule: [
    {
      id: 'friday',
      dayEn: 'Friday',
      dayEs: 'Viernes',
      hours: '6:30 PM – 3:00 AM',
      isOpen: true,
      noteEn: 'Late-night service',
      noteEs: 'Servicio nocturno',
    },
    {
      id: 'saturday',
      dayEn: 'Saturday',
      dayEs: 'Sábado',
      hours: '6:30 PM – 3:00 AM',
      isOpen: true,
      noteEn: 'Late-night service',
      noteEs: 'Servicio nocturno',
    },
    {
      id: 'sunday',
      dayEn: 'Sunday',
      dayEs: 'Domingo',
      hours: '6:30 PM – 12:00 AM',
      isOpen: true,
      noteEn: 'Until midnight',
      noteEs: 'Hasta medianoche',
    },
  ] as OperatingDay[],
  // Supplied official Instagram posts containing original menu & food photography
  suppliedMenuPosts: [
    {
      id: 'post-1',
      code: 'DeU0U_5M5gF',
      url: 'https://www.instagram.com/p/DeU0U_5M5gF/',
      labelEn: 'Official Menu Post 01',
      labelEs: 'Publicación de Menú 01',
      descriptionEn: 'Open this Instagram post directly to view every original slide, dish photo, and current price posted by Tacos El Primo.',
      descriptionEs: 'Abre esta publicación de Instagram directamente para ver cada diapositiva original, foto de platillo y precio vigente publicado por Tacos El Primo.',
      previewImage: BRAND_ASSETS.streetTacos,
      altEn: 'Visual representation of freshly prepared street tacos al carbón served with salsa and lime (supporting brand photography)',
      altEs: 'Representación visual de tacos callejeros al carbón servidos con salsa y limón (fotografía visual de apoyo)',
    },
    {
      id: 'post-2',
      code: 'Dd0gf7KAb85',
      url: 'https://www.instagram.com/p/Dd0gf7KAb85/',
      labelEn: 'Official Menu Post 02',
      labelEs: 'Publicación de Menú 02',
      descriptionEn: 'Inspect all carousel slides on Instagram for full menu lineup details, combinations, and verified weekend updates.',
      descriptionEs: 'Revisa todas las diapositivas del carrusel en Instagram para conocer los detalles completos del menú, combinaciones y novedades del fin de semana.',
      previewImage: BRAND_ASSETS.charcoalGrill,
      altEn: 'Visual representation of charcoal-grilled meat over glowing embers (supporting brand photography)',
      altEs: 'Representación visual de carne asada al carbón sobre brasas encendidas (fotografía visual de apoyo)',
    },
  ] as InstagramMenuPost[],
};

export const PAGE_META: Record<PageId, { title: string; description: string }> = {
  home: {
    title: 'Tacos El Primo | 100% Al Carbón — Mexican Street Food Truck',
    description:
      'Discover Tacos El Primo (@tacoselprimo_01) — authentic Mexican street food grilled 100% al carbón. Friday & Saturday 6:30 PM – 3:00 AM, Sunday 6:30 PM – 12:00 AM. Check Story for Location.',
  },
  menu: {
    title: 'Complete Menu | Tacos El Primo — 100% Al Carbón',
    description:
      'Explore the Tacos El Primo menu experience, browse official Instagram menu posts, and confirm current dishes and prices before pulling up to the truck.',
  },
  'our-food': {
    title: 'Our Food & Food Truck Experience | Tacos El Primo',
    description:
      'Step inside the Tacos El Primo 100% Al Carbón food-truck experience — real fire, charcoal grilling craft, fresh salsas, and the iconic El Primo mascot.',
  },
  location: {
    title: 'Location, Hours & Contact | Tacos El Primo',
    description:
      'Check where Tacos El Primo is serving tonight via Instagram Stories (@tacoselprimo_01). Open Friday & Saturday 6:30 PM – 3:00 AM and Sunday 6:30 PM – 12:00 AM.',
  },
};
