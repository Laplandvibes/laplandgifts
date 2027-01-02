import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Kehys from '../../components/oma/Kehys'
import TilausRivit from '../../components/oma/TilausRivit'
import { useLang, useLocalePath } from '../../i18n/useLang'
import { ASETUKSET, kaupanKieli } from '../../oma/asetukset'
import { aja, lueEsitys, tallennaEsitys } from '../../oma/esikatselu'
import { euro } from '../../oma/hinta'
import { KIITOS, OMA, TESTIKASSA } from '../../oma/polut'
import { OMAT_TEKSTIT } from '../../oma/tekstit'
import { summa } from '../../oma/tilaus'

/** Stripen maksusivun paikka esikatselussa. Oikeassa kaupassa tätä sivua ei käytetä. */
export default function Testikassa() {
  const to = useLocalePath()
  const siirry = useNavigate()
  const kieli = kaupanKieli(useLang())
  const t = OMAT_TEKSTIT[kieli]
  const [e, setE] = useState(lueEsitys)
  const [o, setO] = useState({ sahkoposti: 'testi@esimerkki.fi', nimi: 'Testi Ostaja', katu: 'Esimerkkitie 1', postinumero: '96100', kaupunki: 'Rovaniemi' })
  const [onnistuu, setOnnistuu] = useState(true)
  const [yritys, setYritys] = useState(0)

  if (!e || ASETUKSET.myynti !== 'esikatselu')
    return (
      <Kehys otsikko={t.testi.otsikko} polku={TESTIKASSA} piilossa>
        <div className="oma-kapea oma-laatikko"><h1>{t.testi.otsikko}</h1><p>{t.tilaus.tyhja}</p><Link to={to(OMA)} className="ev-nappi">{t.tilaus.tuotteisiin}</Link></div>
      </Kehys>
    )

  const maksa = (ev: React.FormEvent) => {
    ev.preventDefault()
    const { sahkoposti, ...osoite } = o
    const id = `testi-${yritys + 1}-${onnistuu}`
    setYritys(yritys + 1)
    if (onnistuu) {
      tallennaEsitys(aja(e, { laji: 'maksu_onnistui', id, sahkoposti, osoite: { ...osoite, maa: 'FI' }, maksutunnus: 'testi' }))
      siirry(to(KIITOS))
    } else setE(tallennaEsitys(aja(e, { laji: 'maksu_epaonnistui', id })))
  }
  const kentta = (k: keyof typeof o, tyyppi: string, taytto: string) => (
    <label className={`oma-kentta oma-kentta--${k}`}>{t.testi[k]}<input type={tyyppi} required autoComplete={taytto} value={o[k]} onChange={(x) => setO({ ...o, [k]: x.target.value })} /></label>
  )
  return (
    <Kehys otsikko={t.testi.otsikko} polku={TESTIKASSA} piilossa>
      <form className="oma-kapea oma-laatikko" onSubmit={maksa}>
        <h1>{t.testi.otsikko}</h1>
        <p className="asa-vinkki oma-vinkki">{t.testi.selite}</p>
        <TilausRivit tilaus={e.tilaus} kieli={kieli} />
        <div className="oma-kentat">
          {kentta('sahkoposti', 'email', 'off')}
          {kentta('nimi', 'text', 'off')}
          {kentta('katu', 'text', 'off')}
          {kentta('postinumero', 'text', 'off')}
          {kentta('kaupunki', 'text', 'off')}
        </div>
        <fieldset className="oma-vaihdot">
          <legend>{t.testi.kumpi}</legend>
          <label><input type="radio" name="maksu" checked={onnistuu} onChange={() => setOnnistuu(true)} /><span>{t.testi.onnistuu}</span></label>
          <label><input type="radio" name="maksu" checked={!onnistuu} onChange={() => setOnnistuu(false)} /><span>{t.testi.hylataan}</span></label>
        </fieldset>
        {e.tilaus.tila === 'maksu_epaonnistui' && !onnistuu && <p className="oma-virhe" role="alert">{t.testi.hylatty}</p>}
        <button type="submit" className="ev-nappi ev-nappi--teko oma-leveanappi">{t.testi.maksa(euro(summa(e.tilaus).loppusumma, kieli))}</button>
      </form>
    </Kehys>
  )
}
