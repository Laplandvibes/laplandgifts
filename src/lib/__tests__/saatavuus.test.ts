import { describe, expect, it } from 'vitest'
import type { Product } from '../../data/types'
import { PRODUCTS } from '../../data/products'
import { pickHighlights } from '../../data/sortProducts'
import { hintaNakyy, loppuViimeiseksi, onLoppu } from '../saatavuus'

const paiva = (iso: string) => Date.parse(`${iso}T12:00:00Z`)
const pohja = PRODUCTS.find((p) => p.partnerId === 'suomikauppa')!
const tuote = (slug: string, muut: Partial<Product> = {}): Product => ({ ...pohja, slug, brand: slug, priceCheckedAt: '2026-11-26', ...muut })

describe('loppunut kaupasta', () => {
  it('merkintä ratkaisee, ei hinnan ikä', () => {
    expect(onLoppu(tuote('a'))).toBe(false)
    expect(onLoppu(tuote('b', { outOfStockSince: '2026-11-26' }))).toBe(true)
  })

  it('loppuneen hinta ei näy, vaikka se olisi tuore', () => {
    expect(hintaNakyy(tuote('a'), paiva('2026-11-27'))).toBe(true)
    expect(hintaNakyy(tuote('b', { outOfStockSince: '2026-11-26' }), paiva('2026-11-27'))).toBe(false)
    expect(hintaNakyy(tuote('c', { priceCheckedAt: '2026-11-01' }), paiva('2026-11-27'))).toBe(false)
  })

  it('ruudukko pitää kaikki kortit ja siirtää loppuneet perään järjestyksessään', () => {
    const lista = [tuote('a'), tuote('x', { outOfStockSince: '2026-11-26' }), tuote('b'), tuote('y', { outOfStockSince: '2026-11-19' }), tuote('c')]
    expect(loppuViimeiseksi(lista).map((p) => p.slug)).toEqual(['a', 'b', 'c', 'x', 'y'])
  })

  it('nosto ottaa loppuneen vain, jos saatavilla olevia ei ole tarpeeksi', () => {
    const lista = [tuote('x', { outOfStockSince: '2026-11-26', priceFrom: 999 }), tuote('a'), tuote('b'), tuote('c'), tuote('d'), tuote('e')]
    expect(pickHighlights(lista, 4).map((p) => p.slug)).not.toContain('x')
    const vajaa = [tuote('x', { outOfStockSince: '2026-11-26', priceFrom: 999 }), tuote('a'), tuote('b'), tuote('c')]
    const nosto = pickHighlights(vajaa, 4)
    expect(nosto).toHaveLength(4)
    expect(nosto[3].slug).toBe('x')
  })

  it('luettelon merkintä on ISO-päivä eikä tulevaisuudessa', () => {
    for (const p of PRODUCTS.filter(onLoppu)) {
      expect(p.outOfStockSince, p.slug).toMatch(/^\d{4}-\d{2}-\d{2}$/)
      expect(Date.parse(p.outOfStockSince!), p.slug).toBeLessThanOrEqual(Date.now())
    }
  })
})
