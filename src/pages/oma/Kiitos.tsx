import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import Kehys from '../../components/oma/Kehys'
import TilausRivit from '../../components/oma/TilausRivit'
import { useLang, useLocalePath } from '../../i18n/useLang'
import { ASETUKSET, kaupanKieli } from '../../oma/asetukset'
import { aja, lueEsitys, tallennaEsitys } from '../../oma/esikatselu'
import { arvioituSaapuminen } from '../../oma/hinta'
import { KIITOS, OMA, PERUUTUS } from '../../oma/polut'
import { OMAT_TEKSTIT } from '../../oma/tekstit'
import type { Tapahtuma } from '../../oma/tilaus'
import { palautusosoite } from '../../oma/viestit'

export default function Kiitos() {
  const to = useLocalePath()
  const kieli = kaupanKieli(useLang())
  const t = OMAT_TEKSTIT[kieli]
  const [haku] = useSearchParams()
  const [e, setE] = useState(() => (ASETUKSET.myynti === 'esikatselu' ? lueEsitys() : null))
  const x = e?.tilaus
  const maksettu = x && !['odottaa_maksua', 'maksu_epaonnistui', 'vanhentunut'].includes(x.tila)

  if (!e || !x || !maksettu) {
    // Oikeassa kaupassa tänne palataan Stripestä. Tilauksen tiedot menevät sähköpostiin, koska osoiterivin numero ei saa näyttää kenenkään osoitetta.
    const numero = ASETUKSET.myynti === 'auki' ? haku.get('tilaus') : null
    return (
      <Kehys otsikko={t.kiitos.otsikko} polku={KIITOS} piilossa>
        <div className="oma-kapea oma-laatikko">
          <h1>{numero ? t.kiitos.otsikko : t.tilaus.otsikko}</h1>
          {numero && <p>{t.kiitos.numero} <strong>{numero}</strong></p>}
          <p>{numero ? t.kiitos.odottaa : t.kiitos.ei}</p>
          <Link to={to(OMA)} className="ev-nappi">{t.tilaus.tuotteisiin}</Link>
        </div>
      </Kehys>
    )
  }

  const tee = (laji: 'lahetetty' | 'valmistaja_virhe' | 'palautus_saapui') => {
    const id = `${laji}-${x.kasitellyt.length}`
    const tapahtuma: Tapahtuma = laji === 'lahetetty' ? { laji, id, seuranta: 'https://example.com/LV123' } : laji === 'valmistaja_virhe' ? { laji, id, syy: kieli === 'fi' ? 'Valmistaja ei hyväksynyt osoitetta' : 'The print house did not accept the address' } : { laji, id }
    setE(tallennaEsitys(aja(e, tapahtuma)))
  }
  const tekeilla = x.tila === 'valmistuksessa' || x.tila === 'maksettu'
  const peruttu = x.tila === 'peruutus_vireilla' || x.tila === 'hyvitetty'
  return (
    <Kehys otsikko={peruttu ? t.kiitos.peruttu : t.kiitos.otsikko} polku={KIITOS} piilossa>
      <div className="oma-kiitos">
        <section className="oma-laatikko">
          <h1>{peruttu ? t.kiitos.peruttu : t.kiitos.otsikko}</h1>
          {!peruttu && <p>{t.kiitos.seuraavaksi} <strong>{x.sahkoposti}</strong></p>}
          <dl className="oma-ehdot">
            <div><dt>{t.kiitos.numero}</dt><dd><strong className="oma-numero">{x.numero}</strong></dd></div>
            <div><dt>{t.kiitos.tila}</dt><dd>{t.kiitos.tilat[x.tila]}</dd></div>
            {!peruttu && <div><dt>{t.kiitos.perilla}</dt><dd>{arvioituSaapuminen(new Date(x.luotu), kieli)}</dd></div>}
            <div><dt>{t.kiitos.osoite}</dt><dd>{x.osoite?.nimi}<br />{x.osoite?.katu}<br />{x.osoite?.postinumero} {x.osoite?.kaupunki}</dd></div>
            {!peruttu && <div><dt>{t.tuote.palautus}</dt><dd>{t.tilaus.peruutus}</dd></div>}
            <div><dt>{t.peruutus.minne}</dt><dd>{palautusosoite(kieli)}</dd></div>
          </dl>
          <TilausRivit tilaus={x} kieli={kieli} yhteensa={t.kiitos.summa} />
          {!peruttu && <Link to={`${to(PERUUTUS)}?n=${x.numero}`} className="ev-nappi ev-nappi--toinen">{t.kiitos.peru}</Link>}
        </section>

        <aside className="oma-laatikko oma-testipaneeli">
          <h2>{t.kiitos.ohjaus}</h2>
          <div className="oma-testinapit">
            <button type="button" className="ev-nappi ev-nappi--toinen" disabled={!tekeilla && x.tila !== 'valmistusvirhe'} onClick={() => tee('lahetetty')}>{t.kiitos.lahtee}</button>
            <button type="button" className="ev-nappi ev-nappi--toinen" disabled={!tekeilla} onClick={() => tee('valmistaja_virhe')}>{t.kiitos.virhe}</button>
            {x.tila === 'peruutus_vireilla' && <button type="button" className="ev-nappi ev-nappi--toinen" onClick={() => tee('palautus_saapui')}>{t.kiitos.palautui}</button>}
          </div>
          {e.meille.length > 0 && <p className="asa-vinkki oma-vinkki"><strong>{t.kiitos.meille}.</strong> {e.meille.at(-1)}.</p>}
          <h2>{t.kiitos.viestit}</h2>
          {[...e.viestit].reverse().map((v, i) => (
            <details key={e.viestit.length - i} className="oma-viesti" open={i === 0}>
              <summary>{v.aihe}</summary>
              {v.kappaleet.map((k) => <p key={k}>{k}</p>)}
            </details>
          ))}
        </aside>
      </div>
    </Kehys>
  )
}
