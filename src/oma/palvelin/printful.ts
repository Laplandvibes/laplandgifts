import type { Tilaus } from '../tilaus.ts'

const API = 'https://api.printful.com'

/** Valmistajalle menee vain se, mitä paketin tekemiseen ja lähettämiseen tarvitaan. Sähköpostia ei lähetetä. */
export function valmistajanTilaus(t: Tilaus) {
  if (!t.osoite) throw new Error('Tilauksella ei ole osoitetta')
  return {
    external_id: t.numero,
    shipping: 'STANDARD',
    recipient: { name: t.osoite.nimi, address1: t.osoite.katu, city: t.osoite.kaupunki, zip: t.osoite.postinumero, country_code: t.osoite.maa },
    items: t.rivit.map((r) => ({ external_variant_id: r.koodi, quantity: r.maara, retail_price: (r.kplSentit / 100).toFixed(2) })),
  }
}

export interface Valmistaja {
  tilaa(t: Tilaus, heti: boolean): Promise<void>
  /** true = peruttu, false = tuotanto ehti alkaa. */
  peru(numero: string): Promise<boolean>
  /** Valmistajan ilmoitusta ei uskota sellaisenaan, vaan tila luetaan aina rajapinnasta. */
  tila(numero: string): Promise<{ tila: string; seuranta?: string }>
}

export function printful(avain: string, hae: typeof fetch = fetch): Valmistaja {
  const kutsu = (menetelma: string, polku: string, runko?: unknown) =>
    hae(`${API}${polku}`, {
      method: menetelma,
      headers: { Authorization: `Bearer ${avain}`, 'Content-Type': 'application/json' },
      ...(runko ? { body: JSON.stringify(runko) } : {}),
    })
  return {
    async tilaa(t, heti) {
      const r = await kutsu('POST', `/orders${heti ? '?confirm=1' : ''}`, valmistajanTilaus(t))
      if (!r.ok) throw new Error(`Valmistaja ${r.status}`)
    },
    async peru(numero) {
      const r = await kutsu('DELETE', `/orders/@${encodeURIComponent(numero)}`)
      return r.ok
    },
    async tila(numero) {
      const r = await kutsu('GET', `/orders/@${encodeURIComponent(numero)}`)
      if (!r.ok) throw new Error(`Valmistaja ${r.status}`)
      const v = (await r.json()) as { result?: { status?: string; shipments?: { tracking_url?: string }[] } }
      return { tila: v.result?.status ?? '', seuranta: v.result?.shipments?.[0]?.tracking_url }
    },
  }
}
