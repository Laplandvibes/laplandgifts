import { Link, useSearchParams } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useLocalePath } from '../../i18n/useLang'
import { kauppaToimii, type Kieli } from '../../oma/asetukset'
import { euro } from '../../oma/hinta'
import { OMAT_TEKSTIT } from '../../oma/tekstit'
import { omaPolku, vaihtokuvat, type Korttituote } from '../../oma/tuotteet'
import OmaKuva from './OmaKuva'

/** Oman tuotteen kortti. Koko kortti on yksi linkki. Ennen myynnin alkua kortissa ei ole hintaa, ja nappi vie ilmoituslomakkeelle. Leveässä kortissa näkyy kolme vaihtoa vierekkäin. */
export default function OmaKortti({ tuote, kieli, leve = false, yksin = false }: { tuote: Korttituote; kieli: Kieli; leve?: boolean; /** Puhelimessa koko rivin levyinen, kuva tekstin vieressä. */ yksin?: boolean }) {
  const to = useLocalePath()
  const t = OMAT_TEKSTIT[kieli]
  // Lähde (esimerkiksi video) säilyy hyllystä tuotteen lomakkeelle asti.
  const lahde = useSearchParams()[0].get('utm_source')
  const kuvat = leve ? vaihtokuvat(tuote) : [tuote.kuvat[0]]
  return (
    <Link to={`${to(omaPolku(tuote))}${lahde ? `?utm_source=${encodeURIComponent(lahde)}` : ''}`} className={`oma-kortti${leve ? ' oma-kortti--leve' : ''}${yksin ? ' oma-kortti--yksin' : ''}${tuote.kysely ? ' oma-kortti--kysely' : ''}`}>
      {!tuote.kysely && <div className={`oma-kortti-kuva${tuote.slug === 'tracksuit' ? ' oma-kortti-kuva--asu' : ''}`}>
        {kuvat.map((k, i) => (
          <OmaKuva key={k} nimi={k} alt={i === 0 ? tuote.kuvaAlt[kieli] : ''} koko="(min-width: 1024px) 460px, 46vw" />
        ))}
      </div>}
      <div className="oma-kortti-teksti">
        <span className="oma-merkki">{kauppaToimii() ? t.merkki : tuote.kysely ? t.ilmoitus.kysymys : t.ilmoitus.merkki}</span>
        <h3>{tuote.nimi[kieli]}</h3>
        <span className="oma-kortti-lyhyt">{tuote.lyhyt[kieli]}</span>
        <div className="oma-kortti-ala">
          {kauppaToimii() && tuote.hintaSentit !== undefined && <span className="oma-hinta">{euro(tuote.hintaSentit, kieli)}</span>}
          <span className="oma-kortti-nappi">{kauppaToimii() ? t.kortti : t.ilmoitus.nappi} <ArrowRight aria-hidden="true" /></span>
        </div>
      </div>
    </Link>
  )
}
