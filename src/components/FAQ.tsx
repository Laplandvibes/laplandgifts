import { Plus } from 'lucide-react'
import { useLang, type Lang } from '../i18n/useLang'
import { onJoulukausi } from '../lib/joulukausi'
import { sisterHref } from '../lib/sisterHref'
import { COPY } from '../locales/copy'
import { SHOP_COPY } from '../locales/shopCopy'
import { Nuoli, OsionOtsikko, taustat } from './evOsat'

/**
 * Source of truth for the FAQ Q&A pairs per locale. Consumed both by the
 * visible <FAQ> section below and by StructuredData.tsx, which emits the
 * matching FAQPage JSON-LD so the rich snippet and the rendered copy never
 * drift apart.
 *
 * 🔴 Pohja tulee ChromeCopysta, mutta yksittäinen vastaus voidaan korvata
 * SHOP_COPYn `faqAnswerFixes`illa. Kaksi vastausta oli vanhentunut: toinen
 * lupasi hankintakäytännön saamelaiskäsitöille joita emme myy, toinen kertoi
 * kaupan "avautuvan pian" vaikka se on auki. Korvaus tehdään täällä eikä
 * kutsupaikoissa, jotta näkyvä teksti ja FAQPage-JSON-LD eivät pääse eri
 * mieltä. Ks. `faqAnswerFixes` shopCopy.ts:ssä.
 *
 * 🔴 Funktio, ei vakio: aiemmin taulukko rakennettiin kerran moduulin
 * latautuessa `Object.keys(COPY)`:sta, ja COPY täyttyy laiskasti kieli
 * kerrallaan. Snapshot näki siis vain sattumalta ladatut kielet.
 */
/** Joululahjojen tilausaika (viimeinen kysymys) näkyy vain 1.11.–23.12., myös JSON-LD:ssä. */
const JOULUKYSYMYS = 5

export function faqItemsFor(lang: Lang, nyt?: Date): Array<{ q: string; a: string }> {
  const kaikki = (COPY[lang] ?? COPY.en).faq.items
  const base = onJoulukausi(nyt) ? kaikki : kaikki.filter((_, i) => i !== JOULUKYSYMYS)
  const fixes = SHOP_COPY[lang].faqAnswerFixes
  return base.map((item, i) => {
    const fixed = fixes[i]
    return fixed ? { ...item, a: fixed } : item
  })
}

// Per-question links to the on-page sections (and sister site) that back each
// answer (Vesa 2026-07-07: FAQ answers must point to our own supporting
// content). Labels reuse existing translated copy — no new translation keys.
type FaqLink = { href: string; label: (c: (typeof COPY)[Lang]) => string; external?: boolean }
const FAQ_LINKS: FaqLink[][] = [
  // 1 authentic souvenirs → product categories + craft guide
  [
    { href: '#categories', label: (c) => c.nav.categories },
    { href: '#guides', label: (c) => c.nav.guides },
  ],
  // 2 Sámi duodji ethics → our promises (authorized sellers) + craft guide
  [
    { href: '#shipping', label: (c) => c.nav.promises },
    { href: '#guides', label: (c) => c.nav.guides },
  ],
  // 3 international shipping → promises + products
  [
    { href: '#shipping', label: (c) => c.nav.promises },
    { href: '#products', label: (c) => c.nav.products },
  ],
  // 4 what to bring home from Rovaniemi → categories + gift guide
  [
    { href: '#categories', label: (c) => c.nav.categories },
    { href: '#gift-guide', label: (c) => c.giftGuide.h2 },
  ],
  // 5 reindeer/antler customs → categories + promises
  [
    { href: '#categories', label: (c) => c.nav.categories },
    { href: '#shipping', label: (c) => c.nav.promises },
  ],
  // 6 Christmas order timing → gift guide + sister site
  [
    { href: '#gift-guide', label: (c) => c.giftGuide.h2 },
    { href: 'https://laplandchristmas.com', label: () => 'LaplandChristmas', external: true },
  ],
]

function FAQ() {
  const lang = useLang()
  const t = COPY[lang].faq
  const c = COPY[lang]
  const items = faqItemsFor(lang)
  return (
    <section id="faq" className="ev-osio scroll-mt-20" style={taustat('jaa', 'lumi')} aria-labelledby="lg-ukk">
      <div className="ev-sisus">
        <OsionOtsikko id="lg-ukk" otsikko={t.h2} johdanto={t.sub} />
        <div className="lg-kysymykset">
          {items.map((item, index) => (
            <details key={item.q}>
              <summary>
                <h3>{item.q}</h3>
                <Plus aria-hidden="true" />
              </summary>
              <div className="lg-vastaus">
                <p>{item.a}</p>
                {(FAQ_LINKS[index] ?? []).length > 0 && (
                  <div className="lg-vastaus-linkit">
                    {FAQ_LINKS[index].map((l) => (
                      <a key={l.href} href={sisterHref(l.href, lang)} {...(l.external ? { rel: 'noopener' } : {})} className="ev-linkki">{l.label(c)} <Nuoli /></a>
                    ))}
                  </div>
                )}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FAQ
