import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import type { Product } from '../../data/types'
import { KAIKKI_TUOTTEET, KANONISOIDUT, LOPPUNEET, PRODUCTS, featuredProducts, productBySlug, productsByCategory } from '../../data/products'
import { CATEGORIES } from '../../data/categories'
import { THEMES } from '../../data/themes'
import { productsByTheme } from '../../data/themeProducts'
import { productsForOccasion } from '../../data/occasions'
import { subgroupOf } from '../../data/subgroups'
// @ts-expect-error: Node-skriptin puhdas moduuli (scripts/loppuneet-ohjaukset.mjs), ei tyyppejä
import { ohjausrivit } from '../../../scripts/loppuneet-ohjaukset.mjs'
import { hintaNakyy, onLoppu } from '../saatavuus'

const paiva = (iso: string) => Date.parse(`${iso}T12:00:00Z`)
const pohja = PRODUCTS.find((p) => p.partnerId === 'suomikauppa')!
const tuote = (slug: string, muut: Partial<Product> = {}): Product => ({ ...pohja, slug, brand: slug, priceCheckedAt: '2026-11-26', ...muut })

describe('loppunut kaupasta (sääntö 115)', () => {
  it('merkintä ratkaisee, ei hinnan ikä, eikä loppuneen hinta näy', () => {
    expect(onLoppu(tuote('a'))).toBe(false)
    expect(onLoppu(tuote('b', { outOfStockSince: '2026-11-26' }))).toBe(true)
    expect(hintaNakyy(tuote('a'), paiva('2026-11-27'))).toBe(true)
    expect(hintaNakyy(tuote('b', { outOfStockSince: '2026-11-26' }), paiva('2026-11-27'))).toBe(false)
  })

  it('loppunutta ei ole missään luettelossa, josta sivut lukevat', () => {
    expect(PRODUCTS.length + KANONISOIDUT.length + LOPPUNEET.length).toBe(KAIKKI_TUOTTEET.length)
    const listat = [
      PRODUCTS, featuredProducts(999), ...CATEGORIES.map((c) => productsByCategory(c.id)), ...THEMES.map((t) => productsByTheme(t.id)), ...[0, 1, 2, 3].map(productsForOccasion),
    ]
    expect(listat.flat().filter(onLoppu)).toEqual([])
    for (const p of LOPPUNEET) expect(productBySlug(p.slug), p.slug).toBeUndefined()
    for (const p of KANONISOIDUT) {
      expect(productBySlug(p.slug), p.slug).toBeDefined()
      expect(PRODUCTS.some((x) => x.slug === p.slug), p.slug).toBe(false)
    }
  })

  it('jokainen loppunut ohjautuu omaan hyllyynsä 12 kielellä, väliaikaisesti', () => {
    const rivit = ohjausrivit(LOPPUNEET)
    expect(rivit.length).toBe(LOPPUNEET.length * 24)
    for (const p of LOPPUNEET) {
      const hylly = CATEGORIES.find((c) => c.id === p.category)!.slug
      expect(rivit).toContain(`/fi/product/${p.slug}/ /fi${hylly}/#${subgroupOf(p.slug)} 302`)
    }
    expect(rivit.every((r: string) => r.endsWith(' 302'))).toBe(true)
  })

  it('hintalukija lukee koko luettelon: muuten loppunut ei palaisi koskaan', () => {
    const lukija = readFileSync('scripts/lue-hinnat.mjs', 'utf8')
    expect(lukija).toMatch(/const tuotteet = KAIKKI_TUOTTEET\.filter/)
    expect(lukija).not.toMatch(/\{ PRODUCTS \}/)
  })

  it('luettelon merkintä on ISO-päivä eikä tulevaisuudessa', () => {
    for (const p of LOPPUNEET) {
      expect(p.outOfStockSince, p.slug).toMatch(/^\d{4}-\d{2}-\d{2}$/)
      expect(Date.parse(p.outOfStockSince!), p.slug).toBeLessThanOrEqual(Date.now())
    }
  })
})
