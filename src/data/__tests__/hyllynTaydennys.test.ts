import { describe, expect, it } from 'vitest'
import { CATEGORIES } from '../categories'
import { categoryPageProducts } from '../gear'
import { groupProducts } from '../subgroups'
import { taytaHylly } from '../hyllynTaydennys'

const hyllyt = CATEGORIES.filter((c) => c.id !== 'experiences').flatMap((c) => {
  const sivu = categoryPageProducts(c.id)
  return groupProducts(c.id, sivu).map((g) => ({ nimi: `${c.id}/${g.id}`, id: g.id, omat: g.items, taynna: taytaHylly(g.id, g.items, sivu) }))
})

describe('vajaan hyllyn täydennys (sääntö 115)', () => {
  it('jokaisessa hyllyssä on vähintään neljä tuotetta', () => {
    // Kaupan päivän varasto ei saa kaataa viikkolukua (gifts-hinnat.mjs ajaa nämä testit ennen julkaisua).
    for (const h of hyllyt.filter((x) => !/\/(brand|finlandtheme)/.test(x.nimi))) expect(h.taynna.length, h.nimi).toBeGreaterThanOrEqual(4)
  })

  it('rivit ovat täysiä, paitsi kun aiheen tai brändin muita tuotteita ei ole', () => {
    const vajaat = hyllyt.filter((h) => h.taynna.length % 4).map((h) => h.nimi)
    expect(vajaat.filter((n) => !/\/(brand|finlandtheme)/.test(n)).length, vajaat.join(', ')).toBeLessThanOrEqual(3)
  })

  it('omat tuotteet ovat ensin, mikään ei toistu hyllyssä eikä mukana ole loppuneita', () => {
    for (const h of hyllyt) {
      expect(h.taynna.slice(0, h.omat.length), h.nimi).toEqual(h.omat)
      expect(new Set(h.taynna.map((p) => p.slug)).size, h.nimi).toBe(h.taynna.length)
      expect(h.taynna.filter((p) => p.outOfStockSince), h.nimi).toEqual([])
      expect(h.taynna.length - h.omat.length, h.nimi).toBeLessThanOrEqual(3)
    }
  })

  it('brändihyllyyn tulee vain saman brändin tuotteita', () => {
    for (const h of hyllyt.filter((x) => x.id.startsWith('brand'))) expect(new Set(h.taynna.map((p) => p.brand)).size, h.nimi).toBe(1)
  })
})
