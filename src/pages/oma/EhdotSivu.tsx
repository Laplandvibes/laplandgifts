import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Kehys from '../../components/oma/Kehys'
import { useLang } from '../../i18n/useLang'
import { ASETUKSET, kaupanKieli } from '../../oma/asetukset'
import { ehdot } from '../../oma/ehdot'
import { EHDOT, OMA } from '../../oma/polut'
import { sido } from '../../oma/sido'
import { OMAT_TEKSTIT } from '../../oma/tekstit'

const OTSIKOT = {
  fi: { otsikko: 'Omien tuotteiden tilausehdot', kuvaus: 'LaplandVibesin omien tuotteiden tilausehdot. Toimitus, 14 päivän peruutusoikeus, palautus, virheen hyvitys ja tietosuoja selkeästi yhdellä sivulla.', luonnos: 'Luonnos 1.1.2027. Ehdot tarkistetaan ennen kuin kauppa avataan.', alt: 'EU:n virallinen ilmoitus lakisääteisestä virhevastuusta. Vastuu kestää vähintään kaksi vuotta.' },
  en: { otsikko: 'Terms for our own products', kuvaus: 'Terms of sale for LaplandVibes products. Delivery, the 14-day right of withdrawal, returns, faulty items and privacy explained on one page.', luonnos: 'Draft 1 January 2027. The terms will be checked before the shop opens.', alt: 'Official EU notice on the legal guarantee, which lasts at least two years.' },
}

export default function EhdotSivu() {
  const kieli = kaupanKieli(useLang())
  const { hash } = useLocation()
  const o = OTSIKOT[kieli]
  // Sivu vieritetään alkuun jokaisella siirtymällä (App.tsx), joten osiolinkki viedään perille sen jälkeen.
  useEffect(() => {
    if (!hash) return
    const id = window.setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView(), 60)
    return () => window.clearTimeout(id)
  }, [hash])
  return (
    <Kehys otsikko={o.otsikko} kuvaus={o.kuvaus} polku={EHDOT} takaisin={{ polku: OMA, nimi: OMAT_TEKSTIT[kieli].tuote.takaisin }}>
      <article className="oma-laatikko oma-ehtosivu">
        <h1>{o.otsikko}</h1>
        {ASETUKSET.myynti !== 'auki' && <p className="asa-vinkki oma-vinkki">{o.luonnos}</p>}
        {ehdot(kieli).map((x) => (
          <section key={x.id} id={x.id}>
            <h2>{x.otsikko}</h2>
            {x.kappaleet.map((k) => <p key={k}>{sido(k)}</p>)}
            {x.lista && <ul className="asa-pallo-lista">{x.lista.map((l) => <li key={l}>{l}</li>)}</ul>}
            {/* EU:n ilmoitus näytetään muokkaamattomana ja värillisenä (asetus 2025/1960, liite I). */}
            {x.id === 'virhe' && <img className="oma-virhevastuu" src={`/omat/virhevastuu-${kieli}.png`} alt={o.alt} loading="lazy" />}
          </section>
        ))}
      </article>
    </Kehys>
  )
}
