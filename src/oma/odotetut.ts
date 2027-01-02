/**
 * Ilmoita minulle -lista: tuotteet, joista voi pyytää viestin. Tämä tiedosto on SAMA sivulla (laplandgifts src/oma/odotetut.ts)
 * ja palvelimella (merch-waitlist/odotetut.ts), jotta suostumuslause ei voi erota. Muuta täällä ja kopioi palvelimelle.
 * Tunnus voi olla listalla valmiina ennen kuin tuote näkyy hyllyssä (tuotteet.ts, `kuitattu`).
 *
 *   slug   tuotteen sivu osoitteen lopussa
 *   kun    suostumuslauseen ja vahvistusviestin sanat, "kun hahmomuki tulee myyntiin" ja "when the character mug goes on sale"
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
  hanskat: { slug: 'gloves', kun: { fi: 'hanskat tulevat', en: 'the gloves go' }, mista: { fi: 'hanskoista', en: 'the gloves' } },
  rukkaset: { slug: 'mittens', kun: { fi: 'rukkaset tulevat', en: 'the mittens go' }, mista: { fi: 'rukkasista', en: 'the mittens' } },
  juliste: { slug: 'poster', kun: { fi: 'Lappi-juliste tulee', en: 'the Lapland poster goes' }, mista: { fi: 'Lappi-julisteesta', en: 'the Lapland poster' } },
  tunturiverkkarit: { slug: 'tracksuit', kun: { fi: 'tunturiverkkarit tulevat', en: 'the tracksuit goes' }, mista: { fi: 'tunturiverkkareista', en: 'the tracksuit' } },
} as const satisfies Record<string, { slug: string; kun: Kaksi; mista: Kaksi }>

export type IlmoitusTuote = keyof typeof ODOTETUT

/** Lause, jonka kävijä hyväksyy. Palvelin hylkää muun tekstin. */
export const suostumus = (tuote: IlmoitusTuote, lang: Lang) =>
  lang === 'fi' ? `Lähettäkää minulle yksi viesti, kun ${ODOTETUT[tuote].kun.fi} myyntiin.` : `Send me one email when ${ODOTETUT[tuote].kun.en} on sale.`
