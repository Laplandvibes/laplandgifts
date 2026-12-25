import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { sisterHref } from '../sisterHref'

describe('sisarsivustojen linkit', () => {
  it('avautuvat lukijan kielellä ja säilyttävät polun', () => {
    expect(sisterHref('https://laplandchristmas.com/santa-village/', 'fi')).toBe('https://laplandchristmas.com/fi/santa-village/')
    expect(sisterHref('https://laplandvisit.com/itineraries/', 'pt-BR')).toBe('https://laplandvisit.com/br/itineraries/')
    expect(sisterHref('https://laplandstore.fi', 'ja')).toBe('https://laplandstore.fi/ja/')
    expect(sisterHref('https://laplandstore.fi', 'en')).toBe('https://laplandstore.fi/')
    expect(sisterHref('#categories', 'fi')).toBe('#categories')
  })
})

describe('etusivun yläkuva', () => {
  it('esilataus pyytää saman koon kuin Hero.tsx, muuten kuva ladataan kahdesti', () => {
    const hero = readFileSync('src/components/Hero.tsx', 'utf8').match(/const SIZES = '([^']+)'/)?.[1]
    const esilataus = readFileSync('index.html', 'utf8').match(/'imagesizes', '([^']+)'/)?.[1]
    expect(hero).toBeTruthy()
    expect(esilataus).toBe(hero)
  })
})
