import { useLocation } from 'react-router-dom'
import ShopNav from '../components/ShopNav'
import Footer from '../components/Footer'
import AlasivunAlku from '../components/AlasivunAlku'
import ProductGridSection from '../components/shop/ProductGridSection'
import { themeById } from '../data/themes'
import { productsByTheme } from '../data/themeProducts'
import { PARTNERS } from '../data/partners'
import { mergeExcept, shipsTo } from '../data/shipping'
import { byShippingBreadth } from '../data/sortProducts'
import { useShippingCountry } from '../context/ShippingCountry'
import { useLang, stripLocale } from '../i18n/useLang'
import PageCredits from '../components/PageCredits'
import { SHOP_COPY } from '../locales/shopCopy'
import { THEME_COPY } from '../locales/themeCopy'
import { themeIntro } from '../data/themeIntro'
import NotFound from './NotFound'

export default function Theme() {
  const lang = useLang()
  const { pathname } = useLocation()
  const { country } = useShippingCountry()
  const t = SHOP_COPY[lang].category
  const tt = THEME_COPY[lang]

  const id = stripLocale(pathname).replace(/\/$/, '').replace('/theme/', '')
  const theme = themeById(id)
  if (!theme) return <NotFound />

  const all = productsByTheme(theme.id)
  const visible = country
    ? all.filter((p) => {
        const partner = PARTNERS[p.partnerId]
        return shipsTo(partner.shipsTo, country, mergeExcept(partner.shipsExcept, p.shipsExcept))
      })
    : byShippingBreadth(all)

  return (
    <>
      <ShopNav />
      <main className="alasivu" id="main-content" tabIndex={-1}>
        <AlasivunAlku
          eyebrow={tt.eyebrow}
          title={tt.name[theme.id]}
          description={<p>{themeIntro(theme.id, lang)}</p>}
          meta={tt.count(visible.length)}
          image={theme.image ? { name: theme.image } : undefined}
        />
        <div className="ev-sisus asa-osio">
          <ProductGridSection
            products={visible}
            lang={lang}
            emptyMessage={t.emptyForCountry}
          />
        </div>
        {theme.image && <PageCredits images={[theme.image]} />}
      </main>
      <Footer />
    </>
  )
}
