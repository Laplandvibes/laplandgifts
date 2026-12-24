import { Link } from 'react-router-dom'
import type { Category } from '../../data/categories'
import type { Lang } from '../../i18n/useLang'
import { useLocalePath } from '../../i18n/useLang'
import { imgSrcSet } from '../../lib/img'
import { SHOP_COPY } from '../../locales/shopCopy'

/** 2 palstaa puhelimella, 4 palstaa 640 px:stä ylöspäin: kahdeksan kategoriaa täyttää rivit joka leveydellä. */
const SIZES = '(min-width: 640px) 25vw, 46vw'

/**
 * Kategoriakortti etusivulla: kuva ylhäällä puhtaana ja nimi sen alla valkoisella (uusi ilme 23.12.2026, ei tekstiä kuvan päällä).
 * Kuvien tekijät ovat sivun lopun luettelossa (PageCredits).
 */
export default function CategoryCard({ category, lang, leve = false }: { category: Category; lang: Lang; leve?: boolean }) {
  const to = useLocalePath()
  return (
    <Link to={to(category.slug)} className="ev-kortti">
      <span className="ev-kortti-kuva">
        <picture>
          <source srcSet={imgSrcSet(category.image, 'avif')} sizes={SIZES} type="image/avif" />
          <img src={`/images/${category.image}.webp`} srcSet={imgSrcSet(category.image, 'webp')} sizes={SIZES} alt="" loading="lazy" decoding="async" width={800} height={533} />
        </picture>
      </span>
      <span className="ev-kortti-teksti">
        <h3>{SHOP_COPY[lang].category.names[category.id]}</h3>
        {leve && <p>{SHOP_COPY[lang].category.intro[category.id]}</p>}
      </span>
    </Link>
  )
}
