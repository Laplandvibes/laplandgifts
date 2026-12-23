import type { PartnerSnapshot } from '../shared/ads/data/partnerTypes'

/**
 * Mainosrivien loppuneet tuotteet (sääntö 115 koskee myös mainoksia). Rivien tilannekuvat ovat yhteisiä tiedostoja
 * (src/shared/ads/data), joita ei muuteta sivustolla. Luettu kauppojen sivuilta 23.12.2026, jokainen kahdesti:
 * Shared/tuotteiden-saatavuus. Lista poistuu, kun yhteiseen osaan tulee sama suodatus ja tuoreet tilannekuvat.
 */
const LOPPU = new Set([
  // Ivalo.com: seitsemän kahdeksasta poistunut myynnistä, joten koko rivi jää pois.
  '54448643080515', '54691933323587', '54352485384515', '54767235825987', '48105325822275', '52710585794883', '54494729306435',
  // Sukkamestarit: Combat Bamboo 47–50
  '56976316596602',
  // Nordicbuddies: Angry Poster, Pippi-pipo ja lapaset
  'MOOMIN61A', 'PIPPI15D PIPPI18C',
])
const VAHINTAAN = 4

/** Tilannekuva ilman loppuneita, tai null, kun rivi jäisi vajaaksi. */
export function saatavillaOlevat(snapshot: PartnerSnapshot): PartnerSnapshot | null {
  const products = snapshot.products.filter((p) => !LOPPU.has(p.sku))
  return products.length < VAHINTAAN ? null : { ...snapshot, products }
}
