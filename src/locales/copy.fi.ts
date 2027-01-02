import type { ChromeCopy } from './types'

const fi: ChromeCopy = {
  nav: {
    categories: 'Kategoriat',
    products: 'Tuotteet',
    guides: 'Oppaat',
    promises: 'Lupaukset',
  },
  hero: {
    kicker: 'Suomen Lapin sydämestä',
    badge: '',
    title: 'Lahjoita pala',
    titleAccent: 'Arktista',
    lead: 'Valitse maa, niin näet vain ne lahjat, jotka toimitetaan sinne. Tuotteen myy ja lähettää suomalainen tai pohjoismainen kauppa.',
    ctaExplore: 'Tutustu lahjoihin',
    ctaGuide: 'Lahjaopas',
  },
  categories: {
    h2: 'Kolme tapaa lahjoittaa Lappia',
    sub: 'Olipa kyse mukista, käsin veistetystä kuksasta tai revontulisafarista, meiltä löytyy täydellinen arktinen lahja',
    items: [
      {
        name: '#LaplandVibes-malliston tuotteet',
        tag: 'Oma merkki',
        description: 'Mukit, t-paidat, hupparit ja taulutulosteet omilla arktisilla kuoseillamme. Print-on-demand ja maailmanlaajuinen toimitus heti kaupan avauduttua.',
      },
      {
        name: 'Käsityöt',
        tag: 'Käsintehty',
        description: 'Käsin taotut puukot, veistetyt kuksat, saamelainen duodji-koru ja villimarjahillot, suoraan lappilaisilta käsityöläisiltä.',
      },
      {
        name: 'Elämykset ja lahjakortit',
        tag: 'Lahjaideoita',
        description: 'Revontulisafarit, porokyydit, mökki-illat ja huolella koostetut Lapland Trip Boxit, lahjoita unohtumaton arktinen hetki.',
      },
    ],
  },
  valueProp: {
    h2: 'Tilaa lomalla. Vastaanota kotona.',
    sub: 'Hauraat matkamuistot eivät enää kuulu matkalaukkuun. Näin LaplandGifts toimii kaupan avauduttua: osta matkan aikana, me hoidamme loput.',
    steps: [
      { title: 'Selaa lomalla', description: 'Löysitkö unelmiesi puukon? Kuksan äidille? Tilaa matkan aikana, sinun ei tarvitse kantaa mitään.' },
      { title: 'Lähetämme Lapista', description: 'Lahjat pakataan huolella ja lähetetään suoraan suomalaisilta käsityöläisiltä ja EU:n painopartnereilta.' },
      { title: 'Odottavat kotona', description: 'Astut kotiovellesi ja Lapin aarteet ovat jo odottamassa. Ei matkalaukkustressiä, ei rikkoutuneita matkamuistoja.' },
    ],
  },
  productGrid: {
    h2: 'Pian saatavilla',
    sub: 'Ensimmäinen mallistomme on parhaillaan valikoitumassa Suomen Lapin taitavimmilta käsityöläisiltä. Uutiskirje kertoo, kun uutta ilmestyy.',
    priceTbd: 'Hinta tulossa',
    notifyMe: 'Ilmoita minulle',
    notifyAria: (name) => `Ilmoita kun ${name} on saatavilla`,
    products: [
      { name: 'Revontulimuki', category: 'merch' },
      { name: 'Poromuki', category: 'merch' },
      { name: 'Revontuli-T-paita', category: 'merch' },
      { name: 'Arktinen huppari', category: 'merch' },
      { name: 'Lappi-juliste', category: 'merch' },
      { name: 'Villapipo', category: 'merch' },
      { name: 'Puukko', category: 'artisan' },
      { name: 'Kuksa', category: 'artisan' },
      { name: 'Saamelainen rannekoru', category: 'artisan' },
      { name: 'Marjahillosetti', category: 'artisan' },
      { name: 'Sarvikynttilänjalka', category: 'artisan' },
      { name: 'Villahuopa', category: 'artisan' },
    ],
    catMerch: 'malliston tuote',
    catArtisan: 'käsityö',
  },
  giftGuide: {
    h2: 'Mihin juhlaan lahja tulee?',
    sub: 'Ehdotuksia jokaiseen tilaisuuteen, kuvat ja hinnat valmiina.',
    suggested: 'Lahjaehdotukset',
    occasions: [
      {
        name: 'Joulu',
        description: 'Mikä olisi joulun hengen mukaisempi kuin lahja Joulupukin kotimaasta. Valitse käsin koostetuista jouluvalikoimista.',
        suggestions: ['Lahjakori "Lapland Luxury"', 'Lapin villahuopa', 'Lakkahillosetti', 'Huopatossut'],
      },
      {
        name: 'Häät',
        description: 'Juhli rakkautta ajattomilla käsintehdyillä lahjoilla, joita pariskunta vaalii vuosia.',
        suggestions: ['Revontuliriipus', 'Puinen kuksa (pari)', 'Poronnahkalompakko', 'Tuohikori'],
      },
      {
        name: 'Syntymäpäivä',
        description: 'Yllätä läheinen ainutlaatuisella lahjalla, jota ei tavallisesta kaupasta löydä.',
        suggestions: ['Saamelainen duodji-rannekoru', 'Puukko', 'Lahjakori "Arctic Taste"', 'Sarvikynttilänjalka'],
      },
      {
        name: 'Yrityslahjat',
        description: 'Tee vaikutus asiakkaisiin ja yhteistyökumppaneihin laadukkailla arktisilla lahjoilla, jotka erottuvat tavanomaisesta.',
        suggestions: ['Kaiverrettu puukko', 'Lahjakori "Lapland Luxury"', 'Puinen kuksa', 'Revontuliriipus'],
      },
    ],
  },
  guides: {
    kicker: 'Ilmaiset oppaat',
    h2: 'Kaksi ilmaista Lappi-opasta',
    sub: 'Jätä sähköpostisi, niin saat molemmat heti.',
    guides: [
      {
        title: 'Käsityön salaisuus',
        subtitle: 'Sisäpiirin opas aitoon lappilaiseen käsityöhön',
        description: 'Näin tunnistat käsintehdyn puukon ja kuksan ja tiedät, mitä saamelainen duodji tarkoittaa.',
        topics: ['Puukot', 'Kuksat', 'Saamelainen duodji', 'Villimarjat', 'Ostajan säännöt'],
        pages: 9,
      },
      {
        title: '7 päivää Lapin taikaa',
        subtitle: 'Viikon suunnitelma päivä päivältä',
        description: 'Viikon reitti Rovaniemeltä Inariin ja takaisin, budjetti ja pakkauslista.',
        topics: ['7 päivän reitti', 'Budjettilaskuri', 'Pakkauslista', 'Sesonkiopas', 'Paikalliset vinkit'],
        pages: 13,
      },
    ],
    pagesPdf: (pages) => `${pages} sivua, PDF`,
    cta: 'Jätä sähköposti ja saat molemmat oppaat ilmaiseksi',
  },
  newsletter: {
    kicker: 'Saat molemmat oppaat ilmaiseksi',
    h2: 'Jätä sähköposti ja lataa heti',
    body: 'Saat heti pääsyn molempiin arktisiin oppaisiin. Kirjeissä kerron putiikkilöydöistä ja niiden tekijöistä.',
    placeholder: 'sahkoposti@esimerkki.fi',
    submit: 'Hae molemmat oppaat',
    submitting: 'Lähetetään…',
    successHeading: 'Oppaasi ovat valmiina!',
    successFootnote: 'Tervetuloa arktiseen perheeseen. Tarkista myös sähköpostisi!',
    btnSecret: 'Käsityön salaisuus',
    btnSeven: '7 päivää Lapin taikaa',
    errorMsg: 'Jotain meni pieleen. Kokeile vielä kerran.',
    spamNote: 'Ei roskapostia, koskaan. Voit peruuttaa milloin vain.',
  },
  shipping: {
    h2: 'Lupauksemme',
    sub: 'Mitä voit odottaa, kun LaplandGifts-kauppa avautuu',
    items: [
      { title: 'Suoraan Lapista', description: 'Jokainen tuote lähetetään Suomesta tai EU-painokumppaneiltamme. Ei välikäsiä, ei mystisiä varastoja.' },
      { title: 'Aitoustakuu', description: 'Käsityötuotteet toimitetaan alkuperätodistuksella. Saamelaiset käsityöt vain valtuutetuilta myyjiltä.' },
      { title: 'Lahjavalmis pakkaus', description: 'Jokainen tilaus paketoidaan huolella kierrätettävään, arktista luontoa henkivään pakkaukseen. Voit lisätä henkilökohtaisen viestin kassalla.' },
      { title: 'Käsityöläisten tukeminen', description: 'Osa jokaisen käsityötuotteen myynnistä menee suoraan tekijälle ja hänen yhteisölleen.' },
    ],
  },
  faq: {
    kicker: 'Hyvä tietää',
    h2: 'Kysyttyä Lapin tuliaisista',
    sub: 'Mitä kannattaa ostaa ja mitä saa viedä kotiin.',
    items: [
      {
        q: 'Mitkä ovat aitoja matkamuistoja Lapista?',
        a: 'Aidoimmat Lapin matkamuistot ovat paikallisten käsialaa: puukko, kuksa (visakoivun pahkasta veistetty juomakuppi), poronnahkatuotteet, villatekstiilit sekä luonnonantimet kuten lakkahillo, puolukkasäilyke ja koivunmahlatuotteet. Saamelainen duodji-käsityö, hopeakorut, sarvityöt ja punotut vyönauhat on arvostetuinta. Etsi tekijän nimeä tai alkuperätodistusta.',
      },
      {
        q: 'Voinko ostaa saamelaista käsityötä eettisesti, ja mikä on Sámi\u00a0Duodji\u00a0-\u2060merkki?',
        a: 'Kyllä. Duodji on saamenkielinen sana perinteiselle käsityölle, ja pyöreä Sámi\u00a0Duodji\u00a0-\u2060tavaramerkki on aitoustakuu, joka myönnetään saamelaisten tekijöiden perinteisin menetelmin ja materiaalein valmistamille tuotteille. Kun valitset merkillä varustetun tuotteen tai ostat suoraan nimetyltä saamelaiselta käsityöläiseltä tai valtuutetulta myyjältä, tuki menee yhteisölle ja työ on aitoa, ei tehtaassa jäljiteltyä. LaplandGiftsin valikoimassa ei ole yhtään saamelaiskäsityötä. Ohjaamme mieluummin duodji-myyjän luo kuin myymme jäljitelmän.',
      },
      {
        q: 'Lähettävätkö Lapin kaupat lahjoja ulkomaille?',
        a: 'Osa lähettää, osa ei. Jokaisessa kortissa lukee, mihin maihin kauppa toimittaa. Ruoassa säännöt ovat tiukemmat, esimerkiksi poron kuivalihaa ei saa postittaa Britanniaan, Yhdysvaltoihin eikä Japaniin.',
      },
      {
        q: 'Mitä kannattaa tuoda kotiin Rovaniemeltä?',
        a: 'Rovaniemi sijaitsee napapiirillä ja on portti Suomen Lappiin, joten se on hyvä ostospaikka. Suosittuja valintoja ovat kuksa, puukko, poronnahka-asusteet, villasukat ja -pipot, Muumi- ja joulupukkiaiheiset tuotteet sekä arktiset herkut kuten lakkahillo, salmiakki ja koivunmahlasiirappi. Kun haluat tuotteen, jolla on tarina, valitse tekijän signeeraama esine yleisen ”Lappi”-matkamuiston sijaan.',
      },
      {
        q: 'Saako poro- ja sarvituotteita tuoda kotiin?',
        a: 'Poro (Rangifer tarandus) ei ole uhanalainen eikä CITES-listattu laji, joten luonnollisesti pudonneesta sarvesta tai sivutuotteista tehdyt sarvi-, nahka- ja villatuotteet ovat yleensä sallittuja henkilökohtaisina matkamuistoina EU:ssa ja useimpiin maihin. Säännöt vaihtelevat määränpään mukaan, etenkin käsittelemättömien eläinmateriaalien osalta, joten tarkista oman maasi tulli- ja tuontisäännöt ennen matkaa. Epäselvissä tapauksissa käsitelty nahka, villa ja puu ovat turvallisimpia kuljettaa.',
      },
      {
        q: 'Kuinka ajoissa joululahjat kannattaa tilata Lapista?',
        a: 'Tilaa ulkomaille viimeistään marraskuussa. Tarkka viimeinen tilauspäivä lukee kaupan omilla sivuilla.',
      },
    ],
  },
  related: {
    kicker: 'Minne seuraavaksi',
    h2: 'Suunnittele loput Lapin-matkastasi',
    sub: 'Osa LaplandVibes-verkostoa, jatka tutkimista sisarsivustoillamme.',
    items: [
      { label: 'Lapin joulu ja joulupukki', blurb: 'Joulupukin pajakylä, joulumatkat ja sesongin vinkit.', href: 'https://laplandchristmas.com/santa-village/' },
      { label: 'Lapissa tehdyt tuotteet', blurb: 'Laajempi valikoima lappilaisia tuotteita ja arktista muotoilua.', href: 'https://laplandstore.fi' },
      { label: 'Suunnittele Lapin-matkasi', blurb: 'Kohteet, sesongit ja käytännön vinkit Suomen Lappiin.', href: 'https://laplandvisit.com/itineraries/' },
    ],
  },
  footer: {
    pillars: [
      { name: 'Kategoriat', href: '/#categories' },
      { name: 'Suosituimmat tuotteet', href: '/#products' },
      { name: 'Lahjaopas', href: '/#gift-guide' },
      { name: 'Ilmaiset oppaat', href: '/#guides' },
      { name: 'LaplandStays', href: 'https://laplandstays.com' },
      { name: 'LaplandActivities', href: 'https://laplandactivities.fi' },
    ],
    editorialNote: 'LaPeso Oy (Y-tunnus 3309136-7) ylläpitää sivustoa itsenäisesti ja tekee yhteistyötä valittujen käsityöläisten ja kauppojen kanssa, ja yhteistyöstä kerrotaan jokaisella tuotesivulla.',
    extraLegalUnsub: 'Peruuta uutiskirje',
  },
  notFound: {
    h1: 'Sivua ei löytynyt',
    body: 'Tätä sivua ei ole olemassa. Ehkä revontulet veivät sen mukanaan.',
    back: 'Takaisin etusivulle',
  },
  unsubscribe: {
    title: 'Peruuta tilaus',
    h1: 'Peruuta tilaus',
    body: 'Anna sähköpostiosoitteesi ja poistamme sinut uutiskirjelistalta. Poisto tulee voimaan heti.',
    successH1: 'Tilaus peruutettu',
    successBody: 'Et saa enää meiltä viestejä. Harmi, että lähdet.',
    submit: 'Peruuta tilaus',
    submitting: 'Peruutetaan…',
    backHome: 'Takaisin etusivulle',
    errorMsg: 'Jotain meni pieleen. Kokeile vielä kerran tai lähetä viesti osoitteeseen info@laplandvibes.com',
  },
  legal: {
    backHome: 'Takaisin etusivulle',
  },
}

// ---------- DE ----------

export default fi
