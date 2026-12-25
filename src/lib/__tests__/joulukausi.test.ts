import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { onJoulukausi } from '../joulukausi'

describe('joulun tilausaika', () => {
  it('näkyy 1.11.–23.12. Suomen aikaa', () => {
    const p = (s: string) => onJoulukausi(new Date(s))
    expect(p('2026-10-31T21:59:00Z')).toBe(false)
    expect(p('2026-10-31T22:00:00Z')).toBe(true)
    expect(p('2026-12-23T21:59:00Z')).toBe(true)
    expect(p('2026-12-23T22:00:00Z')).toBe(false)
    expect(p('2026-12-25T10:00:00Z')).toBe(false)
    expect(p('2027-01-10T10:00:00Z')).toBe(false)
  })
  it('piilotettava kysymys on joululahjojen kysymys jokaisella kielellä', () => {
    const joulu: Record<string, RegExp> = { fi: /joululahj/i, en: /Christmas/, sv: /julklapp/i, de: /Weihnacht/, fr: /Noël/, es: /Navidad/, it: /Natale/, nl: /kerst/i, ja: /クリスマス/, ko: /크리스마스/, zhCN: /圣诞/, ptBR: /Natal/ }
    for (const [k, re] of Object.entries(joulu)) {
      const s = readFileSync(`src/locales/copy.${k}.ts`, 'utf8')
      const faq = s.slice(s.indexOf('\n  faq: {'), s.indexOf('\n  related: {'))
      const kysymykset = [...faq.matchAll(/\n\s+q: (.+)/g)].map((m) => m[1])
      expect(kysymykset.length, k).toBe(6)
      expect(kysymykset[5], k).toMatch(re)
    }
  })
})
