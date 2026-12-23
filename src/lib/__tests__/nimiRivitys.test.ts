import { describe, expect, it } from 'vitest'
import { naytolle, sidoYhdysmerkki, tavutaPitkat } from '../nimiRivitys'
import { PRODUCTS } from '../../data/products'
import { productName } from '../../locales/productCopy'

const WJ = '\u2060'

describe('sidoYhdysmerkki', () => {
  it('lisää sanaliitoksen sanaa aloittavan yhdysmerkin perään', () => {
    expect(sidoYhdysmerkki('Sisu Kaamos -suolalakritsipastilli 80 g')).toBe(`Sisu Kaamos -${WJ}suolalakritsipastilli 80 g`)
  })

  it('käsittelee useamman osan', () => {
    expect(sidoYhdysmerkki('Arabia Muumi Ystävät ikuisesti -muki ja -lautanen, 2 osaa')).toBe(
      `Arabia Muumi Ystävät ikuisesti -${WJ}muki ja -${WJ}lautanen, 2 osaa`,
    )
  })

  it('näkyvä teksti ei muutu', () => {
    const s = 'Hattivatit Celebration -aktiivisukat, naisten'
    expect(sidoYhdysmerkki(s).replaceAll(WJ, '')).toBe(s)
  })

  it('ei koske sanan sisäiseen yhdysmerkkiin eikä nimeen ilman sitä', () => {
    expect(sidoYhdysmerkki('Fiskars Niiskuneiti-lastensakset 13 cm')).toBe('Fiskars Niiskuneiti-lastensakset 13 cm')
    expect(sidoYhdysmerkki('Karl Fazer milk chocolate 180 g')).toBe('Karl Fazer milk chocolate 180 g')
    expect(sidoYhdysmerkki('EU 36 - 42')).toBe('EU 36 - 42')
  })
})

describe('tavutaPitkat', () => {
  const SHY = '\u00ad'

  it('katkaisee pitkän yhdyssanan osien välistä', () => {
    expect(tavutaPitkat('Karl Fazer Winter Edition -piparkakkusuklaalevy 200 g')).toBe(`Karl Fazer Winter Edition -piparkakku${SHY}suklaa${SHY}levy 200 g`)
    expect(tavutaPitkat('Moottorikelkkasafari')).toBe(`Moottori${SHY}kelkka${SHY}safari`)
  })

  it('näkyvä teksti ei muutu', () => {
    const s = 'Karl Fazer -suklaakonvehdit, Villasukkatehdas'
    expect(naytolle(s).replace(/\u00ad|\u2060/g, '')).toBe(s)
  })

  it('jokaisella tuotenimen vähintään 15 kirjaimen sanalla on tavutuskohta (fi, de, nl, sv)', () => {
    const puuttuu = new Set<string>()
    for (const lang of ['fi', 'de', 'nl', 'sv'] as const)
      for (const p of PRODUCTS)
        for (const sana of productName(p, lang).match(/\p{L}{15,}/gu) ?? []) if (!tavutaPitkat(sana).includes(SHY)) puuttuu.add(`${lang} ${sana}`)
    expect([...puuttuu]).toEqual([])
  })
})
