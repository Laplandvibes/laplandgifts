import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useLocalePath } from '../../i18n/useLang'
import type { Kieli } from '../../oma/asetukset'
import { OMA } from '../../oma/polut'
import { OMAT_TEKSTIT } from '../../oma/tekstit'

const VASTAUKSET = ['hanskat', 'rukkaset', 'muu'] as const
type Vastaus = (typeof VASTAUKSET)[number]
/** Hanskoista ja rukkasista voi jättää myös sähköpostin (pages/oma/Kysely). */
const SIVU: Partial<Record<Vastaus, string>> = { hanskat: 'sormikkaat', rukkaset: 'rukkaset' }

/**
 * Mitä muuta haluaisit? Yksi painallus, ei sähköpostia eikä tallennusta laitteelle. Vastaus on vain mittauksen
 * tapahtuma (Umami, oma_toive), eikä siinä ole mitään tietoa vastaajasta. Yksi vastaus sivun avausta kohden.
 */
export default function Toive({ kieli }: { kieli: Kieli }) {
  const to = useLocalePath()
  const t = OMAT_TEKSTIT[kieli].toive
  const [vastaus, setVastaus] = useState<Vastaus | null>(null)
  const vastaa = (v: Vastaus) => {
    if (vastaus) return
    setVastaus(v)
    try { (window as unknown as { umami?: { track: (e: string, d?: unknown) => void } }).umami?.track('oma_toive', { vastaus: v, kieli }) } catch { /* mittaus ei saa rikkoa sivua */ }
  }
  return (
    <section className="oma-toive" aria-labelledby="oma-toive">
      <div>
        <h2 id="oma-toive">{t.otsikko}</h2>
        <p>{t.teksti}</p>
      </div>
      <div aria-live="polite">
        {vastaus ? (
          <div className="oma-toive-kiitos">
            <p><strong>{t.kiitos}</strong> {SIVU[vastaus] ? t.viesti : ''}</p>
            {SIVU[vastaus] && <Link to={`${to(`${OMA}/gloves`)}?v=${SIVU[vastaus]}`} className="ev-nappi ev-nappi--teko">{OMAT_TEKSTIT[kieli].ilmoitus.nappi} <ArrowRight aria-hidden="true" /></Link>}
          </div>
        ) : (
          <div className="oma-toive-napit">
            {VASTAUKSET.map((v) => <button key={v} type="button" className="ev-nappi ev-nappi--toinen" onClick={() => vastaa(v)}>{t.vastaukset[v]}</button>)}
          </div>
        )}
      </div>
    </section>
  )
}
