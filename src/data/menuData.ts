import { BRAND_ASSETS, SITE_CONFIG } from './siteConfig';

export type MenuCategoryId = 'all' | 'al-carbon' | 'menu-posts' | 'salsas-toppings' | 'drinks-extras';

export interface MenuEntry {
  id: string;
  category: Exclude<MenuCategoryId, 'all'>;
  nameOriginal: string;
  subtitleEn: string;
  subtitleEs: string;
  descriptionEn: string;
  descriptionEs: string;
  priceDisplayEn: string;
  priceDisplayEs: string;
  sourceNoteEn: string;
  sourceNoteEs: string;
  verifyUrl: string;
  image: string;
  imageAltEn: string;
  imageAltEs: string;
}

export interface MenuCategoryTab {
  id: MenuCategoryId;
  labelEn: string;
  labelEs: string;
}

export const MENU_CATEGORIES: MenuCategoryTab[] = [
  { id: 'all', labelEn: 'All Sections', labelEs: 'Todas las Secciones' },
  { id: 'al-carbon', labelEn: '100% Al Carbón', labelEs: '100% Al Carbón' },
  { id: 'menu-posts', labelEn: 'Official Menu Posts', labelEs: 'Publicaciones del Menú' },
  { id: 'salsas-toppings', labelEn: 'Salsas & Toppings', labelEs: 'Salsas y Complementos' },
  { id: 'drinks-extras', labelEn: 'Ask at the Truck', labelEs: 'Pregunta en el Truck' },
];

/**
 * IMPORTANT DATA INTEGRITY NOTE:
 * Instagram actively blocks automated access to @tacoselprimo_01 and posts DeU0U_5M5gF / Dd0gf7KAb85.
 * In strict accordance with brand integrity, NO dishes, ingredients, portions, or prices are invented here.
 * Each entry points customers directly to the verified official source and provides a clean slot
 * ready to be replaced with exact verified items & prices copied from those two Instagram menu posts.
 */
export const MENU_ENTRIES: MenuEntry[] = [
  {
    id: 'official-post-1',
    category: 'menu-posts',
    nameOriginal: 'Menú Oficial — Post DeU0U_5M5gF',
    subtitleEn: 'Full Carousel on Instagram',
    subtitleEs: 'Carrusel Completo en Instagram',
    descriptionEn:
      'View the complete original carousel directly on Instagram for exact item names, meat choices, descriptions, and current pricing.',
    descriptionEs:
      'Ve el carrusel original completo directamente en Instagram para conocer los nombres exactos, opciones de carne, descripciones y precios vigentes.',
    priceDisplayEn: 'See post for prices',
    priceDisplayEs: 'Ver publicación',
    sourceNoteEn: 'Supplied official post · @tacoselprimo_01',
    sourceNoteEs: 'Publicación oficial · @tacoselprimo_01',
    verifyUrl: SITE_CONFIG.suppliedMenuPosts[0].url,
    image: BRAND_ASSETS.streetTacos,
    imageAltEn: 'Supporting brand photo of authentic charcoal-grilled street tacos served with fresh toppings and salsas',
    imageAltEs: 'Fotografía visual de apoyo de tacos callejeros al carbón con ingredientes frescos y salsas',
  },
  {
    id: 'official-post-2',
    category: 'menu-posts',
    nameOriginal: 'Menú Oficial — Post Dd0gf7KAb85',
    subtitleEn: 'Menu & Specials Carousel',
    subtitleEs: 'Carrusel de Menú y Especialidades',
    descriptionEn:
      'Open every slide of the second supplied Instagram post to inspect verified dishes, combinations, portions, and weekend service notes.',
    descriptionEs:
      'Abre cada diapositiva de la segunda publicación para revisar los platillos verificados, combinaciones, porciones y notas del servicio de fin de semana.',
    priceDisplayEn: 'See post for prices',
    priceDisplayEs: 'Ver publicación',
    sourceNoteEn: 'Supplied official post · @tacoselprimo_01',
    sourceNoteEs: 'Publicación oficial · @tacoselprimo_01',
    verifyUrl: SITE_CONFIG.suppliedMenuPosts[1].url,
    image: BRAND_ASSETS.charcoalGrill,
    imageAltEn: 'Supporting brand photo of seasoned meat grilling over glowing hardwood charcoal',
    imageAltEs: 'Fotografía visual de apoyo de carne sazonada asándose sobre carbón encendido',
  },
  {
    id: 'carbon-tacos',
    category: 'al-carbon',
    nameOriginal: 'Tacos 100% Al Carbón',
    subtitleEn: 'Signature Charcoal-Grilled Lineup',
    subtitleEs: 'Especialidad de la Parrilla al Carbón',
    descriptionEn:
      'Our core identity — authentic street food grilled over real charcoal fire. Confirm tonight’s exact meat selections and taco styles via our official Instagram menu post or at the window.',
    descriptionEs:
      'Nuestra identidad principal: auténtica comida callejera asada sobre carbón real. Confirma las opciones exactas de carne y estilos de taco en nuestra publicación oficial o en la ventanilla.',
    priceDisplayEn: 'Ask for current price',
    priceDisplayEs: 'Pregunta el precio actual',
    sourceNoteEn: 'Verified tagline · 100% Al Carbón',
    sourceNoteEs: 'Eslogan verificado · 100% Al Carbón',
    verifyUrl: SITE_CONFIG.social.instagram,
    image: BRAND_ASSETS.heroTacos,
    imageAltEn: 'Supporting brand photo of sizzling street tacos al carbón on warm corn tortillas',
    imageAltEs: 'Fotografía visual de apoyo de tacos callejeros al carbón en tortillas de maíz calientes',
  },
  {
    id: 'grill-prep',
    category: 'al-carbon',
    nameOriginal: 'Cortes y Combinaciones del Día',
    subtitleEn: 'Fresh Off the Fire',
    subtitleEs: 'Recién Salidos del Fuego',
    descriptionEn:
      'Specific cuts, plates, and combo availability are published directly by Tacos El Primo on Instagram. Check the latest posts and Stories before heading out.',
    descriptionEs:
      'Los cortes específicos, platos y combos disponibles se publican directamente por Tacos El Primo en Instagram. Revisa las últimas publicaciones e Historias antes de salir.',
    priceDisplayEn: 'Ask for current price',
    priceDisplayEs: 'Pregunta el precio actual',
    sourceNoteEn: 'Confirm availability on Instagram',
    sourceNoteEs: 'Confirma disponibilidad en Instagram',
    verifyUrl: SITE_CONFIG.social.instagram,
    image: BRAND_ASSETS.tacoPrepHands,
    imageAltEn: 'Supporting brand photo of fresh lime being squeezed over street tacos prepared counter-side',
    imageAltEs: 'Fotografía visual de apoyo de limón fresco exprimido sobre tacos recién preparados',
  },
  {
    id: 'salsas-bar',
    category: 'salsas-toppings',
    nameOriginal: 'Salsas y Guarniciones',
    subtitleEn: 'Heat, Lime, Onion & Cilantro',
    subtitleEs: 'Salsas, Limón, Cebolla y Cilantro',
    descriptionEn:
      'Exact sauce varieties and topping options are confirmed at the food truck window. Stop by Friday through Sunday nights to customize your plate.',
    descriptionEs:
      'Las variedades exactas de salsa y complementos se confirman en la ventanilla del food truck. Visítanos de viernes a domingo por la noche para armar tu orden.',
    priceDisplayEn: 'Ask at the truck',
    priceDisplayEs: 'Pregunta en el truck',
    sourceNoteEn: 'Supporting visual only',
    sourceNoteEs: 'Imagen visual de apoyo',
    verifyUrl: SITE_CONFIG.social.instagram,
    image: BRAND_ASSETS.freshIngredients,
    imageAltEn: 'Supporting brand photo of fresh tomatoes, tomatillos, chiles, cilantro, limes, onion, and stone molcajete',
    imageAltEs: 'Fotografía visual de apoyo de tomates asados, tomatillos, chiles, cilantro, limones, cebolla y molcajete',
  },
  {
    id: 'weekend-drinks-specials',
    category: 'drinks-extras',
    nameOriginal: 'Bebidas y Especiales del Fin de Semana',
    subtitleEn: 'Check Latest Post or Story',
    subtitleEs: 'Consulta la Última Publicación',
    descriptionEn:
      'Current drink offerings, extras, and weekend-only specials are announced directly on @tacoselprimo_01 Instagram and TikTok — never assumed or guessed here.',
    descriptionEs:
      'Las bebidas disponibles, extras y especiales de fin de semana se anuncian directamente en Instagram y TikTok de @tacoselprimo_01.',
    priceDisplayEn: 'Ask for current price',
    priceDisplayEs: 'Pregunta el precio actual',
    sourceNoteEn: 'Verify live on @tacoselprimo_01',
    sourceNoteEs: 'Verifica en @tacoselprimo_01',
    verifyUrl: SITE_CONFIG.social.tiktok,
    image: BRAND_ASSETS.foodTruckNight,
    imageAltEn: 'Supporting brand photo of a late-night Mexican taco truck open for evening service',
    imageAltEs: 'Fotografía visual de apoyo de un food truck mexicano en servicio nocturno',
  },
];
