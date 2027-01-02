import { describe, expect, it } from 'vitest'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { ASETUKSET, type Asetukset } from '../asetukset'
import { ehdotTekstina } from '../ehdot'
import { arkipaivia, erittele } from '../hinta'
import { kassa, peruutus, stripeIlmoitus, valmistajanIlmoitus, type Ymparisto } from '../palvelin/kasittelija'
import { valmistajanTilaus } from '../palvelin/printful'
import { allekirjoitusKelpaa, hmac, istunnonTiedot, lomake } from '../palvelin/stripe'
import { MuistiVarasto } from '../palvelin/varasto'
import { omatSivut, omatVaiheet } from '../reitit'
import { luoTilaus, siirra, summa, tilausnumero, type Tilaus } from '../tilaus'
import { ilmoittautuminen, linkkiVirhe } from '../ilmoitus'
import { ODOTETUT, suostumus, type IlmoitusTuote } from '../odotetut'
import { hyllynTekstit, OMAT_TEKSTIT } from '../tekstit'
import { hyllynKortit, hyllynRyhmat, hyllynTuotteet, LUETTELO, metaKuvaus, nostot, OMAT } from '../tuotteet'
import { viesti, type Viesti } from '../viestit'

const NYT = new Date('2027-01-04T10:00:00Z')
const SALAISUUS = 'testisalaisuus'
const OSOITE = { line1: 'Esimerkkitie 1', line2: null, postal_code: '96100', city: 'Rovaniemi', country: 'FI' }

function ymparisto(muutos: Partial<Asetukset> = {}, valm: { tilaa?: 'virhe'; peru?: boolean; tila?: string } = {}) {
  const loki = { postit: [] as { to: string; v: Viesti }[], meille: [] as string[], hyvitykset: [] as number[], valmistajalle: [] as Tilaus[], istunnot: [] as Tilaus[] }
  const varasto = new MuistiVarasto()
  const y: Ymparisto = {
    asetukset: { ...ASETUKSET, myynti: 'auki', ...muutos },
    varasto,
    stripe: {
      luoIstunto: async (t) => { loki.istunnot.push(t); return { id: 'cs_1', url: 'https://checkout.example/1' } },
      hyvita: async (_m, s) => { loki.hyvitykset.push(s) },
    },
    valmistaja: {
      tilaa: async (t) => { if (valm.tilaa === 'virhe') throw new Error('Osoite ei kelpaa'); loki.valmistajalle.push(t) },
      peru: async () => valm.peru ?? true,
      tila: async () => ({ tila: valm.tila ?? 'fulfilled', seuranta: 'https://seuranta.example/1' }),
    },
    laheta: async (to, v) => { loki.postit.push({ to, v }) },
    kerroMeille: async (_n, s) => { loki.meille.push(s) },
    webhookSalaisuus: SALAISUUS,
    sivu: 'https://laplandgifts.com',
    nyt: () => NYT,
  }
  const numero = () => [...varasto.rivit.keys()][0]
  const tila = () => varasto.rivit.get(numero())!.tilaus.tila
  const ilmoita = async (id: string, type: string, lisa: object = {}) => {
    const runko = JSON.stringify({ id, type, data: { object: { metadata: { tilaus: numero() }, payment_status: 'paid', payment_intent: 'pi_1', customer_details: { email: 'testi@esimerkki.fi' }, collected_information: { shipping_details: { name: 'Testi Ostaja', address: OSOITE } }, ...lisa } } })
    const t = Math.floor(NYT.getTime() / 1000)
    return stripeIlmoitus(y, runko, `t=${t},v1=${await hmac(SALAISUUS, `${t}.${runko}`)}`)
  }
  const osta = () => kassa(y, { slug: 'enamel-mug', maara: 1, kieli: 'fi' })
  return { y, loki, numero, tila, ilmoita, osta }
}
const aiheet = (l: { postit: { v: Viesti }[] }) => l.postit.map((p) => p.v.aihe)

describe('hinta ja vero', () => {
  it('kuluttajan hinta ei muutu, kun vero kytketään', () => {
    expect(erittele(2690, 0)).toMatchObject({ loppusumma: 2690, veroton: 2690, vero: 0 })
    expect(erittele(2690, 25.5)).toMatchObject({ loppusumma: 2690, veroton: 2143, vero: 547 })
  })
  it('arkipäivät ohittavat viikonlopun', () => expect(arkipaivia(new Date(2027, 0, 8), 1).getDate()).toBe(11))
})

describe('tuotteet', () => {
  it('kuvat ovat olemassa ja nimi mahtuu riville', () => {
    for (const t of LUETTELO.filter((x) => x.kuitattu)) {
      const kuvat = [...t.kuvat, ...(t.valinta?.vaihdot.flatMap((v) => v.kuvat ?? []) ?? [])]
      for (const k of kuvat) expect(existsSync(join(__dirname, '../../../public/omat', `${k}.webp`)), k).toBe(true)
      for (const l of ['fi', 'en'] as const) {
        expect(t.nimi[l].length, t.slug).toBeLessThanOrEqual(22)
        expect(t.meta.otsikko[l].length, t.slug).toBeLessThanOrEqual(60)
        expect(t.meta.kuvaus[l].length, `${t.slug} ${l}`).toBeLessThanOrEqual(160)
      }
    }
  })
  it('tekstiilin kuitu kerrotaan ennen ostoa', () => expect(OMAT.find((t) => t.slug === 'beanie')!.tiedot[0].arvo.fi).toContain('akryyli'))
})

describe('ilmoita minulle', () => {
  // Palvelimella on sama tiedosto (merch-waitlist/odotetut.ts). Hyväksytty lause ei saa muuttua huomaamatta.
  it('suostumuslause on kokonainen virke', () => {
    expect(suostumus('tunturiverkkarit', 'fi')).toBe('Lähettäkää minulle yksi viesti, kun tunturiverkkarit tulevat myyntiin.')
    expect(suostumus('tunturiverkkarit', 'en')).toBe('Send me one email when the tracksuit goes on sale.')
    // Näitä ei luvata, joten lause on ehdollinen.
    expect(suostumus('hanskat', 'fi')).toBe('Lähettäkää minulle yksi viesti, jos sormikkaat tulevat myyntiin.')
    expect(suostumus('rukkaset', 'fi')).toBe('Lähettäkää minulle yksi viesti, jos rukkaset tulevat myyntiin.')
    expect(suostumus('hanskat', 'en')).toBe('Send me one email if the gloves go on sale.')
    expect(suostumus('rukkaset', 'en')).toBe('Send me one email if the mittens go on sale.')
    expect(JSON.stringify(LUETTELO.find((t) => t.kysely))).not.toMatch(/Teetämme|We will have/)
  })
  it('vain vanhentunut linkki sanotaan vanhentuneeksi', () => {
    expect(linkkiVirhe('INVALID_TOKEN')).toBe('vanha')
    for (const k of ['RATE_LIMIT', 'DB', '502', 'Failed to fetch']) expect(linkkiVirhe(k)).toBe('yhteys')
  })
  it('luettelon tuote vie samalle sivulle kuin palvelimen viesti', () => {
    for (const t of LUETTELO) if (t.ilmoitus) expect(ODOTETUT[t.ilmoitus as IlmoitusTuote].slug).toBe(t.slug)
  })
  it('lähettää tuotteen ja valitun hahmon', () => {
    const p = { sahkoposti: 'a@b.fi', kieli: 'fi', lupa: true, kanava: 'suora', ansa: '' } as const
    expect(ilmoittautuminen({ ...p, tuote: 'hahmomuki', vaihto: 'tuisku' })).toMatchObject({ product: 'hahmomuki', variant: 'tuisku', consentText: suostumus('hahmomuki', 'fi') })
    expect(ilmoittautuminen({ ...p, tuote: 'logopipo' })).not.toHaveProperty('variant')
  })
})

describe('hylly ennen myynnin alkua', () => {
  const a = { myynti: 'tulossa' } as const
  it('tilaus, ehdot ja peruutus puuttuvat, tuotteet ja verkkarit ovat mukana', () => {
    expect(omatSivut(a)).toEqual(['', '/character-mug', '/enamel-mug', '/beanie', '/fell-beanie', '/gloves', '/poster', '/tracksuit'].map((p) => `/laplandvibes${p}`))
    expect(omatVaiheet(a)).toEqual([])
    expect(hyllynKortit(a).map((t) => t.slug)).toEqual(['character-mug', 'enamel-mug', 'beanie', 'fell-beanie', 'gloves', 'poster', 'tracksuit'])
  })
  it('ryhmät ovat järjestyksessä, tyhjää ryhmää ei ole', () => {
    expect(hyllynRyhmat(a).map((r) => [r.id, r.leveys, r.kortit.length])).toEqual([['mukit', 3, 2], ['pipot', 3, 2], ['kadet', 3, 1], ['julisteet', 2, 1], ['verkkarit', 1, 1]])
    expect(nostot(a).map((t) => t.slug)).toEqual(['character-mug', 'fell-beanie', 'tracksuit', 'poster'])
  })
  it('uusi tuote näkyy vasta, kun Hero on kuitannut kuvan', () => {
    const ilman = LUETTELO.filter((t) => t.ryhma !== 'kadet')
    const uusi = { ...LUETTELO[0], kysely: undefined, slug: 'mittens', ryhma: 'kadet' as const, kuitattu: undefined }
    expect(hyllynRyhmat(a, [...ilman, uusi]).map((r) => r.id)).not.toContain('kadet')
    expect(hyllynRyhmat(a, [...ilman, { ...uusi, kuitattu: '2027-01-04' }]).map((r) => r.id)).toEqual(['mukit', 'pipot', 'kadet', 'julisteet', 'verkkarit'])
  })
  it('kyselyssä ei ole kuvaa, ja molemmat vaihdot ovat omia tuotteitaan listalla', () => {
    const t = LUETTELO.find((x) => x.kysely)!
    expect(t.kuvat).toEqual([])
    expect(t.valinta!.vaihdot.map((v) => v.ilmoitus)).toEqual(['hanskat', 'rukkaset'])
    expect(nostot(a).some((x) => x.kysely)).toBe(false)
  })
  it('ostettavissa on vain hinnoiteltu tuote', () => {
    expect(OMAT.map((t) => t.slug)).not.toContain('fell-beanie')
    expect(() => luoTilaus({ slug: 'fell-beanie', vaihto: 'lapselle', maara: 1, kieli: 'fi' }, 'LV-1', NYT)).toThrow()
  })
  it('teksteissä ei ole hintaa, toimitusta eikä ostamista', () => {
    for (const l of ['fi', 'en'] as const) {
      const t = OMAT_TEKSTIT[l]
      const teksti = JSON.stringify([t.tulossa, t.ilmoitus, t.verkkarit, hyllynTuotteet(a).map((x) => [x.nimi[l], x.lyhyt[l], x.kuvaus[l], x.tiedot, x.turvallisuus, metaKuvaus(x, a)[l]])])
      expect(teksti).not.toMatch(/€|\d+ euro|hinta|hintaan|toimitu|arkipäiv|palautusaika|\bosta\b|price|deliver|working days|return it|\bbuy now/i)
    }
  })
  it('hakutuloksen tekstit mahtuvat', () => {
    for (const l of ['fi', 'en'] as const) {
      const o = hyllynTekstit(l, a)
      expect(o.metaOtsikko.length).toBeLessThanOrEqual(60)
      for (const k of [o.metaKuvaus, ...hyllynTuotteet(a).map((x) => metaKuvaus(x, a)[l])]) { expect(k.length, k).toBeLessThanOrEqual(160); expect(k.length, k).toBeGreaterThanOrEqual(120) }
    }
  })
})

describe('mitkä sivut ovat olemassa', () => {
  it('kiinni olevasta kaupasta näkyy vain verkkarien ilmoituslista', () => {
    expect(omatSivut({ myynti: 'kiinni' })).toEqual(['/laplandvibes/tracksuit'])
    expect(omatVaiheet({ myynti: 'kiinni' })).toEqual([])
  })
  it('testikassaa ei ole avatussa kaupassa', () => {
    expect(omatVaiheet({ myynti: 'auki' })).not.toContain('/laplandvibes/test-checkout')
    expect(omatSivut({ myynti: 'auki' })).toContain('/laplandvibes/terms')
  })
})

describe('tilauksen luonti', () => {
  it('ottaa hinnan tuotetiedosta eikä pyynnöstä', () => {
    const t = luoTilaus({ slug: 'mug', maara: 2, kieli: 'fi', hinta: 1 } as never, 'LV-1', NYT)
    expect(summa(t).loppusumma).toBe(4180)
  })
  it.each([[{ slug: 'x', maara: 1 }], [{ slug: 'mug', maara: 0 }], [{ slug: 'mug', maara: 1.5 }], [{ slug: 'mug', maara: 99 }], [{ slug: 'poster', maara: 1 }], [{ slug: 'poster', vaihto: 'oulu', maara: 1 }]])('hylkää %j', (p) =>
    expect(() => luoTilaus({ kieli: 'fi', ...p }, 'LV-1', NYT)).toThrow())
  it('tilausnumero mahtuu valmistajan 32 merkkiin', () => expect(tilausnumero(NYT)).toMatch(/^LV-270104-[A-Z2-9]{5}$/))
})

describe('koko kulku palvelimella', () => {
  it('tilaus, vahvistus, valmistaja ja lähetys', async () => {
    const s = ymparisto()
    expect(await (await s.osta()).json()).toEqual({ url: 'https://checkout.example/1' })
    expect(s.tila()).toBe('odottaa_maksua')
    await s.ilmoita('evt_1', 'checkout.session.completed')
    expect(s.tila()).toBe('valmistuksessa')
    expect(s.loki.valmistajalle).toHaveLength(1)
    await valmistajanIlmoitus(s.y, { data: { order: { external_id: s.numero() } } })
    expect(s.tila()).toBe('lahetetty')
    expect(aiheet(s.loki)).toEqual([`Kiitos tilauksesta ${s.numero()}`, `Tilauksesi ${s.numero()} on matkalla`])
    expect(s.loki.postit[0].v.liite).toBe('ehdot')
    expect(ehdotTekstina('fi')).toContain('Peruutuslomake')
    expect(s.loki.postit[1].v.kappaleet.join(' ')).toContain('https://seuranta.example/1')
  })
  it('sama ilmoitus kahdesti ei tee toista tilausta', async () => {
    const s = ymparisto()
    await s.osta()
    await s.ilmoita('evt_1', 'checkout.session.completed')
    await s.ilmoita('evt_1', 'checkout.session.completed')
    await s.ilmoita('evt_2', 'checkout.session.async_payment_succeeded')
    expect(s.loki.valmistajalle).toHaveLength(1)
    expect(s.loki.postit).toHaveLength(1)
  })
  it('epäonnistunut ja vanhentunut maksu ei tilaa mitään', async () => {
    const s = ymparisto()
    await s.osta()
    await s.ilmoita('evt_1', 'checkout.session.completed', { payment_status: 'unpaid' })
    expect(s.tila()).toBe('odottaa_maksua')
    await s.ilmoita('evt_2', 'checkout.session.async_payment_failed')
    expect(s.tila()).toBe('maksu_epaonnistui')
    await s.ilmoita('evt_3', 'checkout.session.expired')
    expect(s.tila()).toBe('vanhentunut')
    expect(s.loki.valmistajalle).toHaveLength(0)
  })
  it('peruutus ennen valmistusta palauttaa koko summan', async () => {
    const s = ymparisto()
    await s.osta()
    await s.ilmoita('evt_1', 'checkout.session.completed')
    const v = await (await peruutus(s.y, { numero: s.numero().toLowerCase(), nimi: 'Testi Ostaja', sahkoposti: 'TESTI@esimerkki.fi' })).json()
    expect(v).toEqual({ ok: true, aika: NYT.toISOString() })
    expect(s.tila()).toBe('hyvitetty')
    expect(s.loki.hyvitykset).toEqual([2690])
    expect(aiheet(s.loki).slice(1)).toEqual([`Peruutus vastaanotettu, tilaus ${s.numero()}`, `Rahat palautettu, tilaus ${s.numero()}`])
  })
  it('myöhässä tullut peruutus on yhä voimassa ja asiakas saa palautusohjeen', async () => {
    const s = ymparisto({}, { peru: false })
    await s.osta()
    await s.ilmoita('evt_1', 'checkout.session.completed')
    await peruutus(s.y, { numero: s.numero(), nimi: 'Testi', sahkoposti: 'testi@esimerkki.fi' })
    expect(s.tila()).toBe('peruutus_vireilla')
    expect(s.loki.hyvitykset).toEqual([])
    expect(s.loki.postit.at(-1)!.v.kappaleet.join(' ')).toContain('28100 Pori')
  })
  it('väärä sähköposti ei peru toisen tilausta, mutta tieto tulee meille', async () => {
    const s = ymparisto()
    await s.osta()
    await s.ilmoita('evt_1', 'checkout.session.completed')
    const r = await peruutus(s.y, { numero: s.numero(), nimi: 'Joku', sahkoposti: 'joku@esimerkki.fi' })
    expect(r.status).toBe(200)
    expect(s.tila()).toBe('valmistuksessa')
    expect(s.loki.meille).toHaveLength(1)
  })
  it('valmistajan virhe ei häviä', async () => {
    const s = ymparisto({}, { tilaa: 'virhe' })
    await s.osta()
    await s.ilmoita('evt_1', 'checkout.session.completed')
    expect(s.tila()).toBe('valmistusvirhe')
    expect(s.loki.meille).toEqual(['Osoite ei kelpaa'])
  })
  it('kiinni oleva kauppa ei luo tilausta', async () => {
    const s = ymparisto({ myynti: 'esikatselu' })
    expect((await s.osta()).status).toBe(503)
    expect(s.loki.istunnot).toHaveLength(0)
  })
  it('väärä tai vanha allekirjoitus hylätään', async () => {
    const s = ymparisto()
    expect((await stripeIlmoitus(s.y, '{}', 't=1,v1=aa')).status).toBe(400)
    const t = Math.floor(NYT.getTime() / 1000)
    expect(await allekirjoitusKelpaa('{}', `t=${t - 600},v1=${await hmac(SALAISUUS, `${t - 600}.{}`)}`, SALAISUUS, t)).toBe(false)
  })
})

describe('mitä muille lähtee', () => {
  const t = siirra(luoTilaus({ slug: 'poster', vaihto: 'levi', maara: 1, kieli: 'en' }, 'LV-1', NYT), { laji: 'maksu_onnistui', id: 'a', sahkoposti: 'testi@esimerkki.fi', osoite: { nimi: 'Testi', katu: 'Tie 1', postinumero: '96100', kaupunki: 'Rovaniemi', maa: 'FI' } }).tilaus
  it('valmistaja ei saa sähköpostia', () => {
    const v = JSON.stringify(valmistajanTilaus(t))
    expect(v).not.toContain('@')
    expect(v).toContain('LV-JULISTE-30X40-levi')
  })
  it('kassalle menee lopullinen hinta eikä maksutapoja luetella', () => {
    const l = lomake(istunnonTiedot(t, 'https://laplandgifts.com'))
    expect(l.get('line_items[0][price_data][unit_amount]')).toBe('2690')
    expect(l.get('shipping_address_collection[allowed_countries][0]')).toBe('FI')
    expect([...l.keys()].some((k) => k.startsWith('payment_method'))).toBe(false)
  })
  it('viesteissä ei ole ajatusviivoja eikä kaksoispisteitä virkkeissä', () => {
    for (const kieli of ['fi', 'en'] as const)
      for (const id of ['vahvistus', 'maksu_epaonnistui', 'lahetys', 'peruutuskuittaus', 'palautusohje', 'hyvitys'] as const)
        for (const k of viesti(id, { ...t, kieli, peruutettu: NYT.toISOString() }).kappaleet) {
          expect(k).not.toMatch(/ [–—-] |·/)
          expect(k).not.toMatch(/[a-zäö]: /)
        }
  })
})
