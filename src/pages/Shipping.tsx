import ShopNav from '../components/ShopNav'
import Footer from '../components/Footer'
import AlasivunAlku from '../components/AlasivunAlku'
import { PARTNERS } from '../data/partners'
import { PRODUCTS } from '../data/products'
import { countryNames } from '../data/countryNames'
import { useLang } from '../i18n/useLang'
import { lukupaiva } from '../lib/lukupaiva'
import { SHOP_COPY } from '../locales/shopCopy'

export default function Shipping() {
  const lang = useLang()
  const t = SHOP_COPY[lang]
  const sellingPartnerIds = new Set(PRODUCTS.map((p) => p.partnerId))
  const rows = Object.values(PARTNERS)
    .filter((p) => sellingPartnerIds.has(p.id))
    .sort((a, b) => a.name.localeCompare(b.name))
  const zoneLabel = (z: string) =>
    z === 'worldwide'
      ? t.shipping.zoneShort.worldwide
      : z === 'eu'
        ? t.shipping.zoneShort.eu
        : t.shipping.zoneShort.fi

  return (
    <>
      <ShopNav />
      <main className="alasivu" id="main-content" tabIndex={-1}>
        <AlasivunAlku
          title={t.shipping.title}
          description={<p>{t.product.checkoutNote}</p>}
        />

        <div className="ev-sisus asa-osio space-y-12">
          <div className="asa-taulukko-kehys">
            <table className="asa-taulukko">
              <thead>
                <tr>
                  <th scope="col">{t.shipping.table.shop}</th>
                  <th scope="col">{t.shipping.table.area}</th>
                  <th scope="col">{t.shipping.table.checked}</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((p) => (
                  <tr key={p.id}>
                    <th scope="row">{p.name}</th>
                    <td>
                      <span className="font-semibold text-[#0F172A]">
                        {p.shipsExcept?.length
                          ? t.shipping.exceptShort(zoneLabel(p.shipsTo), p.shipsExcept.length)
                          : zoneLabel(p.shipsTo)}
                      </span>
                      {p.shipsExcept?.length ? (
                        <span className="mt-1 block text-[14.5px] text-[#334155]">
                          {t.shipping.exceptNote(countryNames(p.shipsExcept, lang))}
                        </span>
                      ) : null}
                    </td>
                    <td className="text-[14.5px] text-[#334155] sm:whitespace-nowrap">{lukupaiva(p.verifiedAt, lang)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <section>
            <h2 className="asa-h2 mb-3">{t.shipping.foodRules.title}</h2>
            <p className="mb-6 max-w-3xl text-[16px] text-[#334155]">{t.shipping.foodRules.intro}</p>
            <dl className="asa-kortti divide-y divide-[#DCE7F5] overflow-hidden">
              {t.shipping.foodRules.rows.map((r) => (
                <div key={r.area} className="grid gap-1 px-5 py-4 sm:grid-cols-[14rem_1fr] sm:gap-6 sm:px-6">
                  <dt className="font-bold text-[#002F6C]">{r.area}</dt>
                  <dd className="text-[16px] leading-relaxed text-[#0F172A]">{r.rule}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </main>
      <Footer />
    </>
  )
}
