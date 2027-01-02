/**
 * Oman kaupan asetukset. Arvot ovat tiedostossa asetusarvot.ts, ja sekä sivu että palvelin lukevat saman tiedoston,
 * joten näytetty ja veloitettu hinta eivät voi erota toisistaan.
 *
 *   myynti          "esikatselu" = testikassa ilman maksua, "auki" = Stripe, "kiinni" = kauppaa ei näy missään, vain verkkarien ilmoituslista,
 *                   "tulossa" = hylly ilman hintoja ja ostamista, joka tuotteessa Ilmoita minulle
 *   alvProsentti    25.5 tai 0. Kuluttajan hinta ei muutu, vain vero eritellään (ks. hinta.ts)
 *   valmistajalle   "luonnos" = tilaus odottaa meidän hyväksyntäämme valmistajalla, "heti" = suoraan tuotantoon
 *   ilmoitus        "esikatselu" = lomake ei tallenna mitään, "auki" = lähetys merch-waitlist-funktioon
 */
import tiedot from './asetusarvot.ts'

export type Myynti = 'esikatselu' | 'auki' | 'kiinni' | 'tulossa'
export type Maksutapa = 'card' | 'mobilepay' | 'applepay' | 'googlepay' | 'klarna'

export interface Asetukset {
  myynti: Myynti
  alvProsentti: number
  toimitusmaat: string[]
  toimituskuluSentit: number
  toimitusArkipaivat: [number, number]
  peruutusPaivat: number
  maksutavat: Maksutapa[]
  valmistajalle: 'luonnos' | 'heti'
  ilmoitus: 'esikatselu' | 'auki'
}

export const ASETUKSET = tiedot as unknown as Asetukset

/** Kun kauppa on kiinni, hylly, tuotteet, ehdot ja etusivun nosto puuttuvat kokonaan. Verkkarien sivu toimii silti. */
export const hyllyNakyy = (a: Pick<Asetukset, 'myynti'> = ASETUKSET) => a.myynti !== 'kiinni'

/** Hinnat, tilaus, ehdot ja peruutus ovat olemassa vain, kun tuotteen voi ostaa (tai kokeilla ostamista). */
export const kauppaToimii = (a: Pick<Asetukset, 'myynti'> = ASETUKSET) => a.myynti === 'esikatselu' || a.myynti === 'auki'

/** Myyjän tiedot samassa muodossa sivuilla, ehdoissa ja viesteissä. */
export const MYYJA = {
  nimi: 'LaPeso Oy',
  ytunnus: '3309136-7',
  katu: 'Gallen-Kallelankatu 26 A 39',
  postinumero: '28100',
  kaupunki: 'Pori',
  maa: { fi: 'Suomi', en: 'Finland' },
  sahkoposti: 'info@laplandvibes.com',
  puhelin: '+358 41 487 2113',
} as const

export type Kieli = 'fi' | 'en'
export type Kaksi = Record<Kieli, string>
/** Oman kaupan tekstit ovat toistaiseksi suomeksi ja englanniksi. Muut kielet näyttävät englannin (i18n/nativeLocales.ts). */
export const kaupanKieli = (lang: string): Kieli => (lang === 'fi' ? 'fi' : 'en')
