import { useLang } from '../i18n/useLang'
import { COPY } from '../locales/copy'
import { sisterHref } from '../lib/sisterHref'
import { OsionOtsikko, taustat } from './evOsat'

/**
 * Contextual sibling links into the LaplandVibes network. These are editorial
 * cross-links (not affiliate CTAs), so they use rel="noopener" only — never the
 * sponsored/nofollow rel reserved for affiliate redirects.
 * Hrefs (in locales/copy.*.ts `related.items`) point at DEEP pages that deliver
 * each card's promise, NOT the sibling homepage (Vesa 2026-07-08). Verified live:
 * christmas→/santa-village/, visit→/itineraries/. laplandstore.fi stays on its
 * homepage (that IS the wider shop).
 */
/** Kuva sisarsivuston aiheesta. Tekijät ovat sivun lopun luettelossa (Home.tsx HOME_PHOTOS). */
const KUVAT: Record<string, string> = {
  'laplandchristmas.com': 'exp-santavillage',
  'laplandstore.fi': 'store-kuksa',
  'laplandvisit.com': 'exp-korouoma',
}

function RelatedSites() {
  const lang = useLang()
  const t = COPY[lang].related
  return (
    <section id="related" className="ev-osio" style={taustat('lumi', 'lumi')} aria-labelledby="lg-verkosto">
      <div className="ev-sisus">
        <OsionOtsikko id="lg-verkosto" otsikko={t.h2} johdanto={t.sub} />
        <ul className="lg-verkosto">
          {t.items.map((item) => (
            <li key={item.href} className="min-w-0">
              <a href={sisterHref(item.href, lang)} target="_blank" rel="noopener" className="ev-kortti">
                <span className="ev-kortti-kuva"><img src={`/images/${KUVAT[new URL(item.href).hostname] ?? 'cat-gear'}.webp`} alt="" width={800} height={533} loading="lazy" decoding="async" /></span>
                <span className="ev-kortti-teksti">
                  <h3>{item.label}</h3>
                  <p>{item.blurb}</p>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default RelatedSites
