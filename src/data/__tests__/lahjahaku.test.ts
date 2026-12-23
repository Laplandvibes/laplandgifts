import { describe, expect, it } from 'vitest'
import { HAUN_KATEGORIAT, HINTARAJAT, hintaanSopii, lahjahaku, rajaOsoitteesta, toimitetaan } from '../lahjahaku'
import { categoryPageProducts } from '../gear'
import type { Product } from '../types'
import { onLoppu } from '../../lib/saatavuus'

const tuote = (yli: Partial<Product>): Product => ({ ...categoryPageProducts('design')[0], ...yli })
const TANAAN = new Date().toISOString().slice(0, 10)

describe('etusivun lahjahaku', () => {
  it('ilman rajauksia mikään tuote ei katoa', () => {
    for (const k of HAUN_KATEGORIAT) {
      expect(lahjahaku({ category: k.id, max: 0, country: '' })).toHaveLength(categoryPageProducts(k.id).length)
    }
  })

  it('jokaisessa valittavassa kategoriassa on tuotteita', () => {
    expect(HAUN_KATEGORIAT.length).toBeGreaterThan(5)
    for (const k of HAUN_KATEGORIAT) expect(categoryPageProducts(k.id).length).toBeGreaterThan(0)
  })

  it('maavalinta jättää vain sinne toimitettavat', () => {
    for (const maa of ['FI', 'DE', 'US', 'JP']) {
      for (const p of lahjahaku({ category: 'treats', max: 0, country: maa })) expect(toimitetaan(p, maa)).toBe(true)
    }
  })

  it('hintaraja on mukaan lukien, eikä vanhentunut hinta kelpaa rajaan', () => {
    expect(hintaanSopii(tuote({ priceFrom: 50, priceCheckedAt: TANAAN }), 50)).toBe(true)
    expect(hintaanSopii(tuote({ priceFrom: 50.01, priceCheckedAt: TANAAN }), 50)).toBe(false)
    expect(hintaanSopii(tuote({ priceFrom: 10, priceCheckedAt: '2026-01-01' }), 50)).toBe(false)
    expect(hintaanSopii(tuote({ priceFrom: 10, priceCheckedAt: '2026-01-01' }), 0)).toBe(true)
  })

  it('loppunut tuote ei kelpaa hintarajaan ja jää haussa saatavilla olevien perään', () => {
    expect(hintaanSopii(tuote({ priceFrom: 10, priceCheckedAt: TANAAN, outOfStockSince: TANAAN }), 50)).toBe(false)
    for (const k of HAUN_KATEGORIAT) {
      const loput = lahjahaku({ category: k.id, max: 0, country: '' }).map(onLoppu)
      expect(loput.indexOf(true) === -1 || !loput.slice(loput.indexOf(true)).includes(false), k.id).toBe(true)
    }
  })

  it('osoitteesta kelpaa vain tunnettu raja', () => {
    for (const r of HINTARAJAT) expect(rajaOsoitteesta(`?max=${r}`)).toBe(r)
    for (const s of ['', '?max=7', '?max=-50', '?max=abc', '?max=1e9']) expect(rajaOsoitteesta(s)).toBe(0)
  })
})
