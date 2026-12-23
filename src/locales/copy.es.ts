import type { ChromeCopy } from './types'

const es: ChromeCopy = {
  nav: {
    categories: 'Categorías',
    products: 'Productos',
    guides: 'Guías',
    promises: 'Compromisos',
  },
  hero: {
    kicker: 'Desde el corazón de la Laponia finlandesa',
    badge: '',
    title: 'Regale un trozo del',
    titleAccent: 'Ártico',
    lead: 'Elija un país y verá solo los regalos que se envían allí. Cada uno lo vende y lo envía una tienda finlandesa o nórdica.',
    ctaExplore: 'Ver regalos',
    ctaGuide: 'Guía de regalos',
  },
  categories: {
    h2: 'Tres formas de regalar Laponia',
    sub: 'Ya sea una taza de marca, una kuksa tallada a mano o un safari de auroras boreales, tenemos el regalo ártico perfecto',
    items: [
      {
        name: 'Productos #LaplandVibes',
        tag: 'Marca propia',
        description: 'Tazas, camisetas, sudaderas e impresiones en lienzo con nuestros diseños árticos característicos. Impresión bajo demanda y envío mundial en cuanto abra la tienda.',
      },
      {
        name: 'Artesanía',
        tag: 'Hecho a mano',
        description: 'Cuchillos puukko forjados a mano, copas kuksa talladas, joyería sami duodji y mermeladas de bayas silvestres, directo de los artesanos de Laponia.',
      },
      {
        name: 'Experiencias y tarjetas de regalo',
        tag: 'Ideas de regalo',
        description: 'Safaris de auroras boreales, paseos en trineo de renos, noches en cabañas acogedoras y nuestras Lapland Trip Boxes seleccionadas, regale un momento ártico inolvidable.',
      },
    ],
  },
  valueProp: {
    h2: 'Encárguelos en vacaciones. Encuéntrelos en casa.',
    sub: 'Olvídese de meter recuerdos frágiles en la maleta. Así funcionará LaplandGifts cuando abra la tienda: compre durante su viaje y nosotros nos encargamos del resto.',
    steps: [
      { title: 'Explore en vacaciones', description: '¿Le encantó un cuchillo puukko? ¿Una kuksa para su madre? Encárguelo mientras viaja, no necesita cargar con nada.' },
      { title: 'Enviamos desde Laponia', description: 'Sus regalos se embalan con cuidado y se envían directamente desde artesanos finlandeses y nuestros socios de impresión en la UE.' },
      { title: 'Le esperan en casa', description: 'Vuelva a casa y sus tesoros de Laponia ya están en la puerta. Sin estrés de equipaje, sin recuerdos rotos.' },
    ],
  },
  productGrid: {
    h2: 'Próximamente',
    sub: 'Nuestra primera colección se está seleccionando entre los mejores artesanos de Laponia. El boletín le avisa cuando llega algo nuevo.',
    priceTbd: 'Precio por confirmar',
    notifyMe: 'Avísenme',
    notifyAria: (name) => `Avíseme cuando ${name} esté disponible`,
    products: [
      { name: 'Taza Aurora', category: 'merch' },
      { name: 'Taza Reno', category: 'merch' },
      { name: 'Camiseta Aurora', category: 'merch' },
      { name: 'Sudadera Ártica', category: 'merch' },
      { name: 'Póster de Laponia', category: 'merch' },
      { name: 'Gorro de lana', category: 'merch' },
      { name: 'Cuchillo Puukko', category: 'artisan' },
      { name: 'Copa Kuksa', category: 'artisan' },
      { name: 'Pulsera sami', category: 'artisan' },
      { name: 'Set de mermelada de bayas', category: 'artisan' },
      { name: 'Portavelas de asta', category: 'artisan' },
      { name: 'Manta de lana', category: 'artisan' },
    ],
    catMerch: 'producto de marca',
    catArtisan: 'artesanía',
  },
  giftGuide: {
    h2: '¿Para qué ocasión?',
    sub: 'Ideas para cada ocasión, con fotos y precios.',
    suggested: 'Regalos sugeridos',
    occasions: [
      {
        name: 'Navidad',
        description: 'Nada dice Navidad como un regalo desde la tierra de Papá Noel. Elija entre nuestras selecciones navideñas cuidadosamente preparadas.',
        suggestions: ['Cesta de regalo "Lapland Luxury"', 'Manta de lana de Laponia', 'Set de mermelada de mora ártica', 'Zapatillas de fieltro'],
      },
      {
        name: 'Boda',
        description: 'Celebre el amor con piezas artesanales atemporales que la pareja atesorará durante años.',
        suggestions: ['Colgante con motivo de aurora', 'Copa de kuksa de madera (par)', 'Cartera de cuero de reno', 'Cesta de corteza de abedul'],
      },
      {
        name: 'Cumpleaños',
        description: 'Sorprenda a alguien especial con un regalo único que no encontrará en una tienda corriente.',
        suggestions: ['Pulsera sami duodji', 'Cuchillo puukko', 'Cesta de regalo "Arctic Taste"', 'Portavelas de asta de reno'],
      },
      {
        name: 'Empresa',
        description: 'Impresione a clientes y socios con regalos árticos de calidad que destacan entre los regalos corporativos habituales.',
        suggestions: ['Cuchillo puukko (grabado)', 'Cesta de regalo "Lapland Luxury"', 'Copa de kuksa de madera', 'Colgante con motivo de aurora'],
      },
    ],
  },
  guides: {
    kicker: 'Guías gratuitas',
    h2: 'Dos guías gratuitas de Laponia',
    sub: 'Deje su correo y reciba las dos enseguida.',
    guides: [
      {
        title: 'El oficio secreto',
        subtitle: 'Una guía para conocer la auténtica artesanía de Laponia',
        description: 'Cómo reconocer un cuchillo puukko y una taza kuksa hechos a mano, y qué significa el duodji sami.',
        topics: ['Cuchillos puukko', 'Tazas kuksa', 'Duodji sami', 'Bayas silvestres', 'Reglas del comprador'],
        pages: 9,
      },
      {
        title: '7 días de magia en Laponia',
        subtitle: 'Un plan día a día para su semana',
        description: 'Una semana de Rovaniemi a Inari y vuelta, con presupuesto y lista de equipaje.',
        topics: ['Itinerario de 7 días', 'Planificador de presupuesto', 'Lista de equipaje', 'Guía estacional', 'Consejos locales'],
        pages: 13,
      },
    ],
    pagesPdf: (pages) => `${pages} páginas, PDF`,
    cta: 'Introduzca su correo para recibir ambas guías gratis',
  },
  newsletter: {
    kicker: 'Reciba ambas guías gratis',
    h2: 'Introduzca su correo para descargarlas',
    body: 'Obtiene acceso inmediato a ambas guías árticas. En las cartas comparto hallazgos de boutiques y los artesanos detrás de ellos.',
    placeholder: 'su@correo.com',
    submit: 'Recibir ambas guías',
    submitting: 'Enviando…',
    successHeading: '¡Sus guías están listas!',
    successFootnote: 'Bienvenido/a a la familia ártica. ¡Revise también su bandeja de entrada!',
    btnSecret: 'El oficio secreto',
    btnSeven: '7 días de magia',
    errorMsg: 'Algo salió mal. Por favor, inténtelo de nuevo.',
    spamNote: 'Sin spam, nunca. Cancele la suscripción cuando quiera.',
  },
  shipping: {
    h2: 'Nuestros compromisos',
    sub: 'Lo que puede esperar cuando abra la tienda LaplandGifts',
    items: [
      { title: 'Directo desde Laponia', description: 'Cada producto se envía desde Finlandia o desde nuestros socios de impresión en la UE. Sin intermediarios, sin almacenes misteriosos.' },
      { title: 'Garantía de autenticidad', description: 'Los productos artesanales vienen con certificado de origen. La artesanía sami se obtiene solo a través de vendedores autorizados.' },
      { title: 'Embalaje listo para regalar', description: 'Cada pedido se envuelve con cuidado en embalaje reciclable inspirado en la naturaleza ártica. Añada un mensaje personal en el pago.' },
      { title: 'Apoyamos a los artesanos', description: 'Una parte de la venta de cada producto artesanal vuelve directamente al artesano y a su comunidad.' },
    ],
  },
  faq: {
    kicker: 'Bueno saberlo',
    h2: 'Preguntas sobre los regalos de Laponia',
    sub: 'Qué merece la pena comprar y qué puede llevarse a casa.',
    items: [
      {
        q: '¿Cuáles son los recuerdos auténticos para comprar en Laponia?',
        a: 'Los recuerdos más genuinos de Laponia están hechos por manos locales: un puukko (cuchillo de cinturón tradicional finlandés), una kuksa (taza tallada de un nudo de abedul), artículos de cuero de reno, textiles de lana y alimentos silvestres como mermelada de mora ártica, confitura de arándano rojo y productos de savia de abedul. La artesanía sami duodji, joyería de plata, trabajos en asta y bandas tejidas, es la más valorada. Busque el nombre del artesano o un certificado de origen.',
      },
      {
        q: '¿Puedo comprar artesanía sami de forma ética y qué es la marca Sámi Duodji?',
        a: 'Sí. Duodji es la palabra sami para la artesanía tradicional, y la marca redonda «Sámi Duodji» es un sello de autenticidad que se concede a las piezas hechas por artesanos samis con métodos y materiales tradicionales. Elegir una pieza con ese sello, o comprar directamente a un artesano sami con nombre propio o a un vendedor autorizado, deja el dinero en la comunidad y mantiene el trabajo auténtico en lugar de una imitación de fábrica. LaplandGifts no vende ninguna artesanía sami. Preferimos indicarle un vendedor duodji antes que venderle una copia.',
      },
      {
        q: '¿Las tiendas de Laponia envían regalos al extranjero?',
        a: 'Algunas sí y otras no. Cada ficha indica a qué países envía la tienda. Con la comida las normas son más estrictas. Por ejemplo, la carne seca de reno no se puede enviar al Reino Unido, a Estados Unidos ni a Japón.',
      },
      {
        q: '¿Qué llevarse a casa desde Rovaniemi?',
        a: 'Rovaniemi está en el círculo polar ártico y es la puerta de entrada a la Laponia finlandesa, así que es un buen lugar para comprar. Las opciones populares son una kuksa, un cuchillo puukko, accesorios de cuero de reno, calcetines y gorros de lana, artículos de los Moomin y de Papá Noel, y alimentos árticos como mermelada de mora ártica, salmiakki (regaliz salado) y sirope de savia de abedul. Para algo con procedencia, elija una pieza firmada por su autor en lugar de un recuerdo genérico de «Laponia».',
      },
      {
        q: '¿Es legal llevarse productos de reno y de asta?',
        a: 'El reno (Rangifer tarandus) no es una especie en peligro ni figura en CITES, por lo que los artículos de asta caída de forma natural o de subproductos, asta, cuero y lana, suelen estar permitidos como recuerdos personales dentro de la UE y hacia la mayoría de los países. Las normas varían según el destino, sobre todo con materiales animales sin tratar, así que consulte las normas de aduanas e importación de su país antes de viajar. En caso de duda, el cuero tratado, la lana y los artículos de madera son los más seguros de llevar.',
      },
      {
        q: '¿Con cuánta antelación debo pedir regalos de Navidad desde Laponia?',
        a: 'Para envíos al extranjero, haga el pedido como muy tarde en noviembre. La fecha límite exacta está en la web de la tienda.',
      },
    ],
  },
  related: {
    kicker: 'Adónde ir ahora',
    h2: 'Planifique el resto de su viaje a Laponia',
    sub: 'Parte de la red LaplandVibes, siga explorando con nuestros sitios hermanos.',
    items: [
      { label: 'Navidad en Laponia y Papá Noel', blurb: 'Pueblo de Papá Noel, escapadas navideñas y consejos de temporada.', href: 'https://laplandchristmas.com/santa-village/' },
      { label: 'Productos hechos en Laponia', blurb: 'Una tienda más amplia de productos de Laponia y diseño ártico.', href: 'https://laplandstore.fi' },
      { label: 'Planifique su viaje a Laponia', blurb: 'Destinos, estaciones y consejos prácticos para la Laponia finlandesa.', href: 'https://laplandvisit.com/itineraries/' },
    ],
  },
  footer: {
    pillars: [
      { name: 'Categorías', href: '/#categories' },
      { name: 'Productos destacados', href: '/#products' },
      { name: 'Guía de regalos', href: '/#gift-guide' },
      { name: 'Guías gratuitas', href: '/#guides' },
      { name: 'LaplandStays', href: 'https://laplandstays.com' },
      { name: 'LaplandActivities', href: 'https://laplandactivities.fi' },
    ],
    editorialNote: 'Mantenido de forma independiente por LaPeso Oy (ID de empresa 3309136-7) · última revisión en mayo de 2026 · colaboramos directamente con artesanos y tiendas seleccionados, con total transparencia en cada página de producto.',
    extraLegalUnsub: 'Cancelar suscripción',
  },
  notFound: {
    h1: 'Página no encontrada',
    body: 'Esta página no existe. Quizá las auroras boreales se la llevaron a otra parte.',
    back: 'Volver al inicio',
  },
  unsubscribe: {
    title: 'Cancelar suscripción',
    h1: 'Cancelar suscripción',
    body: 'Introduzca su dirección de correo electrónico para darse de baja de nuestro boletín.',
    successH1: 'Suscripción cancelada',
    successBody: 'Ya no recibirá más correos nuestros. Lamentamos que se vaya.',
    submit: 'Cancelar suscripción',
    submitting: 'Cancelando…',
    backHome: 'Volver al inicio',
    errorMsg: 'Algo salió mal. Inténtelo de nuevo o escriba a info@laplandvibes.com',
  },
  legal: {
    backHome: 'Volver al inicio',
  },
}

// ---------- PT-BR (Português brasileiro, tratamento "você") ----------

export default es
