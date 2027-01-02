/**
 * Ilmoita minulle -lista: tuotteet, joista voi pyytää viestin. Tämä tiedosto on SAMA sivulla (laplandgifts src/oma/odotetut.ts)
 * ja palvelimella (merch-waitlist/odotetut.ts), jotta suostumuslause ei voi erota. Muuta täällä ja kopioi palvelimelle.
 * Tunnus voi olla listalla valmiina ennen kuin tuote näkyy hyllyssä (tuotteet.ts, `kuitattu`).
 *
 *   slug   tuotteen sivu osoitteen lopussa
 *   kun    suostumuslauseen ja vahvistusviestin sanat, "kun hahmomuki tulee myyntiin" ja "when the character mug goes on sale"
 *   ehto   tuotetta ei vielä ole eikä sitä luvata, joten lause on "jos rukkaset tulevat myyntiin" (Hero 2.1.2027)
 *   mista  vahvistusviestin otsikko, "niin kerromme hahmomukista"
 */
export type Lang = 'fi' | 'en'
type Kaksi = Record<Lang, string>

export const ODOTETUT = {
  hahmomuki: { slug: 'character-mug', kun: { fi: 'hahmomuki tulee', en: 'the character mug goes' }, mista: { fi: 'hahmomukista', en: 'the character mug' } },
  tunturimuki: { slug: 'enamel-mug', kun: { fi: 'tunturimuki tulee', en: 'the fell mug goes' }, mista: { fi: 'tunturimukista', en: 'the fell mug' } },
  logopipo: { slug: 'beanie', kun: { fi: 'logopipo tulee', en: 'the logo beanie goes' }, mista: { fi: 'logopiposta', en: 'the logo beanie' } },
  tunturipipo: { slug: 'fell-beanie', kun: { fi: 'tunturipipo tulee', en: 'the fell beanie goes' }, mista: { fi: 'tunturipiposta', en: 'the fell beanie' } },
  tupsupipo: { slug: 'pom-beanie', kun: { fi: 'tupsupipo tulee', en: 'the pom-pom beanie goes' }, mista: { fi: 'tupsupiposta', en: 'the pom-pom beanie' } },
  hanskat: { slug: 'gloves', ehto: true, kun: { fi: 'sormikkaat tulevat', en: 'the gloves go' }, mista: { fi: 'sormikkaista', en: 'the gloves' } },
  rukkaset: { slug: 'mittens', ehto: true, kun: { fi: 'rukkaset tulevat', en: 'the mittens go' }, mista: { fi: 'rukkasista', en: 'the mittens' } },
  juliste: { slug: 'poster', kun: { fi: 'Lappi-juliste tulee', en: 'the Lapland poster goes' }, mista: { fi: 'Lappi-julisteesta', en: 'the Lapland poster' } },
  tunturiverkkarit: { slug: 'tracksuit', kun: { fi: 'tunturiverkkarit tulevat', en: 'the tracksuit goes' }, mista: { fi: 'tunturiverkkareista', en: 'the tracksuit' } },
} as const satisfies Record<string, { slug: string; ehto?: true; kun: Kaksi; mista: Kaksi }>

export type IlmoitusTuote = keyof typeof ODOTETUT

/** Tuleeko tuote varmasti (kun) vai vain, jos kiinnostuneita on tarpeeksi (jos). */
export const onEhto = (tuote: IlmoitusTuote) => 'ehto' in ODOTETUT[tuote]
/** "kun hahmomuki tulee myyntiin" tai "jos rukkaset tulevat myyntiin". Sama suostumuksessa ja vahvistusviestissä. */
export const milloin = (tuote: IlmoitusTuote, lang: Lang) =>
  lang === 'fi' ? `${onEhto(tuote) ? 'jos' : 'kun'} ${ODOTETUT[tuote].kun.fi} myyntiin` : `${onEhto(tuote) ? 'if' : 'when'} ${ODOTETUT[tuote].kun.en} on sale`

/** Lause, jonka kävijä hyväksyy. Palvelin hylkää muun tekstin. */
export const suostumus = (tuote: IlmoitusTuote, lang: Lang) =>
  lang === 'fi' ? `Lähettäkää minulle yksi viesti, ${milloin(tuote, lang)}.` : `Send me one email ${milloin(tuote, lang)}.`
