import { Link } from 'react-router-dom'
import Kehys from '../../components/oma/Kehys'
import OmaKortti from '../../components/oma/OmaKortti'
import OmaKuva from '../../components/oma/OmaKuva'
import { useLang, useLocalePath } from '../../i18n/useLang'
import { kaupanKieli } from '../../oma/asetukset'
import { OMA, VERKKARIT } from '../../oma/polut'
import { OMAT_TEKSTIT } from '../../oma/tekstit'
import { OMAT } from '../../oma/tuotteet'

export default function Hylly() {
  const to = useLocalePath()
  const kieli = kaupanKieli(useLang())
  const t = OMAT_TEKSTIT[kieli].hylly
  return (
    <Kehys otsikko={t.metaOtsikko} kuvaus={t.metaKuvaus} polku={OMA}>
      <header className="oma-alku">
        <h1>{t.otsikko}</h1>
        <p>{t.johdanto}</p>
      </header>
      <div className="oma-hylly">
        {OMAT.map((x, i) => <OmaKortti key={x.slug} tuote={x} kieli={kieli} leve={i === 0} />)}
      </div>
      <dl className="oma-faktat">
        {t.faktat.map(([nimi, arvo]) => (
          <div key={nimi}><dt>{nimi}</dt><dd>{arvo}</dd></div>
        ))}
      </dl>
      <div className="oma-parit">
        <section className="oma-nostokortti">
          <div className="oma-nostokortti-kuva"><OmaKuva nimi="verkkarit-edesta" alt="" koko="300px" /></div>
          <div>
            <h2>{t.verkkarit.otsikko}</h2>
            <p>{t.verkkarit.teksti}</p>
            <Link to={to(VERKKARIT)} className="ev-nappi ev-nappi--teko">{t.verkkarit.nappi}</Link>
          </div>
        </section>
        <section className="oma-nostokortti">
          <div className="oma-nostokortti-kuva oma-nostokortti-kuva--foto"><img src="/images/hero-shop.webp" alt="" loading="lazy" decoding="async" /></div>
          <div>
            <h2>{t.muut.otsikko}</h2>
            <p>{t.muut.teksti}</p>
            <Link to={`${to('/')}#products`} className="ev-nappi ev-nappi--toinen">{t.muut.nappi}</Link>
          </div>
        </section>
      </div>
    </Kehys>
  )
}
