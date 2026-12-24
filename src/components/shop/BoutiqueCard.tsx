import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import type { Boutique } from '../../data/boutiques'
import { BOUTIQUE_COPY } from '../../locales/boutiqueCopy'
import { SHOP_COPY } from '../../locales/shopCopy'
import { useLang, useLocalePath } from '../../i18n/useLang'

export default function BoutiqueCard({ boutique }: { boutique: Boutique }) {
  const lang = useLang()
  const localePath = useLocalePath()
  const t = SHOP_COPY[lang].boutique
  const c = BOUTIQUE_COPY[lang][boutique.slug]

  return (
    <Link
      to={localePath(`/boutique/${boutique.slug}`)}
      className="asa-kortti group flex h-full flex-col gap-2.5 p-5 transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-[2px] hover:border-[#7F9CBF] hover:shadow-[var(--ev-varjo-iso)] sm:p-6"
    >
      <div className="flex flex-wrap gap-1.5">
        {boutique.hasOnlineStore && (
          <span className="rounded-full bg-[#E4EDF8] px-3 py-0.5 text-[14px] font-semibold text-[#002F6C]">
            {t.onlineBadge}
          </span>
        )}
        {boutique.hasPhysicalStore && (
          <span className="rounded-full bg-[#F1F5F9] px-3 py-0.5 text-[14px] font-semibold text-[#0F172A]">
            {t.physicalBadge}
          </span>
        )}
      </div>

      <span className="text-[14px] font-semibold text-[#334155]">
        {t.townNames[boutique.town]}
        {boutique.district ? `, ${boutique.district}` : ''}
      </span>

      <h3 className="text-[20px] font-bold leading-snug text-[#0F172A] transition-colors group-hover:text-[#002F6C]" translate="no">
        {boutique.name}
      </h3>

      <p className="grow text-[15.5px] leading-relaxed text-[#0F172A]">{c.description}</p>

      <div className="mt-1 flex flex-wrap items-center justify-between gap-2 pt-1">
        <div className="flex flex-wrap gap-1.5">
          {c.tags.map((tag) => (
            <span key={tag} className="rounded-full border border-[#DCE7F5] bg-[#F4F8FD] px-2.5 py-0.5 text-[14px] text-[#334155]">
              {tag}
            </span>
          ))}
        </div>
        <ArrowRight className="h-5 w-5 shrink-0 text-[#DB2777] transition-transform group-hover:translate-x-1" aria-hidden="true" />
      </div>
    </Link>
  )
}
