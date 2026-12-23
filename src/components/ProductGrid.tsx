import { loppuViimeiseksi } from '../lib/saatavuus'
import { Link } from 'react-router-dom'
import { featuredProducts } from '../data/products'
import { PARTNERS } from '../data/partners'
import { mergeExcept, shipsTo } from '../data/shipping'
import { byShippingBreadth } from '../data/sortProducts'
import { useShippingCountry } from '../context/ShippingCountry'
import { useLang, useLocalePath } from '../i18n/useLang'
import { SHOP_COPY } from '../locales/shopCopy'
import { Nuoli, OsionOtsikko, taustat } from './evOsat'
import ProductCard from './shop/ProductCard'
import { productName } from '../locales/productCopy'

/**
 * Etusivun tuotenostot. Kortit ovat katalogin oikeita tuotteita ja vievät
 * tuotesivulle, jolta ostetaan kumppanin kaupasta.
 *
 * 🔴 Vanha versio listasi kaksitoista keksittyä tuotenimeä, joilla oli
 * "Price TBD" ja "Notify me" -nappi, ja lähetti samat nimet ItemList-JSON-LD:nä
 * hakukoneelle. Kauppa on auki, joten sekä kortit että rakenteinen data tulevat
 * nyt products.ts:stä.
 *
 * 🔴 Kahdeksan nostoa, ei kuusi. Osio siirtyi 1.8. sivun kärkeen heti heron
 * alle, ja kärjessä oleva ruudukko on koko kaupan näyteikkuna: kuudesta
 * tuotteesta jäi neljän palstan työpöytäruudukkoon vajaa rivi (4 + 2).
 * Kahdeksan jakautuu tasan sekä kahteen että neljään palstaan.
 *
 * 🔴 Nostot noudattavat samaa toimitussääntöä kuin kategoriasivu (Vesa
 * 12.8.: "edelleen etusivulla lukee vain suomeen"). Neljästätoista
 * featured-tuotteesta viisi lähtee vain Suomeen, ja katalogin järjestys
 * nosti juuri ne kolme ensimmäiseksi. Etusivun ruudukko on koko kaupan
 * näyteikkuna, ja sen lukija on useimmiten matkalla pois maasta.
 *
 * Rajaus tehdään ENNEN kahdeksan poimintaa, ei sen jälkeen: jälkikäteen
 * suodattaminen jättäisi vajaan rivin.
 */
export default function ProductGrid() {
  const lang = useLang()
  const to = useLocalePath()
  const t = SHOP_COPY[lang].home
  const s = SHOP_COPY[lang]
  const { country } = useShippingCountry()
  const all = featuredProducts(Number.MAX_SAFE_INTEGER)
  const ehdokkaat = (
    country
      ? all.filter((p) => {
          const partner = PARTNERS[p.partnerId]
          return shipsTo(partner.shipsTo, country, mergeExcept(partner.shipsExcept, p.shipsExcept))
        })
      : byShippingBreadth(all)
  )
  // Loppunut kaupasta (lib/saatavuus) pois nostosta, kun saatavilla olevia on tarpeeksi: kahdeksan nostetaan viidestätoista.
  const products = loppuViimeiseksi(ehdokkaat).slice(0, 8)
  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: t.featuredH2,
    numberOfItems: products.length,
    itemListElement: products.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: productName(p, lang),
      // Loppukauttaviiva kuten kanoninen ja sivukartta: kauttaviivaton tuoteosoite ohjautuu 308 (mitattu 13.11.2026,
      // lv-ops scripts/audit_jsonld_osoitteet.mjs).
      url: `https://laplandgifts.com${to(`/product/${p.slug}`)}`.replace(/\/?$/, '/'),
    })),
  }
  return (
    <section id="products" className="ev-osio scroll-mt-20" style={taustat('jaa', 'lumi')} aria-labelledby="lg-nostot">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }} />
      <div className="ev-sisus">
        <OsionOtsikko id="lg-nostot" otsikko={t.featuredH2} johdanto={t.featuredSub}>
          <Link to={to('/design')} className="ev-linkki min-h-11">{s.nav.allProducts} <Nuoli /></Link>
        </OsionOtsikko>
        {/* Kaksi palstaa myös kapealla, ks. ProductGridSection. Sama porrastus
            kuin kategoriasivun ruudukossa ja kortin `sizes`-attribuutissa:
            2 / 3 (768 px) / 4 (1280 px). */}
        {/* Tabletilla (768–1279) kolme palstaa: 8 korttia jättäisi viimeiselle riville tyhjän paikan, joten näkyvissä 6
            (Vesa 7.11.2026 tabletilla). Puhelimessa 4 = 2 × 2 (SAANNOT 53, loput linkistä) ja xl:stä 8 = 2 × 4. */}
        <div className="lg-tuotteet grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 xl:grid-cols-4 max-sm:[&>*:nth-child(n+5)]:hidden md:max-xl:[&>*:nth-child(n+7)]:hidden">
          {products.map((p) => (
            <ProductCard key={p.slug} product={p} lang={lang} />
          ))}
        </div>
      </div>
    </section>
  )
}
