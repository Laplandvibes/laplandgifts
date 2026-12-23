import { CATEGORIES } from './categories'
import { categoryPageProducts } from './gear'
import { PARTNERS } from './partners'
import { mergeExcept, shipsTo } from './shipping'
import { byShippingBreadth } from './sortProducts'
import type { CategoryId, Product } from './types'
import { hintaNakyy, loppuViimeiseksi } from '../lib/saatavuus'

/** Etusivun lahjahaku: laji, hinta ja toimitusmaa. Samat säännöt kuin kategoriasivulla, joten luku ja sivu täsmäävät. */
export interface LahjaValinta {
  category: CategoryId
  /** Yläraja euroissa, 0 = kaikki hinnat. */
  max: number
  /** ISO-maakoodi, tyhjä = kaikki maat. */
  country: string
}

export const HINTARAJAT = [25, 50, 100] as const

/** Kategoriat, joissa on tuotteita. Elämyksistä mukana ovat lahjakortit, retket varataan kategoriasivulla. */
export const HAUN_KATEGORIAT = CATEGORIES.filter((c) => categoryPageProducts(c.id).length > 0)

export function toimitetaan(p: Product, country: string): boolean {
  if (!country) return true
  const partner = PARTNERS[p.partnerId]
  return shipsTo(partner.shipsTo, country, mergeExcept(partner.shipsExcept, p.shipsExcept))
}

/** Hintaraja koskee vain tuotteita, joiden hinta näkyy: vanhaa tai loppuneen tuotteen hintaa ei näytetä, joten sillä ei myöskään rajata. */
export const hintaanSopii = (p: Product, max: number): boolean =>
  !max || (p.currency === 'EUR' && p.priceFrom <= max && hintaNakyy(p))

export function lahjahaku(v: LahjaValinta): Product[] {
  const osumat = categoryPageProducts(v.category).filter((p) => toimitetaan(p, v.country) && hintaanSopii(p, v.max))
  // Loppunut kaupasta (lib/saatavuus) viimeiseksi: haun kolme nostoa ovat ostettavissa, ja määrä täsmää kategoriasivuun.
  return loppuViimeiseksi(v.country ? osumat : byShippingBreadth(osumat))
}

/** Hintaraja osoitteesta (?max=50). Muu kuin tunnettu raja jätetään huomiotta. */
export function rajaOsoitteesta(search: string): number {
  const n = Number(new URLSearchParams(search).get('max'))
  return (HINTARAJAT as readonly number[]).includes(n) ? n : 0
}
