import { kavijalle } from '../data/sortProducts'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { CATEGORIES, categoryById } from '../data/categories'
import { countryName } from '../data/countryNames'
import { HAUN_KATEGORIAT, HINTARAJAT, lahjahaku } from '../data/lahjahaku'
import { VALITTAVAT_MAAT } from '../data/shipping'
import type { CategoryId } from '../data/types'
import { useShippingCountry } from '../context/ShippingCountry'
import { useLang, useLocalePath } from '../i18n/useLang'
import { hintaNakyy } from '../lib/saatavuus'
import { imgSrcSet } from '../lib/img'
import { LAHJAHAKU_COPY } from '../locales/lahjahakuCopy'
import Tuotenimi from './shop/Tuotenimi'
import { productName } from '../locales/productCopy'
import { SHOP_COPY } from '../locales/shopCopy'

const SIZES = '(min-width: 1024px) 50vw, 100vw'
const SEARCH_KEY = 'laplandgifts_hero_search'

function readSavedSearch(): { category: CategoryId; max: number } {
  try {
    const raw = sessionStorage.getItem(SEARCH_KEY)
    if (!raw) return { category: 'design', max: 0 }
    const parsed = JSON.parse(raw) as { category?: string; max?: number }
    const validCat = HAUN_KATEGORIAT.some((k) => k.id === parsed.category)
      ? (parsed.category as CategoryId)
      : 'design'
    const validMax = (HINTARAJAT as readonly number[]).includes(Number(parsed.max))
      ? Number(parsed.max)
      : 0
    return { category: validCat, max: validMax }
  } catch {
    return { category: 'design', max: 0 }
  }
}

export default function Hero() {
  const lang = useLang()
  const to = useLocalePath()
  const s = SHOP_COPY[lang]
  const c = LAHJAHAKU_COPY[lang]
  const { country, setCountry } = useShippingCountry()
  const [category, setCategory] = useState<CategoryId>(() => readSavedSearch().category)
  const [max, setMax] = useState<number>(() => readSavedSearch().max)
  const [kuvat, setKuvat] = useState<string[]>(() => {
    const saved = readSavedSearch().category
    return saved === 'design' ? ['hero-lahjat'] : ['hero-lahjat', categoryById(saved).image]
  })
  const [kuva, setKuva] = useState<string>(() => {
    const saved = readSavedSearch().category
    return saved === 'design' ? 'hero-lahjat' : categoryById(saved).image
  })

  // Sääntö 135: valinnat säilyvät tulossivulle ja selaimen takaisin-napilla.
  useEffect(() => {
    try {
      sessionStorage.setItem(SEARCH_KEY, JSON.stringify({ category, max }))
    } catch { /* privaattiselain */ }
  }, [category, max])

  const valitse = (id: CategoryId) => {
    const uusi = categoryById(id).image
    setCategory(id)
    setKuvat((k) => (k.includes(uusi) ? k : [...k, uusi]))
    setKuva(uusi)
  }

  const osumat = lahjahaku({ category, max, country })
  const euro = (n: number, desimaalit = 0) =>
    new Intl.NumberFormat(lang, { style: 'currency', currency: 'EUR', minimumFractionDigits: desimaalit, maximumFractionDigits: desimaalit }).format(n)
  const hintoja = lahjahaku({ category, max: 0, country: '' }).some((p) => hintaNakyy(p))
  const slug = categoryById(category).slug

  // Sääntö 135: nolla osumaa ohjaa lähimpään tulokseen, ei tyhjään tai koko listaan.
  const lahin = (() => {
    if (osumat.length > 0) return null
    if (max > 0) {
      const ilmanHintarajaa = lahjahaku({ category, max: 0, country })
      if (ilmanHintarajaa.length > 0) {
        return { href: to(slug), teksti: c.cta(ilmanHintarajaa.length), esimerkit: ilmanHintarajaa.slice(0, 3) }
      }
    }
    for (const k of HAUN_KATEGORIAT) {
      if (k.id === category) continue
      const muut = lahjahaku({ category: k.id, max, country })
      if (muut.length > 0) {
        return {
          href: `${to(k.slug)}${max ? `?max=${max}` : ''}`,
          teksti: `${s.category.names[k.id]} (${muut.length})`,
          esimerkit: muut.slice(0, 3),
        }
      }
    }
    for (const k of HAUN_KATEGORIAT) {
      const muut = lahjahaku({ category: k.id, max: 0, country })
      if (muut.length > 0) {
        return { href: to(k.slug), teksti: `${s.category.names[k.id]} (${muut.length})`, esimerkit: muut.slice(0, 3) }
      }
    }
    return { href: to(slug), teksti: s.category.names[category], esimerkit: [] }
  })()

  const nappi =
    osumat.length === 0
      ? { href: lahin!.href, teksti: lahin!.teksti }
      : osumat.length === 1
        ? { href: to(`/product/${osumat[0].slug}`), teksti: c.openOne }
        : { href: `${to(slug)}${max ? `?max=${max}` : ''}`, teksti: c.cta(osumat.length) }

  // Esimerkeissä vain kävijän maahan lähtevät. Jos niitä ei ole, haun omat osumat, jotka kertovat toimitusalueen tuotesivulla.
  const sopivat = kavijalle(osumat, lang, country)
  const esimerkit = osumat.length > 0 ? (sopivat.length > 0 ? sopivat : osumat).slice(0, 3) : (lahin?.esimerkit ?? [])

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
            {s.home.heroTitle}{lang === 'ja' || lang === 'zh-CN' ? '' : ' '}<span>{s.home.heroTitleAccent}</span>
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
                {VALITTAVAT_MAAT.map((koodi) => ({ koodi, nimi: countryName(koodi, lang) }))
                  .sort((a, b) => a.nimi.localeCompare(b.nimi, lang))
                  .map(({ koodi, nimi }) => (
                    <option key={koodi} value={koodi}>{nimi}</option>
                  ))}
              </select>
            </label>
          </div>
          <Link to={nappi.href} className="ev-nappi ev-nappi--teko lg-hakunappi">
            {nappi.teksti} <ArrowRight className="ev-nuoli" aria-hidden="true" />
          </Link>
          {osumat.length === 0 && <p className="lg-tyhja">{c.empty}</p>}
          {esimerkit.length > 0 && (
            <ul className="lg-osumat">
              {esimerkit.map((p) => (
                <li key={p.slug}>
                  <Link to={to(`/product/${p.slug}`)}>
                    <img src={`/images/${p.image}.webp`} srcSet={imgSrcSet(p.image, 'webp')} sizes="(min-width: 640px) 150px, 30vw" alt="" width={320} height={320} loading="lazy" decoding="async" />
                    <span className="lg-osuma-nimi"><Tuotenimi nimi={productName(p, lang)} lang={lang} /></span>
                    {hintaNakyy(p) && <span className="lg-osuma-hinta">{euro(p.priceFrom, Number.isInteger(p.priceFrom) ? 0 : 2)}</span>}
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
