import type { Lang } from './siteConfig';

export const TRANSLATIONS: Record<Lang, {
  nav: {
    home: string;
    menu: string;
    menuFull: string;
    menuPosts: string;
    menuSalsas: string;
    ourFood: string;
    location: string;
    contact: string;
    cta: string;
  };
  common: {
    supportingVisualNote: string;
    checkStory: string;
    followIg: string;
    followTikTok: string;
    viewMenu: string;
    findTruck: string;
    posts: string;
    followers: string;
    following: string;
    openWindow: string;
  };
  home: {
    heroEyebrow: string;
    heroLine1: string;
    heroLine2: string;
    heroLine3: string;
    heroSubtitle: string;
    heroCtaPrimary: string;
    heroCtaSecondary: string;
    introEyebrow: string;
    introHeadline: string;
    introBody: string;
    introCta: string;
    carbonEyebrow: string;
    carbonHeadline: string;
    carbonBody: string;
    carbonCta: string;
    menuSectionEyebrow: string;
    menuSectionHeadline: string;
    menuSectionBody: string;
    menuSectionCta: string;
    truckEyebrow: string;
    truckHeadline: string;
    truckBody: string;
    truckCta: string;
    hoursEyebrow: string;
    hoursHeadline: string;
    hoursNote: string;
    locationBannerEyebrow: string;
    locationBannerHeadline: string;
    locationBannerBody: string;
    locationBannerCta: string;
    socialEyebrow: string;
    socialHeadline: string;
    socialBody: string;
  };
  menu: {
    heroEyebrow: string;
    heroHeadline: string;
    heroSubtitle: string;
    transparencyTitle: string;
    transparencyBody: string;
    postsEyebrow: string;
    postsHeadline: string;
    postsOpenBtn: string;
    searchPlaceholder: string;
    emptyState: string;
    clearSearch: string;
    closingHeadline: string;
    closingCta: string;
  };
  ourFood: {
    heroEyebrow: string;
    heroHeadline: string;
    heroSubtitle: string;
    fireEyebrow: string;
    fireHeadline: string;
    fireBody: string;
    firePoint1Title: string;
    firePoint1Body: string;
    firePoint2Title: string;
    firePoint2Body: string;
    firePoint3Title: string;
    firePoint3Body: string;
    galleryEyebrow: string;
    galleryHeadline: string;
    truckEyebrow: string;
    truckHeadline: string;
    truckBody: string;
    mascotEyebrow: string;
    mascotHeadline: string;
    mascotBody: string;
    mascotCta1: string;
    mascotCta2: string;
  };
  location: {
    heroEyebrow: string;
    heroHeadline: string;
    heroSubtitle: string;
    liveEyebrow: string;
    liveHeadline: string;
    liveBody: string;
    liveCta: string;
    liveNotice: string;
    hoursEyebrow: string;
    hoursHeadline: string;
    hoursOtherDaysTitle: string;
    hoursOtherDaysBody: string;
    hoursCta: string;
    contactEyebrow: string;
    contactHeadline: string;
    contactBody: string;
    noDirectContactNote: string;
    igCardTitle: string;
    igCardAction: string;
    tiktokCardTitle: string;
    tiktokCardAction: string;
    formEyebrow: string;
    formHeadline: string;
    formSubtitle: string;
    fullName: string;
    emailOpt: string;
    phoneOpt: string;
    enquiryType: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitBtn: string;
    submittingBtn: string;
    privacyNote: string;
    enquiryTypes: string[];
  };
  footer: {
    tagline: string;
    quickLinks: string;
    hoursTitle: string;
    connectTitle: string;
    locationReminder: string;
    rights: string;
  };
}> = {
  en: {
    nav: {
      home: 'HOME',
      menu: 'MENU',
      menuFull: 'Full Menu Guide',
      menuPosts: 'Official Menu Posts',
      menuSalsas: 'Salsas & Toppings',
      ourFood: 'OUR FOOD',
      location: 'LOCATION & HOURS',
      contact: 'CONTACT',
      cta: 'VIEW THE MENU',
    },
    common: {
      supportingVisualNote: 'Supporting visual photography — confirm exact dishes on @tacoselprimo_01',
      checkStory: 'Check Today’s Location',
      followIg: 'Follow on Instagram',
      followTikTok: 'Watch on TikTok',
      viewMenu: 'Explore the Full Menu',
      findTruck: 'Find El Primo Tonight',
      posts: 'Posts',
      followers: 'Followers',
      following: 'Following',
      openWindow: 'Weekend Schedule',
    },
    home: {
      heroEyebrow: 'Food Truck · @tacoselprimo_01',
      heroLine1: 'REAL STREET FOOD.',
      heroLine2: 'REAL FIRE.',
      heroLine3: '100% AL CARBON.',
      heroSubtitle:
        'Authentic street-food flavours, charcoal-grilled goodness, and the Tacos El Primo food-truck experience.',
      heroCtaPrimary: 'EXPLORE OUR MENU',
      heroCtaSecondary: 'FIND THE FOOD TRUCK',
      introEyebrow: 'Welcome to the Flame',
      introHeadline: 'YOUR STREET-FOOD CRAVING STARTS HERE.',
      introBody:
        'Discover Tacos El Primo — a food-truck experience bringing you authentic flavours and 100% al carbón goodness every Friday, Saturday, and Sunday night.',
      introCta: 'SEE WHAT’S ON THE MENU',
      carbonEyebrow: 'The Signature Method',
      carbonHeadline: '100% AL CARBON. 100% EL PRIMO.',
      carbonBody:
        'No shortcuts and no imitation heat. Real charcoal fire shapes the late-night street-food energy that brings crowds back to the truck window weekend after weekend.',
      carbonCta: 'DISCOVER TACOS EL PRIMO',
      menuSectionEyebrow: 'Menu & Official Posts',
      menuSectionHeadline: 'GET YOUR TACO FIX.',
      menuSectionBody:
        'Browse our official Instagram menu posts directly for exact item names, carousel slides, and verified prices before you pull up.',
      menuSectionCta: 'EXPLORE THE FULL MENU',
      truckEyebrow: 'Late-Night Atmosphere',
      truckHeadline: 'FOLLOW THE FLAME. FIND THE FLAVOR.',
      truckBody:
        'Built for Friday and Saturday nights running until 3:00 AM, plus Sunday nights until midnight. Pull up, check the window, and enjoy straight-from-the-grill street food.',
      truckCta: 'CHECK WHERE WE’RE SERVING',
      hoursEyebrow: 'Weekend Hours',
      hoursHeadline: 'PULL UP THIS WEEKEND.',
      hoursNote: 'Other days are not listed on the regular schedule. Check Instagram Stories before heading out.',
      locationBannerEyebrow: 'Live Food-Truck Location',
      locationBannerHeadline: 'CHECK STORY FOR LOCATION.',
      locationBannerBody:
        'Because our food truck can move, we post today’s confirmed spot directly to our Instagram Story at @tacoselprimo_01.',
      locationBannerCta: 'CHECK TODAY’S LOCATION',
      socialEyebrow: 'Official Channels',
      socialHeadline: 'STAY LOCKED IN WITH @TACOSELPRIMO_01.',
      socialBody:
        'Real-time location drops, menu carousels, and fire-grilled reels straight from the truck.',
    },
    menu: {
      heroEyebrow: 'Official Digital Menu Guide',
      heroHeadline: 'THE TACOS EL PRIMO MENU.',
      heroSubtitle:
        'Find your next favorite. Explore our official Instagram menu carousels and category guide — with zero invented dishes or guessed prices.',
      transparencyTitle: 'Verified Menu Integrity',
      transparencyBody:
        'Automated tools cannot log into Instagram to extract every carousel slide from posts DeU0U_5M5gF and Dd0gf7KAb85. Rather than guessing items or prices, we link you straight to both official posts below and mark unconfirmed pricing as “Ask for current price.”',
      postsEyebrow: 'Supplied Official Instagram Posts',
      postsHeadline: 'INSPECT BOTH ORIGINAL MENU POSTS.',
      postsOpenBtn: 'Open Carousel on Instagram',
      searchPlaceholder: 'Search menu sections or terms...',
      emptyState: 'No sections match your search. Try clearing the filter.',
      clearSearch: 'Reset Filters',
      closingHeadline: 'READY FOR 100% AL CARBON?',
      closingCta: 'CHECK WHERE WE’RE SERVING TONIGHT',
    },
    ourFood: {
      heroEyebrow: 'Our Food & Food Truck Experience',
      heroHeadline: '100% AL CARBON.',
      heroSubtitle:
        'Charcoal smoke, late-night energy, and authentic street-food craftsmanship served straight from the Tacos El Primo truck.',
      fireEyebrow: 'Over Real Charcoal',
      fireHeadline: 'FIRE, SMOKE, AND STREET-FOOD SOUL.',
      fireBody:
        'Every weekend starts with glowing coals and an open food-truck window. Below is a visual look into the 100% al carbón atmosphere — paired with direct links to real posts from @tacoselprimo_01.',
      firePoint1Title: 'Real Charcoal Heat',
      firePoint1Body: '100% al carbón grilling builds bold smoky depth you can smell before you even reach the line.',
      firePoint2Title: 'Prepared Right at the Truck',
      firePoint2Body: 'No permanent storefront or indoor dining room — just genuine mobile street-food service.',
      firePoint3Title: 'Late-Night Weekend Service',
      firePoint3Body: 'Friday and Saturday until 3:00 AM, and Sunday until midnight.',
      galleryEyebrow: 'Visual Atmosphere',
      galleryHeadline: 'FOLLOW THE FLAVOR.',
      truckEyebrow: 'On the Move',
      truckHeadline: 'A TRUE FOOD-TRUCK EXPERIENCE.',
      truckBody:
        'The Tacos El Primo truck is all about pulling up where the crowd is hungry. Locations are announced on Instagram Stories before service so you always know where to meet the flame.',
      mascotEyebrow: 'Original Brand Identity',
      mascotHeadline: 'THE ORIGINAL EL PRIMO MASCOT.',
      mascotBody:
        'Recognizable at a glance — the original El Primo circular emblem features our green-hatted cartoon mascot holding a taco above bold orange El Primo script. Preserved faithfully across every touchpoint.',
      mascotCta1: 'DISCOVER TACOS EL PRIMO',
      mascotCta2: 'CHECK WHERE WE’RE SERVING TONIGHT',
    },
    location: {
      heroEyebrow: 'Location, Hours & Contact',
      heroHeadline: 'WHERE’S EL PRIMO TONIGHT?',
      heroSubtitle:
        'Friday & Saturday until 3:00 AM. Sunday until midnight. Always confirm tonight’s spot on our Instagram Story.',
      liveEyebrow: 'Dynamic Food-Truck Location',
      liveHeadline: 'CHECK STORY FOR LOCATION.',
      liveBody:
        'Our food-truck location is shared through our Instagram Stories. Check our latest update before heading out.',
      liveCta: 'CHECK TODAY’S LOCATION',
      liveNotice:
        'We do not display a fixed street address or map pin so you never drive to an outdated location.',
      hoursEyebrow: 'Official Operating Schedule',
      hoursHeadline: 'PULL UP THIS WEEKEND.',
      hoursOtherDaysTitle: 'Monday – Thursday',
      hoursOtherDaysBody: 'Not listed on the official weekend schedule. Check Instagram Stories for any updates.',
      hoursCta: 'FRIDAY & SATURDAY UNTIL 3 AM',
      contactEyebrow: 'Official Social Channels',
      contactHeadline: 'REACH OUT TO EL PRIMO.',
      contactBody:
        'Connect directly through our official social profiles or send a general message using the enquiry form below.',
      noDirectContactNote:
        'No public phone number, email address, or permanent street address is published. For the fastest weekend updates, message or check @tacoselprimo_01 on Instagram.',
      igCardTitle: 'Instagram Direct & Stories',
      igCardAction: 'Open @tacoselprimo_01',
      tiktokCardTitle: 'Official TikTok',
      tiktokCardAction: 'Visit @tacoselprimo_01',
      formEyebrow: 'General Enquiry Form',
      formHeadline: 'SEND EL PRIMO A MESSAGE.',
      formSubtitle:
        'Use this form for general questions or event enquiries. This form does not take food orders or confirm table reservations.',
      fullName: 'Full Name',
      emailOpt: 'Contact Email (Optional)',
      phoneOpt: 'Phone Number (Optional)',
      enquiryType: 'Enquiry Type',
      messageLabel: 'Message',
      messagePlaceholder: 'Ask about weekend service, upcoming appearances, or general questions...',
      submitBtn: 'SEND EL PRIMO A MESSAGE',
      submittingBtn: 'Sending message...',
      privacyNote: 'Protected with validation, rate limiting, and spam filtering.',
      enquiryTypes: [
        'General Question',
        'Event / Catering Enquiry',
        'Location & Hours',
        'Feedback',
        'Collaboration',
      ],
    },
    footer: {
      tagline: 'Real street food. Real fire. 100% al carbón.',
      quickLinks: 'Explore',
      hoursTitle: 'Weekend Hours',
      connectTitle: 'Follow & Locate',
      locationReminder: 'Check Instagram Story (@tacoselprimo_01) for live location before visiting.',
      rights: 'All rights reserved.',
    },
  },
  es: {
    nav: {
      home: 'INICIO',
      menu: 'MENÚ',
      menuFull: 'Guía del Menú',
      menuPosts: 'Publicaciones del Menú',
      menuSalsas: 'Salsas y Complementos',
      ourFood: 'NUESTRA COMIDA',
      location: 'UBICACIÓN Y HORARIO',
      contact: 'CONTACTO',
      cta: 'VER EL MENÚ',
    },
    common: {
      supportingVisualNote: 'Fotografía visual de apoyo — confirma los platillos exactos en @tacoselprimo_01',
      checkStory: 'Ver Ubicación de Hoy',
      followIg: 'Seguir en Instagram',
      followTikTok: 'Ver en TikTok',
      viewMenu: 'Explorar el Menú Completo',
      findTruck: 'Encuentra a El Primo Hoy',
      posts: 'Publicaciones',
      followers: 'Seguidores',
      following: 'Siguiendo',
      openWindow: 'Horario de Fin de Semana',
    },
    home: {
      heroEyebrow: 'Food Truck · @tacoselprimo_01',
      heroLine1: 'SABOR CALLEJERO REAL.',
      heroLine2: 'FUEGO REAL.',
      heroLine3: '100% AL CARBON.',
      heroSubtitle:
        'Auténticos sabores callejeros, carne asada al carbón y la experiencia única del food truck Tacos El Primo.',
      heroCtaPrimary: 'EXPLORAR EL MENÚ',
      heroCtaSecondary: 'ENCUENTRA EL FOOD TRUCK',
      introEyebrow: 'Bienvenido al Fuego',
      introHeadline: 'TU ANTOJO CALLEJERO EMPIEZA AQUÍ.',
      introBody:
        'Descubre Tacos El Primo — un food truck que te trae sabor auténtico y cocina 100% al carbón cada viernes, sábado y domingo por la noche.',
      introCta: 'VER LO QUE HAY EN EL MENÚ',
      carbonEyebrow: 'Nuestro Sello',
      carbonHeadline: '100% AL CARBON. 100% EL PRIMO.',
      carbonBody:
        'Sin atajos ni sabores artificiales. El fuego de carbón real define la energía nocturna que reúne a la gente frente a la ventanilla cada fin de semana.',
      carbonCta: 'DESCUBRE TACOS EL PRIMO',
      menuSectionEyebrow: 'Menú y Publicaciones Oficiales',
      menuSectionHeadline: 'MATA EL ANTOJO.',
      menuSectionBody:
        'Consulta directamente nuestras publicaciones oficiales de menú en Instagram para ver los platillos exactos, diapositivas y precios vigentes antes de visitarnos.',
      menuSectionCta: 'EXPLORAR EL MENÚ COMPLETO',
      truckEyebrow: 'Ambiente Nocturno',
      truckHeadline: 'SIGUE EL FUEGO. ENCUENTRA EL SABOR.',
      truckBody:
        'Listos para viernes y sábado hasta las 3:00 AM, y domingo hasta medianoche. Llega al truck y disfruta comida callejera recién salida de las brasas.',
      truckCta: 'VER DÓNDE ESTAMOS HOY',
      hoursEyebrow: 'Horario de Fin de Semana',
      hoursHeadline: 'LÁNZA ESTE FIN DE SEMANA.',
      hoursNote: 'Los demás días no figuran en el horario regular. Revisa Historias de Instagram antes de salir.',
      locationBannerEyebrow: 'Ubicación en Vivo',
      locationBannerHeadline: 'REVISA LA HISTORIA PARA LA UBICACIÓN.',
      locationBannerBody:
        'Como nuestro food truck puede cambiar de punto, compartimos la ubicación confirmada de hoy en nuestras Historias de Instagram @tacoselprimo_01.',
      locationBannerCta: 'VER UBICACIÓN DE HOY',
      socialEyebrow: 'Canales Oficiales',
      socialHeadline: 'CONÉCTATE CON @TACOSELPRIMO_01.',
      socialBody:
        'Ubicaciones en vivo, carruseles del menú y videos al carbón directo desde el food truck.',
    },
    menu: {
      heroEyebrow: 'Guía Digital del Menú',
      heroHeadline: 'EL MENÚ DE TACOS EL PRIMO.',
      heroSubtitle:
        'Encuentra tu próximo favorito. Explora nuestras publicaciones oficiales en Instagram y nuestra guía por categorías — sin inventar platillos ni precios.',
      transparencyTitle: 'Integridad del Menú Verificado',
      transparencyBody:
        'Las herramientas automáticas no pueden iniciar sesión en Instagram para extraer cada diapositiva de DeU0U_5M5gF y Dd0gf7KAb85. En lugar de adivinar platillos o precios, te enlazamos directo a ambas publicaciones oficiales y marcamos los precios no confirmados como “Pregunta el precio actual”.',
      postsEyebrow: 'Publicaciones Oficiales de Instagram',
      postsHeadline: 'REVISA AMBAS PUBLICACIONES DEL MENÚ.',
      postsOpenBtn: 'Abrir Carrusel en Instagram',
      searchPlaceholder: 'Buscar secciones o términos...',
      emptyState: 'Ninguna sección coincide con tu búsqueda. Prueba limpiar el filtro.',
      clearSearch: 'Restablecer Filtros',
      closingHeadline: '¿LISTO PARA 100% AL CARBON?',
      closingCta: 'VER DÓNDE ESTAMOS HOY',
    },
    ourFood: {
      heroEyebrow: 'Nuestra Comida y Experiencia',
      heroHeadline: '100% AL CARBON.',
      heroSubtitle:
        'Humo de carbón, energía nocturna y auténtica cocina callejera servida directamente desde el truck Tacos El Primo.',
      fireEyebrow: 'Sobre Carbón Real',
      fireHeadline: 'FUEGO, HUMO Y ALMA CALLEJERA.',
      fireBody:
        'Cada fin de semana comienza con brasas encendidas y la ventanilla abierta. Aquí tienes un vistazo visual al ambiente 100% al carbón junto a enlaces directos a @tacoselprimo_01.',
      firePoint1Title: 'Fuego de Carbón Real',
      firePoint1Body: 'La cocción 100% al carbón aporta un aroma ahumado inconfundible desde que llegas a la fila.',
      firePoint2Title: 'Hecho en el Food Truck',
      firePoint2Body: 'Sin local fijo ni comedor interior — pura experiencia auténtica de comida callejera sobre ruedas.',
      firePoint3Title: 'Servicio Nocturno de Fin de Semana',
      firePoint3Body: 'Viernes y sábado hasta las 3:00 AM, y domingo hasta medianoche.',
      galleryEyebrow: 'Ambiente Visual',
      galleryHeadline: 'SIGUE EL SABOR.',
      truckEyebrow: 'En Movimiento',
      truckHeadline: 'UNA EXPERIENCIA AUTÉNTICA DE FOOD TRUCK.',
      truckBody:
        'El truck de Tacos El Primo va adonde está el antojo. Anunciamos nuestra ubicación en Historias de Instagram antes del servicio para que siempre nos encuentres.',
      mascotEyebrow: 'Identidad de Marca Original',
      mascotHeadline: 'LA MASCOTA ORIGINAL DE EL PRIMO.',
      mascotBody:
        'Inconfundible a primera vista: el emblema circular original presenta a nuestra mascota con gorra verde sosteniendo un taco sobre la tipografía naranja El Primo.',
      mascotCta1: 'DESCUBRE TACOS EL PRIMO',
      mascotCta2: 'VER DÓNDE ESTAMOS HOY',
    },
    location: {
      heroEyebrow: 'Ubicación, Horario y Contacto',
      heroHeadline: '¿DÓNDE ESTÁ EL PRIMO HOY?',
      heroSubtitle:
        'Viernes y sábado hasta las 3:00 AM. Domingo hasta medianoche. Confirma siempre el punto de hoy en nuestra Historia de Instagram.',
      liveEyebrow: 'Ubicación Dinámica del Food Truck',
      liveHeadline: 'REVISA LA HISTORIA PARA LA UBICACIÓN.',
      liveBody:
        'La ubicación de nuestro food truck se comparte mediante nuestras Historias de Instagram. Revisa la última actualización antes de salir.',
      liveCta: 'VER UBICACIÓN DE HOY',
      liveNotice:
        'No mostramos una dirección fija ni pin en el mapa para que nunca conduzcas a un punto desactualizado.',
      hoursEyebrow: 'Horario Oficial',
      hoursHeadline: 'LÁNZA ESTE FIN DE SEMANA.',
      hoursOtherDaysTitle: 'Lunes – Jueves',
      hoursOtherDaysBody: 'No aparecen en el horario oficial de fin de semana. Revisa Historias de Instagram para novedades.',
      hoursCta: 'VIERNES Y SÁBADO HASTA LAS 3 AM',
      contactEyebrow: 'Canales Oficiales',
      contactHeadline: 'ESCRÍBELE A EL PRIMO.',
      contactBody:
        'Conéctate directamente por nuestras redes oficiales o envía una consulta general mediante el formulario.',
      noDirectContactNote:
        'No publicamos teléfono, correo ni dirección permanente. Para actualizaciones rápidas de fin de semana, revisa o escríbenos en @tacoselprimo_01 por Instagram.',
      igCardTitle: 'Instagram Direct e Historias',
      igCardAction: 'Abrir @tacoselprimo_01',
      tiktokCardTitle: 'TikTok Oficial',
      tiktokCardAction: 'Visitar @tacoselprimo_01',
      formEyebrow: 'Formulario de Consulta General',
      formHeadline: 'ENVÍALE UN MENSAJE A EL PRIMO.',
      formSubtitle:
        'Usa este formulario para dudas generales o eventos. No recibe pedidos pagados ni confirma reservaciones.',
      fullName: 'Nombre Completo',
      emailOpt: 'Correo Electrónico (Opcional)',
      phoneOpt: 'Teléfono (Opcional)',
      enquiryType: 'Tipo de Consulta',
      messageLabel: 'Mensaje',
      messagePlaceholder: 'Pregunta sobre servicio de fin de semana, eventos o dudas generales...',
      submitBtn: 'ENVIAR MENSAJE A EL PRIMO',
      submittingBtn: 'Enviando mensaje...',
      privacyNote: 'Protegido con validación, límite de envíos y filtro antispam.',
      enquiryTypes: [
        'Pregunta General',
        'Evento / Catering',
        'Ubicación y Horario',
        'Comentarios',
        'Colaboración',
      ],
    },
    footer: {
      tagline: 'Sabor callejero real. Fuego real. 100% al carbón.',
      quickLinks: 'Explorar',
      hoursTitle: 'Horario de Fin de Semana',
      connectTitle: 'Síguenos y Encuéntranos',
      locationReminder: 'Revisa la Historia de Instagram (@tacoselprimo_01) para la ubicación en vivo antes de visitarnos.',
      rights: 'Todos los derechos reservados.',
    },
  },
};
