import { saatavilla } from '../shared/ads/data/loppuneet'
import type { PartnerSnapshot } from '../shared/ads/data/partnerTypes'

/**
 * Mainosrivi ilman kaupasta loppuneita (sääntö 115 koskee myös mainoksia), tai null, kun rivi jäisi vajaaksi.
 * Null piilottaa myös rivin oman kehyksen sivulla. Luettelo on yhteinen: src/shared/ads/data/loppuneet.ts.
 */
export function saatavillaOlevat(snapshot: PartnerSnapshot): PartnerSnapshot | null {
  const products = saatavilla(snapshot.route, snapshot.products)
  return products.length ? { ...snapshot, products } : null
}
