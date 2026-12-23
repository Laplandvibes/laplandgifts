import type { CategoryId, Product } from './types'
import { PRODUCTS, productsByCategory } from './products.ts'

/**
 * Varusteet Lappiin (29.11.2026). Vesa: *"onko meillä täällä osio vaatetus lappiin tms. eli sieltä löytyisi
 * aurinkolasit, kypärät, vaatteet jne lasketteluun, lapissa oleskeluun, aktiviteetteihin, kuksat,
 * retkivarusteet jne? tästähän saadaan oiva uusi osio"*.
 *
 * 🔴 Hyllyt ovat KÄYTÖN mukaan, ei brändin (vaatteissa brändi on Vesan 6.8. päätös, täällä lukija kysyy
 * "mitä tarvitsen rinteeseen", ei "mitä Haltilla on"). Järjestys tulee hubin oppaasta *Winter Clothing for
 * Finland: What to Buy, What to Rent*: retkiyritykset lainaavat haalarin, saappaat ja lapaset, joten ensin
 * se, mitä ei saa lainaksi (ihon lähelle tuleva kerros), sitten pakkanen, rinne, kylä, retki ja lapset.
 *
 * Tuotteen hylly asuu kahdessa paikassa:
 * - `category: 'gear'` -tuotteet: subgroups.ts:n MAP (kuten muissa kategorioissa).
 * - Toisen kategorian tuote, joka kuuluu myös tänne (Haltin laskettelutakit, Haltin talvikengät, kuksat):
 *   GEAR_CROSS alla. Tuote pysyy omassa kategoriassaan ja products.ts:ssä yhtenä rivinä, joten
 *   hintaluku päivittää sen kerran ja tuotesivu on yksi (`/product/:slug` ei riipu kategoriasta).
 *
 * 🔴 Hylly täysinä neljän kortin riveinä (Vesa 26.11.: "hyllyt täysinä 4 kortin riveinä"): gear.test.ts
 * vaatii jokaisen hyllyn koon olevan neljällä jaollinen.
 */
export const GEAR_CROSS: Record<string, string> = {
  // Rinteeseen: Haltin laskettelutakit ja -housut (Vaatteet-kategoriasta)
  'halti-ascloud-ski-jacket-women': 'slopes',
  'halti-ascale-ii-ski-jacket-men': 'slopes',
  'halti-carvey-ii-ski-pants-women': 'slopes',
  'halti-carvey-ii-ski-pants-men': 'slopes',
  // Ihon lähelle: kerrastot, villasukat, ohuet sormikkaat ja kasvojen suoja
  'halti-hossa-baselayer-men': 'layers',
  'halti-hossa-baselayer-women': 'layers',
  'north-outdoor-hirsi-socks': 'layers',
  'north-outdoor-kevo-gloves': 'layers',
  'north-outdoor-arctic-250-balaclava': 'layers',
  'north-outdoor-heavyweight-gaiter': 'layers',
  // Pakkasyöhön: rukkaset
  'halti-tiilo-mittens': 'cold',
  'halti-kroka-mitten': 'cold',
  // Kylille ja kaupunkiin: talvikengät
  'halti-kevo-2-winter-boots-men': 'town',
  'halti-metso-mid-winter-boots-men': 'town',
  'halti-skene-winter-boots-women': 'town',
  'halti-sletta-zip-winter-boots-women': 'town',
  // Retkelle: kuksat (Käsityöt-kategoriasta)
  'pahkataide-kuksa-bear': 'trail',
  'koivumaa-burl-kuksa': 'trail',
}

/**
 * Kategoriasivun tuotteet. Muissa kategorioissa sama kuin productsByCategory; varusteissa lisäksi
 * GEAR_CROSS-tuotteet. Tuote näkyy sivulla kerran, vaikka se olisi sekä MAPissa että ristiviittauksena.
 */
export function categoryPageProducts(id: CategoryId): Product[] {
  const own = productsByCategory(id)
  if (id !== 'gear') return own
  const seen = new Set(own.map((p) => p.slug))
  const cross = PRODUCTS.filter((p) => GEAR_CROSS[p.slug] && !seen.has(p.slug))
  return [...own, ...cross]
}
