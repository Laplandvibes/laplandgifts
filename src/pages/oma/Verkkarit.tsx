import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Kehys from '../../components/oma/Kehys'
import OmaKortti from '../../components/oma/OmaKortti'
import { useLang, useLocalePath } from '../../i18n/useLang'
import { ASETUKSET, kaupanKieli, kauppaNakyy } from '../../oma/asetukset'
import { OMA, VERKKARIT } from '../../oma/polut'
import { OMAT_TEKSTIT } from '../../oma/tekstit'
import { OMAT } from '../../oma/tuotteet'

const OSOITE = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/merch-waitlist`
const KUVAT = ['verkkarit-edesta', 'verkkarit-takaa', 'verkkarit-hiha', 'huivi']
type Tila = 'auki' | 'odota' | 'valmis' | 'virhe' | 'vahvistettu' | 'peruttu' | 'vanha'

const laheta = async (runko: object) => {
  const r = await fetch(OSOITE, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(runko) })
  const v = (await r.json()) as { ok?: boolean; state?: string; code?: string }
  if (!r.ok || !v.ok) throw new Error(v.code ?? String(r.status))
  return v
}

const Mallikuva = ({ n, teksti, alt }: { n: number; teksti: string; alt: string }) => (
  <figure className={`oma-mallikuva oma-mallikuva--${KUVAT[n]}`}>
    <div><img src={`/omat/${KUVAT[n]}.webp`} alt={alt} loading={n ? 'lazy' : 'eager'} decoding="async" /></div>
    <figcaption>{teksti}</figcaption>
  </figure>
)

/**
 * Ilmoita minulle, kun verkkarit saa tilata. Oma suostumus ja oma lista: osoite ei mene uutiskirjeelle.
 * Sähköpostin nappi palaa tälle sivulle (#vahvista=tunnus tai #peru=tunnus).
 */
export default function Verkkarit() {
  const to = useLocalePath()
  const kieli = kaupanKieli(useLang())
  const t = OMAT_TEKSTIT[kieli].verkkarit
  const { hash } = useLocation()
  const [sahkoposti, setSahkoposti] = useState('')
  const [lupa, setLupa] = useState(false)
  const [ansa, setAnsa] = useState('')
  const [tila, setTila] = useState<Tila>('auki')

  useEffect(() => {
    const m = /^#(vahvista|peru)=([0-9a-f-]{36})$/.exec(hash)
    if (!m || ASETUKSET.ilmoitus !== 'auki') return
    let elossa = true
    laheta({ action: m[1] === 'peru' ? 'unsubscribe' : 'confirm', token: m[2] })
      .then((v) => { if (elossa) setTila(v.state === 'unsubscribed' ? 'peruttu' : 'vahvistettu') })
      .catch(() => { if (elossa) setTila('vanha') })
    return () => { elossa = false }
  }, [hash])

  const ilmoita = async (e: React.FormEvent) => {
    e.preventDefault()
    if (tila === 'odota') return
    if (ASETUKSET.ilmoitus !== 'auki') { setTila('valmis'); return }
    setTila('odota')
    try {
      const kanava = new URLSearchParams(window.location.search).get('utm_source') ?? 'suora'
      await laheta({ action: 'join', product: 'tunturiverkkarit', email: sahkoposti, lang: kieli, consent: lupa, consentText: t.suostumus, channel: kanava, website: ansa })
      setTila('valmis')
    } catch { setTila('virhe') }
  }

  return (
    <Kehys otsikko={t.metaOtsikko} kuvaus={t.metaKuvaus} polku={VERKKARIT} takaisin={kauppaNakyy() ? { polku: OMA, nimi: OMAT_TEKSTIT[kieli].tuote.takaisin } : { polku: '/', nimi: OMAT_TEKSTIT[kieli].hylly.muut.nappi }}>
      <div className="oma-tuote oma-verkkarit">
        <Mallikuva n={0} teksti={t.mallikuva} alt={t.alt[0]} />
        <div className="oma-osto">
          <h1>{t.otsikko}</h1>
          <p className="oma-kuvaus">{t.johdanto}</p>
          <p className="oma-kuvaus">{t.tilauksesta}</p>
          {tila === 'auki' || tila === 'odota' || tila === 'virhe' ? (
            <form className="oma-laatikko oma-pino" onSubmit={ilmoita}>
              <label className="oma-kentta">{t.sahkoposti}<input type="email" required autoComplete="email" value={sahkoposti} onChange={(e) => setSahkoposti(e.target.value)} /></label>
              <input className="oma-ansa" type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" value={ansa} onChange={(e) => setAnsa(e.target.value)} />
              <label className="oma-ruutu"><input type="checkbox" required checked={lupa} onChange={(e) => setLupa(e.target.checked)} /><span>{t.suostumus}</span></label>
              <button type="submit" className="ev-nappi ev-nappi--teko oma-leveanappi" disabled={tila === 'odota'}>{tila === 'odota' ? t.odota : t.nappi}</button>
              {tila === 'virhe' && <p className="oma-virhe" role="alert">{t.virhe}</p>}
              <p className="oma-pieni">{t.vainTahan} <Link to={to('/privacy')}>{t.tietosuoja}</Link></p>
              <details className="oma-viesti">
                <summary>{t.mitaTapahtuu}</summary>
                {t.tiedot.map((x) => <p key={x}>{x}</p>)}
              </details>
            </form>
          ) : (
            <div className="oma-laatikko oma-pino" role="status">
              {tila === 'valmis' ? <><h2>{t.valmis}</h2><p>{t.valmisTeksti}</p>{ASETUKSET.ilmoitus !== 'auki' && <p className="asa-vinkki oma-vinkki">{t.valmisEsikatselu}</p>}</> : <h2>{tila === 'vahvistettu' ? t.vahvistettu : tila === 'peruttu' ? t.peruttu : t.vanha}</h2>}
            </div>
          )}
        </div>
      </div>
      <div className="oma-mallikuvat">
        {[1, 2, 3].map((n) => <Mallikuva key={n} n={n} teksti={t.mallikuva} alt={t.alt[n]} />)}
      </div>
      {kauppaNakyy() && (
        <>
          <h2 className="asa-h2 oma-muut">{t.sillavalin}</h2>
          <div className="oma-nelikko">{OMAT.slice(0, 4).map((x) => <OmaKortti key={x.slug} tuote={x} kieli={kieli} />)}</div>
        </>
      )}
    </Kehys>
  )
}
