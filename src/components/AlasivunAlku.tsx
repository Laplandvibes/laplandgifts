import type { ReactNode } from 'react'
import { imgSrcSet } from '../lib/img'
import { useSeoH1 } from '../i18n/useSeoH1'

interface KuvaProps {
  /** Kuvan nimi ilman polkua ja päätettä, esim. "cat-design". */
  name: string
  focal?: string
  alt?: string
}

interface Props {
  backLink?: ReactNode
  eyebrow?: ReactNode
  title: ReactNode
  description?: ReactNode
  meta?: ReactNode
  image?: KuvaProps
  /** Oma kehystetty media kuvan paikalle (esim. Luxus-sivun kolmen kohtauksen kuva). */
  media?: ReactNode
  children?: ReactNode
}

/**
 * Alasivujen yhteinen yläosa (uusi ilme 24.12.2026, malli laplandwork.com).
 * Vaalea jäänsininen yläliuku, sama 1472 px säiliö kuin yläpalkissa, otsikko ja
 * johdanto vasemmassa reunassa. Kuvan päällä ei ole tekstiä eikä tummennusta.
 */
export default function AlasivunAlku({
  backLink,
  eyebrow,
  title,
  description,
  meta,
  image,
  media,
  children,
}: Props) {
  const hasMedia = Boolean(image || media)
  const seoTitle = useSeoH1(title)
  return (
    <header className={`asa${hasMedia ? ' asa--kuva' : ''}`}>
      <div className="asa-sisus">
        <div className="asa-teksti">
          {backLink && <div className="asa-takaisin">{backLink}</div>}
          {eyebrow && <p className="asa-yla">{eyebrow}</p>}
          <h1>{seoTitle}</h1>
          {description && <div className="asa-johdanto">{description}</div>}
          {meta && <div className="asa-meta">{meta}</div>}
          {children && <div className="asa-toiminnot">{children}</div>}
        </div>
        {media ? (
          <div className="asa-media">{media}</div>
        ) : image ? (
          <div className="asa-kuva">
            <picture>
              <source srcSet={imgSrcSet(image.name, 'avif')} sizes="(min-width: 1024px) 700px, 100vw" type="image/avif" />
              <img
                src={`/images/${image.name}.webp`}
                srcSet={imgSrcSet(image.name, 'webp')}
                sizes="(min-width: 1024px) 700px, 100vw"
                alt={image.alt ?? ''}
                width={1600}
                height={900}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                style={{ objectPosition: image.focal ?? 'center' }}
              />
            </picture>
          </div>
        ) : null}
      </div>
    </header>
  )
}
