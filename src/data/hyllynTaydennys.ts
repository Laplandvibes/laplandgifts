import { PRODUCTS } from './products'
import { byShippingBreadth } from './sortProducts'
import { subgroupOf, type SubgroupId } from './subgroups'
import type { Product } from './types'

/**
 * Vajaan hyllyn täydennys (Vesa 23.12.2026: loppunutta tuotetta ei näytetä, ja 26.11.: "hyllyt täysinä 4 kortin
 * riveinä"). Kun loppunut tuote katoaa, hylly täydennetään seuraavaan täyteen neljän kortin riviin SAMAN AIHEEN
 * tuotteilla. Järjestys: nimetyt tuotteet, sitten ne, joita sivulla ei vielä ole, viimeiseksi sivun muut hyllyt.
 *
 * Lista on hyllyjä ja yksittäisiä tuotteita tärkeysjärjestyksessä. Saman hyllyn tuote toisesta kategoriasta (tekstiilit
 * ovat sekä designissa että käsitöissä) tulee ilman listaa. Brändihylly täydentyy vain saman brändin tuotteilla:
 * Makian hyllyyn ei kuulu Haltia. Jos aiheen tuotteita ei ole, rivi jää vajaaksi eikä hyllyyn tule väärää tuotetta.
 */
const LAHELLA: Record<SubgroupId, string[]> = {
  ornaments: ['candles'],
  tableware: ['ceramics'],
  textiles: ['textiles'],
  candles: ['ornaments', 'tableware'],
  objects: ['tableware', 'ceramics'],
  ceramics: ['tableware'],
  sauna: ['sk-rento-pino-sauna-seat-cover', 'sk-emendo-moomin-sauna-seat-cover'],
  specialties: ['berry', 'savoury'],
  novelties: ['sk-fazer-omar-chocolate-bar', 'chocolate'],
  chocolate: ['sk-karl-fazer-collection-chocolates', 'sk-karl-fazer-gingerbread-bar', 'novelties'],
  christmastreats: ['rj-christmas-coffee', 'nordqvist-cranberry-toffee-tea', 'rj-kaino-spruce-sprout-sparkling-075', 'chocolate'],
  salmiakki: ['novelties'],
  savoury: ['specialties'],
  drinks: ['herbal'],
  berry: ['specialties', 'herbal'],
  herbal: ['berry'],
  layers: ['brandnorthoutdoor'],
  cold: ['layers'],
  slopes: ['cold'],
  town: ['cold'],
  trail: ['cold'],
  kids: ['layers'],
}

/** Rivin leveys tietokoneella (ProductGridSection, xl:grid-cols-4). */
const RIVI = 4

export function taytaHylly(id: SubgroupId, items: Product[], sivunTuotteet: Product[]): Product[] {
  const puuttuu = (RIVI - (items.length % RIVI)) % RIVI
  if (!items.length || !puuttuu) return items
  const mukana = new Set(items.map((p) => p.slug))
  const sivulla = new Set(sivunTuotteet.map((p) => p.slug))
  const ehdokkaat: Product[] = []
  const lisaa = (lista: Product[]) => {
    for (const p of lista) if (!mukana.has(p.slug)) { mukana.add(p.slug); ehdokkaat.push(p) }
  }
  if (id.startsWith('brand')) {
    const brandi = items[0].brand
    lisaa(byShippingBreadth(PRODUCTS.filter((p) => p.brand === brandi)))
  } else {
    for (const avain of LAHELLA[id] ?? []) lisaa(byShippingBreadth(PRODUCTS.filter((p) => p.slug === avain || subgroupOf(p.slug) === avain)))
  }
  // Nimetty tuote on valittu käsin, joten se pitää paikkansa. Muista tulevat ensin ne, joita sivulla ei vielä ole.
  const nimetyt = new Set(LAHELLA[id] ?? [])
  const sija = (p: Product) => (nimetyt.has(p.slug) ? 0 : sivulla.has(p.slug) ? 2 : 1)
  const jarjestys = [0, 1, 2].flatMap((n) => ehdokkaat.filter((p) => sija(p) === n))
  return [...items, ...jarjestys.slice(0, puuttuu)]
}
