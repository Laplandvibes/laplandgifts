import { ArrowUpRight, Compass } from 'lucide-react'
import { useLang } from '../i18n/useLang'
import { COPY } from '../locales/copy'

/**
 * Contextual sibling links into the LaplandVibes network. These are editorial
 * cross-links (not affiliate CTAs), so they use rel="noopener" only — never the
 * sponsored/nofollow rel reserved for affiliate redirects.
 * Hrefs (in locales/copy.*.ts `related.items`) point at DEEP pages that deliver
 * each card's promise, NOT the sibling homepage (Vesa 2026-07-08). Verified live:
 * christmas→/santa-village/, visit→/itineraries/. laplandstore.fi stays on its
 * homepage (that IS the wider shop).
 */
function RelatedSites() {
  const t = COPY[useLang()].related
  return (
    <section id="related" className="py-14 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-8 md:mb-12">
          <div className="flex items-center justify-center gap-2 mb-3 lg:justify-start">
            <Compass className="w-5 h-5 text-[#BE185D]" />
            <span className="text-[#BE185D] font-medium uppercase tracking-widest text-sm">{t.kicker}</span>
          </div>
          <h2 className="font-heading text-3xl md:text-5xl leading-none tracking-wide text-gray mb-3 text-center lg:text-left">{t.h2}</h2>
          <p className="text-muted text-[15px] md:text-base leading-relaxed max-w-xl mx-auto w-fit lg:mx-0 lg:w-auto">{t.sub}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:max-lg:[&>*:last-child:nth-child(odd)]:col-span-2 sm:max-lg:[&>*:last-child:nth-child(odd)]:justify-self-center sm:max-lg:[&>*:last-child:nth-child(odd)]:w-[calc(50%_-_0.75rem)]">
          {t.items.map((item) => (
            <a
              key={item.href}
              href={item.href}
              target="_blank"
              rel="noopener"
              className="group flex flex-col p-7 rounded-2xl bg-card border border-line hover:border-gray/25 transition-colors"
            >
              <div className="flex items-start justify-between gap-3 mb-2">
                <h3 className="font-heading text-2xl tracking-wide text-gray group-hover:text-[#BE185D] transition-colors md:text-3xl">
                  {item.label}
                </h3>
                <ArrowUpRight className="w-5 h-5 text-gray/60 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
              <p className="text-gray/60 leading-relaxed">{item.blurb}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export default RelatedSites
