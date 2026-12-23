import type { ChromeCopy } from './types'

const nl: ChromeCopy = {
  nav: {
    categories: 'Categorieën',
    products: 'Producten',
    guides: 'Gidsen',
    promises: 'Beloften',
  },
  hero: {
    kicker: 'Vanuit het hart van Fins Lapland',
    badge: '',
    title: 'Geef een stukje',
    titleAccent: 'Arctis',
    lead: 'Kies een land en u ziet alleen cadeaus die daar worden bezorgd. Elk cadeau wordt verkocht en verstuurd door een Finse of Noordse winkel.',
    ctaExplore: 'Bekijk cadeaus',
    ctaGuide: 'Cadeaugids',
  },
  categories: {
    h2: 'Drie manieren om Lapland cadeau te doen',
    sub: 'Of het nu een mok met logo is, een handgesneden kuksa of een noorderlicht-safari, wij hebben het perfecte arctische cadeau',
    items: [
      {
        name: '#LaplandVibes Artikelen',
        tag: 'Eigen merk',
        description: 'Mokken, t-shirts, hoodies en canvasprints met onze kenmerkende arctische ontwerpen. Print-on-demand en wereldwijde verzending zodra de winkel opent.',
      },
      {
        name: 'Ambachtelijk werk',
        tag: 'Handgemaakt',
        description: 'Handgesmede puukko-messen, gesneden kuksa-bekers, Sami duodji-sieraden en wilde-bessenjam, rechtstreeks van Laplandse ambachtslieden.',
      },
      {
        name: 'Ervaringen en cadeaubonnen',
        tag: 'Cadeau-ideeën',
        description: 'Noorderlicht-safari\'s, rendierslederitten, gezellige hutten en onze samengestelde Lapland Trip Boxes, geef een onvergetelijk arctisch moment cadeau.',
      },
    ],
  },
  valueProp: {
    h2: 'Bestel op vakantie. Vind ze thuis.',
    sub: 'Geen broze souvenirs meer die in de koffer moeten. Zo werkt LaplandGifts zodra de winkel opent: shop tijdens uw reis, wij regelen de rest.',
    steps: [
      { title: 'Snuffel op vakantie', description: 'Een puukko gevonden waar u verliefd op bent? Een kuksa voor moeder? Bestel tijdens het verkennen, u hoeft niets mee te dragen.' },
      { title: 'Wij verzenden uit Lapland', description: 'Uw cadeaus worden zorgvuldig ingepakt en rechtstreeks verzonden door Finse ambachtslieden en onze EU-printpartners.' },
      { title: 'Wachten thuis op u', description: 'U landt thuis en uw Laplandse schatten staan al voor de deur. Geen bagagestress, geen kapotte souvenirs.' },
    ],
  },
  productGrid: {
    h2: 'Binnenkort beschikbaar',
    sub: 'Onze eerste collectie wordt samengesteld bij de beste ambachtslieden van Lapland. De nieuwsbrief vertelt wanneer er iets nieuws is.',
    priceTbd: 'Prijs volgt',
    notifyMe: 'Houd mij op de hoogte',
    notifyAria: (name) => `Laat het mij weten zodra ${name} beschikbaar is`,
    products: [
      { name: 'Noorderlicht-mok', category: 'merch' },
      { name: 'Rendier-mok', category: 'merch' },
      { name: 'Noorderlicht t-shirt', category: 'merch' },
      { name: 'Arctische hoodie', category: 'merch' },
      { name: 'Lapland-poster', category: 'merch' },
      { name: 'Wollen muts', category: 'merch' },
      { name: 'Puukko-mes', category: 'artisan' },
      { name: 'Kuksa-beker', category: 'artisan' },
      { name: 'Sami-armband', category: 'artisan' },
      { name: 'Bessenjam-set', category: 'artisan' },
      { name: 'Kandelaar van gewei', category: 'artisan' },
      { name: 'Wollen deken', category: 'artisan' },
    ],
    catMerch: 'merchandise',
    catArtisan: 'ambacht',
  },
  giftGuide: {
    h2: 'Voor welke gelegenheid?',
    sub: 'Ideeën voor elke gelegenheid, met foto’s en prijzen.',
    suggested: 'Voorgestelde cadeaus',
    occasions: [
      {
        name: 'Kerst',
        description: "Niets voelt zo als Kerstmis als een cadeau uit het thuisland van de Kerstman. Kies uit onze zorgvuldig samengestelde feestselecties.",
        suggestions: ['Cadeaumand "Lapland Luxury"', 'Wollen deken uit Lapland', 'Set kruipbraamjam', 'Vilten pantoffels'],
      },
      {
        name: 'Bruiloft',
        description: 'Vier de liefde met tijdloze, handgemaakte stukken die het paar jarenlang zal koesteren.',
        suggestions: ['Noorderlicht-hanger', 'Houten kuksa-beker (paar)', 'Portemonnee van rendierleer', 'Mandje van berkenbast'],
      },
      {
        name: 'Verjaardag',
        description: 'Verras iemand met een uniek cadeau dat u nooit in een gewone winkel vindt.',
        suggestions: ['Sami duodji-armband', 'Puukko-mes', 'Cadeaumand "Arctic Taste"', 'Kandelaar van rendiergewei'],
      },
      {
        name: 'Zakelijk',
        description: 'Maak indruk op klanten en partners met arctische premium-cadeaus die opvallen tussen de gebruikelijke zakelijke geschenken.',
        suggestions: ['Puukko-mes (gegraveerd)', 'Cadeaumand "Lapland Luxury"', 'Houten kuksa-beker', 'Noorderlicht-hanger'],
      },
    ],
  },
  guides: {
    kicker: 'Gratis gidsen',
    h2: 'Twee gratis Laplandgidsen',
    sub: 'Laat uw e-mailadres achter en u krijgt ze meteen allebei.',
    guides: [
      {
        title: 'Het geheime ambacht',
        subtitle: 'Een gids over echt ambacht uit Lapland',
        description: 'Zo herkent u een handgemaakt puukko-mes en een kuksa en leest u wat Samisch duodji betekent.',
        topics: ['Puukko-messen', 'Kuksa-bekers', 'Samisch duodji', 'Wilde bessen', 'Kopersregels'],
        pages: 9,
      },
      {
        title: '7 dagen Lapland-magie',
        subtitle: 'Een dag-tot-dagplanning voor uw week',
        description: 'Een week van Rovaniemi naar Inari en terug, met budget en paklijst.',
        topics: ['7-daagse route', 'Budgetplanner', 'Paklijst', 'Seizoensgids', 'Lokale tips'],
        pages: 13,
      },
    ],
    pagesPdf: (pages) => `${pages} pagina's, PDF`,
    cta: 'Vul uw e-mail in en ontvang beide gidsen gratis',
  },
  newsletter: {
    kicker: 'Beide gidsen gratis',
    h2: 'Vul uw e-mail in om te downloaden',
    body: 'U krijgt direct toegang tot beide arctische gidsen. In de brieven deel ik boetiekvondsten en de makers erachter.',
    placeholder: 'uw@email.com',
    submit: 'Ontvang beide gidsen',
    submitting: 'Versturen…',
    successHeading: 'Uw gidsen staan klaar!',
    successFootnote: 'Welkom bij de arctische familie. Controleer ook uw inbox!',
    btnSecret: 'Het geheime ambacht',
    btnSeven: '7 dagen magie',
    errorMsg: 'Er ging iets mis. Probeer het opnieuw.',
    spamNote: 'Nooit spam. Op elk moment uit te schrijven.',
  },
  shipping: {
    h2: 'Onze beloften',
    sub: 'Wat u mag verwachten zodra de LaplandGifts-winkel opent',
    items: [
      { title: 'Rechtstreeks uit Lapland', description: 'Elk product wordt verzonden vanuit Finland of via onze EU-printpartners. Geen tussenhandel, geen mysterieuze magazijnen.' },
      { title: 'Authenticiteitsgarantie', description: 'Ambachtelijke producten worden geleverd met een certificaat van oorsprong. Sami-ambacht wordt alleen via erkende verkopers ingekocht.' },
      { title: 'Cadeauklaar verpakt', description: 'Elke bestelling wordt met zorg verpakt in recyclebaar materiaal geïnspireerd op de arctische natuur. Voeg bij het afrekenen een persoonlijke boodschap toe.' },
      { title: 'Wij steunen ambachtslieden', description: 'Een deel van elke verkoop van een ambachtelijk product gaat direct terug naar de maker en zijn gemeenschap.' },
    ],
  },
  faq: {
    kicker: 'Goed om te weten',
    h2: 'Vragen over cadeaus uit Lapland',
    sub: 'Wat de moeite waard is en wat u mee naar huis mag nemen.',
    items: [
      {
        q: 'Wat zijn authentieke souvenirs om in Lapland te kopen?',
        a: 'De meest authentieke Lapland-souvenirs zijn door lokale handen gemaakt: een puukko (een traditioneel Fins riemmes), een kuksa (een uit een berkenknoest gesneden beker), rendierleren artikelen, wollen textiel en wilde producten zoals kruipbraamjam, vossenbessenconfituur en berkensapproducten. Sami duodji-ambacht, zilveren sieraden, geweiwerk en geweven banden worden het meest gewaardeerd. Let op de naam van de maker of een certificaat van oorsprong.',
      },
      {
        q: 'Kan ik Sami-ambacht ethisch kopen, en wat is het Sámi Duodji-keurmerk?',
        a: 'Ja. Duodji is het Samische woord voor traditioneel ambacht, en het ronde merk ‘Sámi Duodji’ is een echtheidskeurmerk dat wordt toegekend aan werk van Samische makers volgens traditionele methoden en met traditionele materialen. Kiest u een stuk met dat merk, of koopt u rechtstreeks bij een met naam genoemde Samische maker of een erkende verkoper, dan blijft het geld in de gemeenschap en is het werk echt in plaats van een fabrieksimitatie. LaplandGifts voert helemaal geen Samisch ambacht. We verwijzen u liever naar een duodji-verkoper dan dat we u een namaakstuk verkopen.',
      },
      {
        q: 'Versturen winkels in Lapland cadeaus naar het buitenland?',
        a: 'Sommige wel, andere niet. Op elke productkaart staat naar welke landen de winkel verzendt. Voor eten zijn de regels strenger. Gedroogd rendiervlees mag bijvoorbeeld niet naar het Verenigd Koninkrijk, de VS of Japan worden gestuurd.',
      },
      {
        q: 'Wat neemt u mee naar huis vanuit Rovaniemi?',
        a: 'Rovaniemi ligt op de poolcirkel en is de toegangspoort tot Fins Lapland, dus het is een goede plek om te winkelen. Populaire keuzes zijn een kuksa, een puukko-mes, rendierleren accessoires, wollen sokken en mutsen, Moomin- en kerstman-artikelen, en arctische etenswaren zoals kruipbraamjam, salmiakki (zoute drop) en berkensapsiroop. Voor iets met herkomst kiest u een stuk dat door de maker is gesigneerd in plaats van een algemeen ‘Lapland’-souvenir.',
      },
      {
        q: 'Mag u producten van rendier en gewei meenemen?',
        a: 'Het rendier (Rangifer tarandus) is geen bedreigde of CITES-soort, dus artikelen van natuurlijk afgeworpen gewei of van bijproducten, gewei, leer en wol, zijn doorgaans toegestaan als persoonlijke souvenirs binnen de EU en naar de meeste landen. De regels verschillen per bestemming, vooral voor onbehandelde dierlijke materialen, dus controleer vóór uw reis de douane- en invoerregels van uw eigen land. Bij twijfel zijn behandeld leer, wol en houten artikelen het veiligst om mee te nemen.',
      },
      {
        q: 'Hoe ver van tevoren moet u kerstcadeaus uit Lapland bestellen?',
        a: 'Bestel voor bezorging in het buitenland uiterlijk in november. De exacte uiterste besteldatum staat op de site van de winkel.',
      },
    ],
  },
  related: {
    kicker: 'Waarheen nu',
    h2: 'Plan de rest van uw reis door Lapland',
    sub: 'Onderdeel van het LaplandVibes-netwerk, blijf ontdekken met onze zustersites.',
    items: [
      { label: 'Kerst in Lapland & de Kerstman', blurb: 'Kerstmandorp, kerstreizen en tips voor het feestseizoen.', href: 'https://laplandchristmas.com/santa-village/' },
      { label: 'In Lapland gemaakte producten', blurb: 'Een breder aanbod van Laplandse producten en arctisch design.', href: 'https://laplandstore.fi' },
      { label: 'Plan uw reis door Lapland', blurb: 'Bestemmingen, seizoenen en praktische tips voor Fins Lapland.', href: 'https://laplandvisit.com/itineraries/' },
    ],
  },
  footer: {
    pillars: [
      { name: 'Categorieën', href: '/#categories' },
      { name: 'Uitgelichte producten', href: '/#products' },
      { name: 'Cadeaugids', href: '/#gift-guide' },
      { name: 'Gratis gidsen', href: '/#guides' },
      { name: 'LaplandStays', href: 'https://laplandstays.com' },
      { name: 'LaplandActivities', href: 'https://laplandactivities.fi' },
    ],
    editorialNote: 'Onafhankelijk beheerd door LaPeso Oy (ondernemingsnummer 3309136-7) · laatst beoordeeld in mei 2026 · wij werken rechtstreeks samen met geselecteerde ambachtslieden en winkels, met volledige openheid op elke productpagina.',
    extraLegalUnsub: 'Uitschrijven',
  },
  notFound: {
    h1: 'Pagina niet gevonden',
    body: 'Deze pagina bestaat niet. Misschien heeft het noorderlicht hem ergens anders mee naartoe genomen.',
    back: 'Terug naar home',
  },
  unsubscribe: {
    title: 'Uitschrijven',
    h1: 'Uitschrijven',
    body: 'Vul uw e-mailadres in om u af te melden van onze nieuwsbrief. De afmelding gaat direct in.',
    successH1: 'U bent uitgeschreven',
    successBody: 'U ontvangt geen e-mails meer van ons. Jammer dat u gaat.',
    submit: 'Uitschrijven',
    submitting: 'Uitschrijven…',
    backHome: 'Terug naar home',
    errorMsg: 'Er ging iets mis. Probeer het opnieuw of mail naar info@laplandvibes.com',
  },
  legal: {
    backHome: 'Terug naar home',
  },
}

// ---------- exports ----------

export default nl
