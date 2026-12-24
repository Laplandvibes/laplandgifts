import { ArrowUpRight, MapPin } from 'lucide-react'
import { gygFreshPrice, gygHref } from '../../shared/gyg/picks'
import type { GiftExperience } from '../../data/experiences'
import { AFFILIATE_REL } from '../../data/partners'
import type { Lang } from '../../i18n/useLang'
import { SHOP_COPY } from '../../locales/shopCopy'
import { experienceDuration, experienceName, experiencePlace } from '../../locales/experienceNames'

export default function ExperienceCard({ pick, lang }: { pick: GiftExperience; lang: Lang }) {
  const t = SHOP_COPY[lang].experience
  const duration = experienceDuration(pick, lang)
  const price = gygFreshPrice(pick)
  return (
    <article className="asa-kortti flex flex-col overflow-hidden">
      <div className="category-media relative overflow-hidden bg-[#DCE9F7]">
        <picture>
          <source
            type="image/avif"
            srcSet={`/images/${pick.image}-480.avif 480w, /images/${pick.image}-800.avif 800w`}
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          />
          <img
            src={`/images/${pick.image}-800.webp`}
            srcSet={`/images/${pick.image}-480.webp 480w, /images/${pick.image}-800.webp 800w`}
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            alt=""
            loading="lazy"
            decoding="async"
            width={800}
            height={533}
            className="h-full w-full object-cover"
          />
        </picture>
      </div>
      <div className="flex flex-1 flex-col gap-2.5 p-5">
        <span className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#334155]">
          <MapPin className="h-4 w-4 shrink-0 text-[#002F6C]" aria-hidden="true" />
          {experiencePlace(pick, lang)}
        </span>
        <h3 className="text-[19px] font-bold leading-snug text-[#0F172A]">
          {experienceName(pick, lang)}
        </h3>
        {price && (
          <p className="text-[16px] font-bold text-[#0F172A]">{t.priceNote(price)}</p>
        )}
        {duration && <p className="text-[15px] text-[#334155]">{t.duration(duration)}</p>}
        <a
          href={gygHref(pick, lang, `gifts_${pick.group}_${(pick.path.match(/t\d+$/) || ['exp'])[0]}`)}
          target="_blank"
          rel={AFFILIATE_REL}
          className="mt-auto inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#DB2777] px-5 py-3 text-[15.5px] font-bold text-white shadow-[0_14px_26px_-16px_rgba(190,24,93,0.85)] transition-[transform,background-color] duration-150 hover:-translate-y-[1px] hover:bg-[#BE185D]"
        >
          {t.viewOnGyg}
          <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </a>
      </div>
    </article>
  )
}
