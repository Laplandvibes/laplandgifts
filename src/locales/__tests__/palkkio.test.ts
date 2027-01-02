import { describe, expect, it } from 'vitest'
import { SUOMIKAUPPA_COPY_BY_LANG } from '../../data/suomikauppaAd'
import { MAINOSMERKINTA } from '../../shared/mainosmerkinta'
import { footerDict } from '../footerDict'
import { SHOP_COPY } from '../shopCopy'

/** Sääntö 144 (Vesa 1.1.2027): kuluttajalle ei kerrota, miten saamme rahaa. Selitys on käyttöehdoissa, sivuilla on lyhyt mainosmerkintä. */
const PALKKIO = /commission|palkkio|provisio|provision|provisie|commissie|comisi[oó]n|comissão|commissione|手数料|佣金|수수료/i
const tekstit = (x: unknown): string[] => (typeof x === 'string' ? [x] : x && typeof x === 'object' ? Object.values(x).flatMap(tekstit) : [])

describe('palkkiolauseet eivät palaa', () => {
  for (const lang of Object.keys(MAINOSMERKINTA) as (keyof typeof MAINOSMERKINTA)[]) {
    it(lang, () => {
      const kaikki = [...tekstit(SHOP_COPY[lang]), ...tekstit(footerDict(lang)), ...tekstit(SUOMIKAUPPA_COPY_BY_LANG[lang as keyof typeof SUOMIKAUPPA_COPY_BY_LANG])]
      expect(kaikki.filter((t) => PALKKIO.test(t))).toEqual([])
      expect(footerDict(lang).affiliate).toBe(MAINOSMERKINTA[lang].sivustolla)
    })
  }
})
