/**
 * Loppuneen tuotteen merkintä luettelossa (src/data/products.ts, kenttä `outOfStockSince`). Puhtaat funktiot, joita
 * lue-hinnat.mjs käyttää ja src/lib/__tests__/loppuMerkinta.test.ts testaa.
 *
 * Merkitty tuote katoaa sivustolta (Vesa 23.12.2026, sääntö 115; malli A on kumottu). Mitattu 26.11.2026: aamun 11 loppuneesta 4 palasi kauppaan
 * saman päivän aikana, ja 19.11. korvatuista 2/12 palasi viikossa. Siksi:
 *   - aamun luku ei merkitse uutta loppua, vaan listaa sen ehdokkaaksi (`uusi`); iltapäivän vahvistusluku
 *     (`--merkitse-uudet`) lukee vain ehdokkaat uudelleen ja merkitsee ne, jotka ovat yhä loppu;
 *   - palannut tuote menettää merkintänsä heti, kun luku onnistuu;
 *   - korvaajaa ehdotetaan vasta, kun merkintä on vähintään KORVAA_PV päivää vanha (= loppu kahdessa peräkkäisessä
 *     viikkoajossa) tai kaupan tuotesivu on poistettu (404).
 */
export const KORVAA_PV = 6

const RIVI = /\n {4}outOfStockSince: '(\d{4}-\d{2}-\d{2})',/

/** Lohkon nykyinen merkintä tai null. */
export function loppuPaiva(blokki) {
  const m = blokki.match(RIVI)
  return m ? m[1] : null
}

/** Lisää merkinnän priceCheckedAt-rivin perään; olemassa olevaa ei muuteta (ensimmäinen loppupäivä säilyy). */
export function asetaLoppu(blokki, paiva) {
  if (loppuPaiva(blokki)) return blokki
  const m = blokki.match(/\n {4}priceCheckedAt: '[\d-]+',/)
  if (!m) throw new Error('lohkosta puuttuu priceCheckedAt')
  return blokki.replace(m[0], `${m[0]}\n    outOfStockSince: '${paiva}',`)
}

/** Poistaa merkinnän (tuote saatavilla taas). */
export function poistaLoppu(blokki) {
  return blokki.replace(RIVI, '')
}

const pv = (iso) => Date.parse(`${iso}T00:00:00Z`)

/**
 * Lukutuloksen vaikutus merkintään. `tila` = lukijan tila (ok, loppu, 404, ei luettu, tarkista);
 * `merkitseUudet` = iltapäivän vahvistusluku.
 * Palauttaa { toimi: 'poista' | 'aseta' | 'pida' | null, uusi, korvattava }.
 */
export function merkinnanMuutos({ tila, nykyinen, tanaan, merkitseUudet }) {
  const loppu = tila === 'loppu' || tila === '404'
  if (tila === 'ok') return { toimi: nykyinen ? 'poista' : null, uusi: false, korvattava: false }
  if (!loppu) return { toimi: nykyinen ? 'pida' : null, uusi: false, korvattava: false }
  if (nykyinen) {
    const ika = (pv(tanaan) - pv(nykyinen)) / 86_400_000
    return { toimi: 'pida', uusi: false, korvattava: tila === '404' || ika >= KORVAA_PV }
  }
  return { toimi: merkitseUudet ? 'aseta' : null, uusi: !merkitseUudet, korvattava: tila === '404' }
}
