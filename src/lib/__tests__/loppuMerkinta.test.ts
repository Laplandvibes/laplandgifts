import { describe, expect, it } from 'vitest'
// @ts-expect-error: Node-skriptin puhdas moduuli (scripts/loppu-merkinta.mjs), ei tyyppejä
import { asetaLoppu, KORVAA_PV, loppuPaiva, merkinnanMuutos, poistaLoppu } from '../../../scripts/loppu-merkinta.mjs'

const lohko = `  {
    slug: 'fazer-jaffa-orange',
    priceFrom: 7.15,
    currency: 'EUR',
    priceCheckedAt: '2026-11-26',
    image: 'prod-fazer-jaffa-orange',`

describe('loppumerkintä luettelossa', () => {
  it('lisää merkinnän lukupäivän perään ja poistaa sen palautuksessa ennalleen', () => {
    const merkitty = asetaLoppu(lohko, '2026-11-26')
    expect(merkitty).toContain("    priceCheckedAt: '2026-11-26',\n    outOfStockSince: '2026-11-26',\n    image:")
    expect(loppuPaiva(merkitty)).toBe('2026-11-26')
    expect(poistaLoppu(merkitty)).toBe(lohko)
  })

  it('ensimmäinen loppupäivä säilyy', () => {
    const merkitty = asetaLoppu(lohko, '2026-11-26')
    expect(asetaLoppu(merkitty, '2026-12-03')).toBe(merkitty)
  })

  it('aamun uusi loppu on vain ehdokas, iltapäivän vahvistus merkitsee', () => {
    expect(merkinnanMuutos({ tila: 'loppu', nykyinen: null, tanaan: '2026-12-03', merkitseUudet: false })).toEqual({ toimi: null, uusi: true, korvattava: false })
    expect(merkinnanMuutos({ tila: 'loppu', nykyinen: null, tanaan: '2026-12-03', merkitseUudet: true })).toEqual({ toimi: 'aseta', uusi: false, korvattava: false })
  })

  it('palannut menettää merkinnän, lukematon pitää sen', () => {
    expect(merkinnanMuutos({ tila: 'ok', nykyinen: '2026-11-26', tanaan: '2026-12-03', merkitseUudet: false }).toimi).toBe('poista')
    expect(merkinnanMuutos({ tila: 'ok', nykyinen: null, tanaan: '2026-12-03', merkitseUudet: false }).toimi).toBe(null)
    expect(merkinnanMuutos({ tila: 'ei luettu', nykyinen: '2026-11-26', tanaan: '2026-12-03', merkitseUudet: false }).toimi).toBe('pida')
  })

  it('korvaaja vasta toisessa peräkkäisessä viikkoajossa tai heti, kun tuotesivu on poistettu', () => {
    expect(KORVAA_PV).toBe(6)
    expect(merkinnanMuutos({ tila: 'loppu', nykyinen: '2026-11-26', tanaan: '2026-11-26', merkitseUudet: true }).korvattava).toBe(false)
    expect(merkinnanMuutos({ tila: 'loppu', nykyinen: '2026-11-26', tanaan: '2026-12-03', merkitseUudet: false }).korvattava).toBe(true)
    expect(merkinnanMuutos({ tila: '404', nykyinen: null, tanaan: '2026-12-03', merkitseUudet: false }).korvattava).toBe(true)
  })
})
