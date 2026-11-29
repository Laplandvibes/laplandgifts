import { Link } from 'react-router-dom'
import type { Category } from '../../data/categories'
import type { Lang } from '../../i18n/useLang'
import { useLocalePath } from '../../i18n/useLang'
import { imgSrcSet } from '../../lib/img'
import { SHOP_COPY } from '../../locales/shopCopy'
import PhotoMark from '../PhotoMark'

/** 1 palsta < 640 px, 2 palstaa 640–1023 px, 3 palstaa 1024 px:stä ylöspäin. */
const CATEGORY_SIZES = '(min-width: 1024px) 420px, 46vw'
/** Puolikas tietokonerivi (pair): 1,5 kertaa tavallinen kortti. */
const PAIR_SIZES = '(min-width: 1024px) 630px, 46vw'

/**
 * Kategoriakortti etusivun gridiin.
 *
 * Kuvasäiliöllä on kiinteä kuvasuhde (`.category-media` = 3/2) ja hiekkainen
 * taustaväri, joten grid pitää ryhtinsä myös silloin kun kuvatiedostoa ei vielä
 * ole: kortti näyttää tyhjältä pinnalta eikä romahda nimen korkuiseksi riviksi.
 * Otsikko istuu kuvan päällä omassa tummennuksessaan, joten se on luettava
 * riippumatta siitä latautuiko kuva.
 */
export default function CategoryCard({
  category,
  lang,
  wide = false,
  pair = false,
}: {
  category: Category
  lang: Lang
  /** Viimeinen kortti koko rivin levyisenä (rivin jakojäännös 1). */
  wide?: boolean
  /** Kaksi viimeistä puoliksi tietokoneella (rivin jakojäännös 2). */
  pair?: boolean
}) {
  const to = useLocalePath()
  const t = SHOP_COPY[lang].category
  const name = t.names[category.id]
  return (
    <Link
      to={to(category.slug)}
      className={`group relative block overflow-hidden rounded-2xl border border-line bg-card ${wide ? "col-span-2 lg:col-span-6" : pair ? "lg:col-span-3" : "lg:col-span-2"}`}
    >
      {/* srcSet + sizes: kortin kuvapaikka on 356 CSS-pikseliä mobiilissa,
          mutta ilman vaihtoehtoja selain latasi 1200 pikselin tiedoston (91 kt
          yhdestä kuvasta). 480 ja 800 pikselin versiot tulevat
          scripts/build-image-variants.mjs:stä. */}
      <div className={`category-media overflow-hidden bg-sand-deep ${wide ? "category-media--wide" : pair ? "category-media--pair" : ""}`}>
        <picture>
          <source srcSet={imgSrcSet(category.image, 'avif')} sizes={pair ? PAIR_SIZES : CATEGORY_SIZES} type="image/avif" />
          <img
            src={`/images/${category.image}.webp`}
            srcSet={imgSrcSet(category.image, 'webp')}
            sizes={pair ? PAIR_SIZES : CATEGORY_SIZES}
            alt=""
            loading="lazy"
            decoding="async"
            width={800}
            height={533}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </picture>
        {/* Source line top right: the title sits bottom left, and the card is a link (text only, links in the page credit line). */}
        <PhotoMark image={category.image} pos="top" />
      </div>
      {/* 🔴 Yksi pysahdys ei riittanyt: otsikko istui gradientin haipyvalla puolella
          ja jai 2,45-3,26:1:een (raja 4,5:1). Kolmas pysahdys pitaa musteen alla
          olevan alueen tummana ilman etta koko kuva tummenee. */}
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-night/95 via-night/72 to-transparent p-3 pt-10 md:p-5 md:pt-14">
        <h3 className="font-heading text-lg leading-tight tracking-wide text-white sm:text-2xl md:text-3xl">{name}</h3>
      </div>
    </Link>
  )
}
