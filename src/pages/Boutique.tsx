import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight, ArrowRight } from 'lucide-react'
import ShopNav from '../components/ShopNav'
import Footer from '../components/Footer'
import AlasivunAlku from '../components/AlasivunAlku'
import { boutiqueBySlug, boutiqueOutboundUrl } from '../data/boutiques'
import { categoryById } from '../data/categories'
import { BOUTIQUE_COPY } from '../locales/boutiqueCopy'
import { SHOP_COPY } from '../locales/shopCopy'
import { useLang, useLocalePath } from '../i18n/useLang'
import NotFound from './NotFound'

export default function Boutique() {
  const lang = useLang()
  const localePath = useLocalePath()
  const { slug } = useParams<{ slug: string }>()
  const t = SHOP_COPY[lang].boutique
  const tc = SHOP_COPY[lang].category

  const boutique = slug ? boutiqueBySlug(slug) : undefined
  if (!boutique) return <NotFound />

  const c = BOUTIQUE_COPY[lang][boutique.slug]
  const category = categoryById(boutique.giftsCategory)

  return (
    <>
      <ShopNav />
      <main className="alasivu" id="main-content" tabIndex={-1}>
        <AlasivunAlku
          backLink={
            <Link
              to={localePath('/boutiques')}
              className="inline-flex min-h-11 items-center gap-2 text-[15.5px] font-bold text-[#002F6C] underline decoration-[#9DB4D2] underline-offset-4 hover:text-[#DB2777] hover:decoration-[#DB2777]"
            >
              <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
              {t.hubTitle}
            </Link>
          }
          eyebrow={
            <>
              {t.townNames[boutique.town]}
              {boutique.district ? `, ${boutique.district}` : ''}
            </>
          }
          title={<span translate="no">{boutique.name}</span>}
          description={<p>{c.description}</p>}
        >
          <div className="flex flex-wrap gap-2">
            {boutique.hasOnlineStore && (
              <span className="rounded-full bg-[#E4EDF8] px-3.5 py-1 text-[14.5px] font-semibold text-[#002F6C]">
                {t.onlineBadge}
              </span>
            )}
            {boutique.hasPhysicalStore && (
              <span className="rounded-full bg-white border border-[#9DB4D2] px-3.5 py-1 text-[14.5px] font-semibold text-[#0F172A]">
                {t.physicalBadge}
              </span>
            )}
            {boutique.samiAuthorized && (
              <span className="rounded-full bg-[#FCE7F3] px-3.5 py-1 text-[14.5px] font-semibold text-[#9D174D]">
                {t.duodjiAuthorized}
              </span>
            )}
          </div>
        </AlasivunAlku>

        <div className="ev-sisus asa-osio space-y-10">
          <div className="asa-kortti p-6 md:p-8">
            <div className="flex flex-wrap gap-2">
              {c.tags.map((tag) => (
                <span key={tag} className="rounded-full border border-[#DCE7F5] bg-[#F4F8FD] px-3.5 py-1 text-[14.5px] font-medium text-[#0F172A]">
                  {tag}
                </span>
              ))}
            </div>
            <div className="mt-6">
              <a
                href={boutiqueOutboundUrl(boutique)}
                target="_blank"
                rel="noopener"
                className="ev-nappi ev-nappi--teko"
              >
                {t.outboundCta}
                <ArrowUpRight className="h-5 w-5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          <section className="asa-kortti p-6 md:p-8">
            <h2 className="asa-h3 mb-2">{t.crossSellH2}</h2>
            <p className="max-w-3xl text-[16px] leading-relaxed text-[#334155]">{tc.intro[category.id]}</p>
            <div className="mt-5">
              <Link to={localePath(category.slug)} className="ev-nappi ev-nappi--toinen">
                {tc.names[category.id]}, {t.crossSellCta}
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  )
}
