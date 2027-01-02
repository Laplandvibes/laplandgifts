import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { MYYJA, type Kieli } from '../../oma/asetukset'
import { TIETOSUOJA } from '../../oma/tietosuoja'

/** Tietosuojaselosteen lisäys: ilmoita minulle -lista. Näkyy vain, kun lista on sivustolla käytössä. */
export default function TietosuojaLisa({ kieli }: { kieli: Kieli }) {
  const t = TIETOSUOJA[kieli]
  const { hash } = useLocation()
  useEffect(() => { if (hash === '#ilmoituslista') document.getElementById('ilmoituslista')?.scrollIntoView() }, [hash])
  return (
    <section id="ilmoituslista" className="bg-deep-night">
      <div className="max-w-3xl">
        <h2>{t.otsikko}</h2>
        {t.kohdat.map(([nimi, teksti]) => (
          <div key={nimi}><h3>{nimi}</h3><p>{teksti}</p></div>
        ))}
        <p>{t.oikeudet} <a href={`mailto:${MYYJA.sahkoposti}`}>{MYYJA.sahkoposti}</a></p>
      </div>
    </section>
  )
}
