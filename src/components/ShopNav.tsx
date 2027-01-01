import { useState, useEffect } from 'react'
import { BRAND_COPY } from '../locales/brandCopy'
import { LUXURY_COPY } from '../locales/luxuryCopy'
import { Link, useLocation } from 'react-router-dom'
import { ChevronDown, Globe, Menu, X } from 'lucide-react'
import Logo from './Logo'
import LangSwitcher from './LangSwitcher'
import ProductSearch from './ProductSearch'
import Breadcrumbs from '../shared/Breadcrumbs'
import EcosystemMenu from '../shared/EcosystemMenu'
import '../shared/uusiIlme/ylapalkki.css'
import { CATEGORIES } from '../data/categories'
import { countryName } from '../data/countryNames'
import { CRUMBS } from '../locales/kieliLinkit'
import { VALITTAVAT_MAAT } from '../data/shipping'
import { useShippingCountry } from '../context/ShippingCountry'
import { stripLocale, useLang, useLocalePath } from '../i18n/useLang'
import { SHOP_COPY } from '../locales/shopCopy'
import { NAV_COPY } from '../locales/navCopy'
import { kaupanKieli, kauppaNakyy } from '../oma/asetukset'
import { OMA } from '../oma/polut'
import { OMAT_TEKSTIT } from '../oma/tekstit'

/**
 * Kaupan yläosa. YKSI header, jossa on kaksi riviä samalla vaalealla pinnalla,
 * ja sen alla murupolku:
 *
 *   RIVI 1 — sanamerkki, haku, toimitusmaa ja kieli.
 *   RIVI 2 — seitsemän kategoriaa, ja oikeassa reunassa lahjaoppaat, toimitus
 *            ja verkostovalikko pienemmällä typografialla.
 *   MURUPOLKU (ei sticky, headerin ulkopuolella) — sisältöalueen ensimmäinen
 *            rivi.
 *
 * 🔴 MIKSI YKSI PINTA (Vesa 2.8.2026: "en ymmärrä kahta headerin navibaaria").
 *
 * Aiemmin ylimpänä oli erillinen TUMMA apupalkki (verkosto, oppaat, toimitus,
 * maa, kieli) ja sen alla vaalea pääpalkki. Kaksi eri taustaväriä luki kahtena
 * eri navigaationa, vaikka ne olivat saman sivuston sama yläosa. Sisältö ei
 * muuttunut mihinkään — se on nyt jaettu kahdelle riville yhdellä pinnalla, ja
 * toissijaiset linkit erottuvat kategorioista pienemmällä typografialla eikä
 * omalla väripalkilla.
 *
 * Sivutuote: koko header on nyt sticky. Aiemmin apupalkki ei ollut, joten
 * kieli- ja maavalitsin katosivat heti kun sivua rullasi.
 *
 * 🔴 Miksi kokonaan uusi (Vesa 2026-08-01: "koko navigaatio on aivan pielessä
 * ja aivan hirveä", "murupolku kulkee missä tahansa"):
 *
 *   - Vanhassa palkissa oli yhdeksän samannäköistä linkkiä samalla rivillä:
 *     seitsemän kategoriaa sekä lahjaopas ja toimitus. Kategoriat eivät
 *     erottuneet mistään, vaikka ne ovat ainoa reitti tuotteisiin. Nyt
 *     kategoriat ovat yksin pääpalkissa ja kaksi toissijaista sivua siirtyivät
 *     apupalkkiin.
 *   - Yhdeksän pitkää nimeä ei mahtunut logon kanssa samalle riville, joten
 *     palkki oli kaksirivinen ja alarivi tarvitsi `pt-8`-varauksen
 *     verkostovalikon vinkkikuplalle. Kupla peitti silti kategorioita. Nyt
 *     navilinkit käyttävät lyhyttä nimeä (navCopy.ts) ja mahtuvat yhdelle
 *     riville, ja kupla on piilotettu sivustokohtaisella säännöllä
 *     (index.css `.lv-eco-compact`).
 *   - Murupolku renderöitiin App.tsx:ssä <Routes>-puun YLÄPUOLELLA eli kiinteän
 *     navin yläpuolelle. Se katosi heti kun sivua rullasi. Nyt se tulee täältä
 *     sticky-palkin ALAPUOLELTA, ei-sticky-osana, eli sisältöalueen alusta.
 *
 * 🔴 TOIMITUSMAAVALITSIN ON NÄKYVISSÄ JOKA LEVEYDELLÄ (Vesa 1.8.).
 *
 * Aiempi versio piilotti sen `hidden md:flex`illä ja jätti mobiiliin vain
 * valikkopaneelin kopion. Mitattuna 390 ja 660 pikselissä näkyi yksi valitsin
 * kolmesta. Toimitusmaa ei ole koriste: se suodattaa katalogin ja on ainoa syy
 * miksi EU-rajatut kumppanit (Halti, Luhta, Finlayson, kuivalihat) voidaan
 * ylipäätään listata — ilman sitä lukija näkee tuotteita, joita hänelle ei
 * toimiteta. Sama koskee kielivalitsinta.
 *
 * 🔴🔴 LEVEYDET 7.11.2026 (Vesa tabletilla: "navi aivan kamala", "navi on tosi outo ja epäselvä"):
 *   < 768   ylärivi [verkosto][sanamerkki][kieli][☰] + toimitusmaanauha "Toimitusmaa [Kaikki maat ▾]".
 *   768+    ylärivi [verkosto][sanamerkki][toimitusmaa][kieli][Valikko] + kategoriarivi.
 *   1024+   haku ylärivin keskelle; 1280+ toissijaiset linkit kategoriarivin oikeaan reunaan.
 * Ennen alle 1024 px:n toimitusmaa ja kieli olivat omalla rivillään eri reunoissa (palkki 121 px)
 * eivätkä kategoriat näkyneet tabletilla lainkaan. Valikko avautuu himmennetyn sivun päälle.
 * Mittari: scripts/audit_tabletti.mjs (768/820/1024 px, 12 kieltä).
 */
export default function ShopNav() {
  const lang = useLang()
  const to = useLocalePath()
  const t = SHOP_COPY[lang]
  const n = NAV_COPY[lang]
  const { country, setCountry } = useShippingCountry()
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  // LV-VALIKKO-VAAKA (8.10.2026): Escape sulkee valikkopaneelin.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  const here = stripLocale(pathname).replace(/\/$/, '') || '/'

  /**
   * Toimitusmaavalitsin. `visibleLabel` näyttää tekstilabelin kentän vieressä
   * (valikkopaneeli), muuten label on ruudunlukijalle ja maapallokuvake kertoo
   * silmälle mistä on kyse. Kaikki kentät ovat 16 pikselin tekstiä: pienempi
   * saa iOS Safarin zoomaamaan koko sivun kenttään kosketettaessa.
   */
  // Maat nimillä ja lukijan aakkosissa (23.12.2026): ennen listassa oli vain maakoodeja (AT, AU, BE).
  const maat = VALITTAVAT_MAAT.map((koodi) => ({ koodi, nimi: countryName(koodi, lang) }))
    .sort((a, b) => a.nimi.localeCompare(b.nimi, lang))

  // 🔴 Oma nuoli, ei selaimen (Vesa 28.9.2026: "v väkänen miten sattuu"):
  // selaimen oma nuoli istui täysleveän kentän oikeassa reunassa kaukana
  // tekstistä, ja sen paikka vaihtui selaimen mukaan. `appearance-none` +
  // ChevronDown samalla tavalla kuin kielivalitsimen lipun vieressä.
  const countrySelect = (wrapClass: string, selectClass: string, visibleLabel = false, boxClass = '') => (
    <label className={`min-w-0 items-center gap-2 ${wrapClass}`}>
      {visibleLabel ? (
        <span className="shrink-0 text-[15px] font-semibold text-[#334155]">{t.shipping.selectorLabel}</span>
      ) : (
        <span className="sr-only">{t.shipping.selectorLabel}</span>
      )}
      <span className={`relative min-w-0 ${boxClass}`}>
        {/* Maapallo pillerin SISÄLLÄ (7.11.2026): pillerin vieressä se oli 24 px:n irrallinen kuvake sanamerkin ja
            valitsimen välissä, ja sanamerkki jäi tabletilla 12 px välinsä keskeltä (gate:nav-sanamerkki). */}
        {!visibleLabel && (
          <Globe className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#002F6C]" aria-hidden="true" />
        )}
        <select
          value={country}
          onChange={(e) => setCountry(e.target.value)}
          className={`min-w-0 [field-sizing:content] appearance-none truncate rounded-full border border-[#9DB4D2] bg-[#F1F6FC] font-semibold ${visibleLabel ? 'pl-4 pr-10' : 'pl-9 pr-9'} text-[#002F6C] ${selectClass}`}
        >
          <option value="">
            {visibleLabel ? t.shipping.selectorAll : t.shipping.selectorLabel}
          </option>
          {maat.map(({ koodi, nimi }) => (
            <option key={koodi} value={koodi}>{nimi}</option>
          ))}
        </select>
        <ChevronDown
          className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#002F6C]"
          aria-hidden="true"
        />
      </span>
    </label>
  )

  // Omat tuotteet lähtevät vain Suomeen, joten toimitusmaan valinta ei koske niitä.
  const omaSivu = here === OMA || here.startsWith(`${OMA}/`)
  const omat = OMAT_TEKSTIT[kaupanKieli(lang)]
  const categories = [
    // Omat tuotteet ensin niillä kielillä, joille kauppa on kirjoitettu (fi ja en).
    ...(kauppaNakyy() && (lang === 'fi' || lang === 'en') ? [{ key: 'omat', to: to(OMA), slug: OMA, short: omat.nav, full: omat.nosto.otsikko }] : []),
    ...CATEGORIES.map((c) => ({
      key: c.id as string,
      to: to(c.slug),
      slug: c.slug,
      short: n.catShort[c.id],
      full: t.category.names[c.id],
    })),
  ]

  // Toimitussivulle ei pääse mistään muualta: kortin toimitusmerkintä kertoo
  // alueen, mutta vientirajoitteet ja kumppanitaulukko asuvat vain siellä.
  //
  // `short` on työpöytärivin label, `label` koko nimi valikkopaneeliin ja
  // title-attribuuttiin. Sama jako kuin kategorioilla: rivin label tulee
  // navCopysta, koko nimi kohdesivun omasta copysta. Ks. navCopy.ts `secShort`
  // — nämä viisi ottivat labelinsa suoraan H1-otsikosta, ja kymmenellä kielellä
  // kahdestatoista otsikot eivät mahtuneet riville.
  const secondary = [
    { key: 'boutiques', to: to('/boutiques'), slug: '/boutiques', short: n.secShort.boutiques, label: t.boutique.hubTitle },
    { key: 'luxury', to: to('/luxury'), slug: '/luxury', short: n.secShort.luxury, label: LUXURY_COPY[lang].title },
    { key: 'brands', to: to('/brands'), slug: '/brands', short: n.secShort.brands, label: BRAND_COPY[lang].indexH1 },
    { key: 'guides', to: to('/gift-guides'), slug: '/gift-guides', short: n.secShort.guides, label: t.nav.guides },
    { key: 'shipping', to: to('/shipping'), slug: '/shipping', short: n.secShort.shipping, label: t.nav.shipping },
  ]

  // Murupolun labelit: kaupan seitsemän kategoriasivua sekä lahjaopas- ja
  // toimitussivu. Lakisivut jäävät pois ekosysteemisäännön mukaan, tuotesivut
  // siksi että niiden label tulisi tuotedatasta eikä navista.
  const crumbLabels: Record<string, string> = {
    ...Object.fromEntries(categories.map((c) => [c.slug, c.full])),
    '/gift-guides': t.nav.guides,
    ...CRUMBS[lang],
    '/shipping': t.nav.shipping,
    '/boutiques': t.boutique.hubTitle,
    '/brands': BRAND_COPY[lang].indexH1,
    '/luxury': LUXURY_COPY[lang].title,
  }

  return (
    <>
      {/* Valkoinen yläpalkki verkoston mallista (shared/uusiIlme/ylapalkki.css, luokka .yp): sininen logolevy vasemmalla,
          valkoinen palkki ja sininen alaviiva. Kategoriat ovat samalla pinnalla toisella rivillä. */}
      <header className="yp sticky top-0 z-50">
        {/* ── RIVI 1: sanamerkki, haku, toimitusmaa ja kieli ─────────────── */}
        <div className="lv-navrivi mx-auto flex h-16 max-w-screen-2xl items-center gap-x-4 px-4 xl:px-8">
          {/* Logo sisältää jo oman Linkin etusivulle. Ylimääräinen Link-kääre
              tuottaisi sisäkkäiset <a>-elementit, mikä on epävalidia HTML:ää. */}
          {/* 🔴 Verkostonappi sanamerkin vasemmalla puolella alle xl:n, sama
              paikka kuin storessa ja hubissa (Vesa 28.9.2026: "vajaa kun
              verkostoa ei ole"). Se oli puhelimessa vain Valikko-paneelin
              sisällä. Alle 640 px:n napista näkyy ruudukkokuvake ja nuoli
              (44 × 44), xl:stä ylöspäin nappi on kategoriarivin oikeassa reunassa. */}
          <div className="lv-navvasen flex shrink-0 items-center gap-3 xl:gap-5">
            {/* Ei `lv-eco-compact`-käärettä: sen `> span {display:inline}`
                ohittaa verkoston säännön, joka piilottaa tekstin alle 640 px:n,
                jolloin 120 px:n nappi työnsi Valikon toiselle riville. */}
            {/* `lv-eco-nohint`: vinkkikupla avautui 768–1279 px:ssä toimitusmaavalitsimen
                päälle (index.css). */}
            {/* Verkostonappi sanamerkin vasemmalla myös työpöydällä, kuten verkoston muilla sivustoilla (ennen xl:stä
                kategoriarivin oikeassa reunassa). */}
            <div className="lv-eco-nohint">
              <EcosystemMenu lang={lang} currentDomain="laplandgifts.com" variant="light" />
            </div>
            <div className="lv-wm-paikka">
              <Logo />
            </div>
          </div>

          {/* Haku keskellä ylintä riviä, kuten verkkokaupoissa yleensä. Alle
              lg:n sama kenttä on valikkopaneelissa täysleveänä. */}
          <div className="hidden lg:block lg:min-w-0 lg:flex-1 lg:px-8">
            <ProductSearch />
          </div>

          {/* 🔴🔴 OIKEA RYHMÄ: toimitusmaa (768 px:stä), kieli ja Valikko YHDESSÄ ryhmässä samalla rivillä kuin
              sanamerkki (Vesa 7.11.2026 tabletilla: "navi aivan kamala" ja "navi on tosi outo ja epäselvä").
              Ennen toimitusmaa ja kieli olivat alle 1024 px:n omalla toisella rivillään eri reunoissa, ja palkki
              oli 121 px korkea. Nyt sama rakenne kuin hubissa: [verkosto] [sanamerkki keskellä] [ohjaimet] [Valikko].
              Ryhmällä on oma gap, koska .lv-navrivi nollaa sarakevälin alle 1024 px:n (LV-NAV-SANAMERKKI). */}
          <div className={`flex shrink-0 items-center gap-2 lg:ml-auto lg:gap-3 ${omaSivu ? 'md:ml-auto' : ''}`}>
            {/* Toimitusmaa on sisältönsä levyinen (Vesa 28.9.2026: "toimitusmaa osio on aika leveä"). Alle 768 px:n
                se on omalla nauhallaan palkin alla (ks. alla), koska ylärivillä ei ole sille tilaa. */}
            {/* max-w 13rem: 11rem katkaisi tabletilla "Toimitusm…" (7.11.2026); pisin nimi on saksan "Lieferung nach". */}
            {!omaSivu && countrySelect('hidden md:flex md:flex-none', 'h-11 w-auto max-w-[13rem] text-base lg:h-9')}
            <LangSwitcher tone="light" />
            {/* 🔴 Napissa lukee "Valikko". Pelkkä hampurilaisikoni ei kerro, että sen takana ovat kategoriat ja
                oppaat. Näkyy xl:ään asti: 1024–1279 pikselissä toissijaiset linkit eivät mahdu kategoriariville. */}
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="shop-menu"
              aria-label={open ? n.closeMenu : n.openMenu}
              className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-2 rounded-full px-3 text-sm font-semibold sm:px-4 xl:hidden yp-nappi"
            >
              {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
              {/* Alle 640 px:n pelkkä kuvake: kielivalitsin tuli ylöriville, eikä 390 px:n ruudulle mahdu
                  verkostonappi, sanamerkki, kieli ja "Valikko". Nimi säilyy aria-labelissa. */}
              <span className="max-sm:sr-only">{n.menuLabel}</span>
            </button>
          </div>
        </div>

        {/* ── PUHELIN (< 768 px): toimitusmaa omana nauhanaan, nimi näkyvissä ──────────────────────────────
            Vesa 1.8.: toimitusmaa näkyy joka leveydellä, koska se suodattaa katalogin (EU-rajatut kumppanit).
            Ennen se oli nimetön pilleri vasemmassa reunassa ja kieli oikeassa ("outo ja epäselvä"); nyt
            lukija näkee mitä valitsee: "Toimitusmaa  [Kaikki maat ▾]" keskellä. */}
        {/* Etusivulla sama valinta on heti alla lahjahaussa, joten nauhaa ei toisteta. */}
        {here !== '/' && !omaSivu && countrySelect(
          'flex justify-center border-t border-[#D5E2F0] px-4 py-1.5 md:hidden',
          'h-11 w-auto max-w-[13rem] text-base',
          true,
        )}

        {/* ── RIVI 2: kategoriat 768 px:stä (ennen 1024), toissijaiset linkit xl+ ──────────────────────
            Tabletilla kategoriat olivat vain Valikon takana, joten kaupan ainoa reitti tuotteisiin oli
            piilossa (Vesa 7.11.2026). Rivi mahtuu 768 px:iin jokaisella kielellä: väli 20 px alle xl:n. */}
        <div className="hidden border-t border-[#D5E2F0] bg-white md:block">
          {/* Tabletilla rivi keskelle sanamerkin akselille; lg:stä vasen reuna kuten ennen. */}
          <div className="mx-auto flex max-w-screen-2xl items-center justify-center gap-x-6 px-4 lg:justify-start xl:px-8">
            <nav
              aria-label={n.shopNavLabel}
              className={`flex min-w-0 items-center gap-x-4 lg:gap-x-6 ${categories.length > CATEGORIES.length ? 'max-lg:gap-x-3 xl:gap-x-[18px] 2xl:gap-x-8' : 'xl:gap-x-8'}`}
            >
            {categories.map((c) => {
              const active = here === c.slug
              return (
                <Link
                  key={c.key}
                  to={c.to}
                  aria-current={active ? 'page' : undefined}
                  title={c.full}
                  className={`relative inline-flex min-h-11 items-center whitespace-nowrap text-[15px] font-semibold transition-colors hover:text-[#002F6C] ${
                    active ? 'text-[#002F6C]' : 'text-[#1E3557]'
                  }`}
                >
                  {c.short}
                  {/* Aktiivinen kategoria saa oman viivan palkin alareunaan:
                      pelkkä väriero ei riitä, jos katsoja ei erota ambraa
                      harmaasta (väri ei saa olla ainoa erottava tekijä). */}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-px h-[3px] rounded-full bg-amber transition-opacity ${
                      active ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                </Link>
              )
            })}
            </nav>

            {/* Toissijaiset sivut ja verkostovalikko rivin oikeaan reunaan.
                Ne olivat aiemmin omassa tummassa palkissaan, joka luki
                kahtena eri navigaationa (Vesa 2.8.: "en ymmärrä kahta
                headerin navibaaria"). Sama sisältö, yksi pinta: pienempi
                typografia erottaa ne kategorioista ilman omaa väripalkkia. */}
            {/* 🔴 Vasta xl:stä (1280 px) ylöspäin. Mitattuna 1024 pikselissä
                kategoriarivi vei 558 px ja verkostonappi 122 px, joten näille
                viidelle jäi 268 px — vähemmän kuin lyhinkään kieli (kiina, 394
                px) tarvitsee. Rivi ei siis vuotanut yhdellä kielellä vaan
                kaikilla: `scrollWidth` 1196 vs `clientWidth` 1024, ja
                verkostonappi työntyi kokonaan ruudun ulkopuolelle. 1280:stä
                ylöspäin tilaa on 476 px ja lyhyet nimet mahtuvat.

                Alle xl:n nämä eivät katoa vaan asuvat valikkopaneelissa, jonka
                nappi on siksi näkyvissä xl:ään asti. Kategoriat pysyvät
                rivillä joka leveydellä: ne ovat ainoa reitti tuotteisiin. */}
            <div className="ml-auto hidden items-center gap-5 xl:flex">
              <nav aria-label={n.utilityNavLabel} className="flex items-center gap-5">
                {secondary.map((s) => (
                  <Link
                    key={s.key}
                    to={s.to}
                    aria-current={here === s.slug ? 'page' : undefined}
                    title={s.label}
                    // `whitespace-nowrap`: ilman tätä liian pitkä label rivittyy
                    // 44 pikselin rivin sisään kahdelle 12 pikselin riville,
                    // jotka asettuvat lähes kiinni toisiinsa. Juuri se luki
                    // päällekkäisyytenä (Vesa 16.8.).
                    className={`inline-flex min-h-11 items-center whitespace-nowrap text-sm font-medium transition-colors hover:text-[#002F6C] ${
                      here === s.slug ? 'text-[#002F6C] underline decoration-amber decoration-2 underline-offset-8' : 'text-[#334155]'
                    }`}
                  >
                    {s.short}
                  </Link>
                ))}
              </nav>
            </div>
          </div>
        </div>

        {/* Paneeli on sticky-headerin sisällä, joten se pysyy ruudulla myös
            silloin kun sivua on rullattu ennen valikon avaamista. Korkeus on
            katkaistu näkymään: yhdeksän riviä ja valitsin venyttivät palkin 604
            pikseliin, jolloin auki oleva valikko peitti matalalla näytöllä koko
            ruudun eikä sisällöstä näkynyt mitään. Nyt paneeli vierii itse. */}
        {/* Paneeli elää xl:ään asti, koska kategoriarivi ei kanna toissijaisia
            linkkejä ennen sitä. 1024–1279 pikselissä paneelista näkyy vain se
            osa jota rivillä EI ole: haku, kategoriat ja maavalitsin ovat siinä
            välissä jo headerissa, joten ne piilotetaan `lg:hidden`illä eikä
            samaa asiaa tarjota kahdesti. */}
        {open && (
          <div
            id="shop-menu"
            // LV-VALIKKO-VAAKA (8.10.2026): ylärivi on alle xl:n kaksirivinen (120 px), ei 112: paneelin alareuna
            // jäi vaakapuhelimessa 8 px ruudun alle. dvh seuraa selaimen palkkeja; z-[45] verkostovihjeen yli.
            className="max-h-[calc(100vh_-_7.5rem)] supports-[height:100dvh]:max-h-[calc(100dvh_-_7.5rem)] overflow-y-auto overscroll-contain relative z-[45] border-t border-[#D5E2F0] bg-gradient-to-b from-white to-[#F1F6FC] text-[#0F172A] shadow-[0_30px_50px_-20px_rgba(0,47,108,0.5)] xl:hidden"
          >
            {/* Haku on paneelin ensimmäinen elementti: mobiilissa kategorian
                arvaaminen on työläämpää kuin työpöydällä, koska koko listaa ei
                näe kerralla. */}
            <div className="mx-auto max-w-7xl border-b border-[#D5E2F0] px-4 py-3 lg:hidden">
              <ProductSearch variant="panel" onNavigate={() => setOpen(false)} />
            </div>
            <nav aria-label={n.shopNavLabel} className="mx-auto max-w-7xl px-4 py-2 sm:grid sm:grid-cols-2 sm:gap-x-6 md:hidden">
              {categories.map((c) => (
                <Link
                  key={c.key}
                  to={c.to}
                  // Paneeli sulkeutuu linkistä. Ilman tätä valikko jäi auki
                  // avatun sivun päälle eikä sisällöstä näkynyt mitään.
                  onClick={() => setOpen(false)}
                  aria-current={here === c.slug ? 'page' : undefined}
                  className={`flex min-h-12 items-center border-b border-[#D5E2F0] text-base font-semibold last:border-0 ${
                    here === c.slug ? 'text-[#BE185D]' : 'text-[#14325C]'
                  }`}
                >
                  {c.full}
                </Link>
              ))}
            </nav>
            {/* `md:border-t-0`: 768 px:stä ylöspäin kategoriat ovat palkin toisella rivillä eivätkä paneelissa,
                jolloin tämä tulee haun alle (sillä on oma alaviiva) tai lg:stä paneelin ensimmäiseksi. */}
            <nav
              aria-label={n.utilityNavLabel}
              className="mx-auto max-w-7xl border-t border-[#D5E2F0] px-4 py-2 sm:grid sm:grid-cols-2 sm:gap-x-6 md:border-t-0"
            >
              {secondary.map((s) => (
                <Link
                  key={s.key}
                  to={s.to}
                  onClick={() => setOpen(false)}
                  aria-current={here === s.slug ? 'page' : undefined}
                  // Sama sävy kuin kategorialinkeillä: `text-muted` sai nämä
                  // kaksi näyttämään pois käytöstä olevilta vaikka ne ovat
                  // mobiilin ainoa reitti lahjaopas- ja toimitussivulle.
                  className={`flex min-h-12 items-center text-base font-semibold ${
                    here === s.slug ? 'text-[#BE185D]' : 'text-[#14325C]'
                  }`}
                >
                  {s.label}
                </Link>
              ))}
            </nav>
            {/* Verkostovalikko ja toimitusmaa eivät ole paneelissa: molemmat näkyvät palkissa joka leveydellä
                (toimitusmaa puhelimessa omalla nauhallaan), joten kaksoiskappaleet pois (7.11.2026). */}
          </div>
        )}
      </header>
      {/* Auki olevan valikon alla sivu himmenee ja klikkaus sulkee valikon. Ennen paneeli aukesi sivun päälle
          ilman taustaa, ja sen alta näkyi puolikas kategoriakortti (Vesa 7.11.2026: "outo ja epäselvä"). */}
      {open && (
        <div
          aria-hidden="true"
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-40 bg-night/60 backdrop-blur-[2px] xl:hidden"
        />
      )}

      {/* ── 3. MURUPOLKU ──────────────────────────────────────────────────
          Sticky-palkin alapuolella ja sen ulkopuolella: rullaa pois kuten muukin
          sisältö. Piilottaa itsensä etusivulla ja kartoittamattomilla reiteillä.
          Väripaletti: sivustolla ei ole deep-night/snow-tokeneita, joten polku
          käyttää leipätekstin `text-gray`-sävyä ja navin omaa ambrahoveria. */}
      {/* Kääre renderöidään vain kun Breadcrumbs oikeasti tuottaa polun. Muuten
          etusivulle ja tuote-/lakisivuille jäisi tyhjä kaistale, jolla on
          alareunan viiva mutta ei sisältöä. */}
      {crumbLabels[here] && (
        <div className="lg-muru-nauha">
          <Breadcrumbs
            lang={lang}
            to={to}
            labelMap={crumbLabels}
            className="text-[#334155]"
            accentClassName="hover:text-[#DB2777] hover:opacity-100"
            containerClassName="ev-sisus"
          />
        </div>
      )}
    </>
  )
}
