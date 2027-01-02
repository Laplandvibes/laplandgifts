import type { Kaksi, Kieli } from './asetukset.ts'

/**
 * Ilmoita minulle -lista: yksi lista, yksi viesti tuotetta kohden. Palvelin (merch-waitlist logic.ts) hyväksyy vain
 * nämä tunnukset ja täsmälleen nämä suostumuslauseet, joten muuta ne aina molemmissa samalla kertaa.
 */
export const SUOSTUMUS = {
  tunturiverkkarit: {
    fi: 'Lähettäkää minulle yksi viesti, kun tunturiverkkarit tulevat myyntiin.',
    en: 'Send me one email when the tracksuit goes on sale.',
  },
  hahmomuki: {
    fi: 'Lähettäkää minulle yksi viesti, kun hahmomuki tulee myyntiin.',
    en: 'Send me one email when the character mug goes on sale.',
  },
  tunturimuki: {
    fi: 'Lähettäkää minulle yksi viesti, kun tunturimuki tulee myyntiin.',
    en: 'Send me one email when the fell mug goes on sale.',
  },
  pipo: {
    fi: 'Lähettäkää minulle yksi viesti, kun valkoinen pipo tulee myyntiin.',
    en: 'Send me one email when the white beanie goes on sale.',
  },
  juliste: {
    fi: 'Lähettäkää minulle yksi viesti, kun Lappi-juliste tulee myyntiin.',
    en: 'Send me one email when the Lapland poster goes on sale.',
  },
} as const satisfies Record<string, Kaksi>

export type IlmoitusTuote = keyof typeof SUOSTUMUS

/** Palvelimelle lähtevä ilmoittautuminen. `variant` on valittu hahmo tai paikka, jos tuotteessa on valinta. */
export const ilmoittautuminen = (p: { tuote: IlmoitusTuote; vaihto?: string; sahkoposti: string; kieli: Kieli; lupa: boolean; kanava: string; ansa: string }) => ({
  action: 'join',
  product: p.tuote,
  ...(p.vaihto ? { variant: p.vaihto } : {}),
  email: p.sahkoposti,
  lang: p.kieli,
  consent: p.lupa,
  consentText: SUOSTUMUS[p.tuote][p.kieli],
  channel: p.kanava,
  website: p.ansa,
})
