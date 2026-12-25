import { imgSrcSet } from '../lib/img'
import type { Lang } from '../i18n/useLang'
import AlasivunAlku from './AlasivunAlku'

const SCENES = ['exp-aurora-photo', 'prod-glass-igloo-night-levi', 'prod-gold-panning-day-inari'] as const

interface Props {
  eyebrow: string
  title: string
  lead: string
  captions: [string, string, string]
  lang: Lang
}

export default function LuxuryHero({ eyebrow, title, lead, captions }: Props) {
  return (
    <AlasivunAlku
      eyebrow={eyebrow}
      title={title}
      description={<p>{lead}</p>}
      media={
        <div className="lux-kehys">
          <div className="lux-lava">
            {SCENES.map((img, i) => (
              <picture key={img} className="lux-scene absolute inset-0" style={{ animationDelay: `${i * 7}s` }} aria-hidden="true">
                <source srcSet={imgSrcSet(img, 'avif')} sizes="(min-width: 1024px) 700px, 100vw" type="image/avif" />
                <img
                  src={`/images/${img}.webp`}
                  srcSet={imgSrcSet(img, 'webp')}
                  sizes="(min-width: 1024px) 700px, 100vw"
                  alt=""
                  width={1200}
                  height={800}
                  loading={i === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                  className="lux-scene-img h-full w-full object-cover"
                  style={{ animationDelay: `${i * 7}s` }}
                />
              </picture>
            ))}
          </div>
          <div className="lux-kuvateksti-rivi" aria-live="off">
            {captions.map((c, i) => (
              <span key={i} className="lux-caption" style={{ animationDelay: `${i * 7}s` }}>
                {c}
              </span>
            ))}
          </div>
        </div>
      }
    />
  )
}
