import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useLocalePath } from '../../i18n/useLang'
import type { Kieli } from '../../oma/asetukset'
import { euro } from '../../oma/hinta'
import { OMAT_TEKSTIT } from '../../oma/tekstit'
import { omaPolku, type OmaTuote } from '../../oma/tuotteet'
import OmaKuva from './OmaKuva'

/** Oman tuotteen kortti. Koko kortti on yksi linkki. Leveässä kortissa näkyy kolme vaihtoa vierekkäin. */
export default function OmaKortti({ tuote, kieli, leve = false }: { tuote: OmaTuote; kieli: Kieli; leve?: boolean }) {
  const to = useLocalePath()
  const t = OMAT_TEKSTIT[kieli]
  const kuvat = leve && tuote.valinta ? tuote.valinta.vaihdot.slice(0, 3).map((v) => v.kuvat[0]) : [tuote.kuvat[0]]
  return (
    <Link to={to(omaPolku(tuote))} className={`oma-kortti${leve ? ' oma-kortti--leve' : ''}`}>
      <div className="oma-kortti-kuva">
        {kuvat.map((k, i) => (
          <OmaKuva key={k} nimi={k} alt={i === 0 ? tuote.kuvaAlt[kieli] : ''} koko="(min-width: 1024px) 460px, 46vw" />
        ))}
      </div>
      <div className="oma-kortti-teksti">
        <span className="oma-merkki">{t.merkki}</span>
        <h3>{tuote.nimi[kieli]}</h3>
        <span className="oma-kortti-lyhyt">{tuote.lyhyt[kieli]}</span>
        <div className="oma-kortti-ala">
          <span className="oma-hinta">{euro(tuote.hintaSentit, kieli)}</span>
          <span className="oma-kortti-nappi">{t.kortti} <ArrowRight aria-hidden="true" /></span>
        </div>
      </div>
    </Link>
  )
}
