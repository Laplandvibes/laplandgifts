import { useLang } from '../i18n/useLang'
import { PRODUCTS } from '../data/products'
import { subgroupLabel, subgroupOf } from '../data/subgroups'
import { byShippingBreadth, kavijalle } from '../data/sortProducts'
import { useShippingCountry } from '../context/ShippingCountry'
import { FINLAND_FAN_COPY } from '../locales/finlandFanCopy'
import { OsionOtsikko, Tuotelista, taustat } from './evOsat'
import ProductGridSection from './shop/ProductGridSection'

/** Hyllyn tuotteet etusivulle: vaatesivun finlandtheme-hylly kokonaan. */
export const FINLAND_FAN_SLUGS = PRODUCTS.filter((p) => subgroupOf(p.slug) === 'finlandtheme').map((p) => p.slug)

/**
 * Suomi-fanituotteet etusivulla (Vesa 7.11.2026: "suomi fanituotteet osiohan
 * kannattaisi olla heti etusivulla, nostaa aina tunteita?"). Hylly oli
 * vaatesivun viimeisenä, viidennen brändihyllyn alla, eli sen näki vain se joka
 * rullasi vaatteet loppuun. Vaalea pohja 23.12.2026: vaalealla sivulla ei ole puhelimella isoa tummaa osiota (sääntö 50).
 *
 * Järjestys toimituslaajuuden mukaan kuten muillakin tuotepinnoilla.
 */
export default function FinlandFans() {
  const lang = useLang()
  const { country } = useShippingCountry()
  const items = byShippingBreadth(kavijalle(PRODUCTS.filter((p) => FINLAND_FAN_SLUGS.includes(p.slug)), lang, country))
  if (!items.length) return null
  return (
    <section className="ev-osio" style={taustat('jaa', 'lumi')} aria-labelledby="finland-fans-h2">
      <div className="ev-sisus">
        <OsionOtsikko id="finland-fans-h2" otsikko={subgroupLabel('finlandtheme', lang)} johdanto={FINLAND_FAN_COPY[lang].lead} />
        {/* Tabletilla 6 korttia kolmessa palstassa (8 jättäisi viimeiselle riville tyhjän paikan), ks. ProductGrid. */}
        <Tuotelista className="md:max-xl:[&_.grid>*:nth-child(n+7)]:hidden">
          <ProductGridSection products={items} lang={lang} emptyMessage="" />
        </Tuotelista>
      </div>
    </section>
  )
}
