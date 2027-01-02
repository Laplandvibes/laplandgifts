import { Link } from 'react-router-dom'
import Kehys from '../../components/oma/Kehys'
import OmaKortti from '../../components/oma/OmaKortti'
import OmaKuva from '../../components/oma/OmaKuva'
import Toive from '../../components/oma/Toive'
import { useLang, useLocalePath } from '../../i18n/useLang'
import { kaupanKieli, kauppaToimii } from '../../oma/asetukset'
import { OMA, VERKKARIT } from '../../oma/polut'
import { hyllynTekstit, OMAT_TEKSTIT } from '../../oma/tekstit'
import { hyllynKortit, hyllynRyhmat } from '../../oma/tuotteet'

export default function Hylly() {
  const to = useLocalePath()
  const kieli = kaupanKieli(useLang())
  const t = OMAT_TEKSTIT[kieli].hylly
  const o = hyllynTekstit(kieli)
  const myynnissa = kauppaToimii()
  return (
    <Kehys otsikko={o.metaOtsikko} kuvaus={o.metaKuvaus} polku={OMA}>
      <header className="oma-alku">
        <h1>{o.otsikko}</h1>
        <p>{o.johdanto}</p>
      </header>
      {myynnissa ? (
        <>
          <div className="oma-hylly">
            {hyllynKortit().map((x, i) => <OmaKortti key={x.slug} tuote={x} kieli={kieli} leve={i === 0} />)}
          </div>
          <dl className="oma-faktat">
            {t.faktat.map(([nimi, arvo]) => <div key={nimi}><dt>{nimi}</dt><dd>{arvo}</dd></div>)}
          </dl>
        </>
      ) : (
        <>
          <div className="oma-hylly oma-hylly--ryhmat">
            {hyllynRyhmat().map((r) => (
              <section key={r.id} className="oma-ryhma" style={{ '--n': r.leveys } as React.CSSProperties} aria-labelledby={`oma-${r.id}`}>
                <h2 id={`oma-${r.id}`}>{OMAT_TEKSTIT[kieli].ryhmat[r.id]}</h2>
                {r.kortit.map((x) => <OmaKortti key={x.tuote.slug} tuote={x.tuote} kieli={kieli} leve={x.leve} yksin={x.yksin} />)}
              </section>
            ))}
          </div>
          <p className="oma-huom">{OMAT_TEKSTIT[kieli].ilmoitus.mallikuvat}</p>
          <Toive kieli={kieli} />
        </>
      )}
      <div className={`oma-parit${myynnissa ? '' : ' oma-parit--yksi'}`}>
        {myynnissa && <section className="oma-nostokortti">
          <div className="oma-nostokortti-kuva"><OmaKuva nimi="verkkarit-edesta" alt="" koko="300px" /></div>
          <div>
            <h2>{t.verkkarit.otsikko}</h2>
            <p>{t.verkkarit.teksti}</p>
            <Link to={to(VERKKARIT)} className="ev-nappi ev-nappi--teko">{t.verkkarit.nappi}</Link>
          </div>
        </section>}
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
