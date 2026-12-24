import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import ProductCard from './ProductCard'
import type { Product } from '../../data/types'
import type { ThemeId } from '../../data/themes'
import { pickHighlights } from '../../data/sortProducts'
import { useLocalePath, type Lang } from '../../i18n/useLang'
import { THEME_COPY } from '../../locales/themeCopy'
import { naytolle } from '../../lib/nimiRivitys'

export default function ThemePicks({
  themeId,
  items,
  lang,
}: {
  themeId: ThemeId
  items: Product[]
  lang: Lang
}) {
  const to = useLocalePath()
  const tt = THEME_COPY[lang]
  const name = tt.name[themeId]
  const picks = pickHighlights(items, 4)

  return (
    <section className="mb-12">
      <p className="mb-1 text-[15px] font-bold text-[#BE185D]">{tt.eyebrow}</p>
      <h2 className="asa-h2 mb-6">{name}</h2>
      <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        {picks.map((p) => (
          <ProductCard key={p.slug} product={p} lang={lang} />
        ))}
      </div>
      <div className="mt-6">
        <Link to={to(`/theme/${themeId}`)} className="ev-nappi ev-nappi--toinen">
          {naytolle(tt.seeAll[themeId])}
          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </Link>
      </div>
    </section>
  )
}
