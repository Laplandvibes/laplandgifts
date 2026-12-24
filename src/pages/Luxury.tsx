import ShopNav from '../components/ShopNav'
import Footer from '../components/Footer'
import LuxuryHero from '../components/LuxuryHero'
import PageCredits from '../components/PageCredits'
import ProductGridSection from '../components/shop/ProductGridSection'
import ExperienceCard from '../components/shop/ExperienceCard'
import KalevalaRail from '../shared/ads/KalevalaRail'
import { PRODUCTS } from '../data/products'
import { luxuryProducts, LUXURY_HERO_SLUGS } from '../data/luxury'
import { GIFT_EXPERIENCES } from '../data/experiences'
import { PARTNERS } from '../data/partners'
import { mergeExcept, shipsTo } from '../data/shipping'
import { byShippingBreadth } from '../data/sortProducts'
import { useShippingCountry } from '../context/ShippingCountry'
import { countryName } from '../data/countryNames'
import { useLang } from '../i18n/useLang'
import { trackAffiliateClick } from '../lib/analytics'
import { SHOP_COPY } from '../locales/shopCopy'
import { LUXURY_COPY } from '../locales/luxuryCopy'
import { hintaNakyy } from '../lib/saatavuus'

export default function Luxury() {
  const lang = useLang()
  const { country, setCountry } = useShippingCountry()
  const t = SHOP_COPY[lang].category
  const tl = LUXURY_COPY[lang]

  const all = luxuryProducts(PRODUCTS)
  const visible = country
    ? all.filter((p) => {
        const partner = PARTNERS[p.partnerId]
        return shipsTo(partner.shipsTo, country, mergeExcept(partner.shipsExcept, p.shipsExcept))
      })
    : byShippingBreadth(all)

  const rank = (slug: string) => {
    const i = LUXURY_HERO_SLUGS.indexOf(slug)
    return i === -1 ? LUXURY_HERO_SLUGS.length : i
  }
  const experiences = visible
    .filter((p) => p.category === 'experiences')
    .sort((a, b) => rank(a.slug) - rank(b.slug) || b.priceFrom - a.priceFrom)
  const objects = visible.filter((p) => p.category !== 'experiences')
  const tuoreet = visible.filter((p) => hintaNakyy(p)).map((p) => p.priceFrom)
  const hinnat = tuoreet.length ? tuoreet : visible.map((p) => p.priceFrom)
  const fmtMoney = (n: number) =>
    new Intl.NumberFormat(lang === 'pt-BR' ? 'pt-BR' : lang, { style: 'currency', currency: visible[0]?.currency ?? 'EUR', maximumFractionDigits: 0 }).format(n)

  const highValueGyg = GIFT_EXPERIENCES.filter((e) => Number.parseFloat(e.price ?? '0') >= 250)

  return (
    <>
      <ShopNav />
      <main className="alasivu" id="main-content" tabIndex={-1}>
        <LuxuryHero
          eyebrow={tl.eyebrow}
          title={tl.title}
          lead={tl.lead(visible.length, fmtMoney(Math.floor(Math.min(...hinnat))), fmtMoney(Math.ceil(Math.max(...hinnat))))}
          captions={tl.scenes}
          lang={lang}
        />

        <div className="ev-sisus asa-osio space-y-12">
          <p className="text-[15.5px] text-[#334155]">
            {country && visible.length < all.length ? (
              <span className="inline-flex flex-wrap items-center gap-3">
                <span>{t.filteredCount(visible.length, all.length, countryName(country, lang))}</span>
                <button
                  type="button"
                  onClick={() => setCountry('')}
                  className="font-bold text-[#DB2777] underline underline-offset-4 hover:text-[#BE185D]"
                >
                  {t.showAll}
                </button>
              </span>
            ) : (
              tl.count(visible.length)
            )}
          </p>

          {experiences.length > 0 && (
            <section>
              <h2 className="asa-h2 mb-6">{tl.experiencesH2}</h2>
              <ProductGridSection
                products={experiences}
                lang={lang}
                emptyMessage={t.emptyForCountry}
              />
              {highValueGyg.length > 0 && (
                <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {highValueGyg.map((e) => (
                    <ExperienceCard key={e.path} pick={e} lang={lang} />
                  ))}
                </div>
              )}
            </section>
          )}

          <section>
            <KalevalaRail
              lang={lang}
              sid="luxury_kalevala"
              variant="light"
              onCtaClick={(k, sid, url) => trackAffiliateClick(k, `ad_unit:${sid}`, url)}
            />
          </section>

          {objects.length > 0 && (
            <section>
              <h2 className="asa-h2 mb-6">{tl.objectsH2}</h2>
              <ProductGridSection
                products={objects}
                lang={lang}
                emptyMessage={t.emptyForCountry}
              />
            </section>
          )}

          <p className="border-t border-[#DCE7F5] pt-6 text-[15px] text-[#334155]">
            {tl.note}
          </p>
        </div>
        <PageCredits images={['exp-aurora-photo', ...highValueGyg.map((e) => e.image)]} />
      </main>
      <Footer />
    </>
  )
}
