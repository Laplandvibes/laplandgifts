import { ASETUKSET } from '../asetukset.ts'
import { KIITOS, omanPolku } from './osoitteet.ts'
import type { Tilaus } from '../tilaus.ts'
import { omaTuote } from '../tuotteet.ts'
import { rivinNimi } from '../viestit.ts'

const API = 'https://api.stripe.com/v1'

/** Stripen lomakemuoto: { a: { b: [1] } } => a[b][0]=1 */
export function lomake(o: unknown, alku = '', ulos = new URLSearchParams()): URLSearchParams {
  if (o === undefined || o === null) return ulos
  if (typeof o === 'object') for (const [k, v] of Object.entries(o)) lomake(v, alku ? `${alku}[${k}]` : k, ulos)
  else ulos.append(alku, String(o))
  return ulos
}

/**
 * Kassan tiedot. Maksutapoja ei luetella, jolloin Stripe näyttää tilillä päällä olevat tavat.
 * Hinta menee lopullisena (verollisena). Verokanta kulkee tilauksen tiedoissa, ja kuitin erittely tulee omasta viestistämme.
 */
export function istunnonTiedot(t: Tilaus, sivu: string) {
  return {
    mode: 'payment',
    locale: t.kieli,
    client_reference_id: t.numero,
    metadata: { tilaus: t.numero, kauppa: 'laplandgifts-oma' },
    payment_intent_data: { metadata: { tilaus: t.numero }, description: `LaplandVibes ${t.numero}` },
    line_items: t.rivit.map((r) => ({
      quantity: r.maara,
      price_data: {
        currency: 'eur',
        unit_amount: r.kplSentit,
        tax_behavior: 'inclusive',
        product_data: { name: rivinNimi(r.slug, r.vaihto, t.kieli), images: [`${sivu}/omat/${kuva(r.slug, r.vaihto)}.webp`] },
      },
    })),
    shipping_address_collection: { allowed_countries: ASETUKSET.toimitusmaat },
    shipping_options: [{
      shipping_rate_data: {
        type: 'fixed_amount',
        fixed_amount: { amount: t.toimitusSentit, currency: 'eur' },
        display_name: t.kieli === 'fi' ? 'Toimitus Suomeen' : 'Delivery in Finland',
        delivery_estimate: {
          minimum: { unit: 'business_day', value: ASETUKSET.toimitusArkipaivat[0] },
          maximum: { unit: 'business_day', value: ASETUKSET.toimitusArkipaivat[1] },
        },
      },
    }],
    success_url: `${sivu}${omanPolku(t.kieli, KIITOS)}?tilaus=${t.numero}`,
    cancel_url: `${sivu}${omanPolku(t.kieli, `/laplandvibes/${t.rivit[0].slug}`)}`,
  }
}

const kuva = (slug: string, v?: string) => {
  const t = omaTuote(slug)
  return t?.valinta?.vaihdot.find((x) => x.id === v)?.kuvat?.[0] ?? t?.kuvat?.[0] ?? ''
}

export interface Stripe {
  luoIstunto(t: Tilaus, sivu: string): Promise<{ id: string; url: string }>
  hyvita(maksutunnus: string, sentit: number, avain: string): Promise<void>
}

export function stripe(avain: string, hae: typeof fetch = fetch): Stripe {
  const kutsu = async (polku: string, tiedot: unknown, toisto: string) => {
    const r = await hae(`${API}${polku}`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${avain}`, 'Content-Type': 'application/x-www-form-urlencoded', 'Idempotency-Key': toisto },
      body: lomake(tiedot),
    })
    const v = (await r.json()) as Record<string, unknown>
    if (!r.ok) throw new Error(`Stripe ${polku} ${r.status}`)
    return v
  }
  return {
    async luoIstunto(t, sivu) {
      const v = await kutsu('/checkout/sessions', istunnonTiedot(t, sivu), `kassa-${t.numero}`)
      return { id: String(v.id), url: String(v.url) }
    },
    async hyvita(maksutunnus, sentit, toisto) {
      await kutsu('/refunds', { payment_intent: maksutunnus, amount: sentit }, toisto)
    },
  }
}

/** Tarkistaa Stripen allekirjoituksen käsittelemättömästä rungosta. Yli 5 minuuttia vanha ilmoitus hylätään. */
export async function allekirjoitusKelpaa(runko: string, otsake: string | null, salaisuus: string, nytSek: number): Promise<boolean> {
  const osat = (otsake ?? '').split(',').map((o) => o.split('=') as [string, string])
  const aika = Number(osat.find(([k]) => k === 't')?.[1])
  if (!aika || Math.abs(nytSek - aika) > 300) return false
  const oikea = await hmac(salaisuus, `${aika}.${runko}`)
  return osat.some(([k, v]) => k === 'v1' && samat(v ?? '', oikea))
}

export async function hmac(salaisuus: string, teksti: string): Promise<string> {
  const e = new TextEncoder()
  const avain = await crypto.subtle.importKey('raw', e.encode(salaisuus), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'])
  return [...new Uint8Array(await crypto.subtle.sign('HMAC', avain, e.encode(teksti)))].map((b) => b.toString(16).padStart(2, '0')).join('')
}

/** Vertailu, jonka kesto ei kerro, mikä merkki oli väärin. */
export function samat(a: string, b: string): boolean {
  if (a.length !== b.length) return false
  let ero = 0
  for (let i = 0; i < a.length; i++) ero |= a.charCodeAt(i) ^ b.charCodeAt(i)
  return ero === 0
}
