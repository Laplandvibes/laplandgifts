import { useSearchParams } from 'react-router-dom'
import IlmoitusLomake from '../../components/oma/IlmoitusLomake'
import Kehys from '../../components/oma/Kehys'
import OmaKortti from '../../components/oma/OmaKortti'
import { useLang } from '../../i18n/useLang'
import { kaupanKieli } from '../../oma/asetukset'
import { OMA } from '../../oma/polut'
import { OMAT_TEKSTIT } from '../../oma/tekstit'
import { metaKuvaus, nostot, omaPolku, omaTuote, vaihto } from '../../oma/tuotteet'

/** Tuotetta ei ole vielä olemassa, joten kuvaa ei ole. Kysytään, haluaisiko kävijä sellaisen. Jokainen vaihto on oma tuotteensa ilmoituslistalla. */
export default function Kysely({ slug }: { slug: string }) {
  const tuote = omaTuote(slug)!
  const kieli = kaupanKieli(useLang())
  const t = OMAT_TEKSTIT[kieli]
  const [haku, setHaku] = useSearchParams()
  const valittu = vaihto(tuote, haku.get('v')) ?? tuote.valinta!.vaihdot[0]
  return (
    <Kehys otsikko={tuote.meta.otsikko[kieli]} kuvaus={metaKuvaus(tuote)[kieli]} polku={omaPolku(tuote)} takaisin={{ polku: OMA, nimi: t.tuote.takaisin }}>
      <div className="oma-osto oma-kapea">
        <h1>{t.ryhmat[tuote.ryhma]}</h1>
        <p className="oma-kysymys">{tuote.nimi[kieli]}</p>
        <p className="oma-kuvaus">{tuote.kuvaus[kieli]}</p>
        <fieldset className="oma-valinta oma-valinta--nimi">
          <legend>{tuote.valinta!.otsikko[kieli]}</legend>
          <div>
            {tuote.valinta!.vaihdot.map((v) => (
              <label key={v.id}>
                <input type="radio" name="v" value={v.id} checked={v.id === valittu.id} onChange={() => setHaku((h) => { h.set('v', v.id); return h }, { replace: true })} />
                <span>{v.nimi[kieli]}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <IlmoitusLomake tuote={valittu.ilmoitus!} vaihto={valittu.id} kieli={kieli} />
      </div>
      <h2 className="asa-h2 oma-muut">{t.tuote.muut}</h2>
      <div className="oma-nelikko">{nostot().map((x) => <OmaKortti key={x.slug} tuote={x} kieli={kieli} />)}</div>
    </Kehys>
  )
}
