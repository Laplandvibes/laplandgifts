import { Link } from 'react-router-dom'
import { useLang, useLocalePath } from '../../i18n/useLang'
import { ASETUKSET, kaupanKieli, kauppaNakyy } from '../../oma/asetukset'
import { OMA, VERKKARIT } from '../../oma/polut'
import { OMAT_TEKSTIT } from '../../oma/tekstit'
import { OMAT } from '../../oma/tuotteet'
import { Nuoli, OsionOtsikko, taustat } from '../evOsat'
import OmaKortti from './OmaKortti'
import OmaKuva from './OmaKuva'
import '../../oma.css'

/** Etusivun nosto heti haun alla. Näkyy vain kielillä, joille oman kaupan tekstit on kirjoitettu (fi ja en). */
export default function OmaNosto() {
  const lang = useLang()
  const to = useLocalePath()
  if (lang !== 'fi' && lang !== 'en') return null
  const kieli = kaupanKieli(lang)
  const t = OMAT_TEKSTIT[kieli]
  // Ennen kaupan avaamista etusivulla on vain verkkarien ilmoituslista, jotta sivulle on linkki.
  if (!kauppaNakyy())
    return ASETUKSET.ilmoitus === 'auki' ? (
      <section className="ev-osio oma oma-nosto" style={taustat('jaa', 'jaa')} aria-labelledby="oma-verkkarit">
        <div className="ev-sisus">
          <div className="oma-nostokortti oma-nostokortti--yksin">
            <div className="oma-nostokortti-kuva"><OmaKuva nimi="verkkarit-edesta" alt={t.verkkarit.alt[0]} koko="300px" /></div>
            <div>
              <h2 id="oma-verkkarit">{t.verkkarit.otsikko}</h2>
              <p>{t.verkkarit.johdanto}</p>
              <Link to={to(VERKKARIT)} className="ev-nappi ev-nappi--teko">{t.verkkarit.nappi}</Link>
              <p className="oma-pieni">{t.verkkarit.mallikuva}</p>
            </div>
          </div>
        </div>
      </section>
    ) : null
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
