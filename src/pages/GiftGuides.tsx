import { Link } from 'react-router-dom'
import ShopNav from '../components/ShopNav'
import Footer from '../components/Footer'
import AlasivunAlku from '../components/AlasivunAlku'
import ProductCard from '../components/shop/ProductCard'
import { productsForOccasion } from '../data/occasions'
import { byShippingBreadth } from '../data/sortProducts'
import { useLang, useLocalePath } from '../i18n/useLang'
import { COPY } from '../locales/copy'
import { SHOP_COPY } from '../locales/shopCopy'
import ProductRail, { type RailLang } from '../shared/ads/ProductRail'
import sukkamestaritRail from '../shared/ads/rails/sukkamestarit'
import sukkamestaritPicks from '../shared/ads/data/sukkamestaritPicks'
import { saatavillaOlevat } from '../data/mainosrivit'

export default function GiftGuides() {
  const lang = useLang()
  const to = useLocalePath()
  const t = COPY[lang].giftGuide
  const s = SHOP_COPY[lang]
  const socksSnapshot = saatavillaOlevat(sukkamestaritPicks)

  return (
    <>
      <ShopNav />
      <main className="alasivu" id="main-content" tabIndex={-1}>
        <AlasivunAlku
          title={t.h2}
          description={<p>{t.sub}</p>}
        />

        <div className="ev-sisus asa-osio space-y-10">
          {t.occasions.map((occ, i) => {
            const picks = byShippingBreadth(productsForOccasion(i))
            if (picks.length === 0) return null
            return (
              <section key={occ.name} className="asa-kortti p-5 sm:p-8">
                <h2 className="asa-h2 mb-3">{occ.name}</h2>
                <p className="mb-5 text-[15px] font-bold text-[#002F6C]">{t.suggested}</p>
                <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3">
                  {picks.map((p) => (
                    <ProductCard key={p.slug} product={p} lang={lang} />
                  ))}
                </div>
              </section>
            )
          })}

          <div className="asa-kortti p-5 sm:p-6">
            <p className="text-[16px] leading-relaxed text-[#0F172A]">
              {lang === 'fi'
                ? 'Keräilijälle, miksi jotkut Arabian muumimukit ovat arvokkaita ja mistä vuosimallin tunnistaa. Lue '
                : 'For collectors, why some Arabia Moomin mugs are valuable and how to identify the year, '}
              <Link
                to={to('/harvinaiset-muumimukit')}
                className="font-bold text-[#002F6C] underline decoration-[#9DB4D2] underline-offset-4 hover:text-[#DB2777] hover:decoration-[#DB2777]"
              >
                {lang === 'fi' ? 'Harvinaiset muumimukit' : 'Rare Moomin mugs'}
              </Link>
              .
            </p>
          </div>

          <p className="text-[15px] text-[#334155]">{s.product.checkoutNote}</p>

          {socksSnapshot && (
            <section className="pt-2">
              <ProductRail
                partner={sukkamestaritRail}
                snapshot={socksSnapshot}
                lang={lang as RailLang}
                sid="gift_guides_socks"
                variant="light"
              />
            </section>
          )}
        </div>
      </main>
      <Footer />
    </>
  )
}
