import { ASETUKSET, type Kieli } from './asetukset.ts'
import { erittele } from './hinta.ts'
import { OMAT, tuotekoodi, vaihto } from './tuotteet.ts'

/**
 * Tilauksen kulku yhdessä paikassa. Puhdas laskenta ilman verkkoa: sama koodi ajaa esikatselun testikassaa selaimessa ja
 * oikeita maksun ja valmistajan ilmoituksia palvelimella. `siirra` kertoo uuden tilan ja sen, mitä seuraavaksi tehdään.
 */
export const ENINTAAN = 5

export type Tila =
  | 'odottaa_maksua'
  | 'maksu_epaonnistui'
  | 'vanhentunut'
  | 'maksettu'
  | 'valmistuksessa'
  | 'valmistusvirhe'
  | 'lahetetty'
  | 'peruutus_vireilla'
  | 'hyvitetty'

export interface Osoite { nimi: string; katu: string; postinumero: string; kaupunki: string; maa: string }
export interface Rivi { slug: string; vaihto?: string; koodi: string; maara: number; kplSentit: number }
export interface Tilaus {
  numero: string
  kieli: Kieli
  tila: Tila
  luotu: string
  rivit: Rivi[]
  toimitusSentit: number
  alv: number
  sahkoposti?: string
  osoite?: Osoite
  seuranta?: string
  maksutunnus?: string
  /** Maksu tuli, mutta peruutus odottaa vielä valmistajaa tai palautuspakettia. */
  peruutettu?: string
  kasitellyt: string[]
}

export type ViestiId = 'vahvistus' | 'maksu_epaonnistui' | 'lahetys' | 'peruutuskuittaus' | 'palautusohje' | 'hyvitys'
export type Toimi =
  | { laji: 'viesti'; viesti: ViestiId }
  | { laji: 'tilaa_valmistajalta' }
  | { laji: 'peru_valmistajalta' }
  | { laji: 'hyvita'; sentit: number }
  | { laji: 'kerro_meille'; syy: string }

export type Tapahtuma =
  | { laji: 'maksu_onnistui'; id: string; sahkoposti: string; osoite: Osoite; maksutunnus?: string }
  | { laji: 'maksu_epaonnistui'; id: string }
  | { laji: 'kassa_vanheni'; id: string }
  | { laji: 'valmistaja_vastaanotti'; id: string }
  | { laji: 'valmistaja_virhe'; id: string; syy: string }
  | { laji: 'lahetetty'; id: string; seuranta?: string }
  | { laji: 'peruutus'; id: string; aika: string }
  | { laji: 'valmistaja_perui'; id: string }
  | { laji: 'valmistaja_ei_perunut'; id: string }
  | { laji: 'palautus_saapui'; id: string }
  | { laji: 'hyvitys_tehty'; id: string }

export class TilausVirhe extends Error {}

/** Tarkistaa valinnat ja ottaa hinnan aina omasta tuotetiedosta, ei koskaan selaimen lähettämästä pyynnöstä. */
export function luoTilaus(pyynto: { slug: unknown; vaihto?: unknown; maara: unknown; kieli: unknown }, numero: string, nyt: Date): Tilaus {
  const t = typeof pyynto.slug === 'string' ? OMAT.find((x) => x.slug === pyynto.slug) : undefined
  if (!t) throw new TilausVirhe('tuote')
  const maara = Number(pyynto.maara)
  if (!Number.isInteger(maara) || maara < 1 || maara > ENINTAAN) throw new TilausVirhe('maara')
  const v = typeof pyynto.vaihto === 'string' ? pyynto.vaihto : undefined
  if (t.valinta && !vaihto(t, v)) throw new TilausVirhe('vaihto')
  return {
    numero,
    kieli: pyynto.kieli === 'fi' ? 'fi' : 'en',
    tila: 'odottaa_maksua',
    luotu: nyt.toISOString(),
    rivit: [{ slug: t.slug, ...(t.valinta ? { vaihto: v } : {}), koodi: tuotekoodi(t, v), maara, kplSentit: t.hintaSentit }],
    toimitusSentit: ASETUKSET.toimituskuluSentit,
    alv: ASETUKSET.alvProsentti,
    kasitellyt: [],
  }
}

export const summa = (t: Tilaus) => erittele(t.rivit.reduce((s, r) => s + r.maara * r.kplSentit, 0) + t.toimitusSentit, t.alv)

/** LV-260102-7K4QX. Ei kirjaimia I ja O eikä numeroita 0 ja 1, jotta numeron voi lukea puhelimessa. */
export function tilausnumero(nyt: Date, satunnainen: (n: number) => Uint8Array = (n) => crypto.getRandomValues(new Uint8Array(n))): string {
  const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  const p = nyt.toISOString().slice(2, 10).replaceAll('-', '')
  return `LV-${p}-${[...satunnainen(5)].map((b) => A[b % A.length]).join('')}`
}

const viesti = (v: ViestiId): Toimi => ({ laji: 'viesti', viesti: v })
const hyvita = (t: Tilaus): Toimi => ({ laji: 'hyvita', sentit: summa(t).loppusumma })

export function siirra(t: Tilaus, e: Tapahtuma): { tilaus: Tilaus; toimet: Toimi[] } {
  // Maksupalvelu ja valmistaja voivat lähettää saman ilmoituksen monta kertaa. Toinen kerta ei tee mitään.
  if (t.kasitellyt.includes(e.id)) return { tilaus: t, toimet: [] }
  const n = (muutos: Partial<Tilaus>, ...toimet: Toimi[]) => ({ tilaus: { ...t, ...muutos, kasitellyt: [...t.kasitellyt, e.id] }, toimet })
  const maksettu = t.tila === 'maksettu' || t.tila === 'valmistuksessa' || t.tila === 'valmistusvirhe'

  switch (e.laji) {
    case 'maksu_onnistui':
      if (t.tila === 'odottaa_maksua' || t.tila === 'maksu_epaonnistui' || t.tila === 'vanhentunut')
        return n({ tila: 'maksettu', sahkoposti: e.sahkoposti, osoite: e.osoite, maksutunnus: e.maksutunnus }, viesti('vahvistus'), { laji: 'tilaa_valmistajalta' })
      break
    case 'maksu_epaonnistui':
      if (t.tila === 'odottaa_maksua') return n({ tila: 'maksu_epaonnistui' }, ...(t.sahkoposti ? [viesti('maksu_epaonnistui')] : []))
      break
    case 'kassa_vanheni':
      if (t.tila === 'odottaa_maksua' || t.tila === 'maksu_epaonnistui') return n({ tila: 'vanhentunut' })
      break
    case 'valmistaja_vastaanotti':
      if (t.tila === 'maksettu' || t.tila === 'valmistusvirhe') return n({ tila: 'valmistuksessa' })
      break
    case 'valmistaja_virhe':
      if (maksettu) return n({ tila: 'valmistusvirhe' }, { laji: 'kerro_meille', syy: e.syy })
      break
    case 'lahetetty':
      if (maksettu) return n({ tila: 'lahetetty', seuranta: e.seuranta }, viesti('lahetys'))
      // Paketti ehti matkaan peruutuksen jälkeen: peruutus on yhä voimassa, ja asiakas saa ohjeen palautukseen.
      if (t.tila === 'peruutus_vireilla') return n({ seuranta: e.seuranta }, viesti('palautusohje'), { laji: 'kerro_meille', syy: 'Peruttu tilaus ehti lähteä' })
      break
    case 'peruutus':
      if (maksettu) return n({ tila: 'peruutus_vireilla', peruutettu: e.aika }, viesti('peruutuskuittaus'), { laji: 'peru_valmistajalta' })
      if (t.tila === 'lahetetty') return n({ tila: 'peruutus_vireilla', peruutettu: e.aika }, viesti('peruutuskuittaus'), viesti('palautusohje'), { laji: 'kerro_meille', syy: 'Asiakas palauttaa paketin' })
      break
    case 'valmistaja_perui':
    case 'palautus_saapui':
      if (t.tila === 'peruutus_vireilla') return n({}, hyvita(t))
      break
    case 'valmistaja_ei_perunut':
      if (t.tila === 'peruutus_vireilla') return n({}, viesti('palautusohje'), { laji: 'kerro_meille', syy: 'Valmistaja ei enää perunut tilausta' })
      break
    case 'hyvitys_tehty':
      if (t.tila === 'peruutus_vireilla') return n({ tila: 'hyvitetty' }, viesti('hyvitys'))
      break
  }
  return n({})
}
