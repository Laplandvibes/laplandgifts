import type { Lang } from '../i18n/useLang'

export interface ShopCopy {
  nav: { shop: string; guides: string; shipping: string; allProducts: string }
  /**
   * Etusivun heron ja osioiden otsikot.
   *
   * 🔴 Nämä asuvat täällä eivätkä ChromeCopyssa, koska ChromeCopyn vastaavat
   * rivit kuvaavat kauppaa jota ei vielä ollut: "Three Ways to Gift Lapland"
   * (kategorioita on seitsemän), "Coming Soon" (tuotteet ovat ostettavissa) ja
   * heron "Soon you'll be able to order" (tilata voi nyt). Kauppa on auki,
   * joten vanhat rivit olisivat nyt väärää tietoa.
   *
   * 🔴 Heron h1 on hakusanaotsikko, ei copywriter-fraasi. Vanha "Give a Piece
   * of the Arctic" / "Lahjoita pala Arktista" ei osu yhteenkään termiin jolla
   * tuliaisia etsitään (Vesa 1.8.). Uusi otsikko sanoo saman kuin
   * hakukenttään kirjoitetaan: "finnish gifts", "lapland souvenirs",
   * "lapin tuliaiset", "suomalaiset lahjat".
   *
   * 🔴 `heroTitle` + `heroTitleAccent` renderöityvät Bebas Neuella eli
   * versaalina. Yhteispituus on mitoitettu niin, että rivi katkeaa
   * `heroTitle`n ja `heroTitleAccent`in väliin: kaksi tasapituista riviä,
   * joista alempi on amber. Pidempi teksti katkeaa kolmelle riville ja täyttää
   * mobiiliruudun.
   */
  home: {
    heroTitle: string
    heroTitleAccent: string
    heroLead: string
    categoriesH2: string
    categoriesSub: string
    featuredH2: string
    featuredSub: string
    /**
     * Kolmivaiheinen "näin ostaminen etenee" (components/HowItWorks.tsx, ylempi osa).
     *
     * 🔴 Tekstit asuvat täällä eivätkä ChromeCopyssa samasta syystä kuin heron
     * rivit: ChromeCopyn `valueProp` kuvaa kauppaa jota meillä ei ole. Se lupasi
     * "Näin LaplandGifts toimii kaupan avauduttua" ja "Lahjat pakataan huolella
     * ja lähetetään suoraan suomalaisilta käsityöläisiltä". Me emme pakkaa
     * emmekä lähetä mitään: kumppanikauppa tekee sen. Osio kertoo nyt sen mitä
     * me oikeasti teemme, ja ostajalle olennaisen: mihin nappi vie ja kenen
     * ehdot pätevät.
     */
    valueProp: { h2: string; sub: string; steps: Array<{ title: string; description: string }> }
    /**
     * "Mitä LaplandGifts tekee" (components/HowItWorks.tsx, alempi osa, id="shipping").
     *
     * 🔴 Sama tausta: ChromeCopyn `shipping`-lohko oli otsikoitu
     * "Lupauksemme" ja alaotsikoitu "Mitä voit odottaa, kun LaplandGifts-kauppa
     * avautuu", ja se lupasi neljä asiaa joista yksikään ei pidä paikkaansa:
     * alkuperätodistus, kierrätettävä lahjapakkaus, viesti kassalla ja osuus
     * myynnistä tekijälle. Meillä ei ole kassaa eikä pakkaamoa. Uudet neljä
     * kohtaa ovat sitä työtä jonka me oikeasti teemme: poiminta, päivätty
     * hinta, koottu tuotetieto ja se että kaupan omat ehdot pätevät.
     */
    promises: { h2: string; sub: string; items: Array<{ title: string; description: string }> }
  }
  category: {
    /** Kategorian nimi navissa ja otsikoissa. */
    names: Record<
      'design' | 'clothing' | 'handicrafts' | 'treats' | 'superfoods' | 'merch' | 'experiences' | 'gear',
      string
    >
    intro: Record<
      'design' | 'clothing' | 'handicrafts' | 'treats' | 'superfoods' | 'merch' | 'experiences' | 'gear',
      string
    >
    productCount: (n: number) => string
    /** Toimitusmaa valittu ja se piilottaa osan: näytetty / kaikki + maa. */
    filteredCount: (shown: number, total: number, country: string) => string
    /** Tyhjentää maavalinnan. */
    showAll: string
    /** Kategoriassa ei ole yhtään tuotetta, suodattimesta riippumatta. */
    emptyCategory: string
    /** Kategoriassa on tuotteita, mutta yksikään ei toimita valittuun maahan. */
    emptyForCountry: string
  }
  product: {
    buyAt: (partner: string) => string
    priceFrom: (value: number, currency: string) => string
    priceNote: (date: string, partner: string) => string
    checkoutNote: string
    /** Vain AI-tunnelmakuville: kuva ei esitä juuri tätä tuotetta. */
    illustrativeImage: string
    /** Vain kumppanin omille tuotekuville: hillitty lähdemerkintä. */
    imageCredit: (partner: string) => string
    related: string
    backToCategory: string
    /**
     * Tuotekortin toimintakehote.
     *
     * 🔴 Kortti oli pelkkä linkki ilman yhtään vihjettä siitä, että sitä voi
     * painaa (Vesa 1.8.: "ei ole mitään tekstiä, cta painiketta tms? todella
     * outoja"). Hover-varjo on ainoa vihje, eikä kosketusnäytöllä ole hoveria.
     * Teksti sanoo mitä painaminen tekee — se ei sano "osta", koska ostaminen
     * tapahtuu vasta kumppanin kaupassa tuotesivun kautta.
     */
    viewProduct: string
    /** Loppunut kaupasta (lib/saatavuus, Vesa 26.11.2026): kortin merkki, kortin kehote, tuotesivun laatikko ja saman hyllyn rivi. */
    outOfStock: string
    seeAlternatives: string
    outOfStockH2: string
    outOfStockNote: (date: string, partner: string) => string
    sameShelf: string
    /**
     * Tuotetieto-osio. Renderöityy vain jos tuotteella on `details`.
     *
     * 🔴 Vesa 1.8.: "kyllä näissä pitää olla tuotetiedot, sisältötiedot
     * ruuissa kopioitu sivustoilta, mitä materiaalia jne". Kauppa joka ei
     * kerro materiaalia, kokoa eikä elintarvikkeen ainesosia ei ole kauppa.
     */
    detailsH2: string
    /** Vakioavainten otsikot. 'other' tuo otsikkonsa itse. */
    specLabels: Record<
      'material' | 'size' | 'weight' | 'volume' | 'origin' | 'contents' | 'color' | 'care' | 'shelfLife',
      string
    >
    ingredientsH3: string
    allergensH3: string
    /**
     * Lähdemerkintä tuotetiedoille.
     *
     * 🔴 Suomeksi ei "kumppanin {nimi} sivulta": appositio ei taivu
     * postposition jälkeen luontevasti, ja brändinimen taivutus menee helposti
     * väärin (Makia → Makian, mutta Halti → Haltin, Marttiini → Marttiinin).
     * Kaksoispistemuoto välttää taivutuksen kokonaan ja on sama kuvamerkinnän
     * kanssa ("Tuotekuva: Makia").
     */
    detailsSource: (partner: string, date: string) => string
  }
  /**
   * Korjatut FAQ-vastaukset, avaimena kysymyksen indeksi (sama järjestys kuin
   * FAQ.tsx:n FAQ_LINKS). Pohja tulee yhä ChromeCopysta.
   *
   * 🔴 Miksi vain yksittäisiä vastauksia eikä koko FAQ:ta: kysymykset on
   * käännetty natiivisti 12 kielelle ja StructuredData lähettää ne
   * FAQPage-JSON-LD:nä. Koko lohkon siirto tänne pudottaisi 10 kieltä
   * englantiin kaikissa kuudessa vastauksessa. Väärä vastaus korjataan, oikeaa
   * käännöstä ei heitetä pois.
   *
   * Korjatut 2.8.2026:
   *  - #1 väitti "Me hankimme saamelaiskäsityöt vain valtuutetuilta myyjiltä".
   *    Emme myy yhtäkään saamelaiskäsityötä, joten se oli hankintalupaus
   *    tuoteryhmästä jota ei ole.
   *  - #2 sanoi "(kauppa avautuu pian)". Kauppa on auki; auki ei ole vain oma
   *    print-on-demand-mallisto, ja lause luki kuin koko sivusto olisi kiinni.
   */
  faqAnswerFixes: Record<number, string>
  /**
   * Varattavat retket tulevat GYG-katalogista. Lisäksi kategoriassa on
   * Elämyslahjat.fi:n lahjakortit tavallisina PRODUCTS-tuotteina (3.8.2026);
   * voucherH2 ja voucherNote otsikoivat sen osion.
   */
  experience: {
    voucherH2: string
    voucherNote: string
    priceNote: (price: string) => string
    priceAsOf: (asOf: string) => string
    groups: Record<import('../data/experiences').ExperienceGroup, string>
    duration: (value: string) => string
    viewOnGyg: string
  }
  shipping: {
    worldwide: string
    euOnly: string
    fiOnly: string
    /**
     * Sama tieto lyhyesti tuotekorttiin. 🔴 Pitkä muoto ("Toimitus
     * maailmanlaajuisesti") ei mahdu kahden palstan kortin 114 pikselin
     * tekstitilaan 320 pikselin ruudulla: yksin sana "maailmanlaajuisesti"
     * on leveämpi kuin koko laatikko, joten se katkesi keskeltä sanaa.
     * Pitkä muoto jää tuotesivulle ja toimitussivulle.
     */
    zoneShort: { worldwide: string; eu: string; fi: string }
    /**
     * Vyöhykemerkintä silloin kun tuotteella tai kaupalla on maapoikkeuksia.
     *
     * 🔴 Ostajan on tiedettävä rajaus ENNEN kuin hän klikkaa ostamaan. Pelkkä
     * "Koko maailma" on kortissa väärä lupaus, jos kolmeen maahan ei toimiteta.
     * Kortissa ei ole tilaa maiden nimille (kapeimmillaan 114 px tekstiä),
     * joten kortti kertoo määrän ja tuotesivu maiden nimet.
     */
    exceptShort: (zone: string, count: number) => string
    /**
     * Tuotesivun rivi: poikkeusmaat NIMILLÄ, ei koodeina. "US" ei kerro
     * lukijalle mitään; maan nimi kertoo heti koskeeko rajaus häntä.
     */
    exceptNote: (countries: string[]) => string
    selectorLabel: string
    /**
     * Valitsimen tyhjä arvo. Kun labelina lukee jo "Toimitusmaa", tyhjän
     * vaihtoehdon on kerrottava mitä valitsematta jättäminen tarkoittaa
     * (kaikki tuotteet näkyvissä) eikä toistettava labelia.
     */
    selectorAll: string
    title: string
    /** Toimitussivun kumppanitaulukon sarakeotsikot. */
    table: { shop: string; area: string; checked: string }
    /**
     * Elintarvikkeiden vientirajoitteet. Verifioitu viranomaislähteistä
     * 31.7.2026 (gov.uk, aphis.usda.gov, mattilsynet.no, maff.go.jp), joten
     * tekstiä ei muotoilla uudelleen arvaamalla.
     */
    foodRules: { title: string; intro: string; rows: Array<{ area: string; rule: string }> }
  }
  /**
   * Putiikkihakemisto. Lohko on pienin yksikkö: antamatta jätetty lohko
   * putoaa englantiin, joten uudet avaimet on lisättävä jokaisen kielen
   * boutique-lohkoon eikä vain englantiin.
   */
  boutique: {
    hubTitle: string
    hubLead: string
    hubIntro: string
    townsH2: string
    elsewhereH2: string
    filterAll: string
    filterOnline: string
    filterPhysical: string
    onlineBadge: string
    physicalBadge: string
    /** "12 putiikkia". Luku tulee datasta, ei copysta. */
    count: (n: number) => string
    visitH2: string
    shopAtH2: string
    outboundCta: string
    crossSellH2: string
    crossSellCta: string
    /** Paikannimet eivät käänny; CJK-kielissäkin latinalainen kirjoitusasu. */
    townNames: Record<
      'rovaniemi' | 'inari' | 'posio' | 'levi' | 'sodankyla'
      | 'yllas' | 'saariselka' | 'enontekio' | 'utsjoki',
      string
    >
    duodjiH2: string
    duodjiBody: string
    duodjiAuthorized: string
    listingH2: string
    listingBody: string
    listingCta: string
  }
}

/**
 * Kiinteät muuntokurssit euroon. Osa kumppaneista hinnoittelee muussa
 * valuutassa (Arctic Power Berries lähettää Britanniasta ja veloittaa punnissa),
 * ja pelkkä punta on suomalaisessa lahjakaupassa hämmentävä. Emme kuitenkaan
 * saa esittää euroa lopullisena hintana: asiakasta veloitetaan kumppanin
 * valuutassa. Siksi kortti näyttää kumppanin valuutan ja sen rinnalla
 * likimääräisen euromäärän, joka on merkitty arvioksi ja päivätty.
 * Päivitä kurssit ja päivä kun ne ovat selvästi vanhentuneet.
 */
export const FX_TO_EUR: Record<string, number> = { EUR: 1, GBP: 1.17, USD: 0.92 }
export const FX_AS_OF = '2026-07-31'

/** Likimääräinen euromäärä, tai null jos hinta on jo euroissa. */
export function approxEur(value: number, currency: string): number | null {
  if (currency === 'EUR') return null
  const rate = FX_TO_EUR[currency]
  return rate ? Math.round(value * rate) : null
}

/**
 * 🔴 Sentit näkyvät aina, kun hinta ei ole tasaluku. Pyöristys kokonaisiin
 * euroihin näytti 15.11.2026 mitattuna 124 luettelohintaa 174 desimaalihinnasta
 * kauppaa kalliimpana, pahimmillaan 18 % (Palalaku 3,77 € → "alk. 4 €"), ja
 * luettelo ei saa näyttää kauppaa kalliimpaa hintaa. Tasaluku pysyy ilman senttejä.
 */
/**
 * Sitova välilyönti hinnan monisanaisessa etuliitteessä ja CJK-päätteessä: ainoa
 * katkokohta jää etuliitteen ja summan väliin ("à partir de / 19,90 €"), ei keskelle
 * etuliitettä ("à partir / de 19,90 €") eikä summan ja päätteen väliin ("€19.90 / から").
 * Mitattu 15.11.2026: fr ja pt-BR rivittyivät 320 px:n korteissa keskeltä etuliitettä.
 */
const NB = '\u00a0'

const fmt = (value: number, currency: string, locale: string) => {
  const d = Number.isInteger(value) ? 0 : 2
  return new Intl.NumberFormat(locale, { style: 'currency', currency, minimumFractionDigits: d, maximumFractionDigits: d }).format(value)
}

const en: ShopCopy = {
  nav: { shop: 'Shop', guides: 'Gift guides', shipping: 'Delivery', allProducts: 'All products' },
  home: {
    heroTitle: 'Finnish gifts and',
    heroTitleAccent: 'Lapland souvenirs',
    heroLead: 'Choose a country and you only see gifts that ship there. Each one is sold and sent by a Finnish or Nordic shop.',
    categoriesH2: 'What to buy in Lapland',
    categoriesSub: 'Design, clothing, handicrafts, sweets, berry powders and experience gifts.',
    featuredH2: 'Gifts and souvenirs from partner shops',
    featuredSub: 'Prices are read from the shops’ own pages.',
    valueProp: {
      h2: 'How to buy a gift',
      sub: 'We find and check the products. You buy them straight from the shop.',
      steps: [
        { title: 'Choose a gift', description: 'See the price, materials and size on one page.' },
        { title: 'Check the country', description: 'The card says if the shop ships to you.' },
        { title: 'Buy from the shop', description: 'You pay the shop and it sends the parcel. Its delivery, return and warranty terms apply.' },
      ],
    },
    promises: {
      h2: 'Before you buy',
      sub: '',
      items: [
        { title: 'We earn a commission', description: 'The shop pays it to us.' },
        { title: 'We don’t sell Sámi crafts', description: 'Buy them from the maker or an authorised seller, and look for the Sámi Duodji mark.' },
      ],
    },
  },
  category: {
    names: {
      design: 'Finnish design gifts',
      clothing: 'Finnish clothing and knitwear',
      handicrafts: 'Finnish handicrafts',
      treats: 'Finnish sweets and food gifts',
      superfoods: 'Arctic berry powders and superfoods',
      merch: 'Lapland T-shirts and merch',
      experiences: 'Lapland experience gifts',
      gear: 'Lapland clothing and gear',
    },
    intro: {
      design: 'Moomin mugs, Iittala glass, Marimekko and Aarikka wooden jewellery. This is the Finnish design that actually travels home, and every item ships from the Finnish or Nordic shop that sells it.',
      clothing: 'Halti shell jackets, Makia streetwear from Helsinki and North Outdoor merino knitted in its own mill in Oulu.',
      handicrafts: 'Marttiini knives from Rovaniemi, Kupilka camp dishes, Lapuan Kankurit linen from Lapua and Pentik ceramics from Posio. Handicraft that gets used, not shelved.',
      treats: 'Finnish sweets and food gifts such as salmiakki, Fazer chocolate, Nordqvist and Moomin teas, Paulig coffee, reindeer jerky and cloudberry jam. Import rules differ by country, so check the shipping line on each card.',
      superfoods: 'Arctic berry powders, chaga and Arctic Warriors herbal products made in Rovaniemi, from Finnish producers.',
      merch: 'Our own #LAPLANDVIBES print on T-shirts, hoodies and caps. The print shop is not open yet, so there is nothing to buy here today. The newsletter says when it is.',
      experiences: 'Northern lights tours, husky sledding and Santa Claus Village, bought as a gift now and booked when the recipient picks a date.',
      gear: 'Merino base layers, goggles, headlamps, studded shoes and kids’ winter wear. This is what you need besides the overall and boots a safari company lends.',
    },
    productCount: (n) => (n === 1 ? '1 product' : `${n} products`),
    filteredCount: (shown, total, country) => `${shown} of ${total} products ship to ${/^(United|Netherlands|Falkland)/.test(country) ? 'the ' : ''}${country}`,
    showAll: 'Show all',
    emptyCategory:
      'We are still adding products to this category. In the meantime, browse the other categories or check the gift guides.',
    emptyForCountry: 'None of the products in this category ship to your country yet. Switch the delivery country to see everything.',
  },
  product: {
    buyAt: (partner) => `Buy at ${partner}`,
    priceFrom: (value, currency) => {
      const eur = approxEur(value, currency)
      return eur ? `from ${fmt(value, currency, 'en-GB')} (about ${eur} €)` : `from ${fmt(value, currency, 'en-GB')}`
    },
    priceNote: (date, partner) => `Price read from ${partner} on ${date}. The shop sets the final price.`,
    checkoutNote: 'You complete the purchase in the partner shop. We do not handle your payment or delivery.',
    illustrativeImage: 'Illustrative photo, not the exact item. See the product photos on the partner’s page.',
    imageCredit: (partner) => `Product photo: ${partner}`,
    related: 'More from this category',
    backToCategory: 'Back to category',
    viewProduct: 'View product',
    outOfStock: 'Out of stock',
    seeAlternatives: 'See alternatives',
    outOfStockH2: 'Out of stock at the partner shop',
    outOfStockNote: (date, partner) => `This item has been out of stock at the partner shop (${partner}) since ${date}. We check availability every week.`,
    sameShelf: 'In stock on the same shelf',
    detailsH2: 'Product details',
    specLabels: {
      material: 'Material',
      size: 'Size',
      weight: 'Weight',
      volume: 'Volume',
      origin: 'Origin',
      contents: 'Contents',
      color: 'Colour',
      care: 'Care',
      shelfLife: 'Shelf life',
    },
    ingredientsH3: 'Ingredients',
    allergensH3: 'Allergens',
    detailsSource: (partner, date) => `Details from ${partner}, read ${date}`,
  },
  faqAnswerFixes: {
    1: 'Yes. Duodji is the Sámi word for traditional handicraft, and the round “Sámi Duodji” trademark is a label of authenticity granted to crafts made by Sámi makers using traditional methods and materials. Choosing an item that carries the mark, or buying directly from a named Sámi artisan or an authorised seller, keeps the money with the community and the work genuine rather than a factory imitation. LaplandGifts lists no Sámi crafts at all. We would rather point you to a duodji seller than sell you a lookalike.',
    2: 'Some do, some don’t. Every card says which countries the shop ships to. Food rules are stricter, and dried reindeer meat can’t be posted to the UK, the US or Japan.',
    5: 'For delivery abroad, order in November at the latest. The shop’s own site has the exact last order date.',
  },
  experience: {
    voucherH2: 'Experience gift cards',
    voucherNote:
      'Bought from Elämyslahjat.fi and delivered by email. The recipient books the date, and the experience is redeemed in Lapland.',
    priceNote: (price) => `From ${price}`,
    priceAsOf: (asOf) => `Starting prices read on GetYourGuide ${asOf}. The exact price depends on the date you choose.`,
    groups: {
      aurora: 'Northern lights',
      husky: 'Husky rides',
      reindeer: 'Reindeer',
      icebreaker: 'Icebreaker cruise',
      snowmobile: 'Snowmobile safaris',
      nature: 'Nature and national parks',
      sauna: 'Sauna and ice swimming',
      santa: 'Santa Claus and snow',
      kids: 'For children',
      culture: 'Museums and architecture',
    },
    duration: (value) => `Duration ${value}`,
    viewOnGyg: 'See availability',
  },
  shipping: {
    worldwide: 'Ships worldwide',
    euOnly: 'Ships within the EU only',
    fiOnly: 'Ships within Finland only',
    zoneShort: { worldwide: 'Worldwide', eu: 'EU only', fi: 'Finland only' },
    exceptShort: (zone, count) => `${zone}, ${count} ${count === 1 ? 'exception' : 'exceptions'}`,
    exceptNote: (countries) => `Does not ship to these countries: ${countries.join(', ')}.`,
    selectorLabel: 'Deliver to',
    selectorAll: 'All countries',
    title: 'Delivery',
    table: { shop: 'Partner shop', area: 'Delivery area', checked: 'Checked' },
    foodRules: {
      title: 'What food and meat may be posted where',
      intro: 'Berry powders, jam and chocolate travel freely. Dried reindeer and other meat does not, and the rules are set by the destination country, not by us.',
      rows: [
        { area: 'European Union', rule: 'Allowed. Meat products move freely between member states.' },
        { area: 'Norway', rule: 'Allowed from the EU, but customs duty and VAT are charged on arrival.' },
        { area: 'United Kingdom', rule: 'Not possible. Since April 2025 venison, which covers reindeer, may not be brought in from the EU.' },
        { area: 'United States', rule: 'Not by post. A traveller may carry dried meat from Finland with origin documents, but a mailed parcel counts as a commercial import.' },
        { area: 'Japan', rule: 'Not possible. Meat needs an official inspection certificate whatever the transport method, and postal parcels are named specifically.' },
      ],
    },
  },
  boutique: {
    hubTitle: 'Lapland boutiques',
    hubLead: 'Where to buy Lapland crafts, in the shops themselves.',
    hubIntro: 'Every shop here is a Lapland business. Some ship worldwide, some you visit in person, and each link goes to the company\'s own site.',
    townsH2: 'By town',
    elsewhereH2: 'Elsewhere in Lapland',
    filterAll: 'All',
    filterOnline: 'Ships to you',
    filterPhysical: 'Visit in person',
    onlineBadge: 'ONLINE SHOP',
    physicalBadge: 'WALK IN',
    count: (n: number) => (n === 1 ? '1 boutique' : `${n} boutiques`),
    visitH2: 'Visit in person',
    shopAtH2: 'Order from home',
    outboundCta: 'Go to their site',
    crossSellH2: 'Buy this kind of thing online',
    crossSellCta: 'Browse the category',
    townNames: {
      rovaniemi: 'Rovaniemi', inari: 'Inari', posio: 'Posio',
      levi: 'Levi', sodankyla: 'Sodankylä', yllas: 'Ylläs',
      saariselka: 'Saariselkä', enontekio: 'Enontekiö', utsjoki: 'Utsjoki',
    },
    duodjiH2: 'How to recognise real Sámi duodji',
    duodjiBody: 'Duodji is Sámi handicraft made by Sámi makers using traditional materials and techniques. Souvenir imitations copy the look without the maker or the tradition. The difference matters to the community whose culture it is, and an authorised seller can tell you who made the piece.',
    duodjiAuthorized: 'Authorised seller of Sámi duodji',
    listingH2: 'Do you run a Lapland shop?',
    listingBody: 'A listing here is free for every Lapland business. Tell us who you are, why your visibility is weak right now, and what would change if customers found you.',
    listingCta: 'Get in touch',
  },
}

const fi: ShopCopy = {
  nav: { shop: 'Kauppa', guides: 'Lahjaoppaat', shipping: 'Toimitus', allProducts: 'Kaikki tuotteet' },
  home: {
    heroTitle: 'Lapin tuliaiset ja',
    heroTitleAccent: 'suomalaiset lahjat',
    heroLead: 'Valitse maa, niin näet vain ne lahjat, jotka toimitetaan sinne. Tuotteen myy ja lähettää suomalainen tai pohjoismainen kauppa.',
    categoriesH2: 'Mitä Lapista kannattaa ostaa',
    categoriesSub: 'Designia, vaatteita, käsitöitä, herkkuja, marjajauheita ja elämyslahjoja.',
    featuredH2: 'Tuliaisia ja lahjoja kumppanikaupoista',
    featuredSub: 'Hinnat on luettu kauppojen omilta sivuilta.',
    valueProp: {
      h2: 'Näin ostat lahjan',
      sub: 'Me etsimme ja tarkistamme tuotteet. Ostat ne suoraan kaupasta.',
      steps: [
        { title: 'Valitse lahja', description: 'Näet hinnan, materiaalit ja koon samalta sivulta.' },
        { title: 'Katso toimitusmaa', description: 'Kortti kertoo, lähettääkö kauppa sinun maahasi.' },
        { title: 'Osta kaupasta', description: 'Maksat kauppaan, ja se lähettää paketin. Kaupan toimitus-, palautus- ja takuuehdot ovat voimassa.' },
      ],
    },
    promises: {
      h2: 'Hyvä tietää ennen ostoa',
      sub: '',
      items: [
        { title: 'Saamme ostosta palkkion', description: 'Kauppa maksaa sen meille.' },
        { title: 'Emme myy saamelaiskäsitöitä', description: 'Osta ne suoraan tekijältä tai valtuutetulta myyjältä ja etsi Sámi Duodji -merkki.' },
      ],
    },
  },
  category: {
    names: {
      design: 'Suomalainen design',
      clothing: 'Suomalaiset vaatteet ja neuleet',
      handicrafts: 'Suomalaiset käsityöt',
      treats: 'Suomalaiset herkut',
      superfoods: 'Marjajauheet ja superfoodit',
      merch: 'Lapland-paidat ja merch',
      experiences: 'Lapin elämyslahjat',
      gear: 'Varusteet Lappiin',
    },
    intro: {
      design: 'Muumimukeja, Iittalan lasia, Marimekkoa ja Aarikan puukoruja. Tällainen suomalainen design lähtee oikeasti matkaan. Jokaisen tuotteen lähettää se kauppa, joka sen myy.',
      clothing: 'Haltin kuoritakkeja, Makian helsinkiläistä streetweariä ja North Outdoorin merinoneuleita, jotka neulotaan Oulussa.',
      handicrafts: 'Marttiinin puukkoja Rovaniemeltä, Kupilkan retkiastioita, Lapuan Kankureiden pellavaa Lapualta ja Pentikin keramiikkaa Posiolta. Nämä on tehty käytettäviksi, ei hyllyyn.',
      treats: 'Suomalaisia herkkuja, kuten salmiakkia, Fazerin suklaata, Nordqvistin ja Muumien teetä, Pauligin kahvia, poron kuivalihaa ja lakkahilloa. Tuontisäännöt vaihtelevat maittain, joten tarkista toimitusmerkintä kortista.',
      superfoods: 'Arktista marjajauhetta, pakuria ja Rovaniemellä valmistettuja Arctic Warriorsin yrttivalmisteita suomalaisilta tuottajilta.',
      merch: 'Oma #LAPLANDVIBES-painatuksemme t-paidoissa, huppareissa ja lippiksissä. Painokauppa ei ole vielä auki, joten täältä ei voi tänään ostaa mitään. Uutiskirje kertoo, kun se avautuu.',
      experiences: 'Revontuliretkiä, huskysafareita ja Joulupukin Pajakylää lahjaksi ostettuna, varattavaksi silloin, kun saaja itse valitsee päivän.',
      gear: 'Merinokerrastot, laskettelulasit, otsalamput, nastakengät ja lasten talvivarusteet. Näitä tarvitset safariyrityksen lainahaalarin ja -\u2060kenkien lisäksi.',
    },
    productCount: (n) => (n === 1 ? '1 tuote' : `${n} tuotetta`),
    filteredCount: (shown, total, country) => `${shown} / ${total} tuotetta toimitetaan maahan ${country}`,
    showAll: 'Näytä kaikki',
    emptyCategory:
      'Täydennämme tätä kategoriaa parhaillaan. Selaa sillä välin muita kategorioita tai katso lahjaoppaat.',
    emptyForCountry: 'Yhtäkään tämän kategorian tuotetta ei vielä toimiteta valitsemaasi maahan. Vaihda toimitusmaa, niin näet kaikki.',
  },
  product: {
    buyAt: (partner) => `Osta: ${partner}`,
    priceFrom: (value, currency) => {
      const eur = approxEur(value, currency)
      return eur ? `alk. ${fmt(value, currency, 'fi-FI')} (noin ${eur} €)` : `alk. ${fmt(value, currency, 'fi-FI')}`
    },
    priceNote: (date, partner) => `Hinta luettu kumppanin (${partner}) sivulta ${date}. Lopullisen hinnan määrittää kauppa.`,
    checkoutNote: 'Viimeistelet ostoksen kumppanin kaupassa. Me emme käsittele maksua emmekä toimitusta.',
    illustrativeImage: 'Kuva on tunnelmakuva, ei kuva juuri tästä tuotteesta. Tuotteen omat kuvat ovat kumppanin sivulla.',
    imageCredit: (partner) => `Tuotekuva: ${partner}`,
    related: 'Lisää tästä kategoriasta',
    backToCategory: 'Takaisin kategoriaan',
    viewProduct: 'Katso tuote',
    outOfStock: 'Loppu kaupasta',
    seeAlternatives: 'Katso vaihtoehdot',
    outOfStockH2: 'Loppu kumppanin kaupasta',
    outOfStockNote: (date, partner) => `Tuote on ollut loppu kumppanin (${partner}) kaupasta ${date} lähtien. Tarkistamme saatavuuden joka viikko.`,
    sameShelf: 'Saatavilla samalta hyllyltä',
    detailsH2: 'Tuotetiedot',
    specLabels: {
      material: 'Materiaali',
      size: 'Koko',
      weight: 'Paino',
      volume: 'Tilavuus',
      origin: 'Alkuperä',
      contents: 'Sisältö',
      color: 'Väri',
      care: 'Hoito-ohje',
      shelfLife: 'Säilyvyys',
    },
    ingredientsH3: 'Ainesosat',
    allergensH3: 'Allergeenit',
    detailsSource: (partner, date) => `Tuotetiedot: ${partner}, luettu ${date}`,
  },
  faqAnswerFixes: {
    1: 'Kyllä. Duodji on saamenkielinen sana perinteiselle käsityölle, ja pyöreä Sámi Duodji -tavaramerkki on aitoustakuu, joka myönnetään saamelaisten tekijöiden perinteisin menetelmin ja materiaalein valmistamille tuotteille. Kun valitset merkillä varustetun tuotteen tai ostat suoraan nimetyltä saamelaiselta käsityöläiseltä tai valtuutetulta myyjältä, tuki menee yhteisölle ja työ on aitoa, ei tehtaassa jäljiteltyä. LaplandGiftsin valikoimassa ei ole yhtään saamelaiskäsityötä. Ohjaamme mieluummin duodji-myyjän luo kuin myymme jäljitelmän.',
    2: 'Osa lähettää, osa ei. Jokaisessa kortissa lukee, mihin maihin kauppa toimittaa. Ruoassa säännöt ovat tiukemmat, esimerkiksi poron kuivalihaa ei saa postittaa Britanniaan, Yhdysvaltoihin eikä Japaniin.',
    5: 'Tilaa ulkomaille viimeistään marraskuussa. Tarkka viimeinen tilauspäivä lukee kaupan omilla sivuilla.',
  },
  experience: {
    voucherH2: 'Elämyslahjakortit',
    voucherNote:
      'Ostetaan Elämyslahjat.fi:stä ja toimitetaan sähköpostitse. Saaja varaa päivän itse, ja elämys lunastetaan Lapissa.',
    priceNote: (price) => `Alkaen ${price}`,
    priceAsOf: (asOf) => `Alkaen-hinnat luettu GetYourGuidesta ${asOf}. Lopullinen hinta riippuu valitusta päivästä.`,
    groups: {
      aurora: 'Revontulet',
      husky: 'Huskyajelut',
      reindeer: 'Porot',
      icebreaker: 'Jäänmurtaja',
      snowmobile: 'Kelkkasafarit',
      nature: 'Luonto ja kansallispuistot',
      sauna: 'Sauna ja avanto',
      santa: 'Joulupukki ja lumi',
      kids: 'Lapsille',
      culture: 'Museot ja arkkitehtuuri',
    },
    duration: (value) => `Kesto ${value}`,
    viewOnGyg: 'Katso saatavuus',
  },
  shipping: {
    worldwide: 'Toimitus maailmanlaajuisesti',
    euOnly: 'Toimitus vain EU-maihin',
    fiOnly: 'Toimitus vain Suomeen',
    zoneShort: { worldwide: 'Koko maailma', eu: 'Vain EU', fi: 'Vain Suomi' },
    exceptShort: (zone, count) => `${zone}, pl. ${count} ${count === 1 ? 'maa' : 'maata'}`,
    // 🔴 "Ei toimiteta näihin maihin:" eikä "Ei toimiteta Yhdysvaltoihin,
    // Australiaan ja ...": kaksoispistelista pitää maiden nimet perusmuodossa,
    // eikä jokaista nimeä tarvitse taivuttaa illatiiviin. Taivutus menisi
    // väärin juuri niissä nimissä joita tarvitaan (Peru → Peruun, Chile →
    // Chileen, Falklandinsaaret → Falklandinsaarille).
    exceptNote: (countries) => `Ei toimiteta näihin maihin: ${countries.join(', ')}.`,
    selectorLabel: 'Toimitusmaa',
    selectorAll: 'Kaikki maat',
    title: 'Toimitus',
    table: { shop: 'Kumppanikauppa', area: 'Toimitusalue', checked: 'Tarkistettu' },
    foodRules: {
      title: 'Mitä ruokaa ja lihaa minnekin saa postittaa',
      intro: 'Marjajauheet, hillot ja suklaa kulkevat vapaasti. Poron kuivaliha ja muu liha eivät kulje, ja säännöt asettaa kohdemaa, emme me.',
      rows: [
        { area: 'Euroopan unioni', rule: 'Sallittu. Lihatuotteet liikkuvat vapaasti jäsenmaiden välillä.' },
        { area: 'Norja', rule: 'Sallittu EU:sta, mutta tulli ja arvonlisävero peritään saapuessa.' },
        { area: 'Britannia', rule: 'Ei onnistu. Huhtikuusta 2025 alkaen hirvieläinten lihaa ei saa tuoda EU:sta, ja poro on hirvieläin.' },
        { area: 'Yhdysvallat', rule: 'Ei postitse. Matkustaja saa tuoda kuivalihaa mukanaan alkuperäasiakirjoilla, mutta postipaketti luetaan kaupalliseksi tuonniksi.' },
        { area: 'Japani', rule: 'Ei onnistu. Liha vaatii viranomaisen tarkastustodistuksen kuljetustavasta riippumatta, ja postipaketit mainitaan erikseen.' },
      ],
    },
  },
  boutique: {
    hubTitle: 'Lapin putiikit',
    hubLead: 'Lapin käsitöitä suoraan niistä kaupoista, jotka niitä myyvät.',
    hubIntro: 'Jokainen tämän sivun kauppa on lappilainen yritys. Osa toimittaa kotiin, osaan mennään paikan päälle, ja jokainen linkki vie yrityksen omille sivuille.',
    townsH2: 'Paikkakunnittain',
    elsewhereH2: 'Muualla Lapissa',
    filterAll: 'Kaikki',
    filterOnline: 'Toimittaa kotiin',
    filterPhysical: 'Käy paikan päällä',
    onlineBadge: 'VERKKOKAUPPA',
    physicalBadge: 'KIVIJALKA',
    count: (n: number) => (n === 1 ? '1 putiikki' : `${n} putiikkia`),
    visitH2: 'Vieraile paikan päällä',
    shopAtH2: 'Tilaa kotiin',
    outboundCta: 'Siirry kaupan omille sivuille',
    crossSellH2: 'Osta tällaista verkosta',
    crossSellCta: 'Selaa kategoriaa',
    townNames: {
      rovaniemi: 'Rovaniemi', inari: 'Inari', posio: 'Posio',
      levi: 'Levi', sodankyla: 'Sodankylä', yllas: 'Ylläs',
      saariselka: 'Saariselkä', enontekio: 'Enontekiö', utsjoki: 'Utsjoki',
    },
    duodjiH2: 'Näin tunnistat aidon saamelaisen duodjin',
    duodjiBody: 'Duodji on saamelaisten tekemää käsityötä, jossa käytetään perinteisiä materiaaleja ja tekotapoja. Matkamuistoimitaatio kopioi ulkonäön ilman tekijää ja perinnettä. Ero on merkityksellinen sille yhteisölle, jonka kulttuurista on kyse, ja valtuutettu myyjä osaa kertoa, kuka esineen on tehnyt.',
    duodjiAuthorized: 'Valtuutettu saamelaiskäsityön myyjä',
    listingH2: 'Omistatko lappilaisen kaupan?',
    listingBody: 'Listaus on ilmainen kaikille lappilaisille yrityksille. Kerro, keitä olette, miksi näkyvyytenne on nyt heikko ja mitä muuttuisi, jos asiakkaat löytäisivät teidät.',
    listingCta: 'Ota yhteyttä',
  },
}

/**
 * 🔴 KÄÄNNÖSMALLI (2.8.2026). Kymmenen kieltä osoitti aiemmin suoraan
 * `en`-objektiin, joten saksankielisellä tuotesivulla luki "Material / Size /
 * Colour" ja kategoriasivun H1 oli englanniksi.
 *
 * `over()` antaa kielelle englannin POHJAKSI ja kirjoittaa annetut lohkot
 * päälle. Lohko on pienin yksikkö: annettu `product` korvaa koko lohkon,
 * antamatta jätetty putoaa englantiin. Näin kesken jäänyt kieli ei koskaan
 * näytä puolikasta lohkoa, jossa puolet riveistä on käännetty ja puolet ei —
 * lukijalle johdonmukainen englanti on parempi kuin sekakieli. Jos haluat
 * kääntää lohkosta vain osan, levitä englanti eteen: `{ ...en.shipping, … }`.
 *
 * Vaiheistus: 2.8. käännettiin ensin `category.names` ja `product.specLabels`,
 * samana päivänä loput. Kaikki kymmenen kieltä kääntävät nyt jokaisen lohkon.
 */
interface Over {
  nav?: ShopCopy['nav']
  home?: ShopCopy['home']
  category?: ShopCopy['category']
  product?: ShopCopy['product']
  faqAnswerFixes?: ShopCopy['faqAnswerFixes']
  experience?: ShopCopy['experience']
  shipping?: ShopCopy['shipping']
  boutique?: ShopCopy['boutique']
}

const over = (o: Over): ShopCopy => ({ ...en, ...o })

const de: ShopCopy = over({
  nav: { shop: 'Shop', guides: 'Geschenkideen', shipping: 'Versand', allProducts: 'Alle Produkte' },
  home: {
    heroTitle: 'Finnische Geschenke und',
    heroTitleAccent: 'Souvenirs aus Lappland',
    heroLead: 'Wählen Sie ein Land, und Sie sehen nur Geschenke, die dorthin geliefert werden. Verkauft und verschickt werden sie von finnischen oder nordischen Shops.',
    categoriesH2: 'Was man in Lappland kauft',
    categoriesSub: 'Design, Kleidung, Handwerk, Süßes, Beerenpulver und Erlebnisgeschenke.',
    featuredH2: 'Geschenke und Souvenirs aus Partnershops',
    featuredSub: 'Die Preise stammen von den Seiten der Shops.',
    valueProp: {
      h2: 'So kaufen Sie ein Geschenk',
      sub: 'Wir suchen und prüfen die Produkte. Sie kaufen direkt im Shop.',
      steps: [
        { title: 'Geschenk auswählen', description: 'Preis, Material und Größe stehen auf einer Seite.' },
        { title: 'Lieferland prüfen', description: 'Auf der Produktkarte steht, ob der Shop in Ihr Land liefert.' },
        { title: 'Im Shop kaufen', description: 'Sie bezahlen beim Shop, und er verschickt das Paket. Es gelten seine Liefer-, Rückgabe- und Garantiebedingungen.' },
      ],
    },
    promises: {
      h2: 'Gut zu wissen vor dem Kauf',
      sub: '',
      items: [
        { title: 'Wir erhalten eine Provision', description: 'Der Shop zahlt sie an uns.' },
        { title: 'Wir verkaufen kein samisches Handwerk', description: 'Kaufen Sie es direkt in der Werkstatt oder bei autorisierten Händlern, und achten Sie auf das Zeichen Sámi Duodji.' },
      ],
    },
  },
  category: {
    names: {
      design: 'Finnisches Design',
      clothing: 'Kleidung und Strick',
      handicrafts: 'Finnisches Handwerk',
      treats: 'Süßes und kulinarische Geschenke',
      superfoods: 'Arktische Beerenpulver',
      merch: 'Lappland-Shirts und Merch',
      experiences: 'Erlebnisgeschenke aus Lappland',
      gear: 'Kleidung und Ausrüstung für Lappland',
    },
    intro: {
      design: 'Moomin-Becher, Glas von Iittala, Marimekko und Holzschmuck von Aarikka. Finnisches Design, das wirklich mit nach Hause reist. Jedes Stück verschickt der finnische oder nordische Shop, der es verkauft.',
      clothing: 'Hardshelljacken von Halti, Streetwear von Makia aus Helsinki und Merinostrick von North Outdoor, gestrickt in der eigenen Fabrik in Oulu.',
      handicrafts: 'Marttiini-Messer aus Rovaniemi, Campinggeschirr von Kupilka, Leinen von Lapuan Kankurit aus Lapua und Keramik von Pentik aus Posio. Handwerk, das benutzt wird, statt im Regal zu stehen.',
      treats: 'Finnische Süßigkeiten und kulinarische Geschenke wie Salmiak, Fazer-Schokolade, Tee von Nordqvist und Moomin, Kaffee von Paulig, getrocknetes Rentierfleisch und Moltebeerkonfitüre. Die Einfuhrregeln sind von Land zu Land verschieden, beachten Sie deshalb den Lieferhinweis auf der Produktkarte.',
      superfoods: 'Arktische Beerenpulver, Chaga und die in Rovaniemi hergestellten Kräuterprodukte von Arctic Warriors, von finnischen Erzeugern.',
      merch: 'Unser eigener #LAPLANDVIBES-Druck auf T-Shirts, Hoodies und Caps. Der Druckshop ist noch nicht offen, hier gibt es heute also nichts zu kaufen. Der Newsletter sagt Bescheid, wenn es so weit ist.',
      experiences: 'Nordlichttouren, Huskyschlittenfahrten und das Weihnachtsmanndorf, jetzt als Geschenk gekauft und erst gebucht, wenn die beschenkte Person ein Datum wählt.',
      gear: 'Merino-Unterwäsche, Skibrillen, Stirnlampen, Spikeschuhe und Winterkleidung für Kinder aus finnischen Outdoor-Shops. Das brauchen Sie zusätzlich zu Overall und Stiefeln vom Safarianbieter.',
    },
    productCount: (n) => (n === 1 ? '1 Produkt' : `${n} Produkte`),
    filteredCount: (shown, total, country) => `Lieferland ${country}, ${shown} von ${total} Produkten`,
    showAll: 'Alle anzeigen',
    emptyCategory:
      'Wir ergänzen diese Kategorie noch. Sehen Sie sich in der Zwischenzeit die anderen Kategorien an oder werfen Sie einen Blick in die Geschenkideen.',
    emptyForCountry: 'Noch keines der Produkte dieser Kategorie wird in Ihr Land geliefert. Wechseln Sie das Lieferland, um alles zu sehen.',
  },
  product: {
    buyAt: (partner) => `Kaufen bei ${partner}`,
    priceFrom: (value, currency) => {
      const eur = approxEur(value, currency)
      return eur ? `ab ${fmt(value, currency, 'de-DE')} (ca. ${eur} €)` : `ab ${fmt(value, currency, 'de-DE')}`
    },
    priceNote: (date, partner) => `Preis am ${date} bei ${partner} abgelesen. Den Endpreis legt der Shop fest.`,
    checkoutNote: 'Den Kauf schließen Sie im Partnershop ab. Zahlung und Lieferung wickeln wir nicht ab.',
    illustrativeImage: 'Symbolbild, nicht der genaue Artikel. Die Produktfotos finden Sie auf der Seite des Partners.',
    imageCredit: (partner) => `Produktfoto: ${partner}`,
    related: 'Mehr aus dieser Kategorie',
    backToCategory: 'Zurück zur Kategorie',
    viewProduct: 'Produkt ansehen',
    outOfStock: 'Ausverkauft',
    seeAlternatives: 'Alternativen',
    outOfStockH2: 'Im Partnershop ausverkauft',
    outOfStockNote: (date, partner) => `Dieser Artikel ist seit dem ${date} im Partnershop ${partner} ausverkauft. Wir prüfen die Verfügbarkeit wöchentlich.`,
    sameShelf: 'Im selben Regal verfügbar',
    detailsH2: 'Produktdaten',
    specLabels: {
      material: 'Material',
      size: 'Größe',
      weight: 'Gewicht',
      volume: 'Inhalt',
      origin: 'Herkunft',
      contents: 'Lieferumfang',
      color: 'Farbe',
      care: 'Pflege',
      shelfLife: 'Haltbarkeit',
    },
    ingredientsH3: 'Zutaten',
    allergensH3: 'Allergene',
    detailsSource: (partner, date) => `Produktdaten: ${partner}, abgerufen am ${date}`,
  },
  faqAnswerFixes: {
    1: 'Ja. Duodji ist das samische Wort für traditionelles Handwerk, und die runde Marke „Sámi Duodji“ ist ein Echtheitszeichen, das für Arbeiten samischer Handwerkerinnen und Handwerker mit traditionellen Methoden und Materialien vergeben wird. Wer ein Stück mit diesem Zeichen wählt oder direkt bei einer namentlich genannten samischen Werkstatt oder einem autorisierten Händler kauft, lässt das Geld in der Gemeinschaft und bekommt echte Arbeit statt einer Fabrikimitation. LaplandGifts führt überhaupt kein samisches Handwerk. Wir verweisen lieber auf einen Duodji-Händler, als Ihnen eine Nachahmung zu verkaufen.',
    2: 'Manche ja, manche nicht. Auf jeder Produktkarte steht, in welche Länder der Shop liefert. Für Lebensmittel gelten strengere Regeln, getrocknetes Rentierfleisch darf zum Beispiel nicht nach Großbritannien, in die USA oder nach Japan geschickt werden.',
    5: 'Bestellen Sie für den Versand ins Ausland spätestens im November. Den genauen letzten Bestelltag nennt der Shop auf seiner Seite.',
  },
  experience: {
    voucherH2: 'Erlebnis-Geschenkkarten',
    voucherNote:
      'Gekauft bei Elämyslahjat.fi und per E-Mail zugestellt. Die beschenkte Person bucht das Datum, eingelöst wird das Erlebnis in Lappland.',
    priceNote: (price) => `Ab ${price}`,
    priceAsOf: (asOf) => `Ab-Preise, abgerufen am ${asOf} bei GetYourGuide. Der genaue Preis hängt vom gewählten Datum ab.`,
    groups: {
      aurora: 'Nordlichter',
      husky: 'Huskyfahrten',
      reindeer: 'Rentiere',
      icebreaker: 'Eisbrecherfahrt',
      snowmobile: 'Schneemobil-Safaris',
      nature: 'Natur und Nationalparks',
      sauna: 'Sauna und Eisbaden',
      santa: 'Weihnachtsmann und Schnee',
      kids: 'Für Kinder',
      culture: 'Museen und Architektur',
    },
    duration: (value) => `Dauer ${value}`,
    viewOnGyg: 'Verfügbarkeit ansehen',
  },
  shipping: {
    worldwide: 'Weltweiter Versand',
    euOnly: 'Versand nur innerhalb der EU',
    fiOnly: 'Versand nur innerhalb Finnlands',
    zoneShort: { worldwide: 'Weltweit', eu: 'Nur EU', fi: 'Nur Finnland' },
    exceptShort: (zone, count) => `${zone}, ${count} ${count === 1 ? 'Ausnahme' : 'Ausnahmen'}`,
    exceptNote: (countries) => `Kein Versand in diese Länder: ${countries.join(', ')}.`,
    selectorLabel: 'Lieferland',
    selectorAll: 'Alle Länder',
    title: 'Versand',
    table: { shop: 'Partnershop', area: 'Liefergebiet', checked: 'Geprüft' },
    foodRules: {
      title: 'Welche Lebensmittel und welches Fleisch wohin verschickt werden dürfen',
      intro: 'Beerenpulver, Marmelade und Schokolade dürfen frei verschickt werden. Für getrocknetes Rentierfleisch und anderes Fleisch gilt das nicht. Die Regeln legt das Zielland fest, nicht wir.',
      rows: [
        { area: 'Europäische Union', rule: 'Erlaubt. Fleischerzeugnisse dürfen zwischen den Mitgliedstaaten frei versandt werden.' },
        { area: 'Norwegen', rule: 'Aus der EU erlaubt, bei der Ankunft werden jedoch Zoll und Mehrwertsteuer erhoben.' },
        { area: 'Vereinigtes Königreich', rule: 'Nicht möglich. Seit April 2025 darf Fleisch von Hirscharten, zu denen auch das Rentier gehört, nicht mehr aus der EU eingeführt werden.' },
        { area: 'Vereinigte Staaten', rule: 'Nicht per Post. Reisende dürfen Trockenfleisch aus Finnland mit Herkunftsnachweis mitnehmen, ein Postpaket gilt aber als kommerzielle Einfuhr.' },
        { area: 'Japan', rule: 'Nicht möglich. Fleisch braucht unabhängig vom Transportweg ein amtliches Untersuchungszeugnis, und Postpakete werden ausdrücklich genannt.' },
      ],
    },
  },
  boutique: {
    hubTitle: 'Boutiquen in Lappland',
    hubLead: 'Wo Sie Handwerk aus Lappland kaufen, direkt in den Läden.',
    hubIntro: 'Jeder Laden hier ist ein Unternehmen aus Lappland. Manche versenden weltweit, andere besuchen Sie vor Ort, und jeder Link führt auf die eigene Seite des Unternehmens.',
    townsH2: 'Nach Ort',
    elsewhereH2: 'Anderswo in Lappland',
    filterAll: 'Alle',
    filterOnline: 'Versand zu Ihnen',
    filterPhysical: 'Vor Ort besuchen',
    onlineBadge: 'ONLINESHOP',
    physicalBadge: 'LADEN',
    count: (n: number) => (n === 1 ? '1 Boutique' : `${n} Boutiquen`),
    visitH2: 'Vor Ort besuchen',
    shopAtH2: 'Von zu Hause bestellen',
    outboundCta: 'Zur Website des Ladens',
    crossSellH2: 'So etwas online kaufen',
    crossSellCta: 'Kategorie ansehen',
    townNames: {
      rovaniemi: 'Rovaniemi', inari: 'Inari', posio: 'Posio',
      levi: 'Levi', sodankyla: 'Sodankylä', yllas: 'Ylläs',
      saariselka: 'Saariselkä', enontekio: 'Enontekiö', utsjoki: 'Utsjoki',
    },
    duodjiH2: 'So erkennen Sie echtes samisches Duodji',
    duodjiBody: 'Duodji ist samisches Handwerk, hergestellt von samischen Kunsthandwerkern mit traditionellen Materialien und Techniken. Souvenir-Imitationen kopieren das Aussehen ohne die Person und die Tradition dahinter. Für die Gemeinschaft, um deren Kultur es geht, ist dieser Unterschied wichtig, und ein autorisierter Händler kann Ihnen sagen, wer das Stück gefertigt hat.',
    duodjiAuthorized: 'Autorisierter Händler für samisches Duodji',
    listingH2: 'Führen Sie einen Laden in Lappland?',
    listingBody: 'Ein Eintrag ist für jedes Unternehmen aus Lappland kostenlos. Erzählen Sie uns, wer Sie sind, warum Ihre Sichtbarkeit derzeit schwach ist und was sich ändern würde, wenn Kunden Sie fänden.',
    listingCta: 'Kontakt aufnehmen',
  },
})

const sv: ShopCopy = over({
  nav: { shop: 'Butik', guides: 'Presenttips', shipping: 'Frakt', allProducts: 'Alla produkter' },
  home: {
    heroTitle: 'Finska presenter och',
    heroTitleAccent: 'souvenirer från Lappland',
    heroLead: 'Välj land, så ser du bara presenter som levereras dit. Varje produkt säljs och skickas av en finsk eller nordisk butik.',
    categoriesH2: 'Vad man köper i Lappland',
    categoriesSub: 'Design, kläder, hantverk, godis, bärpulver och upplevelsepresenter.',
    featuredH2: 'Presenter och souvenirer från partnerbutiker',
    featuredSub: 'Priserna är hämtade från butikernas egna sidor.',
    valueProp: {
      h2: 'Så köper du en present',
      sub: 'Vi letar upp och kontrollerar produkterna. Du köper dem direkt i butiken.',
      steps: [
        { title: 'Välj en present', description: 'Du ser pris, material och storlek på samma sida.' },
        { title: 'Kolla landet', description: 'Produktkortet visar om butiken skickar till ditt land.' },
        { title: 'Köp i butiken', description: 'Du betalar till butiken, och den skickar paketet. Butikens villkor för leverans, retur och garanti gäller.' },
      ],
    },
    promises: {
      h2: 'Bra att veta före köpet',
      sub: '',
      items: [
        { title: 'Vi får provision på köpet', description: 'Butiken betalar den till oss.' },
        { title: 'Vi säljer inte samiskt hantverk', description: 'Köp det direkt av hantverkaren eller en auktoriserad säljare och leta efter märket Sámi Duodji.' },
      ],
    },
  },
  category: {
    names: {
      design: 'Finsk design',
      clothing: 'Kläder och stickat',
      handicrafts: 'Finskt hantverk',
      treats: 'Sötsaker och matpresenter',
      superfoods: 'Arktiska bärpulver',
      merch: 'Lapplandströjor och merch',
      experiences: 'Upplevelsepresenter från Lappland',
      gear: 'Kläder och utrustning för finska Lappland',
    },
    intro: {
      design: 'Muminmuggar, glas från Iittala, Marimekko och träsmycken från Aarikka. Det är finsk design som faktiskt följer med hem. Varje sak skickas av den finska eller nordiska butik som säljer den.',
      clothing: 'Skaljackor från Halti, streetwear från Makia i Helsingfors och merinostickat från North Outdoor, stickat i egen fabrik i Uleåborg.',
      handicrafts: 'Marttiinis knivar från Rovaniemi, Kupilkas friluftskärl, linne från Lapuan Kankurit i Lappo och keramik från Pentik i Posio. Hantverk som används i stället för att stå på en hylla.',
      treats: 'Finska sötsaker och matpresenter som salmiak, choklad från Fazer, te från Nordqvist och Mumin, kaffe från Paulig, torkat renkött och hjortronsylt. Införselreglerna skiljer sig åt mellan länder, så läs fraktinformationen på produktkortet.',
      superfoods: 'Arktiska bärpulver, chaga och Arctic Warriors örtprodukter tillverkade i Rovaniemi, från finska producenter.',
      merch: 'Vårt eget #LAPLANDVIBES-tryck på t-shirtar, hoodies och kepsar. Tryckbutiken är ännu inte öppen, så här finns inget att köpa i dag. Nyhetsbrevet berättar när den öppnar.',
      experiences: 'Norrskensturer, hundspannsturer och Jultomtens by, köpta som present nu och bokade när mottagaren väljer ett datum.',
      gear: 'Merinounderställ, skidglasögon, pannlampor, dubbskor och vinterkläder för barn från finska friluftsbutiker. Det här behöver du utöver overallen och kängorna som safariföretaget i finska Lappland lånar ut.',
    },
    productCount: (n) => (n === 1 ? '1 produkt' : `${n} produkter`),
    filteredCount: (shown, total, country) => `${shown} av ${total} produkter levereras till ${country}`,
    showAll: 'Visa alla',
    emptyCategory:
      'Vi fyller fortfarande på den här kategorin. Titta under tiden i de andra kategorierna eller läs presenttipsen.',
    emptyForCountry: 'Ingen av produkterna i den här kategorin skickas ännu till ditt land. Byt leveransland för att se allt.',
  },
  product: {
    buyAt: (partner) => `Köp hos ${partner}`,
    priceFrom: (value, currency) => {
      const eur = approxEur(value, currency)
      return eur ? `från ${fmt(value, currency, 'sv-SE')} (cirka ${eur} €)` : `från ${fmt(value, currency, 'sv-SE')}`
    },
    priceNote: (date, partner) => `Priset avläst hos ${partner} den ${date}. Butiken sätter slutpriset.`,
    checkoutNote: 'Du slutför köpet i partnerbutiken. Vi hanterar varken din betalning eller din leverans.',
    illustrativeImage: 'Stämningsbild som inte visar just den här varan. Produktbilderna finns på partnerns sida.',
    imageCredit: (partner) => `Produktbild: ${partner}`,
    related: 'Mer i den här kategorin',
    backToCategory: 'Tillbaka till kategorin',
    viewProduct: 'Visa produkt',
    outOfStock: 'Slut i lager',
    seeAlternatives: 'Visa alternativ',
    outOfStockH2: 'Slut i partnerbutiken',
    outOfStockNote: (date, partner) => `Produkten har varit slut i partnerbutiken ${partner} sedan den ${date}. Vi kontrollerar lagerstatus varje vecka.`,
    sameShelf: 'I lager på samma hylla',
    detailsH2: 'Produktuppgifter',
    specLabels: {
      material: 'Material',
      size: 'Storlek',
      weight: 'Vikt',
      volume: 'Volym',
      origin: 'Ursprung',
      contents: 'Innehåll',
      color: 'Färg',
      care: 'Skötsel',
      shelfLife: 'Hållbarhet',
    },
    ingredientsH3: 'Ingredienser',
    allergensH3: 'Allergener',
    detailsSource: (partner, date) => `Produktuppgifter: ${partner}, avlästa ${date}`,
  },
  faqAnswerFixes: {
    1: 'Ja. Duodji är det samiska ordet för traditionellt hantverk, och det runda varumärket Sámi Duodji är ett äkthetsmärke som ges till hantverk gjort av samiska hantverkare med traditionella metoder och material. Om du väljer en vara med märket, eller köper direkt av en namngiven samisk hantverkare eller en auktoriserad återförsäljare, stannar pengarna i den samiska gemenskapen och du får ett äkta arbete i stället för en fabriksimitation. LaplandGifts har inget samiskt hantverk alls i sortimentet. Vi hänvisar hellre till en duodji-säljare än säljer dig en efterapning.',
    2: 'En del gör det, andra inte. På varje produktkort står vilka länder butiken skickar till. Reglerna för mat är strängare, och torkat renkött får till exempel inte skickas till Storbritannien, USA eller Japan.',
    5: 'Beställ senast i november om paketet ska utomlands. Den exakta sista beställningsdagen står på butikens egen sida.',
  },
  experience: {
    voucherH2: 'Upplevelsepresentkort',
    voucherNote:
      'Köps från Elämyslahjat.fi och levereras per e-post. Mottagaren bokar datumet, och upplevelsen löses in i Lappland.',
    priceNote: (price) => `Från ${price}`,
    priceAsOf: (asOf) => `Startpriserna avlästa på GetYourGuide ${asOf}. Det exakta priset beror på vilket datum du väljer.`,
    groups: {
      aurora: 'Norrsken',
      husky: 'Hundspann',
      reindeer: 'Renar',
      icebreaker: 'Isbrytarkryssning',
      snowmobile: 'Skotersafarier',
      nature: 'Natur och nationalparker',
      sauna: 'Bastu och isbad',
      santa: 'Jultomten och snö',
      kids: 'För barn',
      culture: 'Museer och arkitektur',
    },
    duration: (value) => `Längd ${value}`,
    viewOnGyg: 'Se tillgänglighet',
  },
  shipping: {
    worldwide: 'Frakt över hela världen',
    euOnly: 'Frakt endast inom EU',
    fiOnly: 'Frakt endast inom Finland',
    zoneShort: { worldwide: 'Hela världen', eu: 'Endast EU', fi: 'Endast Finland' },
    // Ruotsissa "undantag" on sama yksikössä ja monikossa, joten ei ternaaria.
    exceptShort: (zone, count) => `${zone}, ${count} undantag`,
    exceptNote: (countries) => `Skickas inte till dessa länder: ${countries.join(', ')}.`,
    selectorLabel: 'Leverans till',
    selectorAll: 'Alla länder',
    title: 'Frakt',
    table: { shop: 'Partnerbutik', area: 'Leveransområde', checked: 'Kontrollerat' },
    foodRules: {
      title: 'Vilken mat och vilket kött som får postas vart',
      intro: 'Bärpulver, sylt och choklad går bra att skicka. Det gör inte torkat renkött och annat kött. Reglerna bestäms av mottagarlandet, inte av oss.',
      rows: [
        { area: 'Europeiska unionen', rule: 'Tillåtet. Köttprodukter får skickas fritt mellan medlemsländerna.' },
        { area: 'Norge', rule: 'Tillåtet från EU, men tull och moms tas ut vid ankomsten.' },
        { area: 'Storbritannien', rule: 'Går inte. Sedan april 2025 får kött från hjortdjur, dit renen hör, inte föras in från EU.' },
        { area: 'USA', rule: 'Inte per post. En resenär får bära med sig torkat kött från Finland med ursprungshandlingar, men ett postpaket räknas som kommersiell import.' },
        { area: 'Japan', rule: 'Går inte. Kött kräver ett officiellt kontrollintyg oavsett transportsätt, och postpaket nämns särskilt.' },
      ],
    },
  },
  boutique: {
    hubTitle: 'Butiker i Lappland',
    hubLead: 'Här köper du lappländskt hantverk, direkt i butikerna.',
    hubIntro: 'Varje butik här är ett lappländskt företag. Vissa skickar hem till dig, andra besöker du på plats, och varje länk går till företagets egen webbplats.',
    townsH2: 'Efter ort',
    elsewhereH2: 'På andra håll i Lappland',
    filterAll: 'Alla',
    filterOnline: 'Skickar hem',
    filterPhysical: 'Besök på plats',
    onlineBadge: 'NÄTBUTIK',
    physicalBadge: 'BUTIK PÅ PLATS',
    count: (n: number) => (n === 1 ? '1 butik' : `${n} butiker`),
    visitH2: 'Besök på plats',
    shopAtH2: 'Beställ hem',
    outboundCta: 'Gå till deras webbplats',
    crossSellH2: 'Köp sådant här på nätet',
    crossSellCta: 'Bläddra i kategorin',
    townNames: {
      rovaniemi: 'Rovaniemi', inari: 'Inari', posio: 'Posio',
      levi: 'Levi', sodankyla: 'Sodankylä', yllas: 'Ylläs',
      saariselka: 'Saariselkä', enontekio: 'Enontekiö', utsjoki: 'Utsjoki',
    },
    duodjiH2: 'Så känner du igen äkta samisk duodji',
    duodjiBody: 'Duodji är samiskt hantverk tillverkat av samiska hantverkare med traditionella material och tekniker. Souvenirimitationer kopierar utseendet utan hantverkaren och traditionen bakom. Skillnaden betyder något för den gemenskap vars kultur det handlar om, och en auktoriserad återförsäljare kan berätta vem som har gjort föremålet.',
    duodjiAuthorized: 'Auktoriserad återförsäljare av samisk duodji',
    listingH2: 'Driver du en butik i Lappland?',
    listingBody: 'Det är gratis för alla lappländska företag att synas här. Berätta vilka ni är, varför ni syns dåligt just nu och vad som skulle förändras om kunderna hittade er.',
    listingCta: 'Ta kontakt',
  },
})

const fr: ShopCopy = over({
  nav: { shop: 'Boutique', guides: 'Idées cadeaux', shipping: 'Livraison', allProducts: 'Tous les produits' },
  home: {
    heroTitle: 'Cadeaux finlandais et',
    heroTitleAccent: 'souvenirs de Laponie',
    heroLead: 'Choisissez un pays pour ne voir que les cadeaux qui y sont livrés. Chacun est vendu et expédié par une boutique finlandaise ou nordique.',
    categoriesH2: 'Que rapporter de Laponie',
    categoriesSub: 'Design, vêtements, artisanat, douceurs, poudres de baies et expériences à offrir.',
    featuredH2: 'Cadeaux et souvenirs des boutiques partenaires',
    featuredSub: 'Les prix sont relevés sur les pages des boutiques.',
    valueProp: {
      h2: 'Comment acheter un cadeau',
      sub: 'Nous cherchons et vérifions les produits. Vous les achetez directement à la boutique.',
      steps: [
        { title: 'Choisissez un cadeau', description: 'Prix, matières et taille sont sur une même page.' },
        { title: 'Vérifiez le pays', description: 'La fiche indique si la boutique livre chez vous.' },
        { title: 'Achetez à la boutique', description: 'Vous payez la boutique, qui envoie le colis. Ses conditions de livraison, de retour et de garantie s’appliquent.' },
      ],
    },
    promises: {
      h2: 'À savoir avant d’acheter',
      sub: '',
      items: [
        { title: 'Nous touchons une commission', description: 'C’est la boutique qui nous la verse.' },
        { title: 'Nous ne vendons pas d’artisanat sami', description: 'Achetez-le directement à l’artisan ou chez un vendeur agréé, et cherchez la marque Sámi Duodji.' },
      ],
    },
  },
  category: {
    names: {
      design: 'Design finlandais',
      clothing: 'Vêtements et tricots',
      handicrafts: 'Artisanat finlandais',
      treats: 'Douceurs et gourmandises',
      superfoods: 'Poudres de baies arctiques',
      merch: 'T-shirts et souvenirs de Laponie',
      experiences: 'Expériences à offrir en Laponie',
      gear: 'Vêtements et équipement pour la Laponie',
    },
    intro: {
      design: 'Mugs Moomin, verre Iittala, Marimekko et bijoux en bois Aarikka. Le design finlandais que l’on rapporte vraiment chez soi. Chaque pièce part de la boutique finlandaise ou nordique qui la vend.',
      clothing: 'Vestes imperméables Halti, streetwear Makia venu d’Helsinki et tricots mérinos North Outdoor, tricotés dans son propre atelier à Oulu.',
      handicrafts: 'Couteaux Marttiini de Rovaniemi, vaisselle de camping Kupilka, lin Lapuan Kankurit de Lapua et céramique Pentik de Posio. De l’artisanat qui sert au lieu de rester sur une étagère.',
      treats: 'Douceurs et cadeaux gourmands finlandais, comme le salmiakki, le chocolat Fazer, les thés Nordqvist et Moomin, le café Paulig, la viande de renne séchée et la confiture de plaquebière. Les règles d’importation varient selon les pays, lisez donc la note de livraison sur chaque fiche.',
      superfoods: 'Poudres de baies arctiques, chaga et produits à base de plantes Arctic Warriors fabriqués à Rovaniemi. Tous viennent de producteurs finlandais.',
      merch: 'Notre propre impression #LAPLANDVIBES sur t-shirts, sweats et casquettes. L’atelier d’impression n’est pas encore ouvert, il n’y a donc rien à acheter ici aujourd’hui. La newsletter vous préviendra de l’ouverture.',
      experiences: 'Sorties aurores boréales, traîneaux à chiens et village du père Noël, achetés en cadeau maintenant et réservés quand la personne choisit sa date.',
      gear: 'Sous-couches mérinos, masques de ski, lampes frontales, chaussures à crampons et tenues d’hiver pour enfant, de boutiques finlandaises. C’est ce qu’il vous faut en plus de la combinaison et des bottes prêtées pour le safari.',
    },
    productCount: (n) => (n === 1 ? '1 produit' : `${n} produits`),
    filteredCount: (shown, total, country) => `Pays de livraison ${country}, ${shown} produits sur ${total}`,
    showAll: 'Tout afficher',
    emptyCategory:
      'Nous complétons encore cette catégorie. En attendant, parcourez les autres catégories ou consultez les idées cadeaux.',
    emptyForCountry: 'Aucun produit de cette catégorie n’est encore livré dans votre pays. Changez de pays de livraison pour tout voir.',
  },
  product: {
    buyAt: (partner) => `Acheter chez ${partner}`,
    priceFrom: (value, currency) => {
      const eur = approxEur(value, currency)
      return eur ? `à${NB}partir${NB}de ${fmt(value, currency, 'fr-FR')} (environ ${eur} €)` : `à${NB}partir${NB}de ${fmt(value, currency, 'fr-FR')}`
    },
    priceNote: (date, partner) => `Prix relevé chez ${partner} le ${date}. C’est la boutique qui fixe le prix final.`,
    checkoutNote: 'Vous finalisez l’achat dans la boutique partenaire. Nous ne gérons ni votre paiement ni votre livraison.',
    illustrativeImage: 'Photo d’illustration, ce n’est pas l’article exact. Les photos du produit sont sur la page du partenaire.',
    imageCredit: (partner) => `Photo produit : ${partner}`,
    related: 'Plus dans cette catégorie',
    backToCategory: 'Retour à la catégorie',
    viewProduct: 'Voir le produit',
    outOfStock: 'Rupture de stock',
    seeAlternatives: 'Autres idées',
    outOfStockH2: 'Rupture de stock chez le marchand',
    outOfStockNote: (date, partner) => `Ce produit est en rupture de stock chez notre partenaire ${partner} depuis le ${date}. Nous vérifions la disponibilité chaque semaine.`,
    sameShelf: 'En stock dans le même rayon',
    detailsH2: 'Informations produit',
    specLabels: {
      material: 'Matière',
      size: 'Taille',
      weight: 'Poids',
      volume: 'Volume',
      origin: 'Origine',
      contents: 'Contenu',
      color: 'Couleur',
      care: 'Entretien',
      shelfLife: 'Conservation',
    },
    ingredientsH3: 'Ingrédients',
    allergensH3: 'Allergènes',
    detailsSource: (partner, date) => `Informations produit : ${partner}, relevées le ${date}`,
  },
  faqAnswerFixes: {
    1: 'Oui. Duodji est le mot sami qui désigne l’artisanat traditionnel, et la marque ronde « Sámi Duodji » est un label d’authenticité accordé aux ouvrages réalisés par des artisans samis selon des méthodes et des matériaux traditionnels. En choisissant une pièce qui porte ce label, ou en achetant directement auprès d’un artisan sami dont le nom est indiqué ou d’un vendeur agréé, vous laissez l’argent dans la communauté et vous obtenez un travail authentique, pas une imitation d’usine. LaplandGifts ne propose aucun artisanat sami. Nous préférons vous indiquer un vendeur de duodji plutôt que vous vendre une copie.',
    2: 'Certaines oui, d’autres non. Chaque fiche indique les pays livrés. Les règles sont plus strictes pour la nourriture. La viande de renne séchée, par exemple, ne peut pas être envoyée au Royaume-Uni, aux États-Unis ni au Japon.',
    5: 'Pour une livraison à l’étranger, commandez en novembre au plus tard. La date limite exacte figure sur le site de la boutique.',
  },
  experience: {
    voucherH2: 'Cartes cadeaux expérience',
    voucherNote:
      'Achetées sur Elämyslahjat.fi et livrées par e-mail. La personne qui les reçoit choisit la date, et l’expérience se vit en Laponie.',
    priceNote: (price) => `À partir de ${price}`,
    priceAsOf: (asOf) => `Prix de départ relevés sur GetYourGuide le ${asOf}. Le prix exact dépend de la date choisie.`,
    groups: {
      aurora: 'Aurores boréales',
      husky: 'Traîneaux à chiens',
      reindeer: 'Rennes',
      icebreaker: 'Croisière brise-glace',
      snowmobile: 'Safaris en motoneige',
      nature: 'Nature et parcs nationaux',
      sauna: 'Sauna et bain glacé',
      santa: 'Père Noël et neige',
      kids: 'Pour les enfants',
      culture: 'Musées et architecture',
    },
    duration: (value) => `Durée ${value}`,
    viewOnGyg: 'Voir les disponibilités',
  },
  shipping: {
    worldwide: 'Livraison dans le monde entier',
    euOnly: 'Livraison dans l’UE uniquement',
    fiOnly: 'Livraison en Finlande uniquement',
    zoneShort: { worldwide: 'Monde entier', eu: 'UE uniquement', fi: 'Finlande uniquement' },
    exceptShort: (zone, count) => `${zone}, ${count} ${count === 1 ? 'exception' : 'exceptions'}`,
    exceptNote: (countries) => `Pas de livraison vers ces pays : ${countries.join(', ')}.`,
    selectorLabel: 'Livraison',
    selectorAll: 'Tous les pays',
    title: 'Livraison',
    table: { shop: 'Boutique partenaire', area: 'Zone de livraison', checked: 'Vérifié' },
    foodRules: {
      title: 'Quels aliments et quelles viandes peut-on envoyer, et où ?',
      intro: 'Les poudres de baies, la confiture et le chocolat s’envoient sans restriction. Ce n’est pas le cas de la viande de renne séchée ni des autres viandes. Les règles sont fixées par le pays de destination, pas par nous.',
      rows: [
        { area: 'Union européenne', rule: 'Autorisé. Les produits carnés circulent librement entre les États membres.' },
        { area: 'Norvège', rule: 'Autorisé depuis l’Union européenne, mais des droits de douane et la TVA sont perçus à l’arrivée.' },
        { area: 'Royaume-Uni', rule: 'Impossible. Depuis avril 2025, la viande de cervidés, renne compris, ne peut plus être importée depuis l’Union européenne.' },
        { area: 'États-Unis', rule: 'Pas par la poste. Un voyageur peut emporter de la viande séchée de Finlande avec les documents d’origine, mais un colis postal compte comme une importation commerciale.' },
        { area: 'Japon', rule: 'Impossible. La viande exige un certificat d’inspection officiel quel que soit le mode de transport, et les colis postaux sont nommément visés.' },
      ],
    },
  },
  boutique: {
    hubTitle: 'Boutiques de Laponie',
    hubLead: 'Où acheter de l’artisanat de Laponie, directement en boutique.',
    hubIntro: 'Chaque boutique de cette page est une entreprise de Laponie. Certaines expédient chez vous, d’autres se visitent sur place, et chaque lien mène au site de l’entreprise.',
    townsH2: 'Par localité',
    elsewhereH2: 'Ailleurs en Laponie',
    filterAll: 'Toutes',
    filterOnline: 'Livraison à domicile',
    filterPhysical: 'À visiter sur place',
    onlineBadge: 'BOUTIQUE EN LIGNE',
    physicalBadge: 'SUR PLACE',
    count: (n: number) => (n === 1 ? '1 boutique' : `${n} boutiques`),
    visitH2: 'À visiter sur place',
    shopAtH2: 'Commander depuis chez vous',
    outboundCta: 'Aller sur leur site',
    crossSellH2: 'Acheter ce type d’article en ligne',
    crossSellCta: 'Parcourir la catégorie',
    townNames: {
      rovaniemi: 'Rovaniemi', inari: 'Inari', posio: 'Posio',
      levi: 'Levi', sodankyla: 'Sodankylä', yllas: 'Ylläs',
      saariselka: 'Saariselkä', enontekio: 'Enontekiö', utsjoki: 'Utsjoki',
    },
    duodjiH2: 'Comment reconnaître le vrai duodji sami',
    duodjiBody: 'Le duodji est l’artisanat sami, réalisé par des artisans samis avec des matériaux et des techniques traditionnels. Les imitations pour touristes copient l’apparence sans l’artisan ni la tradition. Cette différence compte pour la communauté dont c’est la culture, et un vendeur agréé peut vous dire qui a fabriqué la pièce.',
    duodjiAuthorized: 'Vendeur agréé de duodji sami',
    listingH2: 'Vous tenez une boutique en Laponie ?',
    listingBody: 'L’inscription est gratuite pour toute entreprise de Laponie. Dites-nous qui vous êtes, pourquoi votre visibilité est faible aujourd’hui et ce qui changerait si les clients vous trouvaient.',
    listingCta: 'Nous contacter',
  },
})

const es: ShopCopy = over({
  nav: { shop: 'Tienda', guides: 'Ideas de regalo', shipping: 'Envíos', allProducts: 'Todos los productos' },
  home: {
    heroTitle: 'Regalos finlandeses y',
    heroTitleAccent: 'souvenirs de Laponia',
    heroLead: 'Elija un país y verá solo los regalos que se envían allí. Cada uno lo vende y lo envía una tienda finlandesa o nórdica.',
    categoriesH2: 'Qué comprar en Laponia',
    categoriesSub: 'Diseño, ropa, artesanía, dulces, polvos de bayas y experiencias para regalar.',
    featuredH2: 'Regalos y souvenirs de tiendas asociadas',
    featuredSub: 'Los precios proceden de las páginas de las propias tiendas.',
    valueProp: {
      h2: 'Cómo comprar un regalo',
      sub: 'Buscamos y comprobamos los productos. Usted los compra directamente en la tienda.',
      steps: [
        { title: 'Elija un regalo', description: 'Precio, materiales y tamaño en una misma página.' },
        { title: 'Compruebe el país', description: 'La ficha indica si la tienda envía a su país.' },
        { title: 'Compre en la tienda', description: 'Usted paga a la tienda y ella envía el paquete. Se aplican sus condiciones de envío, devolución y garantía.' },
      ],
    },
    promises: {
      h2: 'Antes de comprar',
      sub: '',
      items: [
        { title: 'Recibimos una comisión', description: 'La tienda nos la paga a nosotros.' },
        { title: 'No vendemos artesanía sami', description: 'Cómprela directamente al artesano o a un vendedor autorizado, y busque la marca Sámi Duodji.' },
      ],
    },
  },
  category: {
    names: {
      design: 'Diseño finlandés',
      clothing: 'Ropa y punto',
      handicrafts: 'Artesanía finlandesa',
      treats: 'Dulces y regalos gourmet',
      superfoods: 'Polvos de bayas árticas',
      merch: 'Camisetas y souvenirs de Laponia',
      experiences: 'Experiencias de Laponia para regalar',
      gear: 'Ropa y equipo para Laponia',
    },
    intro: {
      design: 'Tazas Moomin, vidrio de Iittala, Marimekko y joyas de madera de Aarikka. Diseño finlandés que de verdad viaja hasta su casa. Cada pieza sale de la tienda finlandesa o nórdica que la vende.',
      clothing: 'Chaquetas técnicas de Halti, ropa urbana de Makia, de Helsinki, y punto de merino de North Outdoor, tejido en su propia fábrica de Oulu.',
      handicrafts: 'Cuchillos Marttiini de Rovaniemi, vajilla de camping Kupilka, lino de Lapuan Kankurit, de Lapua, y cerámica de Pentik, de Posio. Artesanía para usar, no para la estantería.',
      treats: 'Dulces y regalos gourmet finlandeses, como salmiakki, chocolate de Fazer, tés de Nordqvist y Moomin, café Paulig, cecina de reno y mermelada de mora ártica. Las normas de importación cambian según el país, así que mire la nota de envío de cada ficha.',
      superfoods: 'Polvos de bayas árticas, chaga y productos de hierbas de Arctic Warriors hechos en Rovaniemi, de productores finlandeses.',
      merch: 'Nuestra propia estampación #LAPLANDVIBES en camisetas, sudaderas y gorras. El taller de impresión aún no está abierto, así que hoy no hay nada que comprar aquí. El boletín avisará cuando lo esté.',
      experiences: 'Salidas a ver auroras boreales, paseos en trineo de huskies y el pueblo de Papá Noel, comprados como regalo ahora y reservados cuando la persona elija la fecha.',
      gear: 'Capas de merino, gafas de esquí, linternas frontales, calzado con clavos y ropa de invierno infantil, de tiendas finlandesas. Es lo que necesita además del mono y las botas que presta la empresa de safaris.',
    },
    productCount: (n) => (n === 1 ? '1 producto' : `${n} productos`),
    filteredCount: (shown, total, country) => `${shown} de ${total} productos se envían a ${country}`,
    showAll: 'Mostrar todo',
    emptyCategory:
      'Todavía estamos completando esta categoría. Mientras tanto, mire las otras categorías o las ideas de regalo.',
    emptyForCountry: 'Ninguno de los productos de esta categoría llega todavía a su país. Cambie el país de entrega para verlo todo.',
  },
  product: {
    buyAt: (partner) => `Comprar en ${partner}`,
    priceFrom: (value, currency) => {
      const eur = approxEur(value, currency)
      return eur ? `desde ${fmt(value, currency, 'es-ES')} (unos ${eur} €)` : `desde ${fmt(value, currency, 'es-ES')}`
    },
    priceNote: (date, partner) => `Precio consultado en ${partner} el ${date}. La tienda fija el precio final.`,
    checkoutNote: 'La compra se completa en la tienda asociada. Nosotros no gestionamos su pago ni su envío.',
    illustrativeImage: 'Imagen ilustrativa, no es el artículo exacto. Las fotos del producto están en la página de la tienda.',
    imageCredit: (partner) => `Foto del producto: ${partner}`,
    related: 'Más de esta categoría',
    backToCategory: 'Volver a la categoría',
    viewProduct: 'Ver producto',
    outOfStock: 'Agotado',
    seeAlternatives: 'Ver alternativas',
    outOfStockH2: 'Agotado en la tienda asociada',
    outOfStockNote: (date, partner) => `Este producto está agotado en la tienda asociada ${partner} desde el ${date}. Revisamos la disponibilidad cada semana.`,
    sameShelf: 'Disponibles en la misma sección',
    detailsH2: 'Información del producto',
    specLabels: {
      material: 'Material',
      size: 'Tamaño',
      weight: 'Peso',
      volume: 'Volumen',
      origin: 'Origen',
      contents: 'Contenido',
      color: 'Color',
      care: 'Cuidados',
      shelfLife: 'Conservación',
    },
    ingredientsH3: 'Ingredientes',
    allergensH3: 'Alérgenos',
    detailsSource: (partner, date) => `Información del producto: ${partner}, consultada el ${date}`,
  },
  faqAnswerFixes: {
    1: 'Sí. Duodji es la palabra sami para la artesanía tradicional, y la marca redonda «Sámi Duodji» es un sello de autenticidad que se concede a las piezas hechas por artesanos samis con métodos y materiales tradicionales. Elegir una pieza con ese sello, o comprar directamente a un artesano sami con nombre propio o a un vendedor autorizado, deja el dinero en la comunidad y mantiene el trabajo auténtico en lugar de una imitación de fábrica. LaplandGifts no vende ninguna artesanía sami. Preferimos indicarle un vendedor duodji antes que venderle una copia.',
    2: 'Algunas sí y otras no. Cada ficha indica a qué países envía la tienda. Con la comida las normas son más estrictas. Por ejemplo, la carne seca de reno no se puede enviar al Reino Unido, a Estados Unidos ni a Japón.',
    5: 'Para envíos al extranjero, haga el pedido como muy tarde en noviembre. La fecha límite exacta está en la web de la tienda.',
  },
  experience: {
    voucherH2: 'Tarjetas regalo de experiencias',
    voucherNote:
      'Se compran en Elämyslahjat.fi y llegan por correo electrónico. Quien la recibe reserva la fecha, y la experiencia se disfruta en Laponia.',
    priceNote: (price) => `Desde ${price}`,
    priceAsOf: (asOf) => `Precios de partida consultados en GetYourGuide el ${asOf}. El precio exacto depende de la fecha que elija.`,
    groups: {
      aurora: 'Auroras boreales',
      husky: 'Trineos de huskies',
      reindeer: 'Renos',
      icebreaker: 'Crucero en rompehielos',
      snowmobile: 'Safaris en motonieve',
      nature: 'Naturaleza y parques nacionales',
      sauna: 'Sauna y baño helado',
      santa: 'Papá Noel y nieve',
      kids: 'Para niños',
      culture: 'Museos y arquitectura',
    },
    duration: (value) => `Duración ${value}`,
    viewOnGyg: 'Ver disponibilidad',
  },
  shipping: {
    worldwide: 'Envío a todo el mundo',
    euOnly: 'Envío solo dentro de la UE',
    fiOnly: 'Envío solo dentro de Finlandia',
    zoneShort: { worldwide: 'Todo el mundo', eu: 'Solo UE', fi: 'Solo Finlandia' },
    exceptShort: (zone, count) => `${zone}, ${count} ${count === 1 ? 'excepción' : 'excepciones'}`,
    exceptNote: (countries) => `No se envía a estos países: ${countries.join(', ')}.`,
    selectorLabel: 'Enviar a',
    selectorAll: 'Todos los países',
    title: 'Envíos',
    table: { shop: 'Tienda asociada', area: 'Zona de entrega', checked: 'Comprobado' },
    foodRules: {
      title: 'Qué alimentos y carnes se pueden enviar, y adónde',
      intro: 'Los polvos de bayas, la mermelada y el chocolate viajan sin problema. La cecina de reno y el resto de carnes no, y las normas las pone el país de destino, no nosotros.',
      rows: [
        { area: 'Unión Europea', rule: 'Permitido. Los productos cárnicos circulan libremente entre los Estados miembros.' },
        { area: 'Noruega', rule: 'Permitido desde la Unión Europea, pero a la llegada se cobran aranceles e IVA.' },
        { area: 'Reino Unido', rule: 'No es posible. Desde abril de 2025 la carne de cérvido, incluida la de reno, no puede entrar desde la Unión Europea.' },
        { area: 'Estados Unidos', rule: 'Por correo no. Un viajero puede llevar carne seca de Finlandia con documentos de origen, pero un paquete postal cuenta como importación comercial.' },
        { area: 'Japón', rule: 'No es posible. La carne necesita un certificado oficial de inspección sea cual sea el transporte, y los paquetes postales se mencionan expresamente.' },
      ],
    },
  },
  boutique: {
    hubTitle: 'Boutiques de Laponia',
    hubLead: 'Dónde comprar artesanía de Laponia, en las propias tiendas.',
    hubIntro: 'Cada tienda de esta página es una empresa de Laponia. Algunas envían a su casa, otras se visitan en persona, y cada enlace lleva a la web de la empresa.',
    townsH2: 'Por localidad',
    elsewhereH2: 'En otros puntos de Laponia',
    filterAll: 'Todas',
    filterOnline: 'Envían a casa',
    filterPhysical: 'Visitar en persona',
    onlineBadge: 'TIENDA ONLINE',
    physicalBadge: 'TIENDA FÍSICA',
    count: (n: number) => (n === 1 ? '1 tienda' : `${n} tiendas`),
    visitH2: 'Visitar en persona',
    shopAtH2: 'Pedir desde casa',
    outboundCta: 'Ir a su web',
    crossSellH2: 'Comprar algo así por internet',
    crossSellCta: 'Ver la categoría',
    townNames: {
      rovaniemi: 'Rovaniemi', inari: 'Inari', posio: 'Posio',
      levi: 'Levi', sodankyla: 'Sodankylä', yllas: 'Ylläs',
      saariselka: 'Saariselkä', enontekio: 'Enontekiö', utsjoki: 'Utsjoki',
    },
    duodjiH2: 'Cómo reconocer el duodji sami auténtico',
    duodjiBody: 'El duodji es la artesanía sami, hecha por artesanos samis con materiales y técnicas tradicionales. Las imitaciones de souvenir copian el aspecto sin el artesano ni la tradición. La diferencia importa a la comunidad de cuya cultura se trata, y un vendedor autorizado puede decirle quién hizo la pieza.',
    duodjiAuthorized: 'Vendedor autorizado de duodji sami',
    listingH2: '¿Tiene una tienda en Laponia?',
    listingBody: 'Aparecer aquí es gratis para cualquier empresa de Laponia. Cuéntenos quiénes son, por qué ahora tienen poca visibilidad y qué cambiaría si los clientes los encontraran.',
    listingCta: 'Contactar',
  },
})

const it: ShopCopy = over({
  nav: { shop: 'Negozio', guides: 'Idee regalo', shipping: 'Spedizioni', allProducts: 'Tutti i prodotti' },
  home: {
    heroTitle: 'Regali finlandesi e',
    heroTitleAccent: 'souvenir dalla Lapponia',
    heroLead: 'Scelga un paese e vedrà solo i regali che vengono spediti lì. Ognuno è venduto e spedito da un negozio finlandese o nordico.',
    categoriesH2: 'Cosa comprare in Lapponia',
    categoriesSub: 'Design, abbigliamento, artigianato, dolci, polveri di bacche ed esperienze da regalare.',
    featuredH2: 'Regali e souvenir dai negozi partner',
    featuredSub: 'I prezzi provengono dalle pagine dei negozi.',
    valueProp: {
      h2: 'Come acquistare un regalo',
      sub: 'Noi cerchiamo e controlliamo i prodotti. Lei li compra direttamente dal negozio.',
      steps: [
        { title: 'Scelga un regalo', description: 'Prezzo, materiali e misure sono in un’unica pagina.' },
        { title: 'Controlli il paese', description: 'La scheda indica se il negozio spedisce nel Suo paese.' },
        { title: 'Compri dal negozio', description: 'Lei paga il negozio, che spedisce il pacco. Valgono le sue condizioni di consegna, reso e garanzia.' },
      ],
    },
    promises: {
      h2: 'Da sapere prima dell’acquisto',
      sub: '',
      items: [
        { title: 'Riceviamo una commissione', description: 'Ce la paga il negozio.' },
        { title: 'Non vendiamo artigianato sami', description: 'Lo compri direttamente dall’artigiano o da un rivenditore autorizzato e cerchi il marchio Sámi Duodji.' },
      ],
    },
  },
  category: {
    names: {
      design: 'Design finlandese',
      clothing: 'Abbigliamento e maglieria',
      handicrafts: 'Artigianato finlandese',
      treats: 'Dolci e regali gastronomici',
      superfoods: 'Polveri di bacche artiche',
      merch: 'T-shirt e souvenir della Lapponia',
      experiences: 'Esperienze in Lapponia da regalare',
      gear: 'Abbigliamento e attrezzatura per la Lapponia',
    },
    intro: {
      design: 'Tazze Moomin, vetro Iittala, Marimekko e gioielli in legno Aarikka. Il design finlandese che si porta davvero a casa. Ogni pezzo parte dal negozio finlandese o nordico che lo vende.',
      clothing: 'Giacche guscio Halti, streetwear Makia da Helsinki e maglieria in merino North Outdoor, prodotta nel maglificio dell’azienda a Oulu.',
      handicrafts: 'Coltelli Marttiini di Rovaniemi, stoviglie da campeggio Kupilka, lino Lapuan Kankurit di Lapua e ceramica Pentik di Posio. Artigianato da usare, non da mettere in vetrina.',
      treats: 'Dolci e regali gastronomici finlandesi, come salmiakki, cioccolato Fazer, tè Nordqvist e Moomin, caffè Paulig, carne di renna essiccata e confettura di mora artica. Le regole di importazione cambiano da paese a paese, quindi controlli la nota di spedizione su ogni scheda.',
      superfoods: 'Polveri di bacche artiche, chaga e prodotti alle erbe Arctic Warriors realizzati a Rovaniemi, da produttori finlandesi.',
      merch: 'La nostra stampa #LAPLANDVIBES su t-shirt, felpe e cappellini. La stamperia non è ancora aperta, quindi oggi qui non c’è nulla da comprare. Annunceremo l’apertura nella newsletter.',
      experiences: 'Escursioni per l’aurora boreale, slitte trainate dagli husky e il villaggio di Babbo Natale, comprati come regalo ora e prenotati quando chi li riceve sceglie la data.',
      gear: 'Intimo in merino, maschere da sci, torce frontali, scarpe chiodate e capi invernali per bambini, da negozi outdoor finlandesi. È ciò che Le serve oltre alla tuta e agli stivali prestati per il safari.',
    },
    productCount: (n) => (n === 1 ? '1 prodotto' : `${n} prodotti`),
    filteredCount: (shown, total, country) => `Paese di consegna ${country}, ${shown} prodotti su ${total}`,
    showAll: 'Mostra tutti',
    emptyCategory:
      'Stiamo ancora completando questa categoria. Nel frattempo sfogli le altre categorie o dia un’occhiata alle idee regalo.',
    emptyForCountry: 'Nessun prodotto di questa categoria viene ancora spedito nel Suo paese. Cambi il paese di consegna per vedere tutto.',
  },
  product: {
    buyAt: (partner) => `Compra su ${partner}`,
    priceFrom: (value, currency) => {
      const eur = approxEur(value, currency)
      return eur ? `da ${fmt(value, currency, 'it-IT')} (circa ${eur} €)` : `da ${fmt(value, currency, 'it-IT')}`
    },
    priceNote: (date, partner) => `Prezzo rilevato su ${partner} in data ${date}. Il prezzo finale lo stabilisce il negozio.`,
    checkoutNote: 'L’acquisto si conclude nel negozio partner. Non gestiamo né il pagamento né la consegna.',
    illustrativeImage: 'Immagine illustrativa, non l’articolo esatto. Le foto del prodotto sono sulla pagina del partner.',
    imageCredit: (partner) => `Foto prodotto: ${partner}`,
    related: 'Altro da questa categoria',
    backToCategory: 'Torna alla categoria',
    viewProduct: 'Vedi il prodotto',
    outOfStock: 'Esaurito',
    seeAlternatives: 'Vedi alternative',
    outOfStockH2: 'Al momento esaurito nel negozio partner',
    outOfStockNote: (date, partner) => `Il prodotto risulta esaurito nel negozio partner ${partner} dal giorno ${date}. Controlliamo la disponibilità ogni settimana.`,
    sameShelf: 'Disponibili nello stesso reparto',
    detailsH2: 'Informazioni sul prodotto',
    specLabels: {
      material: 'Materiale',
      size: 'Misure',
      weight: 'Peso',
      volume: 'Volume',
      origin: 'Origine',
      contents: 'Contenuto',
      color: 'Colore',
      care: 'Cura',
      shelfLife: 'Conservazione',
    },
    ingredientsH3: 'Ingredienti',
    allergensH3: 'Allergeni',
    detailsSource: (partner, date) => `Informazioni sul prodotto: ${partner}, rilevate in data ${date}`,
  },
  faqAnswerFixes: {
    1: 'Sì. Duodji è la parola sami per l’artigianato tradizionale, e il marchio rotondo «Sámi Duodji» è un’etichetta di autenticità concessa ai manufatti realizzati da artigiani sami con metodi e materiali tradizionali. Scegliere un pezzo che porta quel marchio, o comprare direttamente da un artigiano sami con nome e cognome o da un rivenditore autorizzato, lascia il denaro nella comunità e mantiene il lavoro autentico invece di un’imitazione industriale. LaplandGifts non vende alcun artigianato sami. Preferiamo indicarLe un venditore duodji piuttosto che venderLe una copia.',
    2: 'Alcuni sì, altri no. Ogni scheda indica in quali paesi spedisce il negozio. Per gli alimenti le regole sono più severe. Per esempio, la carne di renna essiccata non si può spedire nel Regno Unito, negli Stati Uniti o in Giappone.',
    5: 'Per la consegna all’estero ordini al più tardi a novembre. La data limite esatta è sul sito del negozio.',
  },
  experience: {
    voucherH2: 'Carte regalo esperienza',
    voucherNote:
      'Si acquistano su Elämyslahjat.fi e arrivano via e-mail. Chi le riceve prenota la data, e l’esperienza si vive in Lapponia.',
    priceNote: (price) => `Da ${price}`,
    priceAsOf: (asOf) => `Prezzi di partenza rilevati su GetYourGuide in data ${asOf}. Il prezzo esatto dipende dalla data scelta.`,
    groups: {
      aurora: 'Aurora boreale',
      husky: 'Slitte con gli husky',
      reindeer: 'Renne',
      icebreaker: 'Crociera sul rompighiaccio',
      snowmobile: 'Safari in motoslitta',
      nature: 'Natura e parchi nazionali',
      sauna: 'Sauna e bagno nel ghiaccio',
      santa: 'Babbo Natale e neve',
      kids: 'Per bambini',
      culture: 'Musei e architettura',
    },
    duration: (value) => `Durata ${value}`,
    viewOnGyg: 'Vedi disponibilità',
  },
  shipping: {
    worldwide: 'Spedizione in tutto il mondo',
    euOnly: 'Spedizione solo nell’UE',
    fiOnly: 'Spedizione solo in Finlandia',
    zoneShort: { worldwide: 'Tutto il mondo', eu: 'Solo UE', fi: 'Solo Finlandia' },
    exceptShort: (zone, count) => `${zone}, ${count} ${count === 1 ? 'eccezione' : 'eccezioni'}`,
    exceptNote: (countries) => `Non si spedisce in questi paesi: ${countries.join(', ')}.`,
    selectorLabel: 'Consegna',
    selectorAll: 'Tutti i paesi',
    title: 'Spedizioni',
    table: { shop: 'Negozio partner', area: 'Zona di consegna', checked: 'Verificato' },
    foodRules: {
      title: 'Quali alimenti e carni si possono spedire, e dove',
      intro: 'Polveri di bacche, marmellata e cioccolato si possono spedire senza problemi. La carne di renna essiccata e le altre carni no. Le regole le stabilisce il paese di destinazione, non noi.',
      rows: [
        { area: 'Unione europea', rule: 'Consentito. I prodotti a base di carne circolano liberamente fra gli Stati membri.' },
        { area: 'Norvegia', rule: 'Consentito se la spedizione parte dall’Unione europea, ma all’arrivo si pagano dazio e IVA.' },
        { area: 'Regno Unito', rule: 'Non è possibile. Da aprile 2025 la carne di cervidi, renna compresa, non può più entrare dall’Unione europea.' },
        { area: 'Stati Uniti', rule: 'Non per posta. Un viaggiatore può portare carne essiccata dalla Finlandia con i documenti di origine, ma un pacco postale conta come importazione commerciale.' },
        { area: 'Giappone', rule: 'Non è possibile. La carne richiede un certificato ufficiale di ispezione qualunque sia il trasporto, e i pacchi postali sono citati espressamente.' },
      ],
    },
  },
  boutique: {
    hubTitle: 'Boutique della Lapponia',
    hubLead: 'Dove comprare artigianato della Lapponia, direttamente in negozio.',
    hubIntro: 'Ogni negozio di questa pagina è un’impresa della Lapponia. Alcuni spediscono a casa, altri si visitano di persona, e ogni link porta al sito dell’azienda.',
    townsH2: 'Per località',
    elsewhereH2: 'Altrove in Lapponia',
    filterAll: 'Tutte',
    filterOnline: 'Spedisce a casa',
    filterPhysical: 'Da visitare',
    onlineBadge: 'NEGOZIO ONLINE',
    physicalBadge: 'NEGOZIO FISICO',
    count: (n: number) => (n === 1 ? '1 boutique' : `${n} boutique`),
    visitH2: 'Da visitare di persona',
    shopAtH2: 'Ordinare da casa',
    outboundCta: 'Vai al loro sito',
    crossSellH2: 'Comprare qualcosa di simile online',
    crossSellCta: 'Sfoglia la categoria',
    townNames: {
      rovaniemi: 'Rovaniemi', inari: 'Inari', posio: 'Posio',
      levi: 'Levi', sodankyla: 'Sodankylä', yllas: 'Ylläs',
      saariselka: 'Saariselkä', enontekio: 'Enontekiö', utsjoki: 'Utsjoki',
    },
    duodjiH2: 'Come riconoscere il vero duodji sami',
    duodjiBody: 'Il duodji è l’artigianato sami, realizzato da artigiani sami con materiali e tecniche tradizionali. Le imitazioni da souvenir copiano l’aspetto senza l’artigiano e la tradizione. La differenza conta per la comunità a cui questa cultura appartiene, e un rivenditore autorizzato può dirLe chi ha realizzato il pezzo.',
    duodjiAuthorized: 'Rivenditore autorizzato di duodji sami',
    listingH2: 'Gestite un negozio in Lapponia?',
    listingBody: 'L’inserimento è gratuito per ogni impresa della Lapponia. Raccontateci chi siete, perché oggi avete poca visibilità e cosa cambierebbe se i clienti vi trovassero.',
    listingCta: 'Contattateci',
  },
})

const nl: ShopCopy = over({
  nav: { shop: 'Winkel', guides: 'Cadeautips', shipping: 'Verzending', allProducts: 'Alle producten' },
  home: {
    heroTitle: 'Finse cadeaus en',
    heroTitleAccent: 'souvenirs uit Lapland',
    heroLead: 'Kies een land en u ziet alleen cadeaus die daar worden bezorgd. Elk cadeau wordt verkocht en verstuurd door een Finse of Noordse winkel.',
    categoriesH2: 'Wat u in Lapland koopt',
    categoriesSub: 'Design, kleding, ambacht, lekkers, bessenpoeders en belevenissen.',
    featuredH2: 'Cadeaus en souvenirs uit partnerwinkels',
    featuredSub: 'De prijzen komen van de pagina’s van de winkels zelf.',
    valueProp: {
      h2: 'Zo koopt u een cadeau',
      sub: 'Wij zoeken en controleren de producten. U koopt ze rechtstreeks bij de winkel.',
      steps: [
        { title: 'Kies een cadeau', description: 'Prijs, materiaal en maat staan op één pagina.' },
        { title: 'Controleer het land', description: 'Op de productkaart staat of de winkel naar uw land verzendt.' },
        { title: 'Koop bij de winkel', description: 'U betaalt de winkel en die verstuurt het pakket. De voorwaarden van de winkel voor levering, retour en garantie gelden.' },
      ],
    },
    promises: {
      h2: 'Goed om te weten',
      sub: '',
      items: [
        { title: 'Wij krijgen commissie', description: 'De winkel betaalt die aan ons.' },
        { title: 'Wij verkopen geen Samisch ambacht', description: 'Koop het bij de maker of een erkende verkoper en let op het merk Sámi Duodji.' },
      ],
    },
  },
  category: {
    names: {
      design: 'Fins design',
      clothing: 'Kleding en breigoed',
      handicrafts: 'Fins ambacht',
      treats: 'Lekkers en eetbare cadeaus',
      superfoods: 'Arctische bessenpoeders',
      merch: 'Lapland-shirts en merch',
      experiences: 'Beleveniscadeaus uit Lapland',
      gear: 'Kleding en uitrusting voor Lapland',
    },
    intro: {
      design: 'Moomin-mokken, glas van Iittala, Marimekko en houten sieraden van Aarikka. Fins design dat echt mee naar huis gaat. Elk stuk wordt verstuurd door de Finse of Noordse winkel die het verkoopt.',
      clothing: 'Shelljassen van Halti, streetwear van Makia uit Helsinki en merinobreigoed van North Outdoor, gebreid in de eigen breierij in Oulu.',
      handicrafts: 'Marttiini-messen uit Rovaniemi, kampeerservies van Kupilka, linnen van Lapuan Kankurit uit Lapua en keramiek van Pentik uit Posio. Ambacht om te gebruiken, niet om in de kast te zetten.',
      treats: 'Fins lekkers en eetbare cadeaus, zoals salmiak, chocolade van Fazer, thee van Nordqvist en Moomin, koffie van Paulig, gedroogd rendiervlees en kruipbramenjam. Invoerregels verschillen per land, dus lees de bezorginformatie op de productkaart.',
      superfoods: 'Arctische bessenpoeders, chaga en kruidenproducten van Arctic Warriors, gemaakt in Rovaniemi bij Finse producenten.',
      merch: 'Onze eigen #LAPLANDVIBES-print op T-shirts, hoodies en petten. De printshop is nog niet open, dus hier valt vandaag nog niets te kopen. In de nieuwsbrief leest u wanneer het zover is.',
      experiences: 'Noorderlichttochten, huskytochten en het dorp van de Kerstman. U koopt ze nu als cadeau en de ontvanger kiest later zelf een datum.',
      gear: 'Merino-onderkleding, skibrillen, hoofdlampen, schoenen met spikes en winterkleding voor kinderen, van Finse outdoorwinkels. Dit hebt u nodig naast het thermopak en de laarzen die u bij de safari leent.',
    },
    productCount: (n) => (n === 1 ? '1 product' : `${n} producten`),
    filteredCount: (shown, total, country) => `Bezorgland ${country}, ${shown} van ${total} producten`,
    showAll: 'Alles tonen',
    emptyCategory:
      'We vullen deze categorie nog aan. Blader intussen door de andere categorieën of bekijk de cadeautips.',
    emptyForCountry: 'Geen van de producten in deze categorie wordt al naar uw land verzonden. Wissel van bezorgland om alles te zien.',
  },
  product: {
    buyAt: (partner) => `Kopen bij ${partner}`,
    priceFrom: (value, currency) => {
      const eur = approxEur(value, currency)
      return eur ? `vanaf ${fmt(value, currency, 'nl-NL')} (ongeveer ${eur} €)` : `vanaf ${fmt(value, currency, 'nl-NL')}`
    },
    priceNote: (date, partner) => `Prijs bij ${partner} op ${date}. De winkel bepaalt de eindprijs.`,
    checkoutNote: 'U rondt de aankoop af in de partnerwinkel. Wij verwerken uw betaling en bezorging niet.',
    illustrativeImage: 'Sfeerbeeld, niet het exacte artikel. De productfoto’s staan op de pagina van de partner.',
    imageCredit: (partner) => `Productfoto: ${partner}`,
    related: 'Meer uit deze categorie',
    backToCategory: 'Terug naar de categorie',
    viewProduct: 'Bekijk product',
    outOfStock: 'Uitverkocht',
    seeAlternatives: 'Alternatieven',
    outOfStockH2: 'Uitverkocht bij de partnerwinkel',
    outOfStockNote: (date, partner) => `Dit product is sinds ${date} uitverkocht bij de partnerwinkel ${partner}. We controleren de beschikbaarheid elke week.`,
    sameShelf: 'Wel op voorraad in hetzelfde schap',
    detailsH2: 'Productgegevens',
    specLabels: {
      material: 'Materiaal',
      size: 'Maat',
      weight: 'Gewicht',
      volume: 'Inhoud',
      origin: 'Herkomst',
      contents: 'Inbegrepen',
      color: 'Kleur',
      care: 'Onderhoud',
      shelfLife: 'Houdbaarheid',
    },
    ingredientsH3: 'Ingrediënten',
    allergensH3: 'Allergenen',
    detailsSource: (partner, date) => `Productgegevens: ${partner}, geraadpleegd op ${date}`,
  },
  faqAnswerFixes: {
    1: 'Ja. Duodji is het Samische woord voor traditioneel ambacht, en het ronde merk ‘Sámi Duodji’ is een echtheidskeurmerk dat wordt toegekend aan werk van Samische makers volgens traditionele methoden en met traditionele materialen. Kiest u een stuk met dat merk, of koopt u rechtstreeks bij een met naam genoemde Samische maker of een erkende verkoper, dan blijft het geld in de gemeenschap en is het werk echt in plaats van een fabrieksimitatie. LaplandGifts voert helemaal geen Samisch ambacht. We verwijzen u liever naar een duodji-verkoper dan dat we u een namaakstuk verkopen.',
    2: 'Sommige wel, andere niet. Op elke productkaart staat naar welke landen de winkel verzendt. Voor eten zijn de regels strenger. Gedroogd rendiervlees mag bijvoorbeeld niet naar het Verenigd Koninkrijk, de VS of Japan worden gestuurd.',
    5: 'Bestel voor bezorging in het buitenland uiterlijk in november. De exacte uiterste besteldatum staat op de site van de winkel.',
  },
  experience: {
    voucherH2: 'Belevenis-cadeaukaarten',
    voucherNote:
      'Gekocht bij Elämyslahjat.fi en per e-mail bezorgd. De ontvanger boekt zelf de datum, en de belevenis wordt in Lapland ingewisseld.',
    priceNote: (price) => `Vanaf ${price}`,
    priceAsOf: (asOf) => `Vanafprijzen op GetYourGuide, geraadpleegd op ${asOf}. De exacte prijs hangt af van de datum die u kiest.`,
    groups: {
      aurora: 'Noorderlicht',
      husky: 'Huskytochten',
      reindeer: 'Rendieren',
      icebreaker: 'IJsbrekercruise',
      snowmobile: 'Sneeuwscootersafari’s',
      nature: 'Natuur en nationale parken',
      sauna: 'Sauna en ijszwemmen',
      santa: 'Kerstman en sneeuw',
      kids: 'Voor kinderen',
      culture: 'Musea en architectuur',
    },
    duration: (value) => `Duur ${value}`,
    viewOnGyg: 'Bekijk beschikbaarheid',
  },
  shipping: {
    worldwide: 'Verzending wereldwijd',
    euOnly: 'Verzending alleen binnen de EU',
    fiOnly: 'Verzending alleen binnen Finland',
    zoneShort: { worldwide: 'Wereldwijd', eu: 'Alleen EU', fi: 'Alleen Finland' },
    exceptShort: (zone, count) => `${zone}, ${count} ${count === 1 ? 'uitzondering' : 'uitzonderingen'}`,
    exceptNote: (countries) => `Wordt niet verzonden naar deze landen: ${countries.join(', ')}.`,
    selectorLabel: 'Bezorgland',
    selectorAll: 'Alle landen',
    title: 'Verzending',
    table: { shop: 'Partnerwinkel', area: 'Bezorggebied', checked: 'Gecontroleerd' },
    foodRules: {
      title: 'Welk eten en vlees waarheen mag worden gestuurd',
      intro: 'Bessenpoeders, jam en chocolade mogen vrij worden verstuurd. Gedroogd rendiervlees en ander vlees niet. De regels worden bepaald door het land van bestemming, niet door ons.',
      rows: [
        { area: 'Europese Unie', rule: 'Toegestaan. Vleesproducten mogen vrij tussen de lidstaten worden verstuurd.' },
        { area: 'Noorwegen', rule: 'Toegestaan vanuit de Europese Unie, maar bij aankomst worden invoerrechten en btw geheven.' },
        { area: 'Verenigd Koninkrijk', rule: 'Niet mogelijk. Sinds april 2025 mag vlees van hertachtigen, waaronder rendier, niet meer vanuit de Europese Unie worden ingevoerd.' },
        { area: 'Verenigde Staten', rule: 'Niet per post. Een reiziger mag gedroogd vlees uit Finland meenemen met herkomstdocumenten, maar een postpakket geldt als commerciële invoer.' },
        { area: 'Japan', rule: 'Niet mogelijk. Vlees vereist een officieel keuringscertificaat, ongeacht de vervoerswijze, en postpakketten worden uitdrukkelijk genoemd.' },
      ],
    },
  },
  boutique: {
    hubTitle: 'Boetieks in Lapland',
    hubLead: 'Ambacht uit Lapland kopen, rechtstreeks in de winkel.',
    hubIntro: 'Elke winkel op deze pagina is een bedrijf uit Lapland. Sommige verzenden naar u toe, andere bezoekt u ter plaatse, en elke link gaat naar de eigen site van het bedrijf.',
    townsH2: 'Per plaats',
    elsewhereH2: 'Elders in Lapland',
    filterAll: 'Alle',
    filterOnline: 'Verzendt naar u',
    filterPhysical: 'Ter plaatse bezoeken',
    onlineBadge: 'WEBWINKEL',
    physicalBadge: 'WINKEL',
    count: (n: number) => (n === 1 ? '1 boetiek' : `${n} boetieks`),
    visitH2: 'Ter plaatse bezoeken',
    shopAtH2: 'Vanuit huis bestellen',
    outboundCta: 'Naar hun site',
    crossSellH2: 'Zoiets online kopen',
    crossSellCta: 'Bekijk de categorie',
    townNames: {
      rovaniemi: 'Rovaniemi', inari: 'Inari', posio: 'Posio',
      levi: 'Levi', sodankyla: 'Sodankylä', yllas: 'Ylläs',
      saariselka: 'Saariselkä', enontekio: 'Enontekiö', utsjoki: 'Utsjoki',
    },
    duodjiH2: 'Zo herkent u echte Samische duodji',
    duodjiBody: 'Duodji is Samisch ambacht, gemaakt door Samische makers met traditionele materialen en technieken. Souvenirimitaties kopiëren het uiterlijk zonder de maker en de traditie. Het verschil doet ertoe voor de gemeenschap om wier cultuur het gaat, en een erkende verkoper kan u vertellen wie het stuk heeft gemaakt.',
    duodjiAuthorized: 'Erkende verkoper van Samische duodji',
    listingH2: 'Heeft u een winkel in Lapland?',
    listingBody: 'Een vermelding is gratis voor elk bedrijf in Lapland. Vertel ons wie u bent, waarom u nu slecht zichtbaar bent en wat er zou veranderen als klanten u vonden.',
    listingCta: 'Neem contact op',
  },
})

const ptBR: ShopCopy = over({
  nav: { shop: 'Loja', guides: 'Ideias de presente', shipping: 'Entrega', allProducts: 'Todos os produtos' },
  home: {
    heroTitle: 'Presentes finlandeses e',
    heroTitleAccent: 'souvenires da Lapônia',
    heroLead: 'Escolha um país e veja só os presentes que são entregues lá. Cada um é vendido e enviado por uma loja finlandesa ou nórdica.',
    categoriesH2: 'O que comprar na Lapônia',
    categoriesSub: 'Design, roupas, artesanato, doces, pós de frutas silvestres e experiências para presentear.',
    featuredH2: 'Presentes e souvenires das lojas parceiras',
    featuredSub: 'Os preços vêm das páginas das próprias lojas.',
    valueProp: {
      h2: 'Como comprar um presente',
      sub: 'Nós procuramos e conferimos os produtos. Você compra direto na loja.',
      steps: [
        { title: 'Escolha um presente', description: 'Preço, materiais e tamanho ficam na mesma página.' },
        { title: 'Confira o país', description: 'A ficha do produto mostra se a loja envia para o seu país.' },
        { title: 'Compre na loja', description: 'Você paga à loja, e ela envia o pacote. Valem as condições de entrega, devolução e garantia dela.' },
      ],
    },
    promises: {
      h2: 'Bom saber antes de comprar',
      sub: '',
      items: [
        { title: 'Recebemos uma comissão', description: 'Quem paga é a loja.' },
        { title: 'Não vendemos artesanato sámi', description: 'Compre direto de quem faz ou de um vendedor autorizado e procure a marca Sámi Duodji.' },
      ],
    },
  },
  category: {
    names: {
      design: 'Design finlandês',
      clothing: 'Roupas e tricô',
      handicrafts: 'Artesanato finlandês',
      treats: 'Doces e presentes gastronômicos',
      superfoods: 'Pós de frutas árticas',
      merch: 'Camisetas e souvenirs da Lapônia',
      experiences: 'Experiências da Lapônia para presentear',
      gear: 'Roupas e equipamentos para a Lapônia',
    },
    intro: {
      design: 'Canecas Moomin, vidro da Iittala, Marimekko e joias de madeira da Aarikka. É o design finlandês que vai mesmo para casa com você. Cada peça sai da loja finlandesa ou nórdica que a vende.',
      clothing: 'Jaquetas técnicas da Halti, streetwear da Makia, de Helsinque, e tricô de merino da North Outdoor, feito na própria malharia em Oulu.',
      handicrafts: 'Facas Marttiini de Rovaniemi, louça de camping Kupilka, linho da Lapuan Kankurit, de Lapua, e cerâmica da Pentik, de Posio. Artesanato para usar, não para deixar na prateleira.',
      treats: 'Doces e presentes gastronômicos finlandeses, como salmiakki, chocolate da Fazer, chás da Nordqvist e Moomin, café Paulig, carne seca de rena e geleia de amora-ártica. As regras de importação mudam de país para país, então veja a nota de entrega em cada ficha de produto.',
      superfoods: 'Pós de frutas árticas, chaga e produtos de ervas da Arctic Warriors feitos em Rovaniemi, de produtores finlandeses.',
      merch: 'Nossa própria estampa #LAPLANDVIBES em camisetas, moletons e bonés. A loja de estampas ainda não abriu, então hoje não há nada para comprar aqui. A newsletter avisa quando abrir.',
      experiences: 'Passeios para ver a aurora boreal, trenós puxados por huskies e a aldeia do Papai Noel, comprados como presente agora e reservados quando quem recebe escolher a data.',
      gear: 'Segunda pele de merino, óculos de esqui, lanternas de cabeça, calçados com cravos e roupas infantis de inverno, de lojas finlandesas. É do que você precisa além do macacão e das botas emprestados para o safári.',
    },
    productCount: (n) => (n === 1 ? '1 produto' : `${n} produtos`),
    filteredCount: (shown, total, country) => `País de entrega ${country}, ${shown} de ${total} produtos`,
    showAll: 'Mostrar todos',
    emptyCategory:
      'Ainda estamos completando esta categoria. Enquanto isso, veja as outras categorias ou as ideias de presente.',
    emptyForCountry: 'Por enquanto, nenhum produto desta categoria é entregue no seu país. Troque o país de entrega para ver tudo.',
  },
  product: {
    buyAt: (partner) => `Comprar na ${partner}`,
    priceFrom: (value, currency) => {
      const eur = approxEur(value, currency)
      return eur ? `a${NB}partir${NB}de ${fmt(value, currency, 'pt-BR')} (cerca de ${eur} €)` : `a${NB}partir${NB}de ${fmt(value, currency, 'pt-BR')}`
    },
    priceNote: (date, partner) => `Preço consultado na ${partner} em ${date}. A loja define o preço final.`,
    checkoutNote: 'Você conclui a compra na loja parceira. Nós não cuidamos do seu pagamento nem da entrega.',
    illustrativeImage: 'Imagem ilustrativa, não é o item exato. As fotos do produto estão na página do parceiro.',
    imageCredit: (partner) => `Foto do produto: ${partner}`,
    related: 'Mais desta categoria',
    backToCategory: 'Voltar para a categoria',
    viewProduct: 'Ver produto',
    outOfStock: 'Esgotado',
    seeAlternatives: 'Ver alternativas',
    outOfStockH2: 'Esgotado no momento na loja parceira',
    outOfStockNote: (date, partner) => `Este produto está esgotado na loja parceira ${partner} desde ${date}. Verificamos a disponibilidade toda semana.`,
    sameShelf: 'Disponíveis na mesma seção',
    detailsH2: 'Informações do produto',
    specLabels: {
      material: 'Material',
      size: 'Tamanho',
      weight: 'Peso',
      volume: 'Volume',
      origin: 'Origem',
      contents: 'Conteúdo',
      color: 'Cor',
      care: 'Cuidados',
      shelfLife: 'Validade',
    },
    ingredientsH3: 'Ingredientes',
    allergensH3: 'Alérgenos',
    detailsSource: (partner, date) => `Informações do produto: ${partner}, consultadas em ${date}`,
  },
  faqAnswerFixes: {
    1: 'Sim. Duodji é a palavra sámi para o artesanato tradicional, e a marca redonda “Sámi Duodji” é um selo de autenticidade concedido a peças feitas por artesãos sámi com métodos e materiais tradicionais. Escolher uma peça com esse selo, ou comprar direto de um artesão sámi identificado pelo nome ou de um vendedor autorizado, mantém o dinheiro na comunidade e garante um trabalho autêntico em vez de uma imitação de fábrica. A LaplandGifts não vende nenhum artesanato sámi. Preferimos indicar um vendedor de duodji a vender uma cópia.',
    2: 'Algumas enviam, outras não. Cada ficha de produto mostra para quais países a loja envia. Para comida as regras são mais rígidas. Por exemplo, a carne seca de rena não pode ser enviada ao Reino Unido, aos EUA nem ao Japão.',
    5: 'Para entrega no exterior, faça o pedido no máximo em novembro. A data limite exata está no site da loja.',
  },
  experience: {
    voucherH2: 'Cartões-presente de experiências',
    voucherNote:
      'Comprados na Elämyslahjat.fi e entregues por e-mail. Quem recebe escolhe a data, e a experiência acontece na Lapônia.',
    priceNote: (price) => `A partir de ${price}`,
    priceAsOf: (asOf) => `Preços iniciais consultados no GetYourGuide em ${asOf}. O preço exato depende da data escolhida.`,
    groups: {
      aurora: 'Aurora boreal',
      husky: 'Trenós de huskies',
      reindeer: 'Renas',
      icebreaker: 'Cruzeiro em quebra-gelo',
      snowmobile: 'Safáris de snowmobile',
      nature: 'Natureza e parques nacionais',
      sauna: 'Sauna e mergulho no gelo',
      santa: 'Papai Noel e neve',
      kids: 'Para crianças',
      culture: 'Museus e arquitetura',
    },
    duration: (value) => `Duração ${value}`,
    viewOnGyg: 'Ver disponibilidade',
  },
  shipping: {
    worldwide: 'Envio para o mundo todo',
    euOnly: 'Envio somente para a UE',
    fiOnly: 'Envio somente dentro da Finlândia',
    zoneShort: { worldwide: 'Mundo todo', eu: 'Somente UE', fi: 'Somente Finlândia' },
    exceptShort: (zone, count) => `${zone}, ${count} ${count === 1 ? 'exceção' : 'exceções'}`,
    exceptNote: (countries) => `Não enviamos para estes países: ${countries.join(', ')}.`,
    selectorLabel: 'Entrega',
    selectorAll: 'Todos os países',
    title: 'Entrega',
    table: { shop: 'Loja parceira', area: 'Área de entrega', checked: 'Conferido' },
    foodRules: {
      title: 'Quais alimentos e carnes podem ser enviados, e para onde',
      intro: 'Pós de frutas, geleia e chocolate viajam livremente. A carne seca de rena e as outras carnes não, e as regras são do país de destino, não nossas.',
      rows: [
        { area: 'União Europeia', rule: 'Permitido. Os produtos de carne circulam livremente entre os Estados-membros.' },
        { area: 'Noruega', rule: 'Permitido a partir da União Europeia, mas na chegada são cobrados imposto de importação e IVA.' },
        { area: 'Reino Unido', rule: 'Não é possível. Desde abril de 2025 a carne de cervídeos, incluindo a de rena, não pode entrar vinda da União Europeia.' },
        { area: 'Estados Unidos', rule: 'Pelos correios não. Um viajante pode levar carne seca da Finlândia com documentos de origem, mas uma encomenda postal conta como importação comercial.' },
        { area: 'Japão', rule: 'Não é possível. A carne exige certificado oficial de inspeção seja qual for o transporte, e as encomendas postais são citadas expressamente.' },
      ],
    },
  },
  boutique: {
    hubTitle: 'Boutiques da Lapônia',
    hubLead: 'Onde comprar artesanato da Lapônia, nas próprias lojas.',
    hubIntro: 'Cada loja desta página é uma empresa da Lapônia. Algumas enviam para a sua casa, outras você visita pessoalmente, e cada link leva ao site da empresa.',
    townsH2: 'Por localidade',
    elsewhereH2: 'Em outros pontos da Lapônia',
    filterAll: 'Todas',
    filterOnline: 'Envia para casa',
    filterPhysical: 'Visitar pessoalmente',
    onlineBadge: 'LOJA ONLINE',
    physicalBadge: 'LOJA FÍSICA',
    count: (n: number) => (n === 1 ? '1 loja' : `${n} lojas`),
    visitH2: 'Visitar pessoalmente',
    shopAtH2: 'Pedir de casa',
    outboundCta: 'Ir ao site deles',
    crossSellH2: 'Comprar algo assim pela internet',
    crossSellCta: 'Ver a categoria',
    townNames: {
      rovaniemi: 'Rovaniemi', inari: 'Inari', posio: 'Posio',
      levi: 'Levi', sodankyla: 'Sodankylä', yllas: 'Ylläs',
      saariselka: 'Saariselkä', enontekio: 'Enontekiö', utsjoki: 'Utsjoki',
    },
    duodjiH2: 'Como reconhecer o duodji sámi autêntico',
    duodjiBody: 'Duodji é o artesanato sámi, feito por artesãos sámi com materiais e técnicas tradicionais. Imitações de souvenir copiam a aparência sem o artesão e a tradição. A diferença importa para a comunidade a quem essa cultura pertence, e um vendedor autorizado pode dizer quem fez a peça.',
    duodjiAuthorized: 'Vendedor autorizado de duodji sámi',
    listingH2: 'Você tem uma loja na Lapônia?',
    listingBody: 'Aparecer aqui é gratuito para qualquer empresa da Lapônia. Conte quem vocês são, por que a visibilidade está fraca agora e o que mudaria se os clientes encontrassem vocês.',
    listingCta: 'Fale conosco',
  },
})

const ja: ShopCopy = over({
  nav: { shop: 'ショップ', guides: 'ギフトガイド', shipping: '配送', allProducts: 'すべての商品' },
  home: {
    heroTitle: 'フィンランド\u200Bの\u200B贈り物と',
    heroTitleAccent: 'ラップランド\u200Bの\u200Bおみやげ',
    heroLead: '国を選ぶと、そこへ届くギフトだけが表示されます。販売と発送は、フィンランドまたは北欧のショップが行います。',
    categoriesH2: 'ラップランドで買うもの',
    categoriesSub: 'デザイン、衣類、手仕事、お菓子、ベリーパウダー、体験ギフト。',
    featuredH2: 'パートナーショップの贈り物とおみやげ',
    featuredSub: '価格は各ショップのページで確認したものです。',
    valueProp: {
      h2: 'ギフトの買い方',
      sub: '商品を探して確認するのは私たち、購入はショップで直接。',
      steps: [
        { title: 'ギフトを選ぶ', description: '価格、素材、サイズを1ページで確認できます。' },
        { title: '配送先を確認する', description: 'お住まいの国へ発送できるかが商品カードに表示されます。' },
        { title: 'ショップで購入する', description: 'お支払いはショップへ。発送もショップが行い、配送、返品、保証はショップの条件に従います。' },
      ],
    },
    promises: {
      h2: '購入前に知っておきたいこと',
      sub: '',
      items: [
        { title: '購入ごとに手数料を受け取っています', description: '手数料はショップが私たちに支払います。' },
        { title: 'サーミの手工芸品は販売していません', description: '作り手本人か正規の販売者から購入し、Sámi Duodjiのマークをご確認ください。' },
      ],
    },
  },
  category: {
    names: {
      design: 'フィンランドデザイン',
      clothing: '衣類とニット',
      handicrafts: 'フィンランドの手仕事',
      treats: 'お菓子と食の贈り物',
      superfoods: '北極圏のベリーパウダー',
      merch: 'ラップランドのTシャツとグッズ',
      experiences: 'ラップランドの体験ギフト',
      gear: 'フィンランドの冬の服装と装備',
    },
    intro: {
      design: 'ムーミンのマグ、イッタラのガラス、マリメッコ、アアリッカの木のアクセサリー。本当に持ち帰りたくなるフィンランドデザインです。どの品も、それを販売するフィンランドまたは北欧のショップから発送されます。',
      clothing: 'ハルティのシェルジャケット、ヘルシンキ発のマキアのストリートウェア、そしてオウルの自社工場で編まれるノースアウトドアのメリノニット。',
      handicrafts: 'ロヴァニエミのマルッティーニのナイフ、クピルカのアウトドア食器、ラプアのラプアン・カンクリのリネン、ポシオのペンティックの陶器。飾るためではなく使うための手仕事です。',
      treats: 'フィンランドのお菓子と食の贈り物。サルミアッキ、ファッツェルのチョコレート、ノルドクヴィストとムーミンの紅茶、パウリグのコーヒー、トナカイの干し肉、クラウドベリーのジャム。輸入規則は国ごとに異なるため、各カードの配送に関する記載をご確認ください。',
      superfoods: '北極圏のベリーパウダー、チャーガ、そしてロヴァニエミで作られるアークティック・ウォリアーズのハーブ製品。いずれもフィンランドの生産者によるものです。',
      merch: '当サイトの #LAPLANDVIBES プリントを入れたTシャツ、パーカー、キャップ。プリントショップはまだ開いていないため、現在ここで購入できる商品はありません。開店時はニュースレターでお知らせします。',
      experiences: 'オーロラツアー、ハスキーぞり、サンタクロース村。今は贈り物として購入し、受け取った方が日付を選んでから予約します。',
      gear: 'ラップランドのツアー会社で借りる防寒つなぎとブーツのほかに必要な物を、フィンランドのアウトドアショップで。メリノのベースレイヤー、ゴーグル、ヘッドランプ、スパイク付きの靴、子どもの防寒着。',
    },
    productCount: (n) => `商品 ${n} 点`,
    filteredCount: (shown, total, country) => `${total}点中${shown}点が${country}へ配送可能`,
    showAll: 'すべて表示',
    emptyCategory:
      'このカテゴリーは現在追加中です。その間、ほかのカテゴリーをご覧いただくか、ギフトガイドをお試しください。',
    emptyForCountry: 'このカテゴリーの商品は、まだお住まいの国に配送されません。配送先の国を切り替えるとすべて表示されます。',
  },
  product: {
    buyAt: (partner) => `${partner} で購入`,
    priceFrom: (value, currency) => {
      const eur = approxEur(value, currency)
      return eur ? `${fmt(value, currency, 'ja-JP')}${NB}から（約 ${eur} ユーロ）` : `${fmt(value, currency, 'ja-JP')}${NB}から`
    },
    priceNote: (date, partner) => `価格は ${date} に ${partner} で確認したものです。最終的な価格はショップが決めます。`,
    checkoutNote: 'ご購入の手続きはパートナーショップで完了します。当サイトは支払いも配送も取り扱いません。',
    illustrativeImage: 'イメージ写真であり、この商品そのものではありません。商品の写真はパートナーのページにあります。',
    imageCredit: (partner) => `商品写真：${partner}`,
    related: 'このカテゴリーの他の商品',
    backToCategory: 'カテゴリーに戻る',
    viewProduct: '商品を見る',
    outOfStock: '品切れ',
    seeAlternatives: '代替品を見る',
    outOfStockH2: 'パートナーショップで品切れ中',
    outOfStockNote: (date, partner) => `この商品は${date}から、パートナーショップ（${partner}）で品切れになっています。在庫は毎週確認しています。`,
    sameShelf: '同じコーナーで在庫のある商品',
    detailsH2: '商品情報',
    specLabels: {
      material: '素材',
      size: 'サイズ',
      weight: '重さ',
      volume: '容量',
      origin: '原産地',
      contents: '内容',
      color: '色',
      care: 'お手入れ',
      shelfLife: '賞味期限',
    },
    ingredientsH3: '原材料',
    allergensH3: 'アレルゲン',
    detailsSource: (partner, date) => `商品情報：${partner}、${date} に確認`,
  },
  faqAnswerFixes: {
    1: 'はい。ドゥオッジ（duodji）はサーミ語で伝統的な手仕事を指す言葉で、丸い「Sámi Duodji」の商標は、サーミの作り手が伝統的な技法と材料でつくった品に与えられる真正性の証です。この商標のある品を選ぶこと、あるいは名前の分かるサーミの作り手や正規販売者から直接買うことで、対価は地域に残り、工場でつくられた模倣品ではなく本物の仕事が手に入ります。LaplandGifts はサーミの手仕事をひとつも扱っていません。似せた品を売るより、ドゥオッジの販売者をご案内したいからです。',
    2: '発送する店もあれば、しない店もあります。発送先の国は各商品カードに書かれています。食品の規則はより厳しく、たとえば乾燥トナカイ肉はイギリス、アメリカ、日本へは送れません。',
    5: '海外へ送る場合は、遅くとも11月中にご注文ください。正確な最終注文日は各ショップのサイトに書かれています。',
  },
  experience: {
    voucherH2: '体験ギフトカード',
    voucherNote:
      'Elämyslahjat.fi で購入し、メールで届きます。受け取った人が日程を予約し、体験はラップランドで利用します。',
    priceNote: (price) => `${price} から`,
    priceAsOf: (asOf) => `開始価格は ${asOf} に GetYourGuide で確認したものです。正確な価格は選ぶ日付によって変わります。`,
    groups: {
      aurora: 'オーロラ',
      husky: 'ハスキーぞり',
      reindeer: 'トナカイ',
      icebreaker: '砕氷船クルーズ',
      snowmobile: 'スノーモービルサファリ',
      nature: '自然と国立公園',
      sauna: 'サウナとアイススイミング',
      santa: 'サンタクロースと雪',
      kids: '子ども向け',
      culture: '博物館と建築',
    },
    duration: (value) => `所要時間 ${value}`,
    viewOnGyg: '空き状況を見る',
  },
  shipping: {
    worldwide: '世界各国へ配送',
    euOnly: 'EU域内のみ配送',
    fiOnly: 'フィンランド国内のみ配送',
    zoneShort: { worldwide: '世界各国', eu: 'EU域内のみ', fi: 'フィンランドのみ' },
    exceptShort: (zone, count) => `${zone}、${count} か国を除く`,
    exceptNote: (countries) => `次の国へは配送されません：${countries.join('、')}。`,
    selectorLabel: '配送先',
    selectorAll: 'すべての国',
    title: '配送',
    table: { shop: 'パートナーショップ', area: '配送地域', checked: '確認日' },
    foodRules: {
      title: '食品と肉はどこへ送れるか',
      intro: 'ベリーパウダー、ジャム、チョコレートは自由に送れます。トナカイの干し肉やそのほかの肉は送れません。規則を決めるのは届け先の国であり、当サイトではありません。',
      rows: [
        { area: '欧州連合', rule: '送れます。食肉製品は加盟国間を自由に移動できます。' },
        { area: 'ノルウェー', rule: 'EUからは送れますが、到着時に関税と付加価値税がかかります。' },
        { area: 'イギリス', rule: '送れません。2025年4月以降、トナカイを含むシカ科の動物の肉をEUから持ち込むことはできません。' },
        { area: 'アメリカ合衆国', rule: '郵便では送れません。旅行者は原産地の書類があればフィンランドから干し肉を持ち込めますが、郵便小包は商業輸入として扱われます。' },
        { area: '日本', rule: '送れません。肉は輸送方法にかかわらず公的な検査証明書が必要で、郵便小包も対象として明記されています。' },
      ],
    },
  },
  boutique: {
    hubTitle: 'ラップランドのブティック',
    hubLead: 'ラップランドの工芸品が買えるお店を紹介します。',
    hubIntro: 'このページの店はすべてラップランドの企業です。自宅へ配送する店もあれば、現地を訪ねる店もあり、各リンクはそれぞれの店の公式サイトへつながります。',
    townsH2: '地域別',
    elsewhereH2: 'ラップランドのその他の地域',
    filterAll: 'すべて',
    filterOnline: '自宅へ配送',
    filterPhysical: '現地を訪問',
    onlineBadge: 'オンラインショップ',
    physicalBadge: '実店舗',
    count: (n: number) => `${n}店`,
    visitH2: '現地を訪問',
    shopAtH2: '自宅から注文',
    outboundCta: '店のサイトへ',
    crossSellH2: 'こうした品をオンラインで買う',
    crossSellCta: 'カテゴリーを見る',
    townNames: {
      rovaniemi: 'ロヴァニエミ', inari: 'イナリ', posio: 'ポシオ',
      levi: 'レヴィ', sodankyla: 'ソダンキュラ', yllas: 'ユッラス',
      saariselka: 'サーリセルカ', enontekio: 'エノンテキオ', utsjoki: 'ウツヨキ',
    },
    duodjiH2: '本物のサーミのドゥオッジを見分ける',
    duodjiBody: 'ドゥオッジ（duodji）はサーミの人々が伝統的な素材と技法でつくる工芸品です。土産物の模造品は見た目を写すだけで、つくり手も伝統もありません。この違いは、その文化を担う人々にとって重要です。正規販売店であれば、誰がつくった品かを教えてくれます。',
    duodjiAuthorized: 'サーミのドゥオッジ正規販売店',
    listingH2: 'ラップランドでお店を経営されていますか？',
    listingBody: '掲載はラップランドのすべての企業に無料です。どのようなお店か、今なぜ見つけてもらいにくいのか、お客様に見つけてもらえたら何が変わるかをお聞かせください。',
    listingCta: 'お問い合わせ',
  },
})

const zhCN: ShopCopy = over({
  nav: { shop: '商店', guides: '礼物指南', shipping: '配送', allProducts: '全部商品' },
  home: {
    heroTitle: '芬兰礼物与',
    heroTitleAccent: '拉普兰纪念品',
    heroLead: '选择国家后，只显示可以送达该国的礼物。每件礼物都由芬兰或北欧的商店销售并寄出。',
    categoriesH2: '在拉普兰买什么',
    categoriesSub: '设计、服装、手工艺、甜食、浆果粉和体验礼物。',
    featuredH2: '来自合作商店的礼物与纪念品',
    featuredSub: '价格取自各商店自己的页面。',
    valueProp: {
      h2: '如何购买礼物',
      sub: '我们寻找并核对商品，您直接在商店购买。',
      steps: [
        { title: '选择礼物', description: '价格、材质和尺寸都在同一页。' },
        { title: '查看配送国家', description: '商品卡片会显示商店是否寄到您的国家。' },
        { title: '在商店购买', description: '您付款给商店，由商店寄出包裹。配送、退货和保修以商店条款为准。' },
      ],
    },
    promises: {
      h2: '购买前须知',
      sub: '',
      items: [
        { title: '我们会获得佣金', description: '由商店支付给我们。' },
        { title: '我们不销售萨米手工艺品', description: '请直接向制作者或授权卖家购买，并认准 Sámi Duodji 标志。' },
      ],
    },
  },
  category: {
    names: {
      design: '芬兰设计',
      clothing: '服装与针织',
      handicrafts: '芬兰手工艺',
      treats: '甜食与美食礼品',
      superfoods: '北极浆果粉',
      merch: '拉普兰T恤与周边',
      experiences: '拉普兰体验礼物',
      gear: '芬兰冬天穿搭与装备',
    },
    intro: {
      design: '姆明马克杯、Iittala 玻璃、Marimekko 和 Aarikka 木饰品，都是真正会被带回家的芬兰设计。每件商品都由销售它的芬兰或北欧商店寄出。',
      clothing: 'Halti 的冲锋衣、来自赫尔辛基的 Makia 街头服饰，以及 North Outdoor 在奥卢自有工厂织成的美利奴针织。',
      handicrafts: '罗瓦涅米的 Marttiini 刀具、Kupilka 户外餐具、来自拉普阿的 Lapuan Kankurit 亚麻，以及波西奥的 Pentik 陶瓷。这些手工艺品是拿来用的，不是摆着看的。',
      treats: '芬兰甜食与美食礼品，有咸甘草糖、Fazer 巧克力、Nordqvist 与姆明茶、Paulig 咖啡、驯鹿肉干和云莓果酱。各国的进口规定不同，请查看每张商品卡片上的配送说明。',
      superfoods: '北极浆果粉、桦褐孔菌，以及在罗瓦涅米生产的 Arctic Warriors 草本产品，均来自芬兰生产者。',
      merch: '我们自己的 #LAPLANDVIBES 印花，用在T恤、连帽衫和帽子上。印花商店尚未开业，所以今天这里还没有可买的东西。开业时会在邮件简报中通知。',
      experiences: '极光之旅、哈士奇雪橇和圣诞老人村，现在作为礼物买下，等收礼的人选好日期再预订。',
      gear: '去拉普兰，除了当地旅游公司借给您的连体服和靴子，您还需要美利奴内层衣、滑雪镜、头灯、防滑钉鞋和儿童冬装，都可以在芬兰户外用品店买到。',
    },
    productCount: (n) => `${n} 件商品`,
    filteredCount: (shown, total, country) => `${total} 件中 ${shown} 件可配送至${country}`,
    showAll: '显示全部',
    emptyCategory:
      '这个分类还在补充中。在此期间，可以看看其他分类，或者翻翻礼物指南。',
    emptyForCountry: '这个分类里还没有商品可以寄到您所在的国家。切换配送国家即可查看全部。',
  },
  product: {
    buyAt: (partner) => `在 ${partner} 购买`,
    priceFrom: (value, currency) => {
      const eur = approxEur(value, currency)
      return eur ? `${fmt(value, currency, 'zh-CN')}${NB}起（约 ${eur} 欧元）` : `${fmt(value, currency, 'zh-CN')}${NB}起`
    },
    priceNote: (date, partner) => `价格于 ${date} 在 ${partner} 核对。最终价格由商店决定。`,
    checkoutNote: '您在合作商店完成购买。我们不处理您的付款和配送。',
    illustrativeImage: '示意图片，并非这件商品本身。商品照片请见合作方的页面。',
    imageCredit: (partner) => `商品照片：${partner}`,
    related: '这个分类的更多商品',
    backToCategory: '返回分类',
    viewProduct: '查看商品',
    outOfStock: '缺货',
    seeAlternatives: '查看替代商品',
    outOfStockH2: '合作商店已缺货',
    outOfStockNote: (date, partner) => `自${date}起，该商品在合作商店（${partner}）处于缺货状态。我们每周核对一次库存。`,
    sameShelf: '同类有货商品',
    detailsH2: '商品信息',
    specLabels: {
      material: '材质',
      size: '尺寸',
      weight: '重量',
      volume: '容量',
      origin: '产地',
      contents: '内容',
      color: '颜色',
      care: '保养',
      shelfLife: '保质期',
    },
    ingredientsH3: '成分',
    allergensH3: '过敏原',
    detailsSource: (partner, date) => `商品信息：${partner}，查询于 ${date}`,
  },
  faqAnswerFixes: {
    1: '是的。Duodji 是萨米语中传统手工艺的说法，圆形的“Sámi Duodji”商标是真品标识，只授予由萨米工匠以传统技法和材料制作的作品。选择带有该标识的作品，或直接向具名的萨米工匠或授权卖家购买，可以让钱留在社区里，买到的是真正的手艺而不是工厂仿制品。LaplandGifts 完全不销售萨米手工艺品。我们宁愿为您推荐 duodji 卖家，也不卖给您仿制品。',
    2: '有的寄，有的不寄。每张商品卡片都写明商店寄往哪些国家。食品规定更严格，例如驯鹿肉干不能寄往英国、美国和日本。',
    5: '寄往海外请最晚在 11 月下单。准确的截止日期见商店自己的网站。',
  },
  experience: {
    voucherH2: '体验礼品卡',
    voucherNote:
      '在 Elämyslahjat.fi 购买，通过电子邮件送达。收礼人自行预约日期，体验在拉普兰兑换。',
    priceNote: (price) => `${price} 起`,
    priceAsOf: (asOf) => `起价于 ${asOf} 在 GetYourGuide 上查询。具体价格取决于您选择的日期。`,
    groups: {
      aurora: '极光',
      husky: '哈士奇雪橇',
      reindeer: '驯鹿',
      icebreaker: '破冰船巡游',
      snowmobile: '雪地摩托之旅',
      nature: '自然与国家公园',
      sauna: '桑拿与冰泳',
      santa: '圣诞老人与雪',
      kids: '适合儿童',
      culture: '博物馆与建筑',
    },
    duration: (value) => `时长 ${value}`,
    viewOnGyg: '查看可订日期',
  },
  shipping: {
    worldwide: '寄往世界各地',
    euOnly: '仅寄往欧盟国家',
    fiOnly: '仅在芬兰境内配送',
    zoneShort: { worldwide: '全球', eu: '仅欧盟', fi: '仅芬兰' },
    exceptShort: (zone, count) => `${zone}，${count} 个国家除外`,
    exceptNote: (countries) => `不寄往以下国家：${countries.join('、')}。`,
    selectorLabel: '配送至',
    selectorAll: '所有国家',
    title: '配送',
    table: { shop: '合作商店', area: '配送范围', checked: '核对日期' },
    foodRules: {
      title: '哪些食品和肉类能寄到哪里',
      intro: '浆果粉、果酱和巧克力可以自由寄送。驯鹿肉干和其他肉类不行，规则由目的地国家制定，不是我们定的。',
      rows: [
        { area: '欧洲联盟', rule: '允许。肉制品在成员国之间自由流通。' },
        { area: '挪威', rule: '从欧盟寄出是允许的，但抵达时会征收关税和增值税。' },
        { area: '英国', rule: '无法寄送。自 2025 年 4 月起，包括驯鹿在内的鹿科肉类不得从欧盟带入。' },
        { area: '美国', rule: '不能邮寄。旅客可以携带带原产地文件的芬兰肉干入境，但邮包会被视为商业进口。' },
        { area: '日本', rule: '无法寄送。无论运输方式如何，肉类都需要官方检验证书，规定中也明确包括邮包。' },
      ],
    },
  },
  boutique: {
    hubTitle: '拉普兰精品店',
    hubLead: '在这些店里可以买到拉普兰手工艺品。',
    hubIntro: '本页每一家店都是拉普兰本地企业。有的可以寄到家，有的需要到店，每个链接都通向企业自己的网站。',
    townsH2: '按地区',
    elsewhereH2: '拉普兰其他地区',
    filterAll: '全部',
    filterOnline: '可寄到家',
    filterPhysical: '到店选购',
    onlineBadge: '网店',
    physicalBadge: '实体店',
    count: (n: number) => `${n} 家店`,
    visitH2: '到店选购',
    shopAtH2: '在家下单',
    outboundCta: '前往店铺网站',
    crossSellH2: '在网上买同类商品',
    crossSellCta: '浏览分类',
    townNames: {
      rovaniemi: 'Rovaniemi', inari: 'Inari', posio: 'Posio',
      levi: 'Levi', sodankyla: 'Sodankylä', yllas: 'Ylläs',
      saariselka: 'Saariselkä', enontekio: 'Enontekiö', utsjoki: 'Utsjoki',
    },
    duodjiH2: '如何辨认真正的萨米 duodji',
    duodjiBody: 'duodji 是萨米人用传统材料和技法制作的手工艺品。旅游纪念品式的仿制品只复制外形，既没有制作者，也没有传统。这个区别对这一文化所属的族群很重要，授权卖家能够告诉您这件作品出自谁手。',
    duodjiAuthorized: '萨米 duodji 授权卖家',
    listingH2: '您在拉普兰经营店铺吗？',
    listingBody: '拉普兰的任何企业均可免费登记。请告诉我们贵店的情况、目前为什么不容易被顾客找到，以及被更多顾客找到后会有什么改变。',
    listingCta: '联系我们',
  },
})

const ko: ShopCopy = over({
  nav: { shop: '스토어', guides: '선물 가이드', shipping: '배송', allProducts: '전체 상품' },
  home: {
    heroTitle: '핀란드 선물과',
    heroTitleAccent: '라플란드 기념품',
    heroLead: '국가를 고르면 그곳으로 배송되는 선물만 보입니다. 모든 선물은 핀란드나 북유럽 상점이 판매하고 발송합니다.',
    categoriesH2: '라플란드에서 무엇을 살까',
    categoriesSub: '디자인, 의류, 수공예품, 과자, 베리 파우더, 체험 선물.',
    featuredH2: '파트너 상점의 선물과 기념품',
    featuredSub: '가격은 각 상점의 페이지에서 확인한 것입니다.',
    valueProp: {
      h2: '선물 구매 방법',
      sub: '저희는 상품을 찾아 확인하고, 구매는 상점에서 직접 하시면 됩니다.',
      steps: [
        { title: '선물 고르기', description: '가격, 소재, 크기를 한 페이지에서 볼 수 있습니다.' },
        { title: '배송 국가 확인하기', description: '상품 카드에 그 상점이 거주 국가로 배송하는지 나와 있습니다.' },
        { title: '상점에서 구매하기', description: '결제는 상점에 하고, 상점이 소포를 보냅니다. 배송, 반품, 보증은 상점의 조건을 따릅니다.' },
      ],
    },
    promises: {
      h2: '구매 전에 알아 두세요',
      sub: '',
      items: [
        { title: '저희는 수수료를 받습니다', description: '수수료는 상점이 저희에게 지급합니다.' },
        { title: '사미 수공예품은 판매하지 않습니다', description: '만든 사람이나 공인 판매처에서 직접 구매하고 Sámi Duodji 마크를 확인하세요.' },
      ],
    },
  },
  category: {
    names: {
      design: '핀란드 디자인',
      clothing: '의류와 니트',
      handicrafts: '핀란드 수공예',
      treats: '과자와 식품 선물',
      superfoods: '북극 베리 파우더',
      merch: '라플란드 티셔츠와 굿즈',
      experiences: '라플란드 체험 선물',
      gear: '핀란드 라플란드 옷차림과 준비물',
    },
    intro: {
      design: '무민 머그, 이딸라 유리, 마리메꼬, 아리카의 나무 장신구까지. 실제로 집까지 따라오는 핀란드 디자인입니다. 모든 상품은 판매하는 핀란드 또는 북유럽 상점에서 발송됩니다.',
      clothing: '할티의 쉘 재킷, 헬싱키에서 온 마키아의 스트리트웨어, 그리고 오울루의 자체 공장에서 짜는 노스 아웃도어의 메리노 니트.',
      handicrafts: '로바니에미의 마르띠니 나이프, 쿠필카의 야외용 식기, 라푸아의 라푸안 칸쿠리트 리넨, 포시오의 펜틱 도자기. 진열장이 아니라 손에 쓰이는 수공예입니다.',
      treats: '핀란드의 과자와 식품 선물. 살미아키, 파제르 초콜릿, 노르드크비스트와 무민 차, 파울리그 커피, 순록 육포, 클라우드베리 잼. 수입 규정은 나라마다 다르므로 각 카드의 배송 안내를 확인하세요.',
      superfoods: '북극 베리 파우더와 차가버섯, 그리고 로바니에미에서 만드는 아크틱 워리어스의 허브 제품. 모두 핀란드 생산자의 것입니다.',
      merch: '저희 #LAPLANDVIBES 프린트를 넣은 티셔츠와 후디, 모자입니다. 프린트 상점이 아직 열지 않아 오늘은 여기서 살 수 있는 것이 없습니다. 문을 열면 뉴스레터로 알려드립니다.',
      experiences: '오로라 투어, 허스키 썰매, 산타클로스 마을. 지금은 선물로 구매하고, 받는 사람이 날짜를 고르면 예약합니다.',
      gear: '투어 업체가 빌려주는 방한복과 부츠 외에 따로 챙겨야 할 준비물입니다. 메리노 베이스레이어, 스키 고글, 헤드램프, 스파이크 신발, 어린이 겨울옷까지 핀란드 아웃도어 상점의 제품을 모았습니다.',
    },
    productCount: (n) => `상품 ${n}개`,
    filteredCount: (shown, total, country) => `배송 국가 ${country}, 상품 ${total}개 중 ${shown}개`,
    showAll: '모두 보기',
    emptyCategory:
      '이 카테고리는 아직 채우는 중입니다. 그동안 다른 카테고리를 둘러보시거나 선물 가이드를 참고하세요.',
    emptyForCountry: '이 카테고리의 상품 중 아직 고객님의 나라로 배송되는 것이 없습니다. 배송 국가를 바꾸면 전체를 볼 수 있습니다.',
  },
  product: {
    buyAt: (partner) => `${partner}에서 구매`,
    priceFrom: (value, currency) => {
      const eur = approxEur(value, currency)
      return eur ? `${fmt(value, currency, 'ko-KR')}부터 (약 ${eur}유로)` : `${fmt(value, currency, 'ko-KR')}부터`
    },
    priceNote: (date, partner) => `가격은 ${date}에 ${partner}에서 확인했습니다. 최종 가격은 상점이 정합니다.`,
    checkoutNote: '구매는 파트너 상점에서 완료됩니다. 결제와 배송은 저희가 처리하지 않습니다.',
    illustrativeImage: '분위기를 보여주는 사진이며 이 상품 자체는 아닙니다. 상품 사진은 파트너의 페이지에 있습니다.',
    imageCredit: (partner) => `상품 사진: ${partner}`,
    related: '이 카테고리의 다른 상품',
    backToCategory: '카테고리로 돌아가기',
    viewProduct: '상품 보기',
    outOfStock: '품절',
    seeAlternatives: '대체 상품 보기',
    outOfStockH2: '파트너 상점에서 품절',
    outOfStockNote: (date, partner) => `이 상품은 ${date}부터 파트너 상점(${partner})에서 품절 상태입니다. 재고는 매주 확인합니다.`,
    sameShelf: '같은 코너에서 구매 가능한 상품',
    detailsH2: '상품 정보',
    specLabels: {
      material: '소재',
      size: '사이즈',
      weight: '무게',
      volume: '용량',
      origin: '원산지',
      contents: '구성',
      color: '색상',
      care: '관리법',
      shelfLife: '유통기한',
    },
    ingredientsH3: '원재료',
    allergensH3: '알레르기 유발 물질',
    detailsSource: (partner, date) => `상품 정보: ${partner}, ${date}에 확인`,
  },
  faqAnswerFixes: {
    1: '그렇습니다. 두오지(duodji)는 전통 수공예를 뜻하는 사미어이며, 둥근 ‘Sámi Duodji’ 상표는 사미 장인이 전통적인 방식과 재료로 만든 물건에만 주어지는 진품 표시입니다. 이 표시가 있는 물건을 고르거나 이름이 알려진 사미 장인 또는 공인 판매처에서 직접 사면, 돈은 그 공동체에 남고 공장에서 흉내 낸 물건이 아니라 진짜 작업물을 얻게 됩니다. LaplandGifts는 사미 수공예를 하나도 취급하지 않습니다. 모조품을 파느니 두오지 판매처를 알려드리는 편이 낫다고 보기 때문입니다.',
    2: '보내는 곳도 있고 아닌 곳도 있습니다. 상품 카드마다 배송 국가가 적혀 있습니다. 식품 규정은 더 엄격해서, 말린 순록 고기는 영국, 미국, 일본으로 보낼 수 없습니다.',
    5: '해외 배송은 늦어도 11월에는 주문하세요. 정확한 마감일은 상점 사이트에 나와 있습니다.',
  },
  experience: {
    voucherH2: '체험 기프트 카드',
    voucherNote:
      'Elämyslahjat.fi에서 구매하며 이메일로 전달됩니다. 받는 사람이 날짜를 예약하고, 체험은 라플란드에서 이용합니다.',
    priceNote: (price) => `${price}부터`,
    priceAsOf: (asOf) => `시작 가격은 ${asOf}에 GetYourGuide에서 확인했습니다. 정확한 가격은 선택한 날짜에 따라 달라집니다.`,
    groups: {
      aurora: '오로라',
      husky: '허스키 썰매',
      reindeer: '순록',
      icebreaker: '쇄빙선 크루즈',
      snowmobile: '스노모빌 사파리',
      nature: '자연과 국립공원',
      sauna: '사우나와 얼음 수영',
      santa: '산타클로스와 눈',
      kids: '어린이 체험',
      culture: '박물관과 건축',
    },
    duration: (value) => `소요 시간 ${value}`,
    viewOnGyg: '예약 가능일 보기',
  },
  shipping: {
    worldwide: '전 세계 배송',
    euOnly: 'EU 국가로만 배송',
    fiOnly: '핀란드 내에서만 배송',
    zoneShort: { worldwide: '전 세계', eu: 'EU 국가만', fi: '핀란드만' },
    exceptShort: (zone, count) => `${zone}, ${count}개국 제외`,
    exceptNote: (countries) => `다음 국가로는 배송되지 않습니다: ${countries.join(', ')}.`,
    selectorLabel: '배송 국가',
    selectorAll: '모든 국가',
    title: '배송',
    table: { shop: '파트너 상점', area: '배송 지역', checked: '확인일' },
    foodRules: {
      title: '어떤 식품과 육류를 어디로 보낼 수 있나요?',
      intro: '베리 파우더와 잼, 초콜릿은 자유롭게 보낼 수 있습니다. 말린 순록 고기와 다른 육류는 그렇지 않습니다. 규정은 저희가 아니라 도착 국가가 정합니다.',
      rows: [
        { area: '유럽연합', rule: '허용됩니다. 육류 제품은 회원국 사이에서 자유롭게 보낼 수 있습니다.' },
        { area: '노르웨이', rule: '유럽연합에서 보내는 것은 허용되지만 도착 시 관세와 부가가치세가 부과됩니다.' },
        { area: '영국', rule: '불가능합니다. 2025년 4월부터 순록을 포함한 사슴류 고기는 유럽연합에서 반입할 수 없습니다.' },
        { area: '미국', rule: '우편으로는 불가능합니다. 여행자는 원산지 서류를 갖추면 핀란드에서 말린 고기를 가져갈 수 있지만, 우편 소포는 상업적 수입으로 간주됩니다.' },
        { area: '일본', rule: '불가능합니다. 육류는 운송 방식과 관계없이 공식 검사 증명서가 필요하며, 우편 소포도 대상으로 명시되어 있습니다.' },
      ],
    },
  },
  boutique: {
    hubTitle: '라플란드 부티크',
    hubLead: '라플란드 공예품을 직접 살 수 있는 가게를 소개합니다.',
    hubIntro: '이 페이지의 모든 가게는 라플란드 기업입니다. 집으로 배송하는 곳도 있고 직접 방문하는 곳도 있으며, 모든 링크는 기업 자체 사이트로 연결됩니다.',
    townsH2: '지역별',
    elsewhereH2: '라플란드의 다른 지역',
    filterAll: '전체',
    filterOnline: '집으로 배송',
    filterPhysical: '직접 방문',
    onlineBadge: '온라인 매장',
    physicalBadge: '오프라인 매장',
    count: (n: number) => `${n}곳`,
    visitH2: '직접 방문',
    shopAtH2: '집에서 주문',
    outboundCta: '매장 사이트로 이동',
    crossSellH2: '이런 물건을 온라인으로 구매',
    crossSellCta: '카테고리 보기',
    townNames: {
      rovaniemi: 'Rovaniemi', inari: 'Inari', posio: 'Posio',
      levi: 'Levi', sodankyla: 'Sodankylä', yllas: 'Ylläs',
      saariselka: 'Saariselkä', enontekio: 'Enontekiö', utsjoki: 'Utsjoki',
    },
    duodjiH2: '진짜 사미 두오지를 알아보는 법',
    duodjiBody: '두오지(duodji)는 사미 장인이 전통 재료와 기법으로 만드는 공예품입니다. 기념품 모조품은 겉모습만 베낄 뿐 만든 사람도 전통도 없습니다. 이 차이는 해당 문화를 지닌 공동체에게 중요하며, 공인 판매처는 누가 만든 물건인지 알려 줄 수 있습니다.',
    duodjiAuthorized: '사미 두오지 공인 판매처',
    listingH2: '라플란드에서 가게를 운영하시나요?',
    listingBody: '라플란드 업체라면 누구나 무료로 등록할 수 있습니다. 어떤 곳인지, 지금 왜 잘 알려지지 않았는지, 고객이 찾아오면 무엇이 달라질지 알려 주세요.',
    listingCta: '문의하기',
  },
})

export const SHOP_COPY: Record<Lang, ShopCopy> = {
  en,
  fi,
  de,
  sv,
  fr,
  es,
  it,
  nl,
  'pt-BR': ptBR,
  ja,
  'zh-CN': zhCN,
  ko,
}
