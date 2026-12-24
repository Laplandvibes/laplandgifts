import { describe, it, expect } from 'vitest'
import { KAIKKI_TUOTTEET as PRODUCTS } from '../products'
import { taytaHylly } from '../hyllynTaydennys'
import { PARTNERS } from '../partners'
import { GEAR_CROSS, categoryPageProducts } from '../gear'
import { SUBGROUP_ORDER, groupProducts } from '../subgroups'

/**
 * Varusteet Lappiin (29.11.2026). Vahtii kolmea asiaa, joita kategoriatestit eivät näe, koska ne
 * laskevat vain tuotteet, joiden oma kategoria on 'gear':
 * 1. ristiviittaukset (GEAR_CROSS) osoittavat olemassa oleviin tuotteisiin oikealle hyllylle,
 * 2. sivulla jokainen tuote näkyy kerran ja hyllyt ovat täysiä neljän kortin rivejä,
 * 3. ensimmäisellä hyllyllä on se, mitä retkiyritykset eivät lainaa (kerrasto ja villasukat).
 */
const BY_SLUG = new Map(PRODUCTS.map((p) => [p.slug, p]))
const page = categoryPageProducts('gear')

describe('varusteet: ristiviittaukset', () => {
  it('jokainen GEAR_CROSS-slug on olemassa, toisessa kategoriassa ja varusteiden hyllyllä', () => {
    const shelves = SUBGROUP_ORDER.gear
    for (const [slug, shelf] of Object.entries(GEAR_CROSS)) {
      const p = BY_SLUG.get(slug)
      expect(p, `${slug}: tuotetta ei ole`).toBeDefined()
      expect(p!.category, `${slug}: varustetuote kuuluu MAPiin, ei GEAR_CROSSiin`).not.toBe('gear')
      expect(shelves, `${slug}: hylly ${shelf} ei ole varusteiden hylly`).toContain(shelf)
    }
  })

  it('sivulla on varustetuotteet ja ristiviittaukset, kukin kerran', () => {
    const mukana = PRODUCTS.filter((p) => !p.outOfStockSince && (p.category === 'gear' || GEAR_CROSS[p.slug])).length
    expect(page.length).toBe(mukana)
    expect(new Set(page.map((p) => p.slug)).size).toBe(page.length)
  })
})

describe('varusteet: hyllyt', () => {
  const groups = groupProducts('gear', page)

  it('hyllyt ovat SUBGROUP_ORDERin järjestyksessä ja kaikki käytössä', () => {
    expect(groups.map((g) => g.id)).toEqual(SUBGROUP_ORDER.gear.filter((id) => groups.some((g) => g.id === id)))
    expect(groups.length).toBeGreaterThanOrEqual(5)
  })

  it('jokaisessa hyllyssä on vähintään täysi neljän kortin rivi (ilman maasuodatinta)', () => {
    for (const g of groups) {
      const items = taytaHylly(g.id, g.items, page)
      expect(items.length, `${g.id}: ${items.length} korttia`).toBeGreaterThanOrEqual(4)
    }
  })

  it('ensimmäinen hylly on ihon lähelle: kerrasto ja villasukat, joita ei saa lainaksi', () => {
    expect(groups[0].id).toBe('layers')
    const slugs = groups[0].items.map((p) => p.slug).join(' ')
    expect(slugs).toMatch(/baselayer|zip-neck/)
    expect(slugs).toMatch(/socks/)
  })
})

describe('varusteet: kumppanit ja toimitus', () => {
  const own = PRODUCTS.filter((p) => p.category === 'gear')

  it('varustetuotteet tulevat vähintään kolmelta kumppanilta (catalog.testin sääntö)', () => {
    expect(new Set(own.map((p) => p.partnerId)).size).toBeGreaterThanOrEqual(3)
  })

  it('jokaisella varustetuotteella on kauppa, joka on kumppanilistassa, ja hinta luettu', () => {
    for (const p of own) {
      expect(PARTNERS[p.partnerId], `${p.slug}: kumppani puuttuu`).toBeDefined()
      expect(p.priceFrom).toBeGreaterThan(0)
      expect(p.priceCheckedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/)
    }
  })

  it('toimitusrajaus on lista maakoodeja, ei tyhjä', () => {
    for (const p of own.filter((x) => x.shipsExcept)) {
      expect(p.shipsExcept!.length, p.slug).toBeGreaterThan(0)
      for (const c of p.shipsExcept!) expect(c, p.slug).toMatch(/^[A-Z]{2}$/)
    }
  })
})
