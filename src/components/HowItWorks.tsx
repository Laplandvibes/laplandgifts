import { useLang } from '../i18n/useLang'
import { SHOP_COPY } from '../locales/shopCopy'
import { imgSrcSet } from '../lib/img'
import { OsionOtsikko, taustat } from './evOsat'

/**
 * "Näin ostaminen etenee" + "Mitä LaplandGifts tekee" yhtenä lohkona.
 *
 * Kuvana metsäkuvioisiin papereihin käärittyjä lahjapaketteja (Hero 24.12.2026: joki ei liittynyt ostamiseen). Lohko on yksi, koska molemmat vastaavat samaan epäilyyn: voiko täältä
 * ostaa ja kuka vastaa paketista. Vaalea pohja 23.12.2026 (sääntö 50), tekstit ennallaan 12 kielellä (SHOP_COPY).
 *
 * Lupausosan id säilyy (`#shipping`): FAQ:n vastaukset linkittävät tänne.
 */
export default function HowItWorks() {
  const c = SHOP_COPY[useLang()].home
  const v = c.valueProp
  const p = c.promises
  return (
    <section className="ev-osio lg-osto" style={taustat('jaa', 'lumi')} aria-labelledby="how-it-works-h2">
      <div className="ev-sisus">
        <div className="ev-paneeli ev-jako">
          <div className="ev-jako-kuva">
            <img src="/images/hero-shop.webp" srcSet={imgSrcSet('hero-shop', 'webp')} sizes="(min-width: 1024px) 50vw, 100vw" alt="" width={2560} height={1709} loading="lazy" decoding="async" />
          </div>
          <div className="ev-jako-teksti">
            <h2 id="how-it-works-h2" className="ev-h2">{v.h2}</h2>
            <p>{v.sub}</p>
            <ol className="lg-askeleet">
              {v.steps.map((s, i) => (
                <li key={s.title}>
                  <span aria-hidden="true">{i + 1}</span>
                  <div>
                    <h3>{s.title}</h3>
                    <p>{s.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
        <div id="shipping" className="lg-lupausotsikko scroll-mt-24">
          <OsionOtsikko otsikko={p.h2} johdanto={p.sub} />
          <ul className="lg-lupaukset">
            {p.items.map((item) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
