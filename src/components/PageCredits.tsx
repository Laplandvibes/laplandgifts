import { PHOTO_CREDITS, CREDIT_WORDS } from '../data/photoCredits'
import { useLang } from '../i18n/useLang'
import { LAHJAHAKU_COPY } from '../locales/lahjahakuCopy'

/**
 * Sivun avoimen lisenssin valokuvien tekijätiedot ja lisenssilinkit yhdessä
 * avattavassa rivissä sivun lopussa (sääntö 121, CC BY / BY-SA §3(a) / §4(b)).
 */
export default function PageCredits({ images, className = '' }: { images: string[]; className?: string }) {
  const lang = useLang()
  const w = CREDIT_WORDS[lang] ?? CREDIT_WORDS.en
  const seen = new Set<string>()
  const groups: { author: string; license: string; licenseUrl: string; cropped: boolean; rows: { key: string; title: string; url: string }[] }[] = []
  for (const key of images) {
    const c = PHOTO_CREDITS[key]
    if (!c || seen.has(key)) continue
    seen.add(key)
    const g = groups.find((x) => x.author === c.author && x.license === c.license && x.cropped === !!c.cropped)
    const row = { key, title: c.title, url: c.sourceUrl }
    if (g) g.rows.push(row)
    else groups.push({ author: c.author, license: c.license, licenseUrl: c.licenseUrl, cropped: !!c.cropped, rows: [row] })
  }
  const tekoaly = images.includes('hero-lahjat')
  if (!groups.length && !tekoaly) return null
  const link = 'underline decoration-[#9DB4D2] underline-offset-2 hover:text-[#002F6C]'
  return (
    <div className={`ev-sisus py-6 ${className}`} data-photo-credits>
      <details className="lg-tekijat">
        <summary>{LAHJAHAKU_COPY[lang].credits}</summary>
        {tekoaly && <p className="mt-2">{LAHJAHAKU_COPY[lang].aiHero}</p>}
        <p className="mt-2">
          {groups.map((g, i) => (
            <span key={g.author + g.license + g.cropped}>
              {i > 0 && '; '}
              {g.rows.map((r, k) => (
                <span key={r.key}>
                  {k > 0 && ', '}
                  <a href={r.url} target="_blank" rel="noopener" translate="no" className={link}>
                    {r.title}
                  </a>
                </span>
              ))}
              : <span translate="no">{g.author}</span>,{' '}
              <a href={g.licenseUrl} target="_blank" rel="license noopener" className={`${link} whitespace-nowrap`}>
                {g.license}
              </a>
              {g.cropped && ` (${w.cropped})`}
            </span>
          ))}
        </p>
      </details>
    </div>
  )
}
