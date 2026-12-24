import { useLocation } from 'react-router-dom'
import { ExternalLink } from 'lucide-react'
import ShopNav from '../components/ShopNav'
import Footer from '../components/Footer'
import AlasivunAlku from '../components/AlasivunAlku'
import ProductGridSection from '../components/shop/ProductGridSection'
import BrandSpotlight from '../components/shop/BrandSpotlight'
import { brandById } from '../data/brands'
import { productsByBrand } from '../data/brandProducts'
import { PARTNERS } from '../data/partners'
import { mergeExcept, shipsTo } from '../data/shipping'
import { byShippingBreadth, pickHighlights } from '../data/sortProducts'
import { useShippingCountry } from '../context/ShippingCountry'
import { useLang, stripLocale } from '../i18n/useLang'
import { SHOP_COPY } from '../locales/shopCopy'
import { BRAND_COPY } from '../locales/brandCopy'
import NotFound from './NotFound'

export default function Brand() {
  const lang = useLang()
  const { pathname } = useLocation()
  const { country } = useShippingCountry()
  const t = SHOP_COPY[lang].category
  const tb = BRAND_COPY[lang]

  const id = stripLocale(pathname).replace(/\/$/, '').replace('/brand/', '')
  const brand = brandById(id)
  if (!brand) return <NotFound />

  const all = productsByBrand(brand.id)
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
          eyebrow={tb.eyebrow}
          title={brand.name}
          description={<p>{tb.profile[brand.id]}</p>}
          meta={brand.founded ? tb.founded(brand.founded) : undefined}
        >
          <a
            href={brand.officialUrl}
            target="_blank"
            rel="noopener"
            className="ev-nappi ev-nappi--toinen"
          >
            {tb.officialSite(brand.name)}
            <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
        </AlasivunAlku>

        <div className="ev-sisus asa-osio">
          {visible.length > 0 && (
            <BrandSpotlight product={pickHighlights(visible, 1)[0]} lang={lang} />
          )}

          <h2 className="asa-h2 mb-3">{tb.productsH2(brand.name)}</h2>
          <p className="mb-6 text-[15.5px] text-[#334155]">{t.productCount(visible.length)}</p>
          <ProductGridSection
            products={visible}
            lang={lang}
            emptyMessage={t.emptyForCountry}
          />
        </div>
      </main>
      <Footer />
    </>
  )
}
