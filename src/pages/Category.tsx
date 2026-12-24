import { Link, useLocation } from 'react-router-dom'
import ShopNav from '../components/ShopNav'
// src/shared/Footer on jaettu SharedFooter, joka odottaa dict-propin.
// components/Footer on tämän sivuston kääre, joka syöttää sille COPY:n ja
// footerDictin, joten sivut käyttävät sitä (sama kuin Home.tsx).
import Footer from '../components/Footer'
import ProductGridSection from '../components/shop/ProductGridSection'
import ExperienceCard from '../components/shop/ExperienceCard'
import { categoryBySlug } from '../data/categories'
import { categoryPageProducts } from '../data/gear'
import { GIFT_EXPERIENCES, EXPERIENCE_GROUPS, experiencesByGroup, TOP_RATED_TOUR_IDS } from '../data/experiences'
import GygTopRated from '../components/shop/GygTopRated'
import { lukupaiva } from '../lib/lukupaiva'
import { GYG_PRICE_AS_OF, gygFreshPrice } from '../shared/gyg/picks'
import { ArrowRight } from 'lucide-react'
import { groupProducts, subgroupLabel, subgroupNote, SUBGROUP_THEME } from '../data/subgroups'
import { taytaHylly } from '../data/hyllynTaydennys'
import { THEME_COPY } from '../locales/themeCopy'
import { themesForCategory } from '../data/themeProducts'
import { pickHighlights } from '../data/sortProducts'
import ThemePicks from '../components/shop/ThemePicks'
import { useShippingCountry } from '../context/ShippingCountry'
import { countryName } from '../data/countryNames'
import { useLang, useLocalePath, stripLocale, type Lang } from '../i18n/useLang'
import { imgSrcSet } from '../lib/img'
import { useHashScroll } from '../lib/useHashScroll'
import PhotoMark from '../components/PhotoMark'
import PageCredits from '../components/PageCredits'
import { SHOP_COPY } from '../locales/shopCopy'
import { LAHJAHAKU_COPY } from '../locales/lahjahakuCopy'
import { lahjahaku, rajaOsoitteesta } from '../data/lahjahaku'
import NotFound from './NotFound'
import ProductRail, { type RailPartner } from '../shared/ads/ProductRail'
import type { PartnerSnapshot } from '../shared/ads/data/partnerTypes'
import nordicbuddiesRail from '../shared/ads/rails/nordicbuddies'
import nordicbuddiesPicks from '../shared/ads/data/nordicbuddiesPicks'
import { saatavillaOlevat } from '../data/mainosrivit'
import { trackAffiliateClick } from '../lib/analytics'
import { naytolle } from '../lib/nimiRivitys'

/**
 * Yksi komponentti palvelee kaikkia seitsemää kategoriaa: kategoria luetaan
 * polusta, joten uuden kategorian lisääminen on rivi categories.ts:ssä.
 */
/**
 * Kategoriasivun tuoterivi — yksi per sivu, aiheen mukaan. Nämä rivit olivat
 * etusivulla (7 riviä ripoteltuna), ja FI+EN-only-rivit jättivät kymmenellä
 * kielellä tyhjän aukon. Täällä aihe osuu: design → Nordic Nest, vaatteet →
 * Nordicbuddies. Muut kategoriat: ei riviä ennen kuin on osuva kumppani.
 */
const CATEGORY_RAIL: Record<string, { partner: RailPartner; snapshot: PartnerSnapshot }> = {
  // Design: Nordic Nest -rivi poistettu 21.12.2026 (116 näyttöä, 0 klikkiä).
  clothing: { partner: nordicbuddiesRail, snapshot: nordicbuddiesPicks },
}

/**
 * Pakuri-oppaan nosto superfoodien sivulla. Opas on fi + en (Pakuri.tsx,
 * EN_FI_ONLY), joten muilla kielillä nosto kertoo lukijan kielellä mitä
 * oppaassa on, ja linkki sanoo oppaan olevan englanniksi.
 *
 * 🔴 28.9.2026 asti rivi oli `lang === 'fi' ? fi : en`: kymmenen kieltä näki
 * englannin (gate:kielipuhtaus-dom /es/superfoods/), ja englanti päättyi
 * rikki ("…what research says, Chaga guide."). 🔴 ja: パクリ on slangissa
 * "kopio, varastettu", joten suomen sana kirjoitetaan latinaksi selitteen kanssa.
 */
const PAKURI_TEASER: Record<Lang, { lead: string; link: string; tail: string }> = {
  en: {
    lead: 'More on chaga: what pakuri is, how chunks, extract powder and tincture differ, and what research says. Read the ',
    link: 'chaga guide',
    tail: '.',
  },
  fi: {
    lead: 'Pakurista pidemmin: mitä pakuri eli pakurikääpä on, miten rouhe, uutejauhe ja tinktuura eroavat ja mitä tutkimus sanoo. Lue ',
    link: 'Pakuri-opas',
    tail: '.',
  },
  sv: {
    lead: 'Mer om chaga: vad pakuri är, hur bitar, extraktpulver och tinktur skiljer sig åt och vad forskningen säger. Läs ',
    link: 'chagaguiden (på engelska)',
    tail: '.',
  },
  de: {
    lead: 'Mehr über Chaga: was Pakuri ist, wie sich Stücke, Extraktpulver und Tinktur unterscheiden und was die Forschung sagt. Lesen Sie den ',
    link: 'Chaga-Ratgeber (auf Englisch)',
    tail: '.',
  },
  fr: {
    lead: 'Pour en savoir plus sur le chaga : ce qu’est le pakuri, ce qui distingue les morceaux, la poudre d’extrait et la teinture, et ce que dit la recherche. Lisez le ',
    link: 'guide du chaga (en anglais)',
    tail: '.',
  },
  es: {
    lead: 'Más sobre el chaga: qué es el pakuri, en qué se diferencian los trozos, el extracto en polvo y la tintura, y qué dice la investigación. Lea la ',
    link: 'guía del chaga (en inglés)',
    tail: '.',
  },
  it: {
    lead: 'Per saperne di più sul chaga: che cos’è il pakuri, come si distinguono pezzi, estratto in polvere e tintura e che cosa dice la ricerca. Legga la ',
    link: 'guida al chaga (in inglese)',
    tail: '.',
  },
  'pt-BR': {
    lead: 'Mais sobre o chaga: o que é o pakuri, como pedaços, extrato em pó e tintura se diferenciam e o que diz a pesquisa. Leia o ',
    link: 'guia do chaga (em inglês)',
    tail: '.',
  },
  nl: {
    lead: 'Meer over chaga: wat pakuri is, hoe stukjes, extractpoeder en tinctuur van elkaar verschillen en wat onderzoek zegt. Lees de ',
    link: 'chagagids (in het Engels)',
    tail: '.',
  },
  ja: {
    lead: 'チャーガをもっと知りたい方へ。チャーガ（フィンランド語で pakuri）とは何か、塊・エキスパウダー・チンキの違い、研究でわかっていること。詳しくは',
    link: 'チャーガガイド（英語）',
    tail: 'をご覧ください。',
  },
  ko: {
    lead: '차가버섯(핀란드어로 pakuri)이 무엇인지, 조각·추출 분말·팅크가 어떻게 다른지, 연구로 밝혀진 것은 무엇인지 궁금하다면 ',
    link: '차가버섯 가이드(영어)',
    tail: '를 읽어 보세요.',
  },
  'zh-CN': {
    lead: '关于桦褐孔菌的更多内容：桦褐孔菌（芬兰语称 pakuri）是什么，块状、提取物粉末和酊剂有何不同，以及研究有哪些发现。请阅读',
    link: '桦褐孔菌指南（英文）',
    tail: '。',
  },
}

export default function Category() {
  const lang = useLang()
  const to = useLocalePath()
  const { pathname, search } = useLocation()
  const { country, setCountry } = useShippingCountry()
  // Hyllyankkuri (#layers …) vierittää hyllyyn hydraation jälkeen; ennen varhaista paluuta (hookien järjestys).
  useHashScroll(pathname)
  const t = SHOP_COPY[lang].category
  const tx = SHOP_COPY[lang].experience

  const category = categoryBySlug(stripLocale(pathname).replace(/\/$/, ''))
  if (!category) return <NotFound />

  // Elämykset eivät ole tuotteita: ne varataan GetYourGuidesta eikä niillä ole
  // kumppanikauppaa tai toimitusaluetta, joten toimitusmaasuodatus ei koske
  // niitä. Rivit tulevat verkoston verifioidusta GYG-katalogista.
  const isExperiences = category.id === 'experiences'

  // Varusteissa mukana myös toisten kategorioiden tuotteet käyttöhyllyillään (data/gear.ts).
  const all = categoryPageProducts(category.id)
  // 🔴 Suodatin katsoo sekä kaupan että tuotteen maapoikkeuksia. Ilman
  // tuotteen omaa listaa Moomin Shopin elintarvikkeet näkyisivät
  // yhdysvaltalaiselle ostajalle, vaikka niitä ei saa lähettää sinne: kauppa
  // on 'worldwide' mutta juuri ne tuotteet eivät ole.
  // 🔴 Ilman maavalintaa ei suodateta mutta JÄRJESTETÄÄN: laajimmalle
  // toimittavat ensin. Kärjessä oli 159 euron maljakko, jota ei lähetetä
  // Suomen ulkopuolelle (Vesa 12.8.: "joka turisti lähtee pois heti").
  // Järjestys ei piilota mitään — ks. data/sortProducts.ts.
  // Hintaraja tulee etusivun lahjahausta (?max=50): sama suodatus, joten määrä on sama kuin haun napissa.
  const raja = rajaOsoitteesta(search)
  const visible = lahjahaku({ category: category.id, max: raja, country })

  // Kaksi eri tyhjää tilaa: kategoria odottaa vielä tuotteita (merch odottaa
  // Fourthwallia), tai tuotteita on mutta yksikään ei toimita valittuun maahan.
  // Toimitusmaateksti tyhjässä kategoriassa neuvoisi vaihtamaan maata, mikä ei
  // auttaisi lainkaan.
  const emptyMessage = all.length === 0 ? t.emptyCategory : t.emptyForCountry

  // Teemanostot (enintään kaksi) ja niiden kortit. Samat kortit, jotka ThemePicks
  // piirtää, joten hylly osaa siirtää ne loppuunsa.
  const lifts = country || raja ? [] : themesForCategory(category.id).slice(0, 2)
  const lifted = new Set(lifts.flatMap(({ items }) => pickHighlights(items, 4).map((p) => p.slug)))
  /**
   * Hyllyn järjestys (Vesa 7.11.2026: "miksi on samoja kuvia ja samoja aiheita
   * kaksi makialta? eikö saada monipuolisempaa tarjontaa eikä vain pipoja?").
   * - Vaatteissa hylly on brändin hylly, ja kallein ensin nostaa takit,
   *   laskettelu-asut ja kengät pipojen edelle. Hyllyn sisällä kaikilla on sama
   *   kauppa, joten toimitusjärjestys ei muutu.
   * - Teemanostossa jo näkynyt kortti siirtyy hyllynsä loppuun, ettei sama
   *   tuote ole heti noston alla toista kertaa. Mitään ei piiloteta, ja rivit
   *   pysyvät täysinä.
   */
  const shelfOrder = (items: typeof visible) => {
    const sorted = category.id === 'clothing' ? [...items].sort((a, b) => b.priceFrom - a.priceFrom) : items
    return [...sorted.filter((p) => !lifted.has(p.slug)), ...sorted.filter((p) => lifted.has(p.slug))]
  }

  return (
    <>
      <ShopNav />
      <main className="bg-sand" id="main-content" tabIndex={-1}>
        <header className="relative overflow-hidden">
          <picture>
            <source srcSet={imgSrcSet(category.image, 'avif')} sizes="100vw" type="image/avif" />
            {/* Kategoriasivun kuva on sivun LCP-elementti aivan kuten etusivun
                hero: se on ruudun yläreunassa ennen mitään muuta sisältöä.
                loading="lazy" viivästyttäisi juuri sen kuvan, jota lukija
                odottaa, joten se ladataan korkealla prioriteetilla. srcSet
                antaa selaimen valita ruudun kokoiselle kaistalle sopivan
                version 1200 pikselin sijaan. */}
            <img
              src={`/images/${category.image}.webp`}
              srcSet={imgSrcSet(category.image, 'webp')}
              sizes="100vw"
              alt=""
              width={1600}
              height={640}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="h-[46svh] min-h-72 max-h-[560px] w-full object-cover"
              style={{ objectPosition: category.focal ?? "center" }}
            />
          </picture>
          <PhotoMark image={category.image} />
          {/* 🔴 Yksi tummennus, alhaalta (Vesa 7.11.2026: "onhan nämä hero osiot lähes
              kaikkialla ihan poor?"). Ennen kuvan päällä oli KAKSI kerrosta: koko
              kuvan peittävä night/55 ja sen päällä alhaalta night/80-liukuväri.
              Yhdessä ne himmensivät kuvan yläreunaakin yli puolella, vaikka teksti
              on vain alaosassa, ja jokainen kategoriakuva näytti likaiselta. Nyt
              tummennus on vain tekstin kohdalla. Puhelimessa teksti vie suuremman
              osan kaistasta, joten liukuväri nousee siellä korkeammalle. */}
          <div
            className="absolute inset-0 bg-gradient-to-t from-night/90 via-night/65 via-50% to-night/15 md:via-night/50 md:via-40% md:to-transparent"
            aria-hidden="true"
          />
          <div className="absolute inset-0 flex items-end">
            <div className="mx-auto w-full max-w-7xl px-4 pb-8">
              <h1 className="font-heading text-5xl tracking-wide text-white text-center lg:text-left md:text-7xl">
                {t.names[category.id]}
              </h1>
              <p className="mx-auto w-fit lg:mx-0 lg:w-auto mt-3 max-w-2xl text-white/85">{t.intro[category.id]}</p>
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-7xl px-4 py-10 md:py-14">
          {/* Suodatin näkyviin (Vesa 5.9.: "superfoodeja on 3?" — selaimessa oli
              US valittuna, 17 muuta olivat piilossa eikä sivu sanonut sitä). */}
          <p className="mb-6 text-sm text-muted text-center lg:text-left">
            {raja > 0 ? (
              <span className="lg-raja">
                {t.productCount(visible.length)}, {LAHJAHAKU_COPY[lang].upTo(new Intl.NumberFormat(lang, { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(raja))}
                <Link to={to(category.slug)} className="font-semibold text-amber underline underline-offset-2">{t.showAll}</Link>
              </span>
            ) : country && !isExperiences && visible.length < all.length ? (
              <>
                {t.filteredCount(visible.length, all.length, countryName(country, lang))}
                {' · '}
                <button type="button" onClick={() => setCountry('')} className="font-medium text-amber underline-offset-2 hover:underline">
                  {t.showAll}
                </button>
              </>
            ) : (
              t.productCount(isExperiences ? GIFT_EXPERIENCES.length + visible.length : visible.length)
            )}
          </p>
          {isExperiences ? (
            <>
              {/* Elämyslahjat.fi:n lahjakortit ensin: ne ovat ostettavia
                  tuotteita komissiolla, GYG-retket alla varataan päivälle.
                  Toimitusmaasuodatin koskee näitäkin, mutta sähköpostitse
                  toimitettava lahjakortti on worldwide eikä siksi katoa. */}
              {visible.length > 0 && (
                <section className="mb-12">
                  <h2 className="mb-2 font-heading text-3xl tracking-wide text-gray text-center lg:text-left">
                    {tx.voucherH2}
                  </h2>
                  <p className="mx-auto w-fit lg:mx-0 lg:w-auto mb-5 max-w-2xl text-sm text-muted">{tx.voucherNote}</p>
                  <ProductGridSection products={visible} lang={lang} emptyMessage={emptyMessage} />
                </section>
              )}
              {/* GetYourGuiden suosikit (6.11.2026): GYG:n oma upotus näyttää
                  järjestäjien kuvat, arvosanat ja päivän hinnat. Piilossa kunnes
                  upotus on piirtynyt (evästesuostumus), ks. GygTopRated. */}
              {/* Hintarajan kanssa vain lahjakortit: retkien hinnat tulevat GetYourGuidesta, joten ne eivät kuulu rajattuun määrään. */}
              {!raja && <GygTopRated tourIds={TOP_RATED_TOUR_IDS} lang={lang} />}
              {/* 🔴 Ryhmitelty, ei yhtenä listana (Vesa 2.8.: "kyllä pitää olla
                  ihan useita kymmeniä täällä ja kategorioittain"). 24 korttia
                  peräkkäin on luettelo; kahdeksan otsikoitua ryhmää on
                  valikoima, josta lahjan etsijä löytää haluamansa. */}
              {!raja && EXPERIENCE_GROUPS.map((g) => {
                const rows = experiencesByGroup(g)
                if (!rows.length) return null
                return (
                  <section key={g} className="mb-12 last:mb-0">
                    <h2 className="mb-5 font-heading text-3xl tracking-wide text-gray text-center lg:text-left">
                      {tx.groups[g]}
                    </h2>
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 sm:max-lg:[&>*:last-child:nth-child(odd)]:col-span-2 sm:max-lg:[&>*:last-child:nth-child(odd)]:justify-self-center sm:max-lg:[&>*:last-child:nth-child(odd)]:w-[calc(50%_-_0.625rem)]">
                      {rows.map((p) => (
                        <ExperienceCard key={p.path} pick={p} lang={lang} />
                      ))}
                    </div>
                  </section>
                )
              })}
              {/* Hinnan lukupäivä kerran sivun lopussa, ei jokaisessa kortissa.
                  Kortissa se luki muodossa "Alkaen 198 € GetYourGuidessa,
                  hinta luettu 2026-07-29", mikä on asiakkaalle kohinaa. */}
              {/* Vain kun jokin kortti näyttää hinnan: yli 7 vrk vanha hinta ei näy
                  (Vesa 4.10.2026), eikä lukupäivää kerrota hinnoille joita ei ole. */}
              {!raja && GIFT_EXPERIENCES.some((p) => gygFreshPrice(p)) && (
                <p className="mt-10 border-t border-line pt-5 text-xs text-muted">
                  {tx.priceAsOf(lukupaiva(GYG_PRICE_AS_OF, lang))}
                </p>
              )}
            </>
          ) : (
            <>
              {/* 🔴 Ryhmitelty kategorian sisällä (Vesa 2.8.: "kaikkia
                  tuotteita on liian vähän ja ilman kategorisointia").
                  Kahdellakymmenellä herkulla yksi ruudukko on luettelo, jossa
                  salmiakki, suklaa, tee ja kuivaliha ovat sekaisin.
                  Ryhmittely ei piilota mitään: kartasta puuttuva tuote päätyy
                  nimettömään ryhmään listan loppuun, ja jos ryhmiä on vain
                  yksi, otsikkoa ei näytetä lainkaan. */}
              {/* 🔴 Teemapoiminnat ennen alaryhmiä. Käsityösivu avautui
                  ensimmäiseen alaryhmään eli saippuaan (Vesa 12.8.: "miksi
                  käsityöt-osiossa ekana tulee saippuaa? pitäisi olla
                  kategorisoitu että heti tästä alusta voi valita mitä haluaa
                  katsoa"). Nosto näyttää heti mistä sivulla on kyse ja vie
                  yhdellä klikillä koko teemaan kategorian yli.

                  Vain kaksi vahvinta: kolmas nosto työntäisi varsinaisen
                  valikoiman kahden ruudun päähän. Suodatettua listaa ei
                  nosteta, koska maavalinnan tehnyt lukija näkee jo pelkkää
                  itselleen toimitettavaa. */}
              {!country && !raja &&
                lifts.map(({ theme, items }) => (
                    <ThemePicks key={theme.id} themeId={theme.id} items={items} lang={lang} />
                  ))}
              {(() => {
                const groups = groupProducts(category.id, visible).map((g) => {
                  const items = shelfOrder(g.items)
                  // Ilman maavalintaa vajaa rivi täydentyy saman aiheen tuotteilla (data/hyllynTaydennys.ts).
                  return { ...g, items: country ? items : taytaHylly(g.id, items, visible) }
                })
                if (!visible.length || groups.length <= 1) {
                  return (
                    <ProductGridSection
                      products={visible}
                      lang={lang}
                      emptyMessage={emptyMessage}
                    />
                  )
                }
                return groups.map((g) => {
                  const label = subgroupLabel(g.id, lang)
                  // Hyllyn otsake herkuilla ja varusteissa: mikä hylly on ja miksi (varusteissa: mitä ei saa lainaksi).
                  const note = category.id === 'treats' || category.id === 'gear' ? subgroupNote(g.id, lang) : undefined
                  // Teeman oma hylly (Joulukoristeet, Joulun herkut) vie teemasivulle,
                  // koska sivun kärjen teemanosto jätetään silloin pois (themesForCategory).
                  const shelfTheme = SUBGROUP_THEME[g.id]
                  return (
                    <section key={g.id} id={g.id} className="mb-12 scroll-mt-36 last:mb-0">
                      {label && (
                        <h2 className={`${note ? 'mb-2' : 'mb-5'} font-heading text-3xl tracking-wide text-gray text-center lg:text-left`}>
                          {label}
                        </h2>
                      )}
                      {note && <p className="mx-auto w-fit lg:mx-0 lg:w-auto mb-5 max-w-2xl text-sm text-muted">{naytolle(note)}</p>}
                      <ProductGridSection
                        products={g.items}
                        lang={lang}
                        emptyMessage={emptyMessage}
                      />
                      {shelfTheme && (
                        <Link
                          to={to(`/theme/${shelfTheme}`)}
                          className="mx-auto mt-5 flex w-fit items-center gap-2 rounded-full border border-line bg-card px-5 py-2.5 font-body text-sm text-gray transition-colors hover:border-pink hover:text-pink lg:mx-0"
                        >
                          {naytolle(THEME_COPY[lang].seeAll[shelfTheme])}
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                      )}
                    </section>
                  )
                })
              })()}

              {/* Opassivun nosto: superfoodien tunnetuin hakusana on pakuri,
                  ja opas vastaa siihen tietointenttiin, jota kategoriasivu ei
                  palvele. Opas on fi+en (Pakuri.tsx); nosto on lukijan
                  kielellä, ks. PAKURI_TEASER. */}
              {category.id === 'superfoods' && (
                <p className="mt-10 text-sm text-muted">
                  {PAKURI_TEASER[lang].lead}
                  <Link
                    to={to('/pakuri')}
                    className="font-medium text-amber underline-offset-2 hover:underline"
                  >
                    {PAKURI_TEASER[lang].link}
                  </Link>
                  {PAKURI_TEASER[lang].tail}
                </p>
              )}
            </>
          )}
        </div>

        {/* Sama leveys kuin tuoteruudukolla: kapeampi kelluva kehys tuoteruudukon
            alla luki eri kohtaan asetettuna (Vesa 5.9.: "eriparia ja eri kohdassa"). */}
        {CATEGORY_RAIL[category.id] && (
          <div className="mx-auto max-w-7xl px-4 pb-12">
            <ProductRail
              partner={CATEGORY_RAIL[category.id].partner}
              snapshot={saatavillaOlevat(CATEGORY_RAIL[category.id].snapshot) ?? CATEGORY_RAIL[category.id].snapshot}
              lang={lang}
              sid={`category_${category.id}_rail`}
              variant="light"
              onCtaClick={(k, sid, url) => trackAffiliateClick(k, `ad_unit:${sid}`, url)}
            />
          </div>
        )}
        <PageCredits images={isExperiences ? [category.image, ...GIFT_EXPERIENCES.map((p) => p.image)] : [category.image]} />
      </main>
      <Footer />
    </>
  )
}
