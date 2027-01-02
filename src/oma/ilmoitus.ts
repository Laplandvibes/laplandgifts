import type { Kieli } from './asetukset.ts'
import { suostumus, type IlmoitusTuote } from './odotetut.ts'

/** Palvelimelle lähtevä ilmoittautuminen. `variant` on valittu hahmo, väri tai paikka, jos tuotteessa on valinta. */
export const ilmoittautuminen = (p: { tuote: IlmoitusTuote; vaihto?: string; sahkoposti: string; kieli: Kieli; lupa: boolean; kanava: string; ansa: string }) => ({
  action: 'join',
  product: p.tuote,
  ...(p.vaihto ? { variant: p.vaihto } : {}),
  email: p.sahkoposti,
  lang: p.kieli,
  consent: p.lupa,
  consentText: suostumus(p.tuote, p.kieli),
  channel: p.kanava,
  website: p.ansa,
})

/**
 * Sähköpostin linkki epäonnistui. Vain palvelimen INVALID_TOKEN kertoo, ettei linkki enää toimi. Pyyntöraja, katko ja
 * tietokantavirhe ovat ohimeneviä, joten kävijä saa yrittää samalla linkillä uudelleen eikä luule olevansa poissa listalta.
 */
export const linkkiVirhe = (koodi: string): 'vanha' | 'yhteys' => (koodi === 'INVALID_TOKEN' ? 'vanha' : 'yhteys')
