import { useLocation } from 'react-router-dom'
import ShopNav from '../components/ShopNav'
import Footer from '../components/Footer'
import AlasivunAlku from '../components/AlasivunAlku'
import BoutiqueCard from '../components/shop/BoutiqueCard'
import { boutiquesByTown, townsWithPages, type TownId } from '../data/boutiques'
import { SHOP_COPY } from '../locales/shopCopy'
import { useLang, stripLocale } from '../i18n/useLang'
import NotFound from './NotFound'

export default function BoutiqueTown() {
  const lang = useLang()
  const { pathname } = useLocation()
  const t = SHOP_COPY[lang].boutique

  const slug = stripLocale(pathname).replace(/\/$/, '').split('/').pop() ?? ''
  const town = townsWithPages().find((x) => x === slug) as TownId | undefined
  if (!town) return <NotFound />

  const all = boutiquesByTown(town)
  const online = all.filter((b) => b.hasOnlineStore)
  const physicalOnly = all.filter((b) => b.hasPhysicalStore && !b.hasOnlineStore)
  const authorized = all.filter((b) => b.samiAuthorized)

  return (
    <>
      <ShopNav />
      <main className="alasivu" id="main-content" tabIndex={-1}>
        <AlasivunAlku
          eyebrow={t.hubTitle}
          title={t.townNames[town]}
          meta={t.count(all.length)}
        />

        <div className="ev-sisus asa-osio space-y-12">
          {online.length > 0 && (
            <section>
              <h2 className="asa-h2 mb-6">{t.shopAtH2}</h2>
              <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {online.map((b) => <li key={b.slug}><BoutiqueCard boutique={b} /></li>)}
              </ul>
            </section>
          )}

          {physicalOnly.length > 0 && (
            <section>
              <h2 className="asa-h2 mb-6">{t.visitH2}</h2>
              <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {physicalOnly.map((b) => <li key={b.slug}><BoutiqueCard boutique={b} /></li>)}
              </ul>
            </section>
          )}

          {authorized.length > 0 && (
            <section className="asa-kortti p-6 md:p-8">
              <h2 className="asa-h3 mb-3">{t.duodjiH2}</h2>
              <p className="max-w-3xl text-[16px] leading-relaxed text-[#0F172A]">{t.duodjiBody}</p>
              <ul className="asa-pallo-lista mt-4">
                {authorized.map((b) => (
                  <li key={b.slug}>
                    <span className="font-bold text-[#0F172A]" translate="no">{b.name}</span>
                    <span className="text-[#334155]">, {t.duodjiAuthorized.toLowerCase()}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </main>
      <Footer />
    </>
  )
}
