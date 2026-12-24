import { Link, Navigate, useParams } from 'react-router-dom'
import { SeoH1Text } from '../i18n/useSeoH1'
import { ArrowLeft } from 'lucide-react'
import ShopNav from '../components/ShopNav'
import Footer from '../components/Footer'
import Tuotenimi from '../components/shop/Tuotenimi'
import BuyButton from '../components/shop/BuyButton'
import KampanjaNauha from '../shared/ads/KampanjaNauha'
import ShippingBadge from '../components/shop/ShippingBadge'
import ProductCard from '../components/shop/ProductCard'
import { LOPPUNEET, productBySlug, productsByCategory } from '../data/products'
import { byShippingBreadth } from '../data/sortProducts'
import { brandByName } from '../data/brands'
import { PARTNERS } from '../data/partners'
import { mergeExcept } from '../data/shipping'
import { TAX_NOTE } from '../locales/complianceCopy'
import { countryNames } from '../data/countryNames'
import { categoryById } from '../data/categories'
import { useLang, useLocalePath } from '../i18n/useLang'
import { imgSrcSet } from '../lib/img'
import { lukupaiva } from '../lib/lukupaiva'
import { SHOP_COPY } from '../locales/shopCopy'
import NotFound from './NotFound'
import { productName, productDescription, specValue, sisaltoLuettelo, specLabel } from '../locales/productCopy'
import { naytolle } from '../lib/nimiRivitys'
import { hintaNakyy } from '../lib/saatavuus'
import { subgroupOf } from '../data/subgroups'

const PRODUCT_SIZES = '(min-width: 1024px) 540px, 92vw'

const PAKURI_GUIDE_SLUGS = new Set([
  'kaapa-mushrooms-pakuri-powder',
  'foodin-chaga-tincture',
  'kaavi-chaga-chunks',
  'rj-puhdistamo-chaga-extract',
  'foodin-six-mushroom-blend',
])

export default function Product() {
  const lang = useLang()
  const to = useLocalePath()
  const { slug } = useParams<{ slug: string }>()
  const t = SHOP_COPY[lang]

  const product = slug ? productBySlug(slug) : undefined
  const loppunut = product ? undefined : LOPPUNEET.find((p) => p.slug === slug)
  if (loppunut) return <Navigate to={to(categoryById(loppunut.category).slug) + '#' + subgroupOf(loppunut.slug)} replace />
  if (!product) return <NotFound />

  const partner = PARTNERS[product.partnerId]
  const category = categoryById(product.category)
  const pick = (v: { en: string; fi: string }) => (lang === 'fi' ? v.fi : v.en)
  const supplierLang = lang === 'fi' || lang === 'en' ? undefined : 'en'
  const name = productName(product, lang)
  const description = productDescription(product, lang)
  const details = product.details
  const except = mergeExcept(partner.shipsExcept, product.shipsExcept)
  const brandProfile = brandByName(product.brand)
  const muut = productsByCategory(product.category).filter((p) => p.slug !== product.slug)
  const related = byShippingBreadth(muut).slice(0, 4)

  const tuotetiedot = details ? (
    <section className="asa-kortti mt-4 p-5 sm:p-6">
      <h2 className="asa-h3 mb-4">{t.product.detailsH2}</h2>
      <dl className="text-[15.5px]">
        {details.specs.map((spec, i) => (
          <div
            key={`${spec.key}-${i}`}
            className="flex flex-col gap-1 border-b border-[#DCE7F5] py-3 last:border-0 sm:flex-row sm:gap-4"
          >
            <dt className="font-bold text-[#002F6C] sm:w-44 sm:shrink-0">
              {spec.key === 'other' && spec.label
                ? (specLabel(product, i, lang) ?? pick(spec.label))
                : t.product.specLabels[
                    spec.key as keyof typeof t.product.specLabels
                  ]}
            </dt>
            <dd className="min-w-0 break-words text-[#0F172A]">
              {sisaltoLuettelo(product, i, lang) ? (
                <ul className="asa-pallo-lista">
                  {sisaltoLuettelo(product, i, lang)!.map((x) => (
                    <li key={x} className="first-letter:uppercase">{naytolle(x)}</li>
                  ))}
                </ul>
              ) : (
                naytolle(specValue(product, i, lang))
              )}
            </dd>
          </div>
        ))}
      </dl>

      {details.ingredients && (
        <div className="mt-5 border-t border-[#DCE7F5] pt-5">
          <h3 className="text-[16px] font-bold text-[#0F172A]">{t.product.ingredientsH3}</h3>
          <p className="mt-1.5 break-words text-[15px] leading-relaxed text-[#0F172A]" lang={supplierLang}>
            {naytolle(pick(details.ingredients))}
          </p>
        </div>
      )}

      {details.allergens && (
        <div className="asa-vinkki mt-5 p-4">
          <h3 className="text-[15.5px] font-bold text-[#7A4B00]">{t.product.allergensH3}</h3>
          <p className="mt-1 break-words text-[15px] text-[#33260A]" lang={supplierLang}>
            {naytolle(pick(details.allergens))}
          </p>
        </div>
      )}

      <p className="mt-4 text-[14px] text-[#334155]">
        {t.product.detailsSource(partner.name, lukupaiva(details.fetchedAt, lang))}
      </p>
    </section>
  ) : null

  return (
    <>
      <ShopNav />
      <main className="alasivu" id="main-content" tabIndex={-1}>
        <div className="ev-sisus py-7 md:py-10">
          <Link
            to={to(category.slug)}
            className="mb-6 inline-flex min-h-11 items-center gap-2 text-[15.5px] font-bold text-[#002F6C] underline decoration-[#9DB4D2] underline-offset-4 hover:text-[#DB2777] hover:decoration-[#DB2777]"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="sr-only">{t.product.backToCategory}: </span>
            {t.category.names[product.category]}
          </Link>

          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-start lg:gap-12">
            <div>
              <div className="product-media asa-kortti overflow-hidden p-5 sm:p-7">
                <picture>
                  <source srcSet={imgSrcSet(product.image, 'avif')} sizes={PRODUCT_SIZES} type="image/avif" />
                  <img
                    src={`/images/${product.image}.webp`}
                    srcSet={imgSrcSet(product.image, 'webp')}
                    sizes={PRODUCT_SIZES}
                    alt={name}
                    width={800}
                    height={800}
                    fetchPriority="high"
                    className="h-full w-full object-contain"
                  />
                </picture>
              </div>
              <p className="mt-3 text-[14px] text-[#334155]">
                {product.imageIsPartner
                  ? t.product.imageCredit(partner.name)
                  : t.product.illustrativeImage}
              </p>
            </div>

            <div className="flex min-w-0 flex-col gap-4">
              {brandProfile ? (
                <Link
                  to={to(`/brand/${brandProfile.id}`)}
                  className="w-fit text-[15px] font-bold text-[#BE185D] underline-offset-4 hover:underline"
                >
                  {product.brand}
                </Link>
              ) : (
                <span className="text-[15px] font-bold text-[#BE185D]">
                  {product.brand}
                </span>
              )}

              <h1 className="text-[clamp(26px,3vw,40px)] font-bold leading-[1.1] tracking-[-0.025em] text-[#0F172A]">
                <SeoH1Text fallback={<Tuotenimi nimi={name} lang={lang} />} />
              </h1>

              <p className="text-[17px] leading-relaxed text-[#0F172A]">{naytolle(description)}</p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                {hintaNakyy(product) ? (
                  <span className="text-[30px] font-extrabold leading-none text-[#0F172A]">
                    {t.product.priceFrom(product.priceFrom, product.currency)}
                  </span>
                ) : null}
                <ShippingBadge zone={partner.shipsTo} lang={lang} exceptCount={except.length} />
              </div>

              {except.length > 0 && (
                <p className="asa-vinkki p-3.5 text-[15px]">
                  {t.shipping.exceptNote(countryNames(except, lang))}
                </p>
              )}

              <div className="space-y-1 text-[14.5px] text-[#334155]">
                {hintaNakyy(product) && (
                  <p>{t.product.priceNote(lukupaiva(product.priceCheckedAt, lang), partner.name)}</p>
                )}
                <p>{TAX_NOTE[lang]}</p>
              </div>

              <div className="pt-1">
                <BuyButton product={product} sid={`p_${product.slug}`} lang={lang} />
              </div>

              <KampanjaNauha mainostaja={product.partnerId} lang={lang} />
              <p className="text-[15px] text-[#334155]">{t.product.checkoutNote}</p>

              {PAKURI_GUIDE_SLUGS.has(product.slug) && (
                <p className="rounded-2xl border border-[#9DB4D2] bg-white p-4 text-[15.5px] text-[#0F172A]">
                  {lang === 'fi'
                    ? 'Onko pakuri sinulle uusi tuttavuus? Lue mitä pakuri on, miten muodot eroavat ja mitä tutkimus sanoo: '
                    : 'New to chaga? Read what pakuri is, how the forms differ and what research says in our '}
                  <Link
                    to={to('/pakuri')}
                    className="font-bold text-[#002F6C] underline decoration-[#9DB4D2] underline-offset-3 hover:text-[#DB2777]"
                  >
                    {lang === 'fi' ? 'Pakuri-opas' : 'Chaga guide'}
                  </Link>
                  .
                </p>
              )}

              {tuotetiedot}
            </div>
          </div>

          {related.length > 0 && (
            <section className="mt-14 border-t border-[#DCE7F5] pt-10">
              <h2 className="asa-h2 mb-6">{t.product.related}</h2>
              <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
                {related.map((p) => (
                  <ProductCard key={p.slug} product={p} lang={lang} />
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
      <Footer />
    </>
  )
}
