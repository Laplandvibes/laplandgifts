import { describe, expect, it } from 'vitest'
import { SIDO_ENINTAAN, jaaNimi, naytolle, sidoNimet, tavutaPitkat } from '../nimiRivitys'
import { KAIKKI_TUOTTEET as PRODUCTS } from '../../data/products'
import { productName } from '../../locales/productCopy'

const WJ = '\u2060', NB = '\u00a0', SHY = '\u00ad'
const nakyva = (s: string) => s.replace(/[\u00ad\u2060]/g, '').replaceAll(NB, ' ')

describe('sidoNimet: merkki ja tuote samalla rivillä (sääntö 116)', () => {
  it('sitoo enintään 34 merkin nimen kokonaan', () => {
    expect(sidoNimet('Karl Fazer -piparkakkusuklaalevy 200 g')).toBe(`Karl${NB}Fazer${NB}-${WJ}piparkakkusuklaalevy 200${NB}g`)
    expect(sidoNimet('Dumle Winter Mix -toffeesekoitus 180 g')).toBe(`Dumle${NB}Winter${NB}Mix${NB}-${WJ}toffeesekoitus 180${NB}g`)
    expect(sidoNimet('Remix Xmas + Choco -makeissekoitus 300 g')).toContain(`Remix${NB}Xmas${NB}+${NB}Choco${NB}-${WJ}makeissekoitus`)
    expect(sidoNimet('Vihreät kuulat -päärynämarmeladit')).toBe(`Vihreät${NB}kuulat${NB}-${WJ}päärynämarmeladit`)
    expect(sidoNimet('Marianne-minttusuklaapiparkakut 175 g')).toBe(`Marianne-${WJ}minttusuklaapiparkakut 175${NB}g`)
  })

  it('virkkeen alku ei sitoudu nimeen', () => {
    expect(sidoNimet('Boksissa ovat Karl Fazer -suklaakonvehdit')).toBe(`Boksissa ovat Karl${NB}Fazer${NB}-${WJ}suklaakonvehdit`)
  })

  it('merkki pysyy koossa muillakin kielillä', () => {
    expect(sidoNimet('Karl Fazer Pralinen 250 g')).toBe(`Karl${NB}Fazer Pralinen 250${NB}g`)
    expect(sidoNimet('Karl Fazer-konfekt')).toBe(`Karl${NB}Fazer-${WJ}konfekt`)
  })

  it('näkyvä teksti ei muutu eikä numeroväliin kosketa', () => {
    for (const s of ['Hattivatit Celebration -aktiivisukat, naisten', 'Karl Fazer -suklaakonvehdit, Villasukkatehdas', 'EU 36 - 42']) expect(nakyva(naytolle(s))).toBe(s)
    expect(sidoNimet('EU 36-42')).toBe(`EU${NB}36-${WJ}42`)
  })

  it('yksikään rivi ei voi alkaa viivalla, ja sidottu osa on enintään 34 merkkiä', () => {
    for (const p of PRODUCTS)
      for (const s of [p.name.fi, p.description.fi]) {
        const t = naytolle(s)
        expect(t, p.slug).not.toMatch(/ -[\u2060]?\p{L}{1,20}(?!\p{L})/u)
        for (const osa of t.split(' ')) if (osa.includes(NB)) expect(nakyva(osa).length, `${p.slug}: ${nakyva(osa)}`).toBeLessThanOrEqual(SIDO_ENINTAAN + 6)
      }
  })
})

describe('jaaNimi: merkki ja tuote kortissa', () => {
  it('jakaa nimen merkin ja tuotteen välistä', () => {
    expect(jaaNimi('Karl Fazer Winter Edition -piparkakkusuklaalevy 200 g')).toEqual({ merkki: 'Karl Fazer Winter Edition', tuote: `piparkakku${SHY}suklaa${SHY}levy 200${NB}g` })
    expect(jaaNimi('Muurla Muumi-lasipullo 1 l, Omenat')).toEqual({ merkki: 'Muurla Muumi', tuote: `lasipullo 1${NB}l, Omenat`, tiivis: true })
    expect(jaaNimi('KAINO Drinks kuusenkerkkä-kuohujuoma 0,2 l')).toEqual({ merkki: 'KAINO Drinks kuusenkerkkä', tuote: `kuohujuoma 0,2${NB}l`, tiivis: true })
    expect(jaaNimi('Nordqvist Karpalo-Suolakinuski-pussitee, 20 pussia').tuote).toBe('pussitee, 20 pussia')
    expect(jaaNimi('Arabia Muumi Ystävät ikuisesti -muki ja -lautanen, 2 osaa').tuote).toBe('muki ja lautanen, 2 osaa')
  })

  it('jättää muut nimet ennalleen', () => {
    for (const s of ['Marttiini Lapinleuku 255', 'Karl Fazer milk chocolate 180 g', 'Miesten sukat, EU 36-42']) {
      expect(jaaNimi(s).tuote).toBeUndefined()
      expect(nakyva(jaaNimi(s).merkki)).toBe(s)
    }
  })

  it('muissa kielissä yhdysmerkki ei jaa nimeä', () => {
    expect(jaaNimi('Geleia de amora-ártica Finnish Flavours', 'pt-BR').tuote).toBeUndefined()
    expect(jaaNimi('Kuivalihakundi Rentier-Trockenfleisch', 'de').tuote).toBeUndefined()
  })

  it('yksikään osa ei ala viivalla eikä pääty siihen, millään kielellä', () => {
    for (const lang of ['en', 'fi', 'de', 'ja', 'es', 'pt-BR', 'zh-CN', 'ko', 'fr', 'it', 'nl', 'sv'] as const)
      for (const p of PRODUCTS) {
        const o = jaaNimi(productName(p, lang), lang)
        for (const osa of [o.merkki, o.tuote]) if (osa) expect(osa, `${lang} ${p.slug}`).not.toMatch(/^-|-$| -\p{L}/u)
      }
  })
})

describe('tavutaPitkat', () => {
  it('katkaisee pitkän yhdyssanan osien välistä', () => {
    expect(tavutaPitkat('piparkakkusuklaalevy 200 g')).toBe(`piparkakku${SHY}suklaa${SHY}levy 200 g`)
    expect(tavutaPitkat('Moottorikelkkasafari')).toBe(`Moottori${SHY}kelkka${SHY}safari`)
  })

  it('jokaisella tuotenimen vähintään 15 kirjaimen sanalla on tavutuskohta (fi, de, nl, sv)', () => {
    const puuttuu = new Set<string>()
    for (const lang of ['fi', 'de', 'nl', 'sv'] as const)
      for (const p of PRODUCTS)
        for (const sana of productName(p, lang).match(/\p{L}{15,}/gu) ?? []) if (!tavutaPitkat(sana).includes(SHY)) puuttuu.add(`${lang} ${sana}`)
    expect([...puuttuu]).toEqual([])
  })
})
