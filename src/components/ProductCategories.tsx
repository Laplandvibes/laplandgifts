import { CATEGORIES } from '../data/categories'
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
          {CATEGORIES.map((c) => (
            <li key={c.id} className="min-w-0">
              <CategoryCard category={c} lang={lang} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
