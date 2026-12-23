import { HAUN_KATEGORIAT } from '../data/lahjahaku'
import { useLang } from '../i18n/useLang'
import { SHOP_COPY } from '../locales/shopCopy'
import { OsionOtsikko, taustat } from './evOsat'
import CategoryCard from './shop/CategoryCard'

/**
 * Etusivun kategoriagrid. Kortit tulevat `categories.ts`:stä, joten uusi
 * kategoria ilmestyy etusivulle, naviin ja reitteihin yhdellä datarivillä.
 * Aiemmin tässä oli kolme kovakoodattua kuvaa ja copyn oma kolmen kohdan
 * lista, joka ei enää vastannut kaupan kategorioita. Myös otsikko
 * tulee siksi SHOP_COPYsta: ChromeCopyn "Three Ways to Gift Lapland" laskisi
 * väärin nyt kun kortteja on seitsemän.
 */
export default function ProductCategories() {
  const lang = useLang()
  const t = SHOP_COPY[lang].home
  return (
    <section id="categories" className="ev-osio scroll-mt-20" style={taustat('lumi', 'jaa')} aria-labelledby="lg-kategoriat">
      <div className="ev-sisus">
        <OsionOtsikko id="lg-kategoriat" otsikko={t.categoriesH2} johdanto={t.categoriesSub} />
        <ul className="ev-ruudukko lg-kategoriat">
          {/* Vain kategoriat, joissa on ostettavaa. Pariton määrä: ensimmäinen kortti vie kaksi ruutua, joten rivit täyttyvät. */}
          {HAUN_KATEGORIAT.map((c, i) => (
            <li key={c.id} className={`min-w-0${i === 0 && HAUN_KATEGORIAT.length % 2 === 1 ? ' ev-leve' : ''}`}>
              <CategoryCard category={c} lang={lang} leve={i === 0 && HAUN_KATEGORIAT.length % 2 === 1} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
