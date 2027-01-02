import type { Kieli } from '../../oma/asetukset'
import { euro, prosentti } from '../../oma/hinta'
import { OMAT_TEKSTIT } from '../../oma/tekstit'
import { summa, type Tilaus } from '../../oma/tilaus'
import { omaTuote, vaihto } from '../../oma/tuotteet'
import OmaKuva from './OmaKuva'

/** Tilauksen tuotteet, toimitus ja loppusumma. Hinnat ovat aina samassa sarakkeessa oikealla. */
export default function TilausRivit({ tilaus, kieli, yhteensa }: { tilaus: Tilaus; kieli: Kieli; yhteensa?: string }) {
  const t = OMAT_TEKSTIT[kieli].tilaus
  const s = summa(tilaus)
  return (
    <div className="oma-rivit">
      {tilaus.rivit.map((r) => {
        const x = omaTuote(r.slug)
        const v = x && vaihto(x, r.vaihto)
        return (
          <div key={r.koodi} className="oma-rivi">
            <OmaKuva nimi={v?.kuvat?.[0] ?? x?.kuvat[0] ?? ''} alt="" koko="76px" />
            <span><strong>{x?.nimi[kieli]}</strong>{v && <span>{v.nimi[kieli]}</span>}<span>{r.maara} × {euro(r.kplSentit, kieli)}</span></span>
            <span className="oma-luku">{euro(r.maara * r.kplSentit, kieli)}</span>
          </div>
        )
      })}
      <div className="oma-rivi oma-rivi--teksti"><span>{t.toimitus}</span><span className="oma-luku">{euro(tilaus.toimitusSentit, kieli)}</span></div>
      <div className="oma-rivi oma-rivi--teksti oma-rivi--summa"><span>{yhteensa ?? t.yhteensa}</span><span className="oma-luku">{euro(s.loppusumma, kieli)}</span></div>
      {s.alv > 0 && <p className="oma-pieni">{t.verosta(euro(s.vero, kieli), prosentti(s.alv, kieli))}</p>}
    </div>
  )
}
