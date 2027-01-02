import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import Kehys from '../../components/oma/Kehys'
import { useLang, useLocalePath } from '../../i18n/useLang'
import { ASETUKSET, kaupanKieli } from '../../oma/asetukset'
import { aja, lueEsitys, tallennaEsitys } from '../../oma/esikatselu'
import { KIITOS, OMA, PERUUTUS } from '../../oma/polut'
import { OMAT_TEKSTIT } from '../../oma/tekstit'
import { aikaleima, palautusosoite } from '../../oma/viestit'

/** Sähköinen peruuttamistoiminto (KSL 6 luku 14 a §): tiedot, erillinen vahvistus ja kuittaus päivämäärineen ja kellonaikoineen. */
export default function PeruutusSivu() {
  const to = useLocalePath()
  const kieli = kaupanKieli(useLang())
  const t = OMAT_TEKSTIT[kieli].peruutus
  const testi = ASETUKSET.myynti !== 'auki'
  const [haku] = useSearchParams()
  const [o, setO] = useState(() => {
    const x = testi ? lueEsitys()?.tilaus : undefined
    const oma = x && x.numero === haku.get('n')
    return { numero: haku.get('n') ?? '', nimi: oma ? (x.osoite?.nimi ?? '') : '', sahkoposti: oma ? (x.sahkoposti ?? '') : '' }
  })
  const [vaihe, setVaihe] = useState<'tiedot' | 'vahvista' | 'odota' | 'valmis'>('tiedot')
  const [virhe, setVirhe] = useState('')
  const [aika, setAika] = useState('')

  const vahvista = async () => {
    setVirhe('')
    const numero = o.numero.trim().toUpperCase()
    if (testi) {
      const e = lueEsitys()
      const nyt = new Date().toISOString()
      if (!e || e.tilaus.numero !== numero || e.tilaus.sahkoposti?.toLowerCase() !== o.sahkoposti.trim().toLowerCase()) { setVirhe(t.eiLoydy); setVaihe('tiedot'); return }
      tallennaEsitys(aja(e, { laji: 'peruutus', id: `peruutus:${numero}`, aika: nyt }))
      setAika(nyt)
      setVaihe('valmis')
      return
    }
    setVaihe('odota')
    try {
      const r = await fetch('/api/oma/peruutus', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...o, numero }) })
      const v = (await r.json()) as { aika?: string }
      if (!r.ok || !v.aika) throw new Error(String(r.status))
      setAika(v.aika)
      setVaihe('valmis')
    } catch { setVirhe(t.virhe); setVaihe('vahvista') }
  }
  const kentta = (k: keyof typeof o, tyyppi: string, taytto: string, ohje?: string) => (
    <label className="oma-kentta">{t[k]}<input type={tyyppi} required autoComplete={taytto} value={o[k]} onChange={(x) => setO({ ...o, [k]: x.target.value })} />{ohje && <small>{ohje}</small>}</label>
  )
  return (
    <Kehys otsikko={t.otsikko} polku={PERUUTUS} piilossa takaisin={{ polku: OMA, nimi: OMAT_TEKSTIT[kieli].tuote.takaisin }}>
      <div className="oma-kapea oma-laatikko">
        {vaihe === 'valmis' ? (
          <div role="status" className="oma-pino">
            <h1>{t.valmis}</h1>
            <p>{t.valmisTeksti(aikaleima(aika, kieli), o.sahkoposti)}</p>
            <p>{t.rahat}</p>
            <p>{t.mita}</p>
            <p>{t.minne}<br /><strong>{palautusosoite(kieli)}</strong></p>
            {testi && <Link to={to(KIITOS)} className="ev-nappi ev-nappi--toinen">{OMAT_TEKSTIT[kieli].kiitos.viestit}</Link>}
          </div>
        ) : vaihe === 'tiedot' ? (
          <form className="oma-pino" onSubmit={(e) => { e.preventDefault(); setVirhe(''); setVaihe('vahvista') }}>
            <h1>{t.otsikko}</h1>
            <p>{t.johdanto}</p>
            {kentta('numero', 'text', 'off', t.numeroOhje)}
            {kentta('nimi', 'text', 'name')}
            {kentta('sahkoposti', 'email', 'email')}
            {virhe && <p className="oma-virhe" role="alert">{virhe}</p>}
            <button type="submit" className="ev-nappi oma-leveanappi">{t.jatka}</button>
          </form>
        ) : (
          <div className="oma-pino">
            <h1>{t.tarkista}</h1>
            <p>{t.lause}</p>
            <dl className="oma-ehdot">
              <div><dt>{t.numero}</dt><dd><strong>{o.numero.toUpperCase()}</strong></dd></div>
              <div><dt>{t.nimi}</dt><dd>{o.nimi}</dd></div>
              <div><dt>{kieli === 'fi' ? 'Sähköposti' : 'Email'}</dt><dd>{o.sahkoposti}</dd></div>
            </dl>
            {virhe && <p className="oma-virhe" role="alert">{virhe}</p>}
            <button type="button" className="ev-nappi ev-nappi--teko oma-leveanappi" disabled={vaihe === 'odota'} onClick={vahvista}>{t.vahvista}</button>
            <button type="button" className="ev-nappi ev-nappi--toinen oma-leveanappi" onClick={() => setVaihe('tiedot')}>{t.takaisin}</button>
          </div>
        )}
      </div>
    </Kehys>
  )
}
