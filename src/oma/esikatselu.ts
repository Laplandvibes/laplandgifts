import { siirra, type Tapahtuma, type Tilaus } from './tilaus.ts'
import { viesti, type Viesti } from './viestit.ts'

/** Testikassan tila selaimen muistissa. Sama tilakone kuin palvelimella, mutta mitään ei lähetetä minnekään. */
export interface Esitys { tilaus: Tilaus; viestit: Viesti[]; meille: string[] }
const AVAIN = 'lv_oma_testitilaus'

export function lueEsitys(): Esitys | null {
  try { return JSON.parse(sessionStorage.getItem(AVAIN) ?? 'null') as Esitys | null } catch { return null }
}
export function tallennaEsitys(e: Esitys): Esitys {
  try { sessionStorage.setItem(AVAIN, JSON.stringify(e)) } catch { /* yksityinen selain: tila säilyy vain tällä sivulla */ }
  return e
}

export function aja(e: Esitys, t: Tapahtuma): Esitys {
  const ennen = e.tilaus
  const r = siirra(ennen, t)
  let ulos: Esitys = { ...e, tilaus: r.tilaus }
  for (const x of r.toimet) {
    if (x.laji === 'viesti') ulos = { ...ulos, viestit: [...ulos.viestit, viesti(x.viesti, ulos.tilaus)] }
    else if (x.laji === 'kerro_meille') ulos = { ...ulos, meille: [...ulos.meille, x.syy] }
    else if (x.laji === 'tilaa_valmistajalta') ulos = aja(ulos, { laji: 'valmistaja_vastaanotti', id: `${t.id}:ok` })
    else if (x.laji === 'peru_valmistajalta') ulos = aja(ulos, { laji: 'valmistaja_perui', id: `${t.id}:peruttu` })
    else if (x.laji === 'hyvita') ulos = aja(ulos, { laji: 'hyvitys_tehty', id: `${t.id}:hyvitetty` })
  }
  return ulos
}
