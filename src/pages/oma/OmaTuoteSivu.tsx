import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { Minus, Plus } from 'lucide-react'
import Kehys from '../../components/oma/Kehys'
import IlmoitusLomake from '../../components/oma/IlmoitusLomake'
import OmaKortti from '../../components/oma/OmaKortti'
import OmaKuva from '../../components/oma/OmaKuva'
import { stripLocale, useLang, useLocalePath } from '../../i18n/useLang'
import { useLocation } from 'react-router-dom'
import { ASETUKSET, kaupanKieli, kauppaToimii, MYYJA } from '../../oma/asetukset'
import { arvioituSaapuminen, euro, veroteksti } from '../../oma/hinta'
import { EHDOT, OMA, TILAUS } from '../../oma/polut'
import { sido } from '../../oma/sido'
import { maksutavat, OMAT_TEKSTIT } from '../../oma/tekstit'
import { ENINTAAN } from '../../oma/tilaus'
import { metaKuvaus, nostot, omaPolku, omaTuote, tuotekoodi, vaihto } from '../../oma/tuotteet'
import NotFound from '../NotFound'

export default function OmaTuoteSivu() {
  const { pathname } = useLocation()
  const tuote = omaTuote(stripLocale(pathname).replace(/\/+$/, '').split('/').pop())
  // Avain nollaa valinnat, kun kävijä siirtyy tuotteesta toiseen.
  return tuote ? <Sivu key={tuote.slug} slug={tuote.slug} /> : <NotFound />
}

function Sivu({ slug }: { slug: string }) {
  const tuote = omaTuote(slug)!
  const to = useLocalePath()
  const siirry = useNavigate()
  const kieli = kaupanKieli(useLang())
  const t = OMAT_TEKSTIT[kieli]
  const tulossa = !kauppaToimii()
  const hinta = tuote.hintaSentit ?? 0
  const [haku, setHaku] = useSearchParams()
  const [kuva, setKuva] = useState(0)
  const [maara, setMaara] = useState(1)

  const valittu = vaihto(tuote, haku.get('v')) ?? tuote.valinta?.vaihdot[0]
  const kuvat = valittu?.kuvat ?? tuote.kuvat
  const nimi = tuote.nimi[kieli]
  const valitse = (id: string) => { setHaku((h) => { h.set('v', id); return h }, { replace: true }); setKuva(0) }
  const osta = () => siirry(`${to(TILAUS)}?${new URLSearchParams({ t: tuote.slug, ...(valittu ? { v: valittu.id } : {}), n: String(maara) })}`)
  const alt = valittu?.kuvat ? `${tuote.kuvaAlt[kieli]}, ${valittu.nimi[kieli]}` : tuote.kuvaAlt[kieli]

  return (
    <Kehys otsikko={tuote.meta.otsikko[kieli]} kuvaus={metaKuvaus(tuote)[kieli]} polku={omaPolku(tuote)} takaisin={{ polku: OMA, nimi: t.tuote.takaisin }}>
      <div className={`oma-tuote${tulossa ? ' oma-tuote--tulossa' : ''}`}>
        <div className="oma-galleria">
          <div className="oma-isokuva"><OmaKuva nimi={kuvat[kuva] ?? kuvat[0]} alt={alt} koko="(min-width: 1024px) 640px, 94vw" heti /></div>
          {kuvat.length > 1 && (
            <div className="oma-pikkukuvat">
              {kuvat.map((k, i) => (
                <button key={k} type="button" aria-pressed={i === kuva} aria-label={`${t.tuote.kuva} ${i + 1}`} onClick={() => setKuva(i)}><OmaKuva nimi={k} alt="" koko="90px" /></button>
              ))}
            </div>
          )}
          <p className="oma-huom">{t.ilmoitus.mallikuva}</p>
        </div>

        <div className="oma-osto">
          <p className="oma-merkki">{tulossa ? t.ilmoitus.merkki : t.merkki}</p>
          <h1>{nimi}</h1>
          <p className="oma-kuvaus">{tuote.kuvaus[kieli]}</p>
          {!tulossa && <p className="oma-hintarivi"><span className="oma-hinta">{euro(hinta, kieli)}</span>{veroteksti(kieli) && <span>{veroteksti(kieli)}</span>}</p>}

          {tuote.valinta && valittu && (
            <fieldset className={`oma-valinta oma-valinta--${tuote.valinta.laji === 'nimi' ? 'nimi' : tuote.valinta.vaihdot.length > 5 ? 'monta' : 'muutama'}`}>
              <legend>{tuote.valinta.otsikko[kieli]}</legend>
              {tuote.valinta.laji === 'kuva' && <p aria-live="polite"><span>{t.tuote.valittu}</span> <strong>{valittu.nimi[kieli]}</strong></p>}
              <div>
                {tuote.valinta.vaihdot.map((v) => (
                  <label key={v.id} title={v.kuvat ? v.nimi[kieli] : undefined}>
                    <input type="radio" name="v" value={v.id} checked={v.id === valittu.id} onChange={() => valitse(v.id)} />
                    {v.kuvat ? <OmaKuva nimi={v.kuvat[0]} alt={v.nimi[kieli]} koko="100px" /> : <span>{v.nimi[kieli]}</span>}
                  </label>
                ))}
              </div>
              {valittu.lause && <p className="oma-lause">{valittu.lause[kieli]}</p>}
            </fieldset>
          )}

          {tulossa && tuote.ilmoitus && <><p className="oma-kuvaus">{t.ilmoitus.eiViela}</p><IlmoitusLomake tuote={tuote.ilmoitus} vaihto={valittu?.id} kieli={kieli} /></>}
          {!tulossa && <><div className="oma-ostorivi">
            <div className="oma-maara" role="group" aria-label={t.tuote.maara}>
              <button type="button" aria-label={t.tuote.vahenna} disabled={maara === 1} onClick={() => setMaara(maara - 1)}><Minus aria-hidden="true" /></button>
              <output>{maara}</output>
              <button type="button" aria-label={t.tuote.lisaa} disabled={maara === ENINTAAN} onClick={() => setMaara(maara + 1)}><Plus aria-hidden="true" /></button>
            </div>
            <button type="button" className="ev-nappi ev-nappi--teko" onClick={osta} >
              {`${t.tuote.osta} ${euro(maara * hinta + ASETUKSET.toimituskuluSentit, kieli)}`}
            </button>
          </div>

          <dl className="oma-ehdot">
            <div><dt>{t.tuote.toimituskulu}</dt><dd>{ASETUKSET.toimituskuluSentit ? euro(ASETUKSET.toimituskuluSentit, kieli) : t.tuote.sisaltyy}</dd></div>
            <div><dt>{t.tuote.toimitusaika}</dt><dd>{t.tuote.toimitusaikaArvo(arvioituSaapuminen(new Date(), kieli))}</dd></div>
            <div><dt>{t.tuote.minne}</dt><dd>{t.tuote.minneArvo}</dd></div>
            <div><dt>{t.tuote.palautus}</dt><dd>{t.tuote.palautusArvo}</dd></div>
            <div><dt>{t.tuote.maksu}</dt><dd>{maksutavat(kieli)}</dd></div>
            <div><dt>{t.tuote.myyja}</dt><dd>{t.tuote.myyjaArvo}</dd></div>
          </dl></>}

        </div>
      </div>

      <div className={`oma-lisatiedot${tulossa ? ' oma-lisatiedot--yksi' : ''}`}>
        <div>
        <section>
          <h2>{t.tuote.tiedot}</h2>
          <dl className="oma-ehdot">
            {tuote.tiedot.map((x) => <div key={x.nimi.fi}><dt>{x.nimi[kieli]}</dt><dd>{sido(x.arvo[kieli])}</dd></div>)}
            {!tulossa && <div><dt>{t.tuote.tuotekoodi}</dt><dd>{tuotekoodi(tuote, valittu?.id)}</dd></div>}
          </dl>
        </section>
        {!tulossa && <section>
          <h2>{t.tuote.virhe}</h2>
          <p>{t.tuote.virheTeksti}</p>
          <p><Link to={`${to(EHDOT)}#virhe`}>{t.tuote.ilmoitus}</Link></p>
        </section>}
        </div>
        <div>
        <section>
          <h2>{t.tuote.turvallisuus}</h2>
          <ul className="asa-pallo-lista">{tuote.turvallisuus.map((x) => <li key={x.fi}>{x[kieli]}</li>)}</ul>
        </section>
        {!tulossa && <section>
          <h2>{t.tuote.valmistaja}</h2>
          <p>{t.tuote.valmistajaTeksti}</p>
          <p>{MYYJA.nimi}, {MYYJA.katu}, {MYYJA.postinumero} {MYYJA.kaupunki}, {MYYJA.maa[kieli]}, <a href={`mailto:${MYYJA.sahkoposti}`}>{MYYJA.sahkoposti}</a></p>
        </section>}
        </div>
      </div>

      <h2 className="asa-h2 oma-muut">{t.tuote.muut}</h2>
      <div className="oma-nelikko">{nostot(undefined, tuote.slug).map((x) => <OmaKortti key={x.slug} tuote={x} kieli={kieli} />)}</div>
    </Kehys>
  )
}
