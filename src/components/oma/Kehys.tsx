import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import ShopNav from '../ShopNav'
import Footer from '../Footer'
import { LANG_PREFIX, useLang, useLocalePath } from '../../i18n/useLang'
import { ASETUKSET, kaupanKieli, kauppaToimii, MYYJA } from '../../oma/asetukset'
import { EHDOT, PERUUTUS } from '../../oma/polut'
import { OMAT_TEKSTIT } from '../../oma/tekstit'
import '../../oma.css'

const SIVU = 'https://laplandgifts.com'

/** Omien tuotteiden sivujen yhteinen kehys: otsikkotiedot, esikatselun tieto, sisältö ja ehtolinkit. */
export default function Kehys({ otsikko, kuvaus, polku, piilossa = false, takaisin, children }: {
  otsikko: string
  kuvaus?: string
  polku: string
  /** Tilauksen vaiheet eivät kuulu hakutuloksiin. */
  piilossa?: boolean
  takaisin?: { polku: string; nimi: string }
  children: ReactNode
}) {
  const lang = useLang()
  const to = useLocalePath()
  const kieli = kaupanKieli(lang)
  const t = OMAT_TEKSTIT[kieli]
  // Muut kielet näyttävät englannin, joten ne viittaavat englanninkieliseen osoitteeseen.
  const etu = kieli === 'fi' ? `/${LANG_PREFIX.fi}` : ''
  return (
    <>
      <title>{otsikko}</title>
      {kuvaus && <meta name="description" content={kuvaus} />}
      <link rel="canonical" href={`${SIVU}${etu}${polku}/`} />
      <meta name="robots" content={piilossa ? 'noindex, follow' : 'index, follow, max-image-preview:large'} />
      <ShopNav />
      {ASETUKSET.myynti === 'esikatselu' && <p className="oma-esikatselu">{t.esikatselu}</p>}
      {!kauppaToimii() && ASETUKSET.ilmoitus === 'esikatselu' && <p className="oma-esikatselu">{t.tulossa.esikatselu}</p>}
      <main className="alasivu oma" id="main-content" tabIndex={-1}>
        <div className="ev-sisus oma-sisus">
          {takaisin && (
            <Link to={to(takaisin.polku)} className="oma-takaisin">
              <ArrowLeft aria-hidden="true" />
              {takaisin.nimi}
            </Link>
          )}
          {children}
          <nav className="oma-linkit" aria-label={t.linkit.yhteys}>
            {kauppaToimii() && <Link to={to(EHDOT)}>{t.linkit.ehdot}</Link>}
            {kauppaToimii() && <Link to={to(PERUUTUS)}>{t.linkit.peruuta}</Link>}
            <a href={`mailto:${MYYJA.sahkoposti}`}>{t.linkit.yhteys}</a>
          </nav>
        </div>
      </main>
      <Footer />
    </>
  )
}
