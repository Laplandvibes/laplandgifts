import { Link } from 'react-router-dom'
import { useLang, useLocalePath } from '../../i18n/useLang'
import { kaupanKieli, kauppaNakyy } from '../../oma/asetukset'
import { OMA } from '../../oma/polut'
import { OMAT_TEKSTIT } from '../../oma/tekstit'
import { OMAT } from '../../oma/tuotteet'
import { Nuoli, OsionOtsikko, taustat } from '../evOsat'
import OmaKortti from './OmaKortti'
import '../../oma.css'

/** Etusivun nosto heti haun alla. Näkyy vain kielillä, joille oman kaupan tekstit on kirjoitettu (fi ja en). */
export default function OmaNosto() {
  const lang = useLang()
  const to = useLocalePath()
  if (!kauppaNakyy() || (lang !== 'fi' && lang !== 'en')) return null
  const kieli = kaupanKieli(lang)
  const t = OMAT_TEKSTIT[kieli]
  return (
    <section className="ev-osio oma oma-nosto" style={taustat('jaa', 'jaa')} aria-labelledby="oma-nosto">
      <div className="ev-sisus">
        <OsionOtsikko id="oma-nosto" otsikko={t.nosto.otsikko} johdanto={t.nosto.johdanto}>
          <Link to={to(OMA)} className="ev-linkki min-h-11">{t.nosto.kaikki} <Nuoli /></Link>
        </OsionOtsikko>
        <div className="oma-nelikko">
          {OMAT.slice(0, 4).map((x) => <OmaKortti key={x.slug} tuote={x} kieli={kieli} />)}
        </div>
      </div>
    </section>
  )
}
