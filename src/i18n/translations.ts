export const es = {
  nav: { home: 'Inicio', phones: 'Celulares', accessories: 'Accesorios', about: 'Nosotros', contact: 'Contacto', openMenu: 'Abrir menú', closeMenu: 'Cerrar menú', mainMenu: 'Menú principal' },
  settings: {
    language: 'Idioma', fontSize: 'Letra', color: 'Color',
    fontOptions: { small: 'Pequeña', medium: 'Mediana', normal: 'Normal', large: 'Grande', xlarge: 'Extra grande' },
    themeOptions: { blue: 'Azul', green: 'Verde', purple: 'Morado' },
    fontTitle: 'Tamaño de letra', colorTitle: 'Combinación de colores', languageTitle: 'Idioma',
  },
  banner: { eyebrow: 'TECNOLOGÍA PARA TODOS', title1: 'Tu próximo celular', title2: 'está aquí.', text: 'Descubre celulares y accesorios para mantenerte conectado con lo que más importa.', cta: 'Ver celulares', tag: 'Conectados con el mundo' },
  home: {
    whyEyebrow: '¿POR QUÉ ELEGIRNOS?', whyTitle: 'Una mejor forma de conectarte', whyText: 'Queremos ayudarte a encontrar el equipo adecuado para tus necesidades.',
    benefits: [
      { title: 'Compra confiable', text: 'Información clara para elegir tu próximo equipo.' },
      { title: 'Atención cercana', text: 'Te orientamos durante tu experiencia de compra.' },
      { title: 'Te ayudamos', text: 'Resolvemos tus dudas sobre equipos y accesorios.' },
    ],
    galleryEyebrow: 'GALERÍA', galleryTitle: 'Conoce nuestro mundo', aboutLink: 'Sobre nosotros',
    ctaEyebrow: 'ENCUENTRA TU EQUIPO', ctaTitle: 'La tecnología que buscas, más cerca.', ctaButton: 'Explorar celulares',
  },
  gallery: {
    featuresTitle: 'Características', open: 'Ver detalles de', close: 'Cerrar', prev: 'Anterior', next: 'Siguiente',
    photos: [
      { title: 'Diseño moderno', detail: 'Equipos con acabados actuales.', features: ['Pantallas amplias y brillantes', 'Cuerpos delgados y livianos', 'Variedad de colores'] },
      { title: 'Tecnología móvil', detail: 'Funciones para el día a día.', features: ['Cámaras de alta resolución', 'Batería para todo el día', 'Conectividad 4G/5G'] },
      { title: 'Accesorios', detail: 'Complementos para tus dispositivos.', features: ['Fundas y protectores', 'Cargadores rápidos', 'Audífonos inalámbricos'] },
    ],
  },
  catalog: {
    loading: 'Cargando datos desde la API...', error: 'No fue posible cargar los productos. Comprueba tu conexión a Internet.', retry: 'Reintentar',
    search: 'Buscar por nombre o marca', sortBy: 'Ordenar por', sortDefault: 'Predeterminado', sortPriceAsc: 'Precio: menor a mayor', sortPriceDesc: 'Precio: mayor a menor', sortRating: 'Mejor valorados',
    noResults: 'No se encontraron productos con esa búsqueda.', count: 'productos', newItem: 'Nuevo',
    apiNote: 'Los productos de esta sección se obtienen desde DummyJSON mediante una API externa. Los precios son referenciales.',
    phonesEyebrow: 'CATÁLOGO', phonesTitle: 'Celulares', phonesText: 'Explora algunos modelos disponibles en nuestro catálogo de demostración.',
    accEyebrow: 'COMPLEMENTOS', accTitle: 'Accesorios', accText: 'Encuentra complementos para aprovechar mejor tus dispositivos.',
  },
  about: {
    eyebrow: 'QUIÉNES SOMOS', title: 'Sobre Cellular World', subtitle: 'Conectados con el mundo.', heading: 'Tecnología al alcance de todos',
    p1: 'Cellular World es una propuesta de tienda dedicada a la promoción de celulares y accesorios. Nuestro objetivo es presentar información organizada para que cada persona pueda conocer distintas opciones tecnológicas.',
    p2: 'Este sitio forma parte de un proyecto académico y su contenido puede adaptarse a los datos reales del emprendimiento.',
    highlight: 'Conectividad', highlightSub: 'Equipos · Accesorios · Atención', galleryTitle: 'Galería de productos', mapTitle: 'Nuestra ubicación',
    mapAlt: 'Mapa con la ubicación de la tienda', mapOpen: 'Abrir en Google Maps',
  },
  contact: {
    eyebrow: 'ESTAMOS PARA AYUDARTE', title: 'Contáctanos', text: 'Déjanos tu consulta y podremos orientarte.', infoTitle: 'Información de contacto',
    location: 'Ubicación', phone: 'Teléfono', email: 'Correo', formTitle: 'Envíanos un mensaje',
    name: 'Nombre completo', namePh: 'Escribe tu nombre', emailLabel: 'Correo electrónico', emailPh: 'correo@ejemplo.com',
    topic: '¿Sobre qué deseas consultar?', topics: ['Información de celulares', 'Accesorios', 'Precios y disponibilidad', 'Otro'],
    message: 'Mensaje', messagePh: 'Escribe tu consulta...', submit: 'Enviar consulta',
    errName: 'Escribe tu nombre (mínimo 3 caracteres).', errEmail: 'Escribe un correo válido.', errMessage: 'El mensaje debe tener al menos 10 caracteres.',
    success: '¡Gracias! Tu consulta fue registrada y aparece en la lista de abajo.',
    listTitle: 'Consultas registradas', listEmpty: 'Todavía no hay consultas registradas.', remove: 'Eliminar', clear: 'Vaciar lista',
  },
  footer: { tagline: 'Conectados con el mundo. Encuentra tecnología para cada momento.', links: 'Enlaces', contact: 'Contacto', rights: 'Proyecto académico INF460.' },
}

export type Dictionary = typeof es

export const en: Dictionary = {
  nav: { home: 'Home', phones: 'Phones', accessories: 'Accessories', about: 'About us', contact: 'Contact', openMenu: 'Open menu', closeMenu: 'Close menu', mainMenu: 'Main menu' },
  settings: {
    language: 'Language', fontSize: 'Font', color: 'Color',
    fontOptions: { small: 'Small', medium: 'Medium', normal: 'Normal', large: 'Large', xlarge: 'Extra large' },
    themeOptions: { blue: 'Blue', green: 'Green', purple: 'Purple' },
    fontTitle: 'Font size', colorTitle: 'Color scheme', languageTitle: 'Language',
  },
  banner: { eyebrow: 'TECHNOLOGY FOR EVERYONE', title1: 'Your next phone', title2: 'is right here.', text: 'Discover phones and accessories to stay connected to what matters most.', cta: 'See phones', tag: 'Connected to the world' },
  home: {
    whyEyebrow: 'WHY CHOOSE US?', whyTitle: 'A better way to connect', whyText: 'We want to help you find the right device for your needs.',
    benefits: [
      { title: 'Reliable shopping', text: 'Clear information to choose your next device.' },
      { title: 'Close support', text: 'We guide you throughout your buying experience.' },
      { title: 'We help you', text: 'We answer your questions about devices and accessories.' },
    ],
    galleryEyebrow: 'GALLERY', galleryTitle: 'Discover our world', aboutLink: 'About us',
    ctaEyebrow: 'FIND YOUR DEVICE', ctaTitle: 'The technology you want, closer to you.', ctaButton: 'Explore phones',
  },
  gallery: {
    featuresTitle: 'Features', open: 'View details of', close: 'Close', prev: 'Previous', next: 'Next',
    photos: [
      { title: 'Modern design', detail: 'Devices with current finishes.', features: ['Large, bright screens', 'Thin, lightweight bodies', 'Wide range of colors'] },
      { title: 'Mobile technology', detail: 'Features for everyday life.', features: ['High-resolution cameras', 'All-day battery', '4G/5G connectivity'] },
      { title: 'Accessories', detail: 'Add-ons for your devices.', features: ['Cases and protectors', 'Fast chargers', 'Wireless earbuds'] },
    ],
  },
  catalog: {
    loading: 'Loading data from the API...', error: 'Products could not be loaded. Check your Internet connection.', retry: 'Retry',
    search: 'Search by name or brand', sortBy: 'Sort by', sortDefault: 'Default', sortPriceAsc: 'Price: low to high', sortPriceDesc: 'Price: high to low', sortRating: 'Top rated',
    noResults: 'No products match your search.', count: 'products', newItem: 'New',
    apiNote: 'Products in this section come from DummyJSON through an external API. Prices are for reference only.',
    phonesEyebrow: 'CATALOG', phonesTitle: 'Phones', phonesText: 'Explore some models available in our demo catalog.',
    accEyebrow: 'ADD-ONS', accTitle: 'Accessories', accText: 'Find add-ons to get the most out of your devices.',
  },
  about: {
    eyebrow: 'WHO WE ARE', title: 'About Cellular World', subtitle: 'Connected to the world.', heading: 'Technology within everyone’s reach',
    p1: 'Cellular World is a store concept dedicated to promoting phones and accessories. Our goal is to present organized information so everyone can discover different technology options.',
    p2: 'This site is part of an academic project and its content can be adapted to the real business data.',
    highlight: 'Connectivity', highlightSub: 'Devices · Accessories · Service', galleryTitle: 'Product gallery', mapTitle: 'Our location',
    mapAlt: 'Map with the store location', mapOpen: 'Open in Google Maps',
  },
  contact: {
    eyebrow: 'WE ARE HERE TO HELP', title: 'Contact us', text: 'Leave us your question and we will guide you.', infoTitle: 'Contact information',
    location: 'Location', phone: 'Phone', email: 'Email', formTitle: 'Send us a message',
    name: 'Full name', namePh: 'Type your name', emailLabel: 'Email address', emailPh: 'email@example.com',
    topic: 'What would you like to ask about?', topics: ['Phone information', 'Accessories', 'Prices and availability', 'Other'],
    message: 'Message', messagePh: 'Write your question...', submit: 'Send inquiry',
    errName: 'Enter your name (at least 3 characters).', errEmail: 'Enter a valid email.', errMessage: 'The message must have at least 10 characters.',
    success: 'Thank you! Your inquiry was recorded and appears in the list below.',
    listTitle: 'Recorded inquiries', listEmpty: 'There are no recorded inquiries yet.', remove: 'Delete', clear: 'Clear list',
  },
  footer: { tagline: 'Connected to the world. Find technology for every moment.', links: 'Links', contact: 'Contact', rights: 'INF460 academic project.' },
}

export const dictionaries = { es, en }
