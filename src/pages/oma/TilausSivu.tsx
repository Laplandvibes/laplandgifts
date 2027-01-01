import { useMemo, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import Kehys from '../../components/oma/Kehys'
import TilausRivit from '../../components/oma/TilausRivit'
import { useLang, useLocalePath } from '../../i18n/useLang'
import { ASETUKSET, kaupanKieli } from '../../oma/asetukset'
import { arvioituSaapuminen, euro } from '../../oma/hinta'
import { tallennaEsitys } from '../../oma/esikatselu'
import { EHDOT, OMA, TESTIKASSA, TILAUS } from '../../oma/polut'
import { maksutavat, OMAT_TEKSTIT } from '../../oma/tekstit'
import { luoTilaus, summa, tilausnumero } from '../../oma/tilaus'

/** Viimeinen sivu ennen maksua: tuote, hinta, toimitus ja peruutus näkyvät juuri ennen tilausnappia (KSL 6 luku). */
export default function TilausSivu() {
  const to = useLocalePath()
  const siirry = useNavigate()
  const kieli = kaupanKieli(useLang())
  const t = OMAT_TEKSTIT[kieli]
  const [haku] = useSearchParams()
  const [hyvaksytty, setHyvaksytty] = useState(false)
  const [puuttuu, setPuuttuu] = useState(false)
  const [tila, setTila] = useState<'valmis' | 'odota' | 'virhe'>('valmis')
  const pyynto = { slug: haku.get('t'), vaihto: haku.get('v'), maara: haku.get('n') ?? 1, kieli }
  const avain = JSON.stringify(pyynto)
  const tilaus = useMemo(() => {
    const nyt = new Date()
    try { return luoTilaus(JSON.parse(avain), tilausnumero(nyt), nyt) } catch { return null }
  }, [avain])

  if (!tilaus)
    return (
      <Kehys otsikko={t.tilaus.otsikko} polku={TILAUS} piilossa>
        <div className="oma-kapea oma-laatikko"><h1>{t.tilaus.otsikko}</h1><p>{t.tilaus.tyhja}</p><Link to={to(OMA)} className="ev-nappi">{t.tilaus.tuotteisiin}</Link></div>
      </Kehys>
    )

  const s = summa(tilaus)
  const maksa = async (e: React.FormEvent) => {
    e.preventDefault()
    if (tila === 'odota') return
    if (ASETUKSET.myynti === 'esikatselu') {
      tallennaEsitys({ tilaus, viestit: [], meille: [] })
      siirry(to(TESTIKASSA))
      return
    }
    setTila('odota')
    try {
      const r = await fetch('/api/oma/kassa', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: avain })
      const v = (await r.json()) as { url?: string }
      if (!r.ok || !v.url) throw new Error(String(r.status))
      window.location.assign(v.url)
    } catch { setTila('virhe') }
  }

  const r = tilaus.rivit[0]
  return (
    <Kehys otsikko={t.tilaus.otsikko} polku={TILAUS} piilossa takaisin={{ polku: `${OMA}/${r.slug}${r.vaihto ? `?v=${r.vaihto}` : ''}`, nimi: t.tilaus.muuta }}>
      <form className="oma-kapea oma-laatikko" onSubmit={maksa}>
        <h1>{t.tilaus.otsikko}</h1>
        <TilausRivit tilaus={tilaus} kieli={kieli} />
        <dl className="oma-ehdot">
          <div><dt>{t.tilaus.perilla}</dt><dd>{arvioituSaapuminen(new Date(), kieli)}</dd></div>
          <div><dt>{t.tuote.palautus}</dt><dd>{t.tilaus.peruutus}</dd></div>
          <div><dt>{t.tuote.maksu}</dt><dd>{maksutavat(kieli)}</dd></div>
        </dl>
        <label className="oma-ruutu">
          <input type="checkbox" required checked={hyvaksytty} onInvalid={() => setPuuttuu(true)} onChange={(e) => { setHyvaksytty(e.target.checked); setPuuttuu(false) }} />
          <span>{t.tilaus.hyvaksyn} <Link to={to(EHDOT)} target="_blank">{t.tilaus.ehdot}</Link></span>
        </label>
        {puuttuu && <p className="oma-virhe" role="alert">{t.tilaus.hyvaksyEnsin}</p>}
        <button type="submit" className="ev-nappi ev-nappi--teko oma-leveanappi" disabled={tila === 'odota' || ASETUKSET.myynti === 'kiinni'}>
          {ASETUKSET.myynti === 'kiinni' ? t.tilaus.kiinni : tila === 'odota' ? t.tilaus.odota : t.tilaus.nappi(euro(s.loppusumma, kieli))}
        </button>
        <p className="oma-pieni">{t.tilaus.osoite}</p>
        {tila === 'virhe' && <p className="oma-virhe" role="alert">{t.tilaus.virhe}</p>}
      </form>
    </Kehys>
  )
}
