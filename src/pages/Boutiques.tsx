import { useState } from 'react'
import { Link } from 'react-router-dom'
import ShopNav from '../components/ShopNav'
import Footer from '../components/Footer'
import AlasivunAlku from '../components/AlasivunAlku'
import BoutiqueCard from '../components/shop/BoutiqueCard'
import {
  LISTED_BOUTIQUES, boutiquesByTown, townsWithPages, townsWithoutPages,
} from '../data/boutiques'
import { SHOP_COPY } from '../locales/shopCopy'
import { useLang, useLocalePath } from '../i18n/useLang'

type Filter = 'all' | 'online' | 'physical'

export default function Boutiques() {
  const lang = useLang()
  const localePath = useLocalePath()
  const t = SHOP_COPY[lang].boutique
  const [filter, setFilter] = useState<Filter>('all')

  const visible = LISTED_BOUTIQUES.filter((b) =>
    filter === 'all' ? true : filter === 'online' ? b.hasOnlineStore : b.hasPhysicalStore,
  )

  const elsewhere = townsWithoutPages()

  return (
    <>
      <ShopNav />
      <main className="alasivu" id="main-content" tabIndex={-1}>
        <AlasivunAlku
          title={t.hubTitle}
          description={
            <>
              <p className="font-semibold text-[#002F6C]">{t.hubLead}</p>
              <p>{t.hubIntro}</p>
            </>
          }
          meta={t.count(LISTED_BOUTIQUES.length)}
        />

        <div className="ev-sisus asa-osio space-y-12">
          <div>
            <div className="asa-valilehdet" role="group" aria-label={t.hubTitle}>
              {(['all', 'online', 'physical'] as Filter[]).map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  aria-pressed={filter === f}
                >
                  {f === 'all' ? t.filterAll : f === 'online' ? t.filterOnline : t.filterPhysical}
                </button>
              ))}
            </div>

            <ul className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {visible.map((b) => (
                <li key={b.slug}><BoutiqueCard boutique={b} /></li>
              ))}
            </ul>
          </div>

          <section>
            <h2 className="asa-h2 mb-5">{t.townsH2}</h2>
            <ul className="flex flex-wrap gap-3">
              {townsWithPages().map((town) => (
                <li key={town}>
                  <Link
                    to={localePath(`/boutiques/${town}`)}
                    className="inline-flex min-h-12 items-baseline gap-2.5 rounded-full border border-[#9DB4D2] bg-white px-5 py-2.5 text-[#0F172A] shadow-[var(--ev-varjo)] transition-colors hover:border-[#002F6C] hover:bg-[#EAF2FB]"
                  >
                    <span className="font-bold text-[#002F6C]">{t.townNames[town]}</span>
                    <span className="text-[14.5px] text-[#334155]">
                      {t.count(boutiquesByTown(town).length)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

            {elsewhere.length > 0 && (
              <div className="mt-8">
                <h3 className="asa-h3 mb-3">{t.elsewhereH2}</h3>
                <ul className="flex flex-wrap gap-x-6 gap-y-2">
                  {elsewhere.flatMap((town) =>
                    boutiquesByTown(town).map((b) => (
                      <li key={b.slug}>
                        <Link
                          to={localePath(`/boutique/${b.slug}`)}
                          className="inline-flex min-h-11 items-baseline gap-2 font-semibold text-[#002F6C] underline decoration-[#9DB4D2] underline-offset-4 hover:text-[#DB2777] hover:decoration-[#DB2777]"
                        >
                          <span translate="no">{b.name}</span>
                          <span className="text-[14.5px] font-normal text-[#334155]">{t.townNames[town]}</span>
                        </Link>
                      </li>
                    )),
                  )}
                </ul>
              </div>
            )}
          </section>
        </div>
      </main>
      <Footer />
    </>
  )
}
