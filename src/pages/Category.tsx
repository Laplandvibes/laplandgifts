import { Link, useLocation } from 'react-router-dom'
import ShopNav from '../components/ShopNav'
// src/shared/Footer on jaettu SharedFooter, joka odottaa dict-propin.
// components/Footer on tämän sivuston kääre, joka syöttää sille COPY:n ja
// footerDictin, joten sivut käyttävät sitä (sama kuin Home.tsx).
import Footer from '../components/Footer'
import AlasivunAlku from '../components/AlasivunAlku'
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
import { byShippingBreadth, pickHighlights } from '../data/sortProducts'
import ThemePicks from '../components/shop/ThemePicks'
import { useShippingCountry } from '../context/ShippingCountry'
import { countryName } from '../data/countryNames'
import { useLang, useLocalePath, stripLocale, type Lang } from '../i18n/useLang'
import { useHashScroll } from '../lib/useHashScroll'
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
    const jarjestys = [...sorted.filter((p) => !lifted.has(p.slug)), ...sorted.filter((p) => lifted.has(p.slug))]
    // Hyllyssä aina koko maailma, EU, vain Suomi (Hero 24.12.2026), myös teemanostosta siirretyissä.
    return country ? jarjestys : byShippingBreadth(jarjestys)
  }

  const countMeta = raja > 0 ? (
    <span className="lg-raja">
      {t.productCount(visible.length)}, {LAHJAHAKU_COPY[lang].upTo(new Intl.NumberFormat(lang, { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(raja))}
      <Link to={to(category.slug)} className="font-bold text-[#DB2777] underline underline-offset-4 hover:text-[#BE185D]">{t.showAll}</Link>
    </span>
  ) : country && !isExperiences && visible.length < all.length ? (
    <span className="inline-flex flex-wrap items-center gap-3">
      <span>{t.filteredCount(visible.length, all.length, countryName(country, lang))}</span>
      <button type="button" onClick={() => setCountry('')} className="font-bold text-[#DB2777] underline underline-offset-4 hover:text-[#BE185D]">
        {t.showAll}
      </button>
    </span>
  ) : (
    t.productCount(isExperiences ? GIFT_EXPERIENCES.length + visible.length : visible.length)
  )

  const rail = CATEGORY_RAIL[category.id]
  const railSnapshot = rail ? saatavillaOlevat(rail.snapshot) : null

  return (
    <>
      <ShopNav />
      <main className="alasivu" id="main-content" tabIndex={-1}>
        <AlasivunAlku
          title={t.names[category.id]}
          description={<p>{t.intro[category.id]}</p>}
          meta={countMeta}
          image={{ name: category.image, focal: category.focal }}
        />

        <div className="ev-sisus asa-osio">
          {isExperiences ? (
            <>
              {visible.length > 0 && (
                <section className="mb-12">
                  <h2 className="asa-h2 mb-3">{tx.voucherH2}</h2>
                  <p className="mb-6 max-w-3xl text-[16px] text-[#334155]">{tx.voucherNote}</p>
                  <ProductGridSection products={visible} lang={lang} emptyMessage={emptyMessage} />
                </section>
              )}
              {!raja && <GygTopRated tourIds={TOP_RATED_TOUR_IDS} lang={lang} />}
              {!raja && EXPERIENCE_GROUPS.map((g) => {
                const rows = experiencesByGroup(g)
                if (!rows.length) return null
                return (
                  <section key={g} className="mb-12 last:mb-0">
                    <h2 className="asa-h2 mb-6">{tx.groups[g]}</h2>
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                      {rows.map((p) => (
                        <ExperienceCard key={p.path} pick={p} lang={lang} />
                      ))}
                    </div>
                  </section>
                )
              })}
              {!raja && GIFT_EXPERIENCES.some((p) => gygFreshPrice(p)) && (
                <p className="mt-10 border-t border-[#DCE7F5] pt-5 text-[14.5px] text-[#334155]">
                  {tx.priceAsOf(lukupaiva(GYG_PRICE_AS_OF, lang))}
                </p>
              )}
            </>
          ) : (
            <>
              {!country && !raja &&
                lifts.map(({ theme, items }) => (
                  <ThemePicks key={theme.id} themeId={theme.id} items={items} lang={lang} />
                ))}
              {(() => {
                const groups = groupProducts(category.id, visible).map((g) => {
                  const items = shelfOrder(g.items)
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
                  const note = category.id === 'treats' || category.id === 'gear' ? subgroupNote(g.id, lang) : undefined
                  const shelfTheme = SUBGROUP_THEME[g.id]
                  return (
                    <section key={g.id} id={g.id} className="mb-12 scroll-mt-36 last:mb-0">
                      {label && (
                        <h2 className={`asa-h2 ${note ? 'mb-3' : 'mb-6'}`}>
                          {label}
                        </h2>
                      )}
                      {note && <p className="mb-6 max-w-3xl text-[16px] text-[#334155]">{naytolle(note)}</p>}
                      <ProductGridSection
                        products={g.items}
                        lang={lang}
                        emptyMessage={emptyMessage}
                      />
                      {shelfTheme && (
                        <div className="mt-6">
                          <Link to={to(`/theme/${shelfTheme}`)} className="ev-nappi ev-nappi--toinen">
                            {naytolle(THEME_COPY[lang].seeAll[shelfTheme])}
                            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                          </Link>
                        </div>
                      )}
                    </section>
                  )
                })
              })()}

              {category.id === 'superfoods' && (
                <div className="asa-kortti mt-12 p-5 sm:p-6">
                  <p className="text-[16px] leading-relaxed text-[#0F172A]">
                    {PAKURI_TEASER[lang].lead}
                    <Link
                      to={to('/pakuri')}
                      className="font-bold text-[#002F6C] underline decoration-[#9DB4D2] underline-offset-4 hover:text-[#DB2777] hover:decoration-[#DB2777]"
                    >
                      {PAKURI_TEASER[lang].link}
                    </Link>
                    {PAKURI_TEASER[lang].tail}
                  </p>
                </div>
              )}
            </>
          )}
        </div>

        {rail && railSnapshot && (
          <div className="ev-sisus pb-10">
            <ProductRail
              partner={rail.partner}
              snapshot={railSnapshot}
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
