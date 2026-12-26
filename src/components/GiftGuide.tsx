import { useState } from 'react'
import { Link } from 'react-router-dom'
import { productsForOccasion } from '../data/occasions'
import { kavijalle } from '../data/sortProducts'
import { useShippingCountry } from '../context/ShippingCountry'
import { useLang, useLocalePath } from '../i18n/useLang'
import type { Lang } from '../i18n/useLang'
import { COPY } from '../locales/copy'
import { SHOP_COPY } from '../locales/shopCopy'
import { productName } from '../locales/productCopy'
import { imgSrcSet } from '../lib/img'
import { hintaNakyy } from '../lib/saatavuus'
import Tuotenimi from './shop/Tuotenimi'
import { Nuoli, OsionOtsikko, taustat } from './evOsat'

/**
 * Etusivun lahjaopas — lukijalle joka ei tiedä mitä ostaa. FUNKTIO: tilaisuus →
 * neljä oikeaa tuotetta kuvalla ja hinnalla → tuotesivu. Kaksi klikkausta.
 *
 * 🔴 Vesa 5.9.2026 (mobiilikuva): "mikä tää lahjaoppaat osio nyt on? et ole
 * optimoinut ollenkaan mitään." Edellinen versio listasi tuotenimet
 * pillereinä ilman kuvaa ja hintaa — nimi ilman kuvaa ei myy mitään — ja
 * jokaisella tilaisuudella oli täytekappale ("Mikä olisi joulun hengen
 * mukaisempi kuin lahja Joulupukin kotimaasta"), joka ei kertonut lukijalle
 * yhtään mitään päätöksen kannalta.
 *
 * Nyt: tilaisuus + FAKTARIVI datasta (montako ehdotusta, hintahaarukka) +
 * vaakarivi pienoiskortteja (kuva, nimi, hinta). Kuvat ja hinnat tulevat
 * katalogista, eivät copysta, joten rivi on aina totta. Tilaisuuden kuvaus
 * copy-tiedostoissa jää käyttämättä — se oli täytettä.
 */
/** Hintahaarukka tilaisuuden korteista. Vesa 5.9.: "mitä noi 4 ehdotusta on" —
 *  lukumäärä oli itsestäänselvyys kun kortit ovat siinä, joten rivillä on vain
 *  hinnat, jotka lukija ei näe kortteja katsomatta. */
const PRICES: Record<Lang, (min: string, max: string) => string> = {
  fi: (a, b) => `Hinnat ${a}–${b}`,
  en: (a, b) => `Prices €${a}–${b.replace(/^€\s*/, '')}`,
  sv: (a, b) => `Priser ${a}–${b}`,
  de: (a, b) => `Preise ${a}–${b}`,
  fr: (a, b) => `Prix ${a}–${b}`,
  it: (a, b) => `Prezzi ${a}–${b}`,
  es: (a, b) => `Precios ${a}–${b}`,
  'pt-BR': (a, b) => `Preços € ${a}–${b.replace(/^€\s*/, '')}`,
  nl: (a, b) => `Prijzen € ${a}–${b.replace(/^€\s*/, '')}`,
  ja: (a, b) => `価格 €${a}–${b.replace(/^€\s*/, '')}`,
  'zh-CN': (a, b) => `价格 €${a}–${b.replace(/^€\s*/, '')}`,
  ko: (a, b) => `가격 €${a}–${b.replace(/^€\s*/, '')}`,
}

/** Sentit näkyvät, kun hinta ei ole tasaluku (sama sääntö kuin shopCopy.ts:n fmt, 15.11.2026). */
function money(n: number, currency: string, lang: Lang) {
  const d = Number.isInteger(n) ? 0 : 2
  return new Intl.NumberFormat(lang === 'pt-BR' ? 'pt-BR' : lang, {
    style: 'currency', currency, minimumFractionDigits: d, maximumFractionDigits: d,
  }).format(n)
}

/** Tilaisuuksien järjestys: joulu ensin marraskuun alusta jouluun, muuten syntymäpäivä, häät, yrityslahjat ja joulu viimeisenä.
 *  Numero on tilaisuuden paikka copyssa ja occasions.ts:ssä, joten tekstit ja tuotteet pysyvät samassa parissa. */
function jarjestys(nyt = new Date()): number[] {
  const joulu = nyt.getMonth() === 10 || (nyt.getMonth() === 11 && nyt.getDate() < 26)
  return joulu ? [0, 1, 2, 3] : [2, 1, 3, 0]
}

function GiftGuide() {
  const lang = useLang()
  const { country } = useShippingCountry()
  const to = useLocalePath()
  // Puhelimella yksi tilaisuus on auki ja muut avautuvat napauttamalla (SAANNOT 53). Tuotteet ovat sivulla koko ajan.
  const [auki, setAuki] = useState(() => jarjestys()[0])
  const t = COPY[lang].giftGuide
  const s = SHOP_COPY[lang]
  const prices = PRICES[lang] ?? PRICES.en
  return (
    <section id="gift-guide" className="ev-osio scroll-mt-20" style={taustat('lumi', 'jaa')} aria-labelledby="lg-lahjaopas">
      <div className="ev-sisus">
        <OsionOtsikko id="lg-lahjaopas" otsikko={t.h2} johdanto={t.sub}>
          <Link to={to('/gift-guides')} className="ev-nappi">{s.nav.guides} <Nuoli /></Link>
        </OsionOtsikko>
        <ol className="lg-tilaisuudet">
          {jarjestys().map((i) => {
            const occasion = t.occasions[i]
            if (!occasion) return null
            /* Etusivulla neljä ensimmäistä ehdotusta, sivulla kaikki kuusi. */
            const picks = kavijalle(productsForOccasion(i), lang, country).slice(0, 4)
            if (picks.length === 0) return null
            // Haarukka ja korttien hinnat vain tuoreista hinnoista saatavilla olevilta (lib/hinnanTuoreus, lib/saatavuus).
            const priceList = picks.filter((p) => hintaNakyy(p)).map((p) => p.priceFrom)
            const cur = picks[0].currency
            return (
              <li key={occasion.name} className="ev-paneeli lg-tilaisuus" data-auki={auki === i ? '' : undefined}>
                <div className="lg-tilaisuus-alku">
                  <h3>{occasion.name}</h3>
                  {/* "6–140 €", ei "6 €–140 €": haarukka kattaa kaikki tuotteet, ala alas ja yläraja ylös kokonaiseen euroon. */}
                  {priceList.length > 0 && (
                    <p className="lg-tilaisuus-hinnat">
                      {prices(String(Math.floor(Math.min(...priceList))), money(Math.ceil(Math.max(...priceList)), cur, lang))}
                    </p>
                  )}
                  <button type="button" className="lg-tilaisuus-nuoli" aria-expanded={auki === i} aria-label={occasion.name} onClick={() => setAuki(auki === i ? -1 : i)}>
                    <svg viewBox="0 0 24 24" width={22} height={22} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
                  </button>
                </div>
                <ul className="lg-osumat">
                  {picks.map((p) => (
                    <li key={p.slug} className="min-w-0">
                      <Link to={to(`/product/${p.slug}`)}>
                        <img src={`/images/${p.image}.webp`} srcSet={imgSrcSet(p.image, 'webp')} sizes="(min-width: 768px) 20vw, 42vw" alt="" loading="lazy" decoding="async" width={640} height={640} />
                        <span className="lg-osuma-nimi"><Tuotenimi nimi={productName(p, lang)} lang={lang} /></span>
                        {hintaNakyy(p) && <span className="lg-osuma-hinta">{money(p.priceFrom, p.currency, lang)}</span>}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

export default GiftGuide
