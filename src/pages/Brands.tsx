import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import ShopNav from '../components/ShopNav'
import Footer from '../components/Footer'
import AlasivunAlku from '../components/AlasivunAlku'
import { brandsWithProducts } from '../data/brandProducts'
import { useLang, useLocalePath } from '../i18n/useLang'
import { BRAND_COPY } from '../locales/brandCopy'

export default function Brands() {
  const lang = useLang()
  const to = useLocalePath()
  const tb = BRAND_COPY[lang]
  const rows = brandsWithProducts()

  return (
    <>
      <ShopNav />
      <main className="alasivu" id="main-content" tabIndex={-1}>
        <AlasivunAlku
          title={tb.indexH1}
          description={<p>{tb.indexIntro}</p>}
        />

        <div className="ev-sisus asa-osio">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {rows.map(({ brand, count }) => {
              const profile = tb.profile[brand.id]
              const first = profile.match(/^[^.。]+[.。]/)?.[0] ?? profile
              return (
                <Link
                  key={brand.id}
                  to={to(`/brand/${brand.id}`)}
                  className="asa-kortti group flex flex-col gap-3 p-6 transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-[2px] hover:border-[#7F9CBF] hover:shadow-[var(--ev-varjo-iso)]"
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <h2 className="text-[21px] font-bold leading-snug text-[#0F172A] transition-colors group-hover:text-[#002F6C]">
                      {brand.name}
                    </h2>
                    {brand.founded && (
                      <span className="shrink-0 rounded-full bg-[#E4EDF8] px-2.5 py-0.5 text-[14px] font-semibold text-[#002F6C]">
                        {brand.founded}
                      </span>
                    )}
                  </div>
                  <p className="grow text-[15.5px] leading-relaxed text-[#0F172A]">{first}</p>
                  <span className="inline-flex items-center gap-2 text-[15px] font-bold text-[#DB2777]">
                    {tb.indexCount(count)}
                    <ArrowRight
                      className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              )
            })}
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
