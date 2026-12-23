import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import ProductCard from './ProductCard'
import type { Product } from '../../data/types'
import type { ThemeId } from '../../data/themes'
import { pickHighlights } from '../../data/sortProducts'
import { useLocalePath, type Lang } from '../../i18n/useLang'
import { THEME_COPY } from '../../locales/themeCopy'
import { sidoYhdysmerkki } from '../../lib/nimiRivitys'

/**
 * Kategoriasivun kärkeen nostettu teemapoiminta.
 *
 * 🔴 Miksi (Vesa 12.8.: "eikö se olisi paljon coolimpi jos aina olisi
 * poiminnat — muumiaiheiset — ja niiden alla cta osiot → katso kaikki
 * muumiaiheiset tuotteet"): kategoriasivu alkoi ensimmäisellä alaryhmällä,
 * ja käsityösivulla se tarkoitti saippuaa. Poiminta antaa sivulle kärjen ja
 * kertoo heti, mitä sivulta voi valita, ilman että pitää rullata otsikoiden
 * läpi.
 *
 * Neljä korttia, ei enempää: rivi on neljä korttia leveä, ja toinen rivi
 * poimintoja tekisi nostosta uuden kategoriasivun.
 */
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
  // 🔴 Kaksi järjestysehtoa. Laajimmin toimittavat ensin, koska nosto on
  // sivun ensimmäinen asia eikä siinä pidä olla vain Suomeen lähtevää
  // tavaraa. Sen jälkeen kallein ensin: katalogin oma järjestys nosti
  // käsityösivun kärkeen yhdeksän euron saunasaippuan (Vesa 12.8.: "miksi
  // ekana tulee saippuaa?"). Hinta ei ole laatumittari, mutta se on paras
  // saatavilla oleva vihje siitä, mikä tuote kantaa osaston ilmeen —
  // saunahattu ja vihta kertovat suomalaisesta saunasta enemmän kuin
  // saippuatuubi.
  const picks = pickHighlights(items, 4)

  return (
    <section className="mb-12">
      <p className="mb-1 font-body text-[13px] uppercase tracking-[0.18em] text-muted text-center lg:text-left">{tt.eyebrow}</p>
      <h2 className="mb-5 font-heading text-3xl tracking-wide text-gray text-center lg:text-left">{name}</h2>
      <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
        {picks.map((p) => (
          <ProductCard key={p.slug} product={p} lang={lang} />
        ))}
      </div>
      <Link
        to={to(`/theme/${themeId}`)}
        className="mx-auto mt-5 flex w-fit items-center gap-2 rounded-full border border-line bg-card px-5 py-2.5 font-body text-sm text-gray transition-colors hover:border-pink hover:text-pink lg:mx-0"
      >
        {sidoYhdysmerkki(tt.seeAll[themeId])}
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </section>
  )
}
