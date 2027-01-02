import { ASETUKSET, type Kieli } from './asetukset.ts'

/**
 * Kuluttajan hinta on aina lopullinen. Vero erotellaan hinnan sisältä, joten alvProsentti voidaan vaihtaa asetuksista
 * ilman, että yksikään hinta sivulla muuttuu. Laskenta tehdään sentteinä.
 */
export function erittele(loppusummaSentit: number, alv = ASETUKSET.alvProsentti) {
  const veroton = Math.round(loppusummaSentit / (1 + alv / 100))
  return { loppusumma: loppusummaSentit, veroton, vero: loppusummaSentit - veroton, alv }
}

export function euro(sentit: number, kieli: Kieli): string {
  return new Intl.NumberFormat(kieli === 'fi' ? 'fi-FI' : 'en-IE', { style: 'currency', currency: 'EUR' }).format(sentit / 100)
}

export function prosentti(alv: number, kieli: Kieli): string {
  return kieli === 'fi' ? `${alv.toLocaleString('fi-FI')} %` : `${alv}%`
}

/** "sis. alv 25,5 %" tai tyhjä, kun veroa ei peritä. */
export function veroteksti(kieli: Kieli, alv = ASETUKSET.alvProsentti): string {
  if (!alv) return ''
  return kieli === 'fi' ? `sis. alv ${prosentti(alv, kieli)}` : `incl. ${prosentti(alv, kieli)} VAT`
}

/** Arkipäivät eteenpäin. Arkipyhiä ei tunneta, siksi sivulla lukee aina "arviolta". */
export function arkipaivia(alku: Date, n: number): Date {
  const d = new Date(alku)
  for (let i = 0; i < n; ) {
    d.setDate(d.getDate() + 1)
    if (d.getDay() !== 0 && d.getDay() !== 6) i++
  }
  return d
}

export function arvioituSaapuminen(tilattu: Date, kieli: Kieli, paivat = ASETUKSET.toimitusArkipaivat): string {
  const a = arkipaivia(tilattu, paivat[0])
  const b = arkipaivia(tilattu, paivat[1])
  if (kieli === 'fi') {
    return a.getMonth() === b.getMonth() ? `${a.getDate()}.–${b.getDate()}.${b.getMonth() + 1}.` : `${a.getDate()}.${a.getMonth() + 1}.–${b.getDate()}.${b.getMonth() + 1}.`
  }
  const f = (d: Date) => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })
  return `${f(a)} to ${f(b)}`.replace(/(\d) (\w)/g, '$1\u00a0$2')
}
