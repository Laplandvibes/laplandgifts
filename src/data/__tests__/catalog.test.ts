import { describe, it, expect } from 'vitest'
import { readdirSync } from 'node:fs'
import { KAIKKI_TUOTTEET as PRODUCTS, PRODUCTS as SAATAVILLA, productsByCategory, productBySlug, featuredProducts } from '../products'
import { CATEGORIES } from '../categories'
import { PARTNERS } from '../partners'
import { CATEGORY_IDS } from '../types'
import { COUNTRY_NAMES, countryName, countryNames } from '../countryNames'
import { mergeExcept, shipsTo } from '../shipping'

describe('katalogin eheys', () => {
  it('tuoteslugit ovat uniikkeja', () => {
    const slugs = PRODUCTS.map((p) => p.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
  })

  it('slugit ovat URL-turvallisia', () => {
    for (const p of PRODUCTS) {
      expect(p.slug, p.slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/)
    }
  })

  it('jokainen tuote viittaa olemassa olevaan kumppaniin', () => {
    for (const p of PRODUCTS) {
      expect(PARTNERS[p.partnerId], `${p.slug} → tuntematon kumppani ${p.partnerId}`).toBeDefined()
    }
  })

  it('jokainen tuote kuuluu tunnettuun kategoriaan', () => {
    for (const p of PRODUCTS) {
      expect(CATEGORY_IDS).toContain(p.category)
    }
  })

  it('jokaisella hinnalla on tarkistuspäivä ja positiivinen arvo', () => {
    for (const p of PRODUCTS) {
      expect(p.priceFrom, p.slug).toBeGreaterThan(0)
      expect(p.priceCheckedAt, p.slug).toMatch(/^\d{4}-\d{2}-\d{2}$/)
    }
  })

  it('tuotelinkki osoittaa kumppanin omaan domainiin', () => {
    for (const p of PRODUCTS) {
      const partner = PARTNERS[p.partnerId]
      const host = new URL(p.partnerProductUrl).host
      const base = new URL(partner.baseUrl).host
      expect(host.endsWith(base.replace(/^www\./, '')), `${p.slug}: ${host} ei ole ${base}`).toBe(true)
    }
  })

  // Kuvat generoidaan Task 15:ssä. Katalogi listaa jo lopulliset tiedostonimet,
  // joten tämä testi otetaan käyttöön (poistetaan .skip) kun kuvat ovat paikallaan.
  it('jokaisella tuotteella on kuvatiedosto sekä avif- että webp-muodossa', () => {
    const files = new Set(readdirSync('public/images'))
    for (const p of PRODUCTS) {
      expect(files.has(`${p.image}.webp`), `${p.slug}: ${p.image}.webp puuttuu`).toBe(true)
      expect(files.has(`${p.image}.avif`), `${p.slug}: ${p.image}.avif puuttuu`).toBe(true)
    }
  })

  it('copyssa ei ole em-viivoja eikä kiellettyjä sanoja', () => {
    const banned = /stunning|breathtaking|world-class|magical/i
    for (const p of PRODUCTS) {
      for (const text of [p.name.en, p.name.fi, p.description.en, p.description.fi]) {
        expect(text.includes('—'), `${p.slug}: em-viiva copyssa`).toBe(false)
        expect(banned.test(text), `${p.slug}: kielletty sana`).toBe(false)
      }
    }
  })

  it('jokaisessa kategoriassa on vähintään yksi tuote', () => {
    // 'experiences' tulee GYG-katalogista (shared/gyg/picks.ts), ei tästä tiedostosta.
    // 'merch' odottaa Fourthwall-kaupan avaamista: emme listaa tuotteita joita ei voi ostaa.
    for (const c of CATEGORIES.filter((c) => c.id !== 'experiences' && c.id !== 'merch')) {
      expect(productsByCategory(c.id).length, `${c.id} on tyhjä`).toBeGreaterThan(0)
    }
  })

  /**
   * 🔴 Monipuolisuusportti. Ensimmäisessä versiossa käsityöt-kategoria oli kolme
   * lähes identtistä Marttiinin puukkoa: kategoria näytti siltä että se "hyppää
   * uudestaan samaan". Yksi kumppani tai valmistaja ei saa täyttää kategoriaa,
   * koska silloin kauppa on kumppanin tuoteluettelo eikä kuratoitu valikoima.
   * Raja on kolme, koska kolmella samaa merkkiä saa vielä näytettyä sarjan.
   */
  /**
   * 🔴 MUUTETTU 2.8.2026: absoluuttinen kolmen raja → suhteellinen osuus.
   *
   * Alkuperäinen raja oli kolme tuotetta per kumppani per kategoria. Se esti
   * juuri sen mitä Vesa 2.8. pyysi: syvyyttä niiltä kumppaneilta joilta
   * KOMISSIO oikeasti tulee ("onhan Scandinavian Outdoorilla ja Northilla
   * paljon tuotteita jotka sopisivat, samoin Halti"). Kolmen katto pakotti
   * vaatekategorian ohueksi juuri siellä missä valikoiman pitäisi olla vahva.
   *
   * Säännön TARKOITUS ei kuitenkaan muutu: kategoria ei saa olla yhden
   * kumppanin tuoteluettelo. Se on nyt ilmaistu osuutena, ei kappalemääränä:
   *   - yksikään kumppani/valmistaja ei saa ylittää puolta kategoriasta
   *   - yli kuuden tuotteen kategoriassa on oltava vähintään kolme kumppania
   *
   * Näin 9 Halti-tuotetta on sallittu 19 vaatteen joukossa (47 %), mutta 9
   * tuotetta 12:n joukossa ei olisi. Raja skaalautuu valikoiman kasvaessa.
   */
  const MAX_SHARE = 0.5
  const MIN_PARTNERS_WHEN_LARGE = 3
  const LARGE_CATEGORY = 6

  /**
   * 🔴 TARKENNUS 2.8.2026: monimerkkijälleenmyyjä ei ole yksitoikkoisuutta.
   *
   * Kumppanikatto laski jälleenmyyjää, ei valmistajaa. Suomikauppa tuo
   * herkkuihin viisi eri valmistajaa (Fazer, Halva, Leijona, Sisu, Finnish
   * Flavours), mutta osuus ylitti puolet ja testi kaatui — vaikka kategoria on
   * juuri sitä vaihtelua jota sääntö vaatii. Säännön TARKOITUS on estää se,
   * että kategoria näyttää yhden toimijan tuoteluettelolta.
   *
   * Siksi kumppanikatto EI koske kumppania, joka tuo kategoriaan vähintään
   * neljä eri valmistajaa. Valmistajakatto koskee aina kaikkia: yksikään
   * BRÄNDI ei saa yhä ylittää puolta kategoriasta, joten kymmenen Fazerin
   * levyä kaataisi testin edelleen.
   */
  const MULTI_BRAND_THRESHOLD = 4

  const shareCheck = (label: string, keyOf: (p: (typeof PRODUCTS)[number]) => string) => {
    const isPartnerCheck = label === 'kumppani'
    for (const c of CATEGORY_IDS) {
      // Koko luettelo: valikoiman monipuolisuus on kuraattorin valinta, eikä kaupan päivän varasto muuta sitä.
      const items = PRODUCTS.filter((p) => p.category === c)
      if (!items.length) continue
      const counts = new Map<string, number>()
      const brandsPerKey = new Map<string, Set<string>>()
      for (const p of items) {
        const k = keyOf(p)
        counts.set(k, (counts.get(k) ?? 0) + 1)
        if (!brandsPerKey.has(k)) brandsPerKey.set(k, new Set())
        brandsPerKey.get(k)!.add(p.brand)
      }
      for (const [key, n] of counts) {
        const share = n / items.length
        if (isPartnerCheck && (brandsPerKey.get(key)?.size ?? 0) >= MULTI_BRAND_THRESHOLD) {
          continue
        }
        expect(
          share,
          `${c}: ${label} ${key} on ${n}/${items.length} tuotteella (${Math.round(share * 100)} %), raja ${MAX_SHARE * 100} %`,
        ).toBeLessThanOrEqual(MAX_SHARE)
      }
      // 🔴 Elämykset poikkeavat (6.11.2026, erä 5 → 12): kategorian tuotteet ovat
      // vain sen lahjakorttihylly, ja hyllyn ainoa komissiollinen lähde on
      // Elämyslahjat.fi (Adtraction). Saman sivun toinen puolisko on 25+
      // GetYourGuide-elämystä, jotka eivät ole PRODUCTS-rivejä. Sääntö "ei yhden
      // toimijan luetteloa" täyttyy hyllyn sisällä valmistajina: viisi eri
      // järjestäjää, kukaan yli puolta (valmistajakatto pätee yhä alla).
      if (items.length > LARGE_CATEGORY && !(isPartnerCheck && c === 'experiences')) {
        expect(
          counts.size,
          `${c}: ${items.length} tuotetta mutta vain ${counts.size} eri ${label}`,
        ).toBeGreaterThanOrEqual(MIN_PARTNERS_WHEN_LARGE)
      }
    }
  }

  it('yksikään kumppani ei täytä yli puolta kategoriasta', () => {
    shareCheck('kumppani', (p) => p.partnerId)
  })

  it('yksikään valmistaja ei täytä yli puolta kategoriasta', () => {
    shareCheck('valmistaja', (p) => p.brand)
  })

  it('productBySlug löytää tuotteen ja palauttaa undefined tuntemattomalle', () => {
    expect(productBySlug(SAATAVILLA[0].slug)?.slug).toBe(SAATAVILLA[0].slug)
    expect(productBySlug('ei-ole-olemassa')).toBeUndefined()
  })

  it('featuredProducts palauttaa vain featured-tuotteita ja kunnioittaa rajaa', () => {
    const f = featuredProducts(4)
    expect(f.length).toBeLessThanOrEqual(4)
    expect(f.every((p) => p.featured)).toBe(true)
  })

  it('kategorioita on kahdeksan ja slugit ovat uniikkeja', () => {
    expect(CATEGORIES.length).toBe(8)
    expect(new Set(CATEGORIES.map((c) => c.slug)).size).toBe(8)
  })
})

/**
 * Toimitusrajaukset. Poikkeuslista on lupaus toiseen suuntaan kuin vyöhyke:
 * vyöhyke kertoo minne toimitetaan, poikkeus minne ei. Väärä koodi
 * poikkeuslistassa ei näy virheenä missään, se vain jättää suodattimen
 * huomiotta ja renderöi tuotesivulle paljaan koodin maan nimen sijaan.
 */
describe('toimitusrajaukset', () => {
  const allExcept = [
    ...Object.entries(PARTNERS).map(
      ([id, p]) => [`kumppani ${id}`, p.shipsExcept] as const,
    ),
    ...PRODUCTS.map((p) => [`tuote ${p.slug}`, p.shipsExcept] as const),
  ]

  it('poikkeuskoodit ovat ISO-3166-1 alpha-2 -muotoisia', () => {
    for (const [where, list] of allExcept) {
      for (const code of list ?? []) {
        expect(code, `${where}: ${code} ei ole alpha-2-koodi`).toMatch(/^[A-Z]{2}$/)
      }
    }
  })

  it('jokaiselle poikkeusmaalle on nimi molemmilla kielillä', () => {
    for (const [where, list] of allExcept) {
      for (const code of list ?? []) {
        const row = COUNTRY_NAMES[code]
        expect(row, `${where}: ${code} puuttuu maataulukosta`).toBeDefined()
        expect(row.en.trim().length, `${where}: ${code}.en tyhjä`).toBeGreaterThan(0)
        expect(row.fi.trim().length, `${where}: ${code}.fi tyhjä`).toBeGreaterThan(0)
      }
    }
  })

  it('jokaisella maalla on nimi kaikilla 12 kielellä, ei englantia varalla', () => {
    // 23.12.2026: kymmenellä kielellä tuotesivu luetteli poikkeusmaat englanniksi.
    const langs = ['en', 'fi', 'de', 'sv', 'fr', 'es', 'it', 'nl', 'pt-BR', 'ja', 'zh-CN', 'ko'] as const
    for (const [code, row] of Object.entries(COUNTRY_NAMES)) {
      for (const l of langs) expect(row[l]?.trim(), `${code}.${l} puuttuu`).toBeTruthy()
      for (const l of ['ja', 'zh-CN', 'ko'] as const) expect(row[l], `${code}.${l}`).not.toMatch(/[A-Za-z]/)
    }
    expect(countryName('DE', 'sv')).toBe('Tyskland')
    expect(countryNames(['US', 'DE'], 'de')).toEqual(['Deutschland', 'Vereinigte Staaten'])
  })

  it('poikkeuslista on joko puuttuva tai epätyhjä ilman kaksoiskappaleita', () => {
    for (const [where, list] of allExcept) {
      if (!list) continue
      expect(list.length, `${where}: tyhjä poikkeuslista, jätä kenttä pois`).toBeGreaterThan(0)
      expect(new Set(list).size, `${where}: kaksoiskappale poikkeuslistassa`).toBe(list.length)
    }
  })

  it('yksikään tuote ei ole rajattu pois omasta myyntimaastaan Suomesta', () => {
    // Suomi on kaupan ydinyleisö: matkan aikana tai sen jälkeen tilaava. Jos
    // tuote katoaa Suomi-valinnalla, se on merkitty väärin eikä myytävissä.
    for (const p of PRODUCTS) {
      const partner = PARTNERS[p.partnerId]
      const except = mergeExcept(partner.shipsExcept, p.shipsExcept)
      expect(shipsTo(partner.shipsTo, 'FI', except), `${p.slug} ei toimita Suomeen`).toBe(true)
    }
  })

})

/**
 * Tuotetiedot on luettu kumppanin sivulta, ei keksitty. Nämä testit eivät voi
 * todistaa ettei arvoa ole keksitty, mutta ne kiinnittävät sen mikä on
 * koneellisesti tarkistettavissa: lähde osoittaa samaan kauppaan josta ostetaan,
 * molemmat kieliversiot ovat olemassa, eikä käännös muuta lukuja.
 */
describe('tuotetiedot', () => {
  const withDetails = PRODUCTS.filter((p) => p.details)

  /**
   * Numerot arvosta vertailukelpoisessa muodossa. Suomi kirjoittaa desimaalin
   * pilkulla ("14,2 g") ja englanti pisteellä ("14.2 g"), joten pilkku
   * normalisoidaan pisteeksi ennen vertailua. Kaikki muu eroavuus on virhe:
   * juuri tämä testi estää sen, että 27 cm muuttuu käännöksessä 25 cm:ksi.
   */
  const numbersIn = (s: string) =>
    (s.match(/\d+(?:[.,]\d+)?/g) ?? []).map((n) => n.replace(',', '.'))

  const bilingual = (p: (typeof PRODUCTS)[number]) => {
    const d = p.details!
    const rows: Array<[string, { en: string; fi: string }]> = d.specs.map((s, i) => [
      `${p.slug} spec[${i}] ${s.key}`,
      s.value,
    ])
    if (d.ingredients) rows.push([`${p.slug} ingredients`, d.ingredients])
    if (d.allergens) rows.push([`${p.slug} allergens`, d.allergens])
    return rows
  }

  it('jokaisella details-lohkolla on lähde kumppanin omassa domainissa', () => {
    for (const p of withDetails) {
      const partner = PARTNERS[p.partnerId]
      const sourceHost = new URL(p.details!.sourceUrl).host
      const productHost = new URL(p.partnerProductUrl).host
      const base = new URL(partner.baseUrl).host.replace(/^www\./, '')
      expect(sourceHost.endsWith(base), `${p.slug}: lähde ${sourceHost} ei ole ${base}`).toBe(true)
      expect(
        sourceHost,
        `${p.slug}: lähde on eri kaupasta kuin ostolinkki`,
      ).toBe(productHost)
    }
  })

  it('fetchedAt on ISO-päivä', () => {
    for (const p of withDetails) {
      expect(p.details!.fetchedAt, p.slug).toMatch(/^\d{4}-\d{2}-\d{2}$/)
      expect(Number.isNaN(Date.parse(p.details!.fetchedAt)), p.slug).toBe(false)
    }
  })

  it('jokaisella tuotetietorivillä on sekä en että fi, kumpikaan ei tyhjä', () => {
    for (const p of withDetails) {
      expect(p.details!.specs.length, `${p.slug}: tyhjä spec-lista`).toBeGreaterThan(0)
      for (const [where, value] of bilingual(p)) {
        expect(value.en.trim().length, `${where}: en puuttuu`).toBeGreaterThan(0)
        expect(value.fi.trim().length, `${where}: fi puuttuu`).toBeGreaterThan(0)
      }
    }
  })

  it("key 'other' vaatii labelin, muut avaimet eivät saa sitä käyttää", () => {
    for (const p of withDetails) {
      for (const [i, spec] of p.details!.specs.entries()) {
        if (spec.key === 'other') {
          expect(spec.label, `${p.slug} spec[${i}]: 'other' ilman labelia`).toBeDefined()
          expect(spec.label!.en.trim().length, `${p.slug} spec[${i}]: label.en tyhjä`).toBeGreaterThan(0)
          expect(spec.label!.fi.trim().length, `${p.slug} spec[${i}]: label.fi tyhjä`).toBeGreaterThan(0)
        } else {
          expect(spec.label, `${p.slug} spec[${i}]: ${spec.key} ei saa omaa labelia`).toBeUndefined()
        }
      }
    }
  })

  it('tuotetiedoissa ei ole em-viivoja eikä kiellettyjä sanoja', () => {
    const banned = /stunning|breathtaking|world-class|magical/i
    for (const p of withDetails) {
      const texts = bilingual(p).flatMap(([where, v]) => [
        [where + ' en', v.en] as const,
        [where + ' fi', v.fi] as const,
      ])
      for (const spec of p.details!.specs) {
        if (spec.label) texts.push([`${p.slug} label en`, spec.label.en], [`${p.slug} label fi`, spec.label.fi])
      }
      for (const [where, text] of texts) {
        expect(text.includes('—'), `${where}: em-viiva`).toBe(false)
        expect(banned.test(text), `${where}: kielletty sana`).toBe(false)
      }
    }
  })

  it('numerot täsmäävät kieliversioiden välillä', () => {
    for (const p of withDetails) {
      for (const [where, value] of bilingual(p)) {
        expect(numbersIn(value.fi), `${where}: luvut eroavat kieliversioiden välillä`).toEqual(
          numbersIn(value.en),
        )
      }
    }
  })

  it('elintarvikkeiden ainesosat ja allergeenit ovat kaksikielisiä pareja', () => {
    // Kenttä saa puuttua (kumppani ei ilmoita), mutta ei saa olla puolikas.
    for (const p of withDetails) {
      for (const field of ['ingredients', 'allergens'] as const) {
        const v = p.details![field]
        if (!v) continue
        expect(typeof v.en, `${p.slug}.${field}.en`).toBe('string')
        expect(typeof v.fi, `${p.slug}.${field}.fi`).toBe('string')
      }
    }
  })
})
