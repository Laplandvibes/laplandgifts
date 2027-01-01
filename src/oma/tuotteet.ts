import type { Kaksi } from './asetukset.ts'
import { OMA } from './polut.ts'

/**
 * Omat tuotteet. Nimet, mitat, hoito-ohjeet ja hinnat ovat Vaatesuunnittelijan tuotetiedoista (1.1.2027).
 * `hintaSentit` on kuluttajan lopullinen hinta, johon kuuluu myös toimitus Suomeen.
 * `esimerkki` = kuva ei ole vielä lopullinen. Se näkyy sivulla sanana "Esimerkkikuva".
 * Tilauksessa käytetään tuotekoodia, jonka valmistajan kauppa tuntee samalla nimellä.
 */
export interface Vaihto {
  id: string
  nimi: Kaksi
  kuvat: string[]
  /** Yksi lause valitusta vaihdosta, esimerkiksi mukin toisen puolen teksti. */
  lause?: Kaksi
}

export interface OmaTuote {
  slug: string
  koodi: string
  nimi: Kaksi
  lyhyt: Kaksi
  kuvaus: Kaksi
  hintaSentit: number
  kuvat: string[]
  kuvaAlt: Kaksi
  esimerkki?: boolean
  valinta?: { otsikko: Kaksi; laji: 'kuva' | 'nimi'; vaihdot: Vaihto[] }
  tiedot: { nimi: Kaksi; arvo: Kaksi }[]
  turvallisuus: Kaksi[]
  meta: { otsikko: Kaksi; kuvaus: Kaksi }
}

const k = (fi: string, en: string): Kaksi => ({ fi, en })

const hahmo = (id: string, fi: string, en: string, lause: string): Vaihto => ({
  id,
  nimi: k(fi, en),
  kuvat: [`hahmo-${id}`],
  lause: k(`Mukin toisella puolella lukee englanniksi ”${lause}”`, `The other side says “${lause}”`),
})

const EMALI_TURVA = [
  k('Älä laita mikroon tai astianpesukoneeseen.', 'Not for the microwave or the dishwasher.'),
  k('Älä lämmitä ruokaa tai juomaa mukissa. Metalli kuumenee ja voi polttaa.', 'Do not heat food or drink in the mug. The metal gets hot and can burn you.'),
  k('Tarkoitettu aikuisille.', 'Made for adults.'),
]

export const OMAT: OmaTuote[] = [
  {
    slug: 'character-mug',
    koodi: 'LV-HAHMO',
    nimi: k('Hahmomuki', 'Character mug'),
    lyhyt: k('Viisitoista Lapin hahmoa. Valitse omasi.', 'Fifteen Lapland characters. Pick yours.'),
    kuvaus: k(
      'Emalimuki, jossa on yksi viidestätoista hahmostamme. Toisella puolella on hahmon oma lause, joka toimii kahvipöydässä ja nuotiolla.',
      'An enamel mug with one of our fifteen characters. The other side has the character’s own line, good for the kitchen table and the campfire.',
    ),
    hintaSentit: 2690,
    kuvat: ['hahmo-tuisku'],
    kuvaAlt: k('Valkoinen emalimuki, jossa on LaplandVibesin hahmo', 'White enamel mug with a LaplandVibes character'),
    esimerkki: true,
    valinta: {
      otsikko: k('Valitse hahmo', 'Pick a character'),
      laji: 'kuva',
      vaihdot: [
        hahmo('tuisku', 'Tuisku', 'Tuisku', 'Runs on snow and coffee.'),
        hahmo('pukki', 'Joulupukki', 'Santa', 'I know who ate the cookies.'),
        hahmo('joulumuori', 'Joulumuori', 'Mrs Claus', 'Santa runs on my baking.'),
        hahmo('tiuku', 'Tiuku', 'Tiuku', 'Is it December yet?'),
        hahmo('nuoska', 'Nuoska', 'Nuoska', 'Iced coffee, please.'),
        hahmo('halla', 'Halla', 'Halla', 'Up all night. Worth it.'),
        hahmo('utu', 'Utu', 'Utu', 'Breaking news. It’s snowing.'),
        hahmo('otso', 'Otso', 'Otso', 'Awake. Barely.'),
        hahmo('kaamos', 'Kaamos', 'Kaamos', 'The sun is off. The coffee is on.'),
        hahmo('aava', 'Aava', 'Aava', 'Out of office. In Lapland.'),
        hahmo('kielo', 'Kielo', 'Kielo', 'Kahvi. The only Finnish word you need.'),
        hahmo('lumi', 'Lumi', 'Lumi', 'You’ve got mail. And snow.'),
        hahmo('viima', 'Viima', 'Viima', 'I followed the smell of cinnamon buns.'),
        hahmo('hero', 'Hero', 'Hero', 'Nobody panic. I have a clipboard.'),
        hahmo('tuike', 'Tuike', 'Tuike', 'Quiet, please. First coffee scene.'),
      ],
    },
    tiedot: [
      { nimi: k('Materiaali', 'Material'), arvo: k('Emaloitu metalli', 'Enamelled metal') },
      { nimi: k('Tilavuus', 'Volume'), arvo: k('3,5 dl', '350 ml') },
      { nimi: k('Korkeus', 'Height'), arvo: k('8 cm', '8 cm') },
      { nimi: k('Halkaisija', 'Diameter'), arvo: k('8,25 cm', '8.25 cm') },
      { nimi: k('Pesu', 'Washing'), arvo: k('Vain käsin', 'By hand only') },
    ],
    turvallisuus: EMALI_TURVA,
    meta: {
      otsikko: k('Hahmomuki, emalimuki Lapin hahmolla', 'Lapland character mug in enamel'),
      kuvaus: k(
        'Emalimuki, jossa on yksi viidestätoista Lapin hahmosta. Mukana Joulupukki ja husky Tuisku. Toimitus Suomeen sisältyy hintaan, ja palautusaika on 14 päivää.',
        'Enamel mug with one of fifteen Lapland characters, from Santa to Tuisku the husky. Delivery in Finland is included and you have 14 days to return it.',
      ),
    },
  },
  {
    slug: 'enamel-mug',
    koodi: 'LV-EMALI-TUNTURI',
    nimi: k('Emalimuki Tunturi', 'Fell enamel mug'),
    lyhyt: k('Pinkki taivas ja luminen tunturi.', 'Pink sky over a snowy fell.'),
    kuvaus: k(
      'Kevyt emalimuki, jonka ympäri kulkee pinkki Lapin taivas ja luminen tunturi. Kestää reppureissun ja näyttää hyvältä myös kotona.',
      'A light enamel mug with a pink Lapland sky and a snowy fell around it. Tough enough for a backpack, good looking enough for home.',
    ),
    hintaSentit: 2690,
    kuvat: ['emalimuki-tunturi', 'emalimuki-tunturi-2'],
    kuvaAlt: k('Valkoinen emalimuki, jossa on pinkki taivas, luminen tunturi ja LaplandVibesin logo', 'White enamel mug with a pink sky, a snowy fell and the LaplandVibes logo'),
    tiedot: [
      { nimi: k('Materiaali', 'Material'), arvo: k('Emaloitu metalli', 'Enamelled metal') },
      { nimi: k('Tilavuus', 'Volume'), arvo: k('3,5 dl', '350 ml') },
      { nimi: k('Korkeus', 'Height'), arvo: k('8 cm', '8 cm') },
      { nimi: k('Halkaisija', 'Diameter'), arvo: k('8,25 cm', '8.25 cm') },
      { nimi: k('Pesu', 'Washing'), arvo: k('Vain käsin', 'By hand only') },
    ],
    turvallisuus: EMALI_TURVA,
    meta: {
      otsikko: k('Emalimuki Tunturi, pinkki Lapin taivas', 'Lapland enamel mug with a pink sky'),
      kuvaus: k(
        'Emalimuki 3,5 dl, jossa on pinkki Lapin taivas ja luminen tunturi. Toimitus Suomeen sisältyy hintaan, perillä 6–8 arkipäivässä, palautusaika 14 päivää.',
        'A 350 ml enamel mug with a pink Lapland sky and a snowy fell. Delivery in Finland is included, it arrives in 6–8 working days and you have 14 days to return it.',
      ),
    },
  },
  {
    slug: 'beanie',
    koodi: 'LV-PIPO-VALKOINEN',
    nimi: k('Valkoinen pipo', 'White beanie'),
    lyhyt: k('Logo on kirjottu reunaan.', 'Logo embroidered on the cuff.'),
    kuvaus: k(
      'Valkoinen pipo, jonka käännettyyn reunaan logomme on kirjottu. Yksi koko, joka joustaa useimpiin päihin.',
      'A white beanie with our logo embroidered on the cuff. One size that stretches to fit most heads.',
    ),
    hintaSentit: 3490,
    kuvat: ['pipo-laplandvibes', 'pipo-laplandvibes-2'],
    kuvaAlt: k('Valkoinen pipo, jonka reunassa on kirjottu LaplandVibesin logo', 'White beanie with the LaplandVibes logo embroidered on the cuff'),
    tiedot: [
      { nimi: k('Kuitu', 'Fibre'), arvo: k('100 % akryyli', '100% acrylic') },
      { nimi: k('Koko', 'Size'), arvo: k('Yksi koko', 'One size') },
      { nimi: k('Pituus', 'Length'), arvo: k('30 cm', '30 cm') },
      { nimi: k('Pesu', 'Washing'), arvo: k('Vain käsin', 'By hand only') },
    ],
    turvallisuus: [k('Pidä pipo loitolla nuotiosta ja liekistä. Akryyli sulaa kuumassa.', 'Keep away from campfires and open flames. Acrylic melts in heat.')],
    meta: {
      otsikko: k('Valkoinen pipo kirjotulla Lappi-logolla', 'White Lapland hat with embroidered logo'),
      kuvaus: k(
        'Valkoinen pipo, jonka reunaan LaplandVibesin logo on kirjottu. Yksi koko. Toimitus Suomeen sisältyy hintaan, ja palautusaika on 14 päivää paketin saapumisesta.',
        'White beanie with the LaplandVibes logo embroidered on the cuff. One size. Delivery in Finland is included, and you have 14 days to return it after it arrives.',
      ),
    },
  },
  {
    slug: 'poster',
    koodi: 'LV-JULISTE-30X40',
    nimi: k('Lappi-juliste', 'Lapland poster'),
    lyhyt: k('Rovaniemi, Levi tai Saariselkä.', 'Rovaniemi, Levi or Saariselkä.'),
    kuvaus: k(
      'Juliste paikasta, jossa kävit tai jonne haluat. Kolme omaa piirrosta, mattapintainen paperi. Kehys ei kuulu hintaan.',
      'A poster of the place you visited or still want to see. Three drawings of our own on matte paper. The frame is not included.',
    ),
    hintaSentit: 2690,
    kuvat: ['juliste-rovaniemi', 'juliste-rovaniemi-2'],
    kuvaAlt: k('Juliste, jossa on piirretty maisema Lapista', 'Poster with a drawn Lapland view'),
    valinta: {
      otsikko: k('Valitse paikka', 'Pick a place'),
      laji: 'kuva',
      vaihdot: [
        { id: 'rovaniemi', nimi: k('Rovaniemi', 'Rovaniemi'), kuvat: ['juliste-rovaniemi', 'juliste-rovaniemi-2'] },
        { id: 'levi', nimi: k('Levi', 'Levi'), kuvat: ['juliste-levi', 'juliste-levi-2'] },
        { id: 'saariselka', nimi: k('Saariselkä', 'Saariselkä'), kuvat: ['juliste-saariselka', 'juliste-saariselka-2'] },
      ],
    },
    tiedot: [
      { nimi: k('Koko', 'Size'), arvo: k('30 × 40 cm', '30 × 40 cm') },
      { nimi: k('Paperi', 'Paper'), arvo: k('Matta, 189 g/m²', 'Matte, 189 g/m²') },
      { nimi: k('Kehys', 'Frame'), arvo: k('Ei mukana', 'Not included') },
    ],
    turvallisuus: [k('Pidä juliste kuivana ja poissa suorasta auringosta, niin värit säilyvät.', 'Keep it dry and out of direct sunlight so the colours last.')],
    meta: {
      otsikko: k('Lappi-juliste, Rovaniemi, Levi ja Saariselkä', 'Lapland poster, Rovaniemi, Levi or Saariselkä'),
      kuvaus: k(
        'Lappi-juliste 30 × 40 cm mattapaperille. Valitse Rovaniemi, Levi tai Saariselkä. Toimitus Suomeen sisältyy hintaan, ja palautusaika on 14 päivää saapumisesta.',
        'Lapland poster, 30 × 40 cm on matte paper. Choose Rovaniemi, Levi or Saariselkä. Delivery in Finland is included, and you have 14 days to return it.',
      ),
    },
  },
  {
    slug: 'mug',
    koodi: 'LV-MUKI-LOGO',
    nimi: k('Lappi-muki', 'Lapland mug'),
    lyhyt: k('Arjen kahvimuki, käy koneeseen.', 'Everyday mug, dishwasher safe.'),
    kuvaus: k(
      'Kiiltävä valkoinen keraaminen muki, jossa logomme on molemmin puolin. Kestää astianpesukoneen ja mikron.',
      'A glossy white ceramic mug with our logo on both sides. Safe in the dishwasher and the microwave.',
    ),
    hintaSentit: 2090,
    kuvat: ['muki-laplandvibes', 'muki-laplandvibes-2'],
    kuvaAlt: k('Valkoinen keraaminen muki, jossa on LaplandVibesin logo', 'White ceramic mug with the LaplandVibes logo'),
    tiedot: [
      { nimi: k('Materiaali', 'Material'), arvo: k('Keramiikka', 'Ceramic') },
      { nimi: k('Tilavuus', 'Volume'), arvo: k('3,3 dl', '330 ml') },
      { nimi: k('Korkeus', 'Height'), arvo: k('9,6 cm', '9.6 cm') },
      { nimi: k('Halkaisija', 'Diameter'), arvo: k('8,2 cm', '8.2 cm') },
      { nimi: k('Pesu', 'Washing'), arvo: k('Käy koneeseen', 'Dishwasher safe') },
    ],
    turvallisuus: [k('Muki kuumenee mikrossa. Ota kiinni kahvasta.', 'The mug gets hot in the microwave. Hold it by the handle.')],
    meta: {
      otsikko: k('Lappi-muki LaplandVibesin logolla', 'Lapland mug with the LaplandVibes logo'),
      kuvaus: k(
        'Valkoinen keraaminen Lappi-muki 3,3 dl, käy astianpesukoneeseen ja mikroon. Toimitus Suomeen sisältyy hintaan, ja palautusaika on 14 päivää saapumisesta.',
        'White 330 ml ceramic Lapland mug, safe in the dishwasher and the microwave. Delivery in Finland is included, and you have 14 days to return it after it arrives.',
      ),
    },
  },
]

export const omaTuote = (slug: string | undefined) => OMAT.find((t) => t.slug === slug)
export const omaPolku = (t: OmaTuote) => `${OMA}/${t.slug}`
export const vaihto = (t: OmaTuote, id: string | null | undefined) => t.valinta?.vaihdot.find((v) => v.id === id)
/** Valmistajan kaupan tuotekoodi, esimerkiksi LV-JULISTE-30X40-levi. */
export const tuotekoodi = (t: OmaTuote, id?: string) => (t.valinta ? `${t.koodi}-${id}` : t.koodi)
