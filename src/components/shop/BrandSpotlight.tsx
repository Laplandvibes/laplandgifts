import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import BuyButton from './BuyButton'
import KampanjaNauha from '../../shared/ads/KampanjaNauha'
import ShippingBadge from './ShippingBadge'
import type { Product } from '../../data/types'
import { PARTNERS } from '../../data/partners'
import { mergeExcept } from '../../data/shipping'
import { useLocalePath, type Lang } from '../../i18n/useLang'
import { imgSrcSet } from '../../lib/img'
import { SHOP_COPY } from '../../locales/shopCopy'
import { THEME_COPY } from '../../locales/themeCopy'
import { productName, productDescription } from '../../locales/productCopy'
import Tuotenimi from './Tuotenimi'
import { naytolle } from '../../lib/nimiRivitys'
import { hintaNakyy } from '../../lib/saatavuus'

const SHOT_SIZES = '(min-width: 768px) 380px, 88vw'

export default function BrandSpotlight({
  product,
  lang,
}: {
  product: Product
  lang: Lang
}) {
  const to = useLocalePath()
  const t = SHOP_COPY[lang]
  const partner = PARTNERS[product.partnerId]
  const except = mergeExcept(partner.shipsExcept, product.shipsExcept)
  const name = productName(product, lang)
  const blurb = productDescription(product, lang).match(/^[^.。]+[.。]/)?.[0] ?? ''

  return (
    <section className="asa-kortti mb-12 overflow-hidden">
      <div className="grid gap-0 md:grid-cols-2">
        <div className="flex items-center justify-center border-b border-[#DCE7F5] bg-white p-6 md:border-r md:border-b-0 md:p-8">
          <picture>
            <source srcSet={imgSrcSet(product.image, 'avif')} sizes={SHOT_SIZES} type="image/avif" />
            <img
              src={`/images/${product.image}.webp`}
              srcSet={imgSrcSet(product.image, 'webp')}
              sizes={SHOT_SIZES}
              alt={name}
              width={640}
              height={640}
              loading="lazy"
              decoding="async"
              className="mx-auto aspect-square w-full max-w-sm object-contain"
            />
          </picture>
        </div>
        <div className="flex flex-col justify-center gap-4 p-6 md:p-9">
          <p className="text-[15px] font-bold text-[#BE185D]">
            {THEME_COPY[lang].eyebrow}
          </p>
          <Link
            to={to(`/product/${product.slug}`)}
            className="text-2xl font-bold leading-tight text-[#0F172A] transition-colors hover:text-[#DB2777] md:text-3xl"
          >
            <Tuotenimi nimi={name} lang={lang} />
          </Link>
          {blurb && <p className="text-[16px] leading-relaxed text-[#0F172A]">{naytolle(blurb)}</p>}
          <div className="flex flex-wrap items-center gap-3">
            {hintaNakyy(product) ? (
              <span className="text-2xl font-extrabold text-[#0F172A]">
                {t.product.priceFrom(product.priceFrom, product.currency)}
              </span>
            ) : null}
            <ShippingBadge zone={partner.shipsTo} lang={lang} exceptCount={except.length} />
          </div>
          <div>
            <BuyButton product={product} sid={`brand_${product.slug}`} lang={lang} />
          </div>
          <KampanjaNauha mainostaja={product.partnerId} lang={lang} />
          <Link
            to={to(`/product/${product.slug}`)}
            className="lv-tap inline-flex min-h-11 items-center gap-2 text-[15.5px] font-bold text-[#002F6C] underline decoration-[#9DB4D2] underline-offset-4 hover:text-[#DB2777] hover:decoration-[#DB2777]"
          >
            {t.product.viewProduct}
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}
