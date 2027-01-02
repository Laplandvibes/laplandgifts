import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { SUPABASE_URL } from '../../lib/supabase'
import { ASETUKSET, type Kieli } from '../../oma/asetukset'
import { ilmoittautuminen, linkkiVirhe } from '../../oma/ilmoitus'
import { onEhto, suostumus, type IlmoitusTuote } from '../../oma/odotetut'
import { OMAT_TEKSTIT } from '../../oma/tekstit'

const OSOITE = `${SUPABASE_URL}/functions/v1/merch-waitlist`
type Tila = 'auki' | 'odota' | 'valmis' | 'virhe' | 'vahvistettu' | 'peruttu' | 'vanha' | 'yhteys'

const laheta = async (runko: object) => {
  const r = await fetch(OSOITE, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(runko) })
  const v = (await r.json()) as { ok?: boolean; state?: string; code?: string }
  if (!r.ok || !v.ok) throw new Error(v.code ?? String(r.status))
  return v
}

/**
 * Ilmoita minulle, kun tämä tuote tulee myyntiin. Oma suostumus ja oma lista: osoite ei mene uutiskirjeelle.
 * Sähköpostin nappi palaa saman tuotteen sivulle (#vahvista=tunnus tai #peru=tunnus).
 */
export default function IlmoitusLomake({ tuote, vaihto, kieli }: { tuote: IlmoitusTuote; vaihto?: string; kieli: Kieli }) {
  const t = OMAT_TEKSTIT[kieli].ilmoitus
  const { hash } = useLocation()
  const vastaus = useRef<HTMLDivElement>(null)
  const [sahkoposti, setSahkoposti] = useState('')
  const [lupa, setLupa] = useState(false)
  const [ansa, setAnsa] = useState('')
  const [tila, setTila] = useState<Tila>('auki')
  const [yritys, setYritys] = useState(0)
  // Suostumus koskee yhtä tuotetta. Kun kävijä vaihtaa tuotetta, hän hyväksyy uuden lauseen ja voi ilmoittautua molempiin.
  const [edellinen, setEdellinen] = useState(tuote)
  if (tuote !== edellinen) { setEdellinen(tuote); setLupa(false); setTila('auki') }

  useEffect(() => {
    const m = /^#(vahvista|peru)=([0-9a-f-]{36})$/.exec(hash)
    if (!m || ASETUKSET.ilmoitus !== 'auki') return
    let elossa = true
    laheta({ action: m[1] === 'peru' ? 'unsubscribe' : 'confirm', token: m[2] })
      .then((v) => { if (elossa) setTila(v.state === 'unsubscribed' ? 'peruttu' : 'vahvistettu') })
      .catch((e: Error) => { if (elossa) setTila(linkkiVirhe(e.message)) })
    return () => { elossa = false }
  }, [hash, yritys])

  // Vastaus tulee lomakkeen tilalle. Puhelimella se jäisi muuten kuvan alle piiloon, kun kävijä tulee sähköpostista.
  const valmis = tila !== 'auki' && tila !== 'odota' && tila !== 'virhe'
  useEffect(() => { if (valmis) vastaus.current?.scrollIntoView({ block: 'center' }) }, [valmis])

  const ilmoita = async (e: React.FormEvent) => {
    e.preventDefault()
    if (tila === 'odota') return
    if (ASETUKSET.ilmoitus !== 'auki') { setTila('valmis'); return }
    setTila('odota')
    try {
      const kanava = new URLSearchParams(window.location.search).get('utm_source') ?? 'suora'
      await laheta(ilmoittautuminen({ tuote, vaihto, sahkoposti, kieli, lupa, kanava, ansa }))
      setTila('valmis')
    } catch { setTila('virhe') }
  }

  if (valmis)
    return (
      <div className="oma-laatikko oma-pino" role="status" ref={vastaus}>
        {tila === 'valmis'
          ? <><h2>{t.valmis}</h2><p>{onEhto(tuote) ? t.valmisTekstiJos : t.valmisTeksti}</p>{ASETUKSET.ilmoitus !== 'auki' && <p className="asa-vinkki oma-vinkki">{t.valmisEsikatselu}</p>}</>
          : tila === 'yhteys'
            ? <><h2>{t.yhteys}</h2><p>{t.yhteysTeksti}</p><button type="button" className="ev-nappi ev-nappi--teko" onClick={() => setYritys(yritys + 1)}>{t.yritaUudelleen}</button></>
            : <h2>{t[tila === 'vahvistettu' && onEhto(tuote) ? 'vahvistettuJos' : tila as 'vahvistettu' | 'peruttu' | 'vanha']}</h2>}
      </div>
    )
  return (
    <form className="oma-laatikko oma-pino" onSubmit={ilmoita}>
      <label className="oma-kentta">{t.sahkoposti}<input type="email" required autoComplete="email" value={sahkoposti} onChange={(e) => setSahkoposti(e.target.value)} /></label>
      <input className="oma-ansa" type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" value={ansa} onChange={(e) => setAnsa(e.target.value)} />
      <label className="oma-ruutu"><input type="checkbox" required checked={lupa} onChange={(e) => setLupa(e.target.checked)} /><span>{suostumus(tuote, kieli)}</span></label>
      <button type="submit" className="ev-nappi ev-nappi--teko oma-leveanappi" disabled={tila === 'odota'}>{tila === 'odota' ? t.odota : t.nappi}</button>
      {tila === 'virhe' && <p className="oma-virhe" role="alert">{t.virhe}</p>}
      {/* Muunkielisille sivu on englanniksi, ja listaa koskeva kohta on selosteessa suomeksi ja englanniksi. */}
      <p className="oma-pieni">{t.vainTahan} <a href={`${kieli === 'fi' ? '/fi' : ''}/privacy/#ilmoituslista`}>{t.tietosuoja}</a></p>
      <details className="oma-viesti">
        <summary>{t.mitaTapahtuu}</summary>
        {t.tiedot.map((x) => <p key={x}>{x}</p>)}
      </details>
    </form>
  )
}
