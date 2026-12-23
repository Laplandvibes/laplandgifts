import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { CATEGORIES, categoryById } from '../data/categories'
import { countryName } from '../data/countryNames'
import { HAUN_KATEGORIAT, HINTARAJAT, lahjahaku } from '../data/lahjahaku'
import { VALITTAVAT_MAAT } from '../data/shipping'
import type { CategoryId } from '../data/types'
import { useShippingCountry } from '../context/ShippingCountry'
import { useLang, useLocalePath } from '../i18n/useLang'
import { hintaNakyy, onLoppu } from '../lib/saatavuus'
import { imgSrcSet } from '../lib/img'
import { LAHJAHAKU_COPY } from '../locales/lahjahakuCopy'
import { productName } from '../locales/productCopy'
import { SHOP_COPY } from '../locales/shopCopy'

/**
 * Etusivun yläosa (uusi ilme 23.12.2026). Kävijä valitsee lahjan lajin, hinnan ja maan ja näkee heti, montako lahjaa sinne
 * toimitetaan, ja kolme niistä kuvineen. Nappi vie samaan rajaukseen kategoriasivulla (?max=), joten luku ja sivu täsmäävät.
 * Valkoinen levy on kuvan vieressä, ei kuvan päällä. Kuva vaihtuu lajin mukaan, muut kuvat haetaan vasta silloin.
 * Otsikko on hakusana (SEO-asiantuntija 23.12.2026: pidä sanasta sanaan kaikilla 12 kielellä).
 *
 * Aloituskuva hero-lahjat on tekoälyllä tehty asetelma (Vesa 7.11.2026: "sekin käy"), ei tuote eikä paikka. Se on sivun
 * LCP-elementti, ja index.html esilataa saman srcSetin samalla sizes-arvolla.
 */
const SIZES = '(min-width: 1024px) 50vw, 100vw'

export default function Hero() {
  const lang = useLang()
  const to = useLocalePath()
  const s = SHOP_COPY[lang]
  const c = LAHJAHAKU_COPY[lang]
  const { country, setCountry } = useShippingCountry()
  const [category, setCategory] = useState<CategoryId>('design')
  const [max, setMax] = useState(0)
  const [kuvat, setKuvat] = useState<string[]>(['hero-lahjat'])
  const [kuva, setKuva] = useState('hero-lahjat')

  const valitse = (id: CategoryId) => {
    const uusi = categoryById(id).image
    setCategory(id)
    setKuvat((k) => (k.includes(uusi) ? k : [...k, uusi]))
    setKuva(uusi)
  }

  const osumat = lahjahaku({ category, max, country })
  const euro = (n: number, desimaalit = 0) =>
    new Intl.NumberFormat(lang, { style: 'currency', currency: 'EUR', minimumFractionDigits: desimaalit, maximumFractionDigits: desimaalit }).format(n)
  // Hintarajaa ei tarjota, jos yhtään tuoretta hintaa ei ole: silloin mikään raja ei osuisi.
  const hintoja = lahjahaku({ category, max: 0, country: '' }).some((p) => hintaNakyy(p))
  const slug = categoryById(category).slug
  const nappi =
    osumat.length === 0
      ? { href: to(slug), teksti: s.category.names[category] }
      : osumat.length === 1
        ? { href: to(`/product/${osumat[0].slug}`), teksti: c.openOne }
        : { href: `${to(slug)}${max ? `?max=${max}` : ''}`, teksti: c.cta(osumat.length) }

  return (
    <section className="lg-hero">
      <div className="lg-hero-kuva">
        {kuvat.map((k) => (
          <picture key={k} className={k === kuva ? 'lg-paalla' : undefined}>
            <source srcSet={imgSrcSet(k, 'avif')} sizes={SIZES} type="image/avif" />
            <img
              src={`/images/${k}.webp`}
              srcSet={imgSrcSet(k, 'webp')}
              sizes={SIZES}
              alt=""
              width={1600}
              height={1067}
              loading="eager"
              fetchPriority={k === 'hero-lahjat' ? 'high' : 'auto'}
              decoding="async"
              style={{ objectPosition: k === 'hero-lahjat' ? '55% 60%' : (CATEGORIES.find((x) => x.image === k)?.focal ?? 'center') }}
            />
          </picture>
        ))}
      </div>
      <div className="ev-sisus lg-hero-sisus">
        <div className="lg-levy">
          <h1>
            {s.home.heroTitle} <span>{s.home.heroTitleAccent}</span>
          </h1>
          <div className="lg-haku">
            <label className="lg-kentta lg-kentta--koko">
              {c.kind}
              <select value={category} onChange={(e) => valitse(e.target.value as CategoryId)}>
                {HAUN_KATEGORIAT.map((k) => (
                  <option key={k.id} value={k.id}>{s.category.names[k.id]}</option>
                ))}
              </select>
            </label>
            {hintoja && (
              <label className="lg-kentta">
                {c.price}
                <select value={max} onChange={(e) => setMax(Number(e.target.value))}>
                  <option value={0}>{c.anyPrice}</option>
                  {HINTARAJAT.map((r) => (
                    <option key={r} value={r}>{c.upTo(euro(r))}</option>
                  ))}
                </select>
              </label>
            )}
            <label className={hintoja ? 'lg-kentta' : 'lg-kentta lg-kentta--koko'}>
              {c.country}
              <select value={country} onChange={(e) => setCountry(e.target.value)}>
                <option value="">{s.shipping.selectorAll}</option>
                {VALITTAVAT_MAAT.map((m): [string, string] => [m, maanNimi(m, lang)])
                  .sort((a, b) => a[1].localeCompare(b[1], lang))
                  .map(([m, nimi]) => (
                    <option key={m} value={m}>{nimi}</option>
                  ))}
              </select>
            </label>
          </div>
          <p className={osumat.length ? 'sr-only' : 'lg-tyhja'} aria-live="polite">
            {osumat.length ? s.category.productCount(osumat.length) : c.empty}
          </p>
          <Link to={nappi.href} className="ev-nappi ev-nappi--teko lg-hakunappi">
            {nappi.teksti}
            <ArrowRight className="ev-nuoli" aria-hidden="true" />
          </Link>
          {osumat.length > 0 && (
            <ul className="lg-osumat">
              {osumat.slice(0, 3).map((p) => (
                <li key={p.slug}>
                  <Link to={to(`/product/${p.slug}`)}>
                    <img src={`/images/${p.image}.webp`} srcSet={imgSrcSet(p.image, 'webp')} sizes="(min-width: 640px) 150px, 30vw" alt="" width={320} height={320} loading="lazy" decoding="async" className={onLoppu(p) ? 'opacity-50 grayscale' : undefined} />
                    <span className="lg-osuma-nimi">{productName(p, lang)}</span>
                    {onLoppu(p) ? <span className="lg-osuma-hinta">{s.product.outOfStock}</span> : hintaNakyy(p) && <span className="lg-osuma-hinta">{euro(p.priceFrom, Number.isInteger(p.priceFrom) ? 0 : 2)}</span>}
                  </Link>
                </li>
              ))}
            </ul>
          )}
          <p className="lg-levy-johdanto">{s.home.heroLead}</p>
        </div>
      </div>
    </section>
  )
}

/** Maan nimi sivun kielellä. Haku piirretään vain selaimessa, joten Intl käy; varalla kaupan oma suomi–englanti-taulukko. */
function maanNimi(koodi: string, lang: string): string {
  try {
    return new Intl.DisplayNames([lang], { type: 'region' }).of(koodi) ?? countryName(koodi, lang)
  } catch {
    return countryName(koodi, lang)
  }
}
