import type { Asetukset, Kieli } from '../asetukset.ts'
import { luoTilaus, siirra, TilausVirhe, tilausnumero, type Osoite, type Tapahtuma, type Tilaus, type Toimi } from '../tilaus.ts'
import { viesti, type Viesti } from '../viestit.ts'
import type { Valmistaja } from './printful.ts'
import { allekirjoitusKelpaa, type Stripe } from './stripe.ts'
import type { Varasto } from './varasto.ts'

/** Oman kaupan palvelinpuoli. Kaikki ulkoinen annetaan sisään, joten testit ajavat saman koodin ilman verkkoa ja rahaa. */
export interface Ymparisto {
  asetukset: Asetukset
  varasto: Varasto
  stripe: Stripe
  valmistaja: Valmistaja
  laheta(vastaanottaja: string, v: Viesti, kieli: Kieli): Promise<void>
  kerroMeille(numero: string, syy: string): Promise<void>
  webhookSalaisuus: string
  sivu: string
  nyt(): Date
}

const vastaus = (tiedot: unknown, status = 200) => new Response(JSON.stringify(tiedot), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } })

/** Vie tapahtuman tilaukselle ja tekee siitä seuraavat toimet. Samanaikainen muutos yritetään uudelleen. */
export async function vie(y: Ymparisto, numero: string, e: Tapahtuma): Promise<Tilaus | null> {
  for (let i = 0; i < 4; i++) {
    const r = await y.varasto.lue(numero)
    if (!r) return null
    const { tilaus, toimet } = siirra(r.tilaus, e)
    if (tilaus === r.tilaus) return tilaus
    if (!(await y.varasto.tallenna(tilaus, r.versio))) continue
    for (const t of toimet) await tee(y, tilaus, t, e.id)
    return (await y.varasto.lue(numero))?.tilaus ?? tilaus
  }
  throw new Error('Tilausta muutettiin samaan aikaan')
}

async function tee(y: Ymparisto, t: Tilaus, toimi: Toimi, id: string): Promise<void> {
  switch (toimi.laji) {
    case 'viesti':
      // Viestin epäonnistuminen ei saa pysäyttää tilausta: siitä kerrotaan meille.
      if (t.sahkoposti) await y.laheta(t.sahkoposti, viesti(toimi.viesti, t), t.kieli).catch(() => y.kerroMeille(t.numero, `Viesti ei lähtenyt (${toimi.viesti})`))
      return
    case 'kerro_meille':
      return y.kerroMeille(t.numero, toimi.syy)
    case 'tilaa_valmistajalta':
      try {
        await y.valmistaja.tilaa(t, y.asetukset.valmistajalle === 'heti')
        await vie(y, t.numero, { laji: 'valmistaja_vastaanotti', id: `${id}:ok` })
      } catch (v) {
        await vie(y, t.numero, { laji: 'valmistaja_virhe', id: `${id}:virhe`, syy: v instanceof Error ? v.message : 'Tuntematon virhe' })
      }
      return
    case 'peru_valmistajalta': {
      const peruttu = await y.valmistaja.peru(t.numero).catch(() => false)
      await vie(y, t.numero, { laji: peruttu ? 'valmistaja_perui' : 'valmistaja_ei_perunut', id: `${id}:${peruttu ? 'peruttu' : 'myohassa'}` })
      return
    }
    case 'hyvita':
      if (!t.maksutunnus) return y.kerroMeille(t.numero, 'Hyvitykseltä puuttuu maksutunnus')
      try {
        await y.stripe.hyvita(t.maksutunnus, toimi.sentit, `hyvitys-${t.numero}`)
        await vie(y, t.numero, { laji: 'hyvitys_tehty', id: `${id}:hyvitetty` })
      } catch {
        await y.kerroMeille(t.numero, 'Hyvitys ei onnistunut')
      }
  }
}

/** POST /api/oma/kassa: luo tilauksen ja palauttaa maksusivun osoitteen. */
export async function kassa(y: Ymparisto, pyynto: unknown): Promise<Response> {
  if (y.asetukset.myynti !== 'auki') return vastaus({ virhe: 'kiinni' }, 503)
  const p = (pyynto && typeof pyynto === 'object' ? pyynto : {}) as Record<string, unknown>
  try {
    const t = luoTilaus({ slug: p.slug, vaihto: p.vaihto, maara: p.maara, kieli: p.kieli }, tilausnumero(y.nyt()), y.nyt())
    await y.varasto.lisaa(t)
    return vastaus({ url: (await y.stripe.luoIstunto(t, y.sivu)).url })
  } catch (v) {
    return v instanceof TilausVirhe ? vastaus({ virhe: v.message }, 400) : vastaus({ virhe: 'palvelin' }, 502)
  }
}

interface StripeTapahtuma { id: string; type: string; data: { object: Record<string, unknown> } }

/** POST /api/oma/stripe */
export async function stripeIlmoitus(y: Ymparisto, runko: string, allekirjoitus: string | null): Promise<Response> {
  if (!(await allekirjoitusKelpaa(runko, allekirjoitus, y.webhookSalaisuus, Math.floor(y.nyt().getTime() / 1000)))) return vastaus({ virhe: 'allekirjoitus' }, 400)
  const e = JSON.parse(runko) as StripeTapahtuma
  const o = e.data.object
  const numero = String((o.metadata as Record<string, unknown> | undefined)?.tilaus ?? '')
  if (!numero) return vastaus({ ok: true })
  const maksettu = e.type === 'checkout.session.async_payment_succeeded' || (e.type === 'checkout.session.completed' && o.payment_status === 'paid')
  if (maksettu) {
    const tiedot = o.customer_details as { email?: string } | undefined
    await vie(y, numero, { laji: 'maksu_onnistui', id: e.id, sahkoposti: tiedot?.email ?? '', osoite: osoite(o), maksutunnus: String(o.payment_intent ?? '') })
  } else if (e.type === 'checkout.session.async_payment_failed') await vie(y, numero, { laji: 'maksu_epaonnistui', id: e.id })
  else if (e.type === 'checkout.session.expired') await vie(y, numero, { laji: 'kassa_vanheni', id: e.id })
  return vastaus({ ok: true })
}

function osoite(o: Record<string, unknown>): Osoite {
  const koottu = o.collected_information as { shipping_details?: unknown } | undefined
  const s = (koottu?.shipping_details ?? o.shipping_details ?? {}) as { name?: string; address?: Record<string, string | null> }
  const a = s.address ?? {}
  return { nimi: s.name ?? '', katu: [a.line1, a.line2].filter(Boolean).join(' '), postinumero: a.postal_code ?? '', kaupunki: a.city ?? '', maa: a.country ?? '' }
}

/** POST /api/oma/valmistaja: ilmoituksesta otetaan vain tilausnumero, tila luetaan valmistajan rajapinnasta. */
export async function valmistajanIlmoitus(y: Ymparisto, pyynto: unknown): Promise<Response> {
  const d = (pyynto as { data?: { order?: { external_id?: unknown } } } | null)?.data
  const numero = typeof d?.order?.external_id === 'string' ? d.order.external_id : ''
  if (!numero || !(await y.varasto.lue(numero))) return vastaus({ ok: true })
  const v = await y.valmistaja.tila(numero)
  if (v.tila === 'fulfilled' || v.tila === 'partial') await vie(y, numero, { laji: 'lahetetty', id: `pf:${numero}:lahetetty`, seuranta: v.seuranta })
  else if (v.tila === 'failed') await vie(y, numero, { laji: 'valmistaja_virhe', id: `pf:${numero}:virhe`, syy: 'Valmistaja hylkäsi tilauksen' })
  else if (v.tila === 'canceled') {
    const t = (await y.varasto.lue(numero))!.tilaus
    if (t.tila === 'peruutus_vireilla') await vie(y, numero, { laji: 'valmistaja_perui', id: `pf:${numero}:peruttu` })
    else await vie(y, numero, { laji: 'valmistaja_virhe', id: `pf:${numero}:perui-itse`, syy: 'Valmistaja perui tilauksen' })
  }
  return vastaus({ ok: true })
}

/**
 * POST /api/oma/peruutus: sähköinen peruuttamistoiminto. Vastaus on sama, löytyi tilaus tai ei, jotta numeroita ei voi arvailla.
 * Kun numero tai sähköposti ei täsmää, ilmoitus tulee meille käsin hoidettavaksi, koska peruutus on silti voimassa.
 */
export async function peruutus(y: Ymparisto, pyynto: unknown): Promise<Response> {
  const p = (pyynto && typeof pyynto === 'object' ? pyynto : {}) as Record<string, unknown>
  const numero = typeof p.numero === 'string' ? p.numero.trim().toUpperCase() : ''
  const sahkoposti = typeof p.sahkoposti === 'string' ? p.sahkoposti.trim().toLowerCase() : ''
  const nimi = typeof p.nimi === 'string' ? p.nimi.trim().slice(0, 120) : ''
  if (!numero || !nimi || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(sahkoposti)) return vastaus({ virhe: 'tiedot' }, 400)
  const aika = y.nyt().toISOString()
  const r = await y.varasto.lue(numero)
  if (r && r.tilaus.sahkoposti?.toLowerCase() === sahkoposti) await vie(y, numero, { laji: 'peruutus', id: `peruutus:${numero}`, aika })
  else await y.kerroMeille(numero.slice(0, 40), `Peruutus, jonka tiedot eivät täsmää. Nimi ${nimi}, sähköposti ${sahkoposti}`)
  return vastaus({ ok: true, aika })
}
