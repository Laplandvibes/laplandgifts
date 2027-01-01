/**
 * Oman kaupan palvelinreitit: kassa, stripe, valmistaja, peruutus. Ohut kerros, logiikka ja testit ovat kansiossa src/oma.
 * Ilman tietokantaa ja avaimia vastaus on 503, joten esikatselussa ja ennen avaamista mitään ei tapahdu.
 */
import { ASETUKSET, MYYJA } from '../../../src/oma/asetukset.ts'
import { ehdotTekstina } from '../../../src/oma/ehdot.ts'
import { kassa, peruutus, stripeIlmoitus, valmistajanIlmoitus, type Ymparisto } from '../../../src/oma/palvelin/kasittelija.ts'
import { printful } from '../../../src/oma/palvelin/printful.ts'
import { samat, stripe } from '../../../src/oma/palvelin/stripe.ts'
import { D1Varasto, type D1 } from '../../../src/oma/palvelin/varasto.ts'
import { kirje } from '../../../src/oma/palvelin/kirje.ts'

interface Env {
  OMA_DB?: D1
  OMA_STRIPE_KEY?: string
  OMA_STRIPE_WEBHOOK_SECRET?: string
  OMA_PRINTFUL_TOKEN?: string
  OMA_PRINTFUL_WEBHOOK_KEY?: string
  OMA_RESEND_KEY?: string
}

const base64 = (s: string) => btoa(String.fromCharCode(...new TextEncoder().encode(`\uFEFF${s}`)))
const ei = (status: number) => new Response('{"virhe":"ei käytössä"}', { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } })

export async function onRequestPost({ request, env, params }: { request: Request; env: Env; params: { toiminto: string } }): Promise<Response> {
  const { OMA_DB, OMA_STRIPE_KEY, OMA_STRIPE_WEBHOOK_SECRET, OMA_PRINTFUL_TOKEN, OMA_PRINTFUL_WEBHOOK_KEY, OMA_RESEND_KEY } = env
  if (!OMA_DB || !OMA_STRIPE_KEY || !OMA_STRIPE_WEBHOOK_SECRET || !OMA_PRINTFUL_TOKEN || !OMA_PRINTFUL_WEBHOOK_KEY || !OMA_RESEND_KEY) return ei(503)
  const url = new URL(request.url)
  const posti = async (to: string, subject: string, html: string, text: string, liite?: { filename: string; content: string }) => {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${OMA_RESEND_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: `LaplandVibes <noreply@laplandvibes.com>`, reply_to: MYYJA.sahkoposti, to: [to], subject, html, text, ...(liite ? { attachments: [liite] } : {}) }),
    })
    if (!r.ok) throw new Error(`Sähköposti ${r.status}`)
  }
  const y: Ymparisto = {
    asetukset: ASETUKSET,
    varasto: new D1Varasto(OMA_DB),
    stripe: stripe(OMA_STRIPE_KEY),
    valmistaja: printful(OMA_PRINTFUL_TOKEN),
    laheta: (to, v, kieli) => posti(to, v.aihe, kirje(v), v.kappaleet.join('\n\n'), v.liite && { filename: kieli === 'fi' ? 'tilausehdot-ja-peruutuslomake.txt' : 'terms-and-withdrawal-form.txt', content: base64(ehdotTekstina(kieli)) }),
    kerroMeille: (numero, syy) => posti(MYYJA.sahkoposti, `Oma kauppa, ${numero}`, kirje({ aihe: numero, kappaleet: [syy] }), syy).catch(() => console.error('kerroMeille', numero, syy)),
    webhookSalaisuus: OMA_STRIPE_WEBHOOK_SECRET,
    sivu: url.origin,
    nyt: () => new Date(),
  }
  const json = () => request.json().catch(() => null)
  switch (params.toiminto) {
    case 'kassa': return kassa(y, await json())
    case 'peruutus': return peruutus(y, await json())
    case 'stripe': return stripeIlmoitus(y, await request.text(), request.headers.get('stripe-signature'))
    case 'valmistaja': return samat(url.searchParams.get('avain') ?? '', OMA_PRINTFUL_WEBHOOK_KEY) ? valmistajanIlmoitus(y, await json()) : ei(403)
    default: return ei(404)
  }
}
