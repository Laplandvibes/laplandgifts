import Kehys from '../../components/oma/Kehys'
import IlmoitusLomake from '../../components/oma/IlmoitusLomake'
import OmaKortti from '../../components/oma/OmaKortti'
import { useLang } from '../../i18n/useLang'
import { hyllyNakyy, kaupanKieli } from '../../oma/asetukset'
import { OMA, VERKKARIT } from '../../oma/polut'
import { OMAT_TEKSTIT } from '../../oma/tekstit'
import { hyllynTuotteet } from '../../oma/tuotteet'

const KUVAT = ['verkkarit-edesta', 'verkkarit-takaa', 'verkkarit-hiha', 'huivi']

const Mallikuva = ({ n, teksti, alt }: { n: number; teksti: string; alt: string }) => (
  <figure className={`oma-mallikuva oma-mallikuva--${KUVAT[n]}`}>
    <div><img src={`/omat/${KUVAT[n]}.webp`} alt={alt} loading={n ? 'lazy' : 'eager'} decoding="async" /></div>
    <figcaption>{teksti}</figcaption>
  </figure>
)

/**
 * Tunturiverkkarit tulevat. Ilmoita minulle -lomake on sama kuin muissa tuotteissa (IlmoitusLomake).
 */
export default function Verkkarit() {
  const kieli = kaupanKieli(useLang())
  const t = OMAT_TEKSTIT[kieli].verkkarit
  const mallikuva = OMAT_TEKSTIT[kieli].ilmoitus.mallikuva

  return (
    <Kehys otsikko={t.metaOtsikko} kuvaus={t.metaKuvaus} polku={VERKKARIT} takaisin={hyllyNakyy() ? { polku: OMA, nimi: OMAT_TEKSTIT[kieli].tuote.takaisin } : { polku: '/', nimi: kieli === 'fi' ? 'Etusivu' : 'Home' }}>
      <div className="oma-tuote oma-verkkarit">
        <Mallikuva n={0} teksti={mallikuva} alt={t.alt[0]} />
        <div className="oma-osto">
          <h1>{t.otsikko}</h1>
          <p className="oma-kuvaus">{t.johdanto}</p>
          <p className="oma-kuvaus">{t.tilauksesta}</p>
          <IlmoitusLomake tuote="tunturiverkkarit" kieli={kieli} />
        </div>
      </div>
      <div className="oma-mallikuvat">
        {[1, 2, 3].map((n) => <Mallikuva key={n} n={n} teksti={mallikuva} alt={t.alt[n]} />)}
      </div>
      {hyllyNakyy() && (
        <>
          <h2 className="asa-h2 oma-muut">{OMAT_TEKSTIT[kieli].tuote.muut}</h2>
          <div className="oma-nelikko">{hyllynTuotteet().slice(0, 4).map((x) => <OmaKortti key={x.slug} tuote={x} kieli={kieli} />)}</div>
        </>
      )}
    </Kehys>
  )
}
