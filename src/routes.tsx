import { Fragment, lazy, type ReactElement } from 'react'
import { Routes, Route } from 'react-router-dom'
import { LANG_PREFIX } from './i18n/useLang'
import { CATEGORIES } from './data/categories'
import { THEMES } from './data/themes'
import { BRANDS } from './data/brands'
import { boutiqueTownPaths } from './data/boutiques'
import { EHDOT, KIITOS, OMA, PERUUTUS, TESTIKASSA, TILAUS, VERKKARIT } from './oma/polut'
import { omatSivut, omatVaiheet } from './oma/reitit'
import { LUETTELO, omaPolku } from './oma/tuotteet'

const Home = lazy(() => import('./pages/Home'))
const Category = lazy(() => import('./pages/Category'))
const Theme = lazy(() => import('./pages/Theme'))
const Brand = lazy(() => import('./pages/Brand'))
const Brands = lazy(() => import('./pages/Brands'))
const Luxury = lazy(() => import('./pages/Luxury'))
const Product = lazy(() => import('./pages/Product'))
const GiftGuides = lazy(() => import('./pages/GiftGuides'))
const Specialties = lazy(() => import('./pages/Specialties'))
const MoominMugs = lazy(() => import('./pages/MoominMugs'))
const Pakuri = lazy(() => import('./pages/Pakuri'))
const Boutiques = lazy(() => import('./pages/Boutiques'))
const BoutiqueTown = lazy(() => import('./pages/BoutiqueTown'))
const Boutique = lazy(() => import('./pages/Boutique'))
const Shipping = lazy(() => import('./pages/Shipping'))
const Privacy = lazy(() => import('./pages/Privacy'))
const Terms = lazy(() => import('./pages/Terms'))
const CookiePolicy = lazy(() => import('./pages/CookiePolicy'))
const Unsubscribe = lazy(() => import('./pages/Unsubscribe'))
const OmaHylly = lazy(() => import('./pages/oma/Hylly'))
const OmaTuoteSivu = lazy(() => import('./pages/oma/OmaTuoteSivu'))
const OmaTilaus = lazy(() => import('./pages/oma/TilausSivu'))
const OmaTestikassa = lazy(() => import('./pages/oma/Testikassa'))
const OmaKiitos = lazy(() => import('./pages/oma/Kiitos'))
const OmaPeruutus = lazy(() => import('./pages/oma/PeruutusSivu'))
const OmaEhdot = lazy(() => import('./pages/oma/EhdotSivu'))
const OmaKysely = lazy(() => import('./pages/oma/Kysely'))
const OmaVerkkarit = lazy(() => import('./pages/oma/Verkkarit'))
const NotFound = lazy(() => import('./pages/NotFound'))

/**
 * Sisältöreitit ilman kieliprefixiä. Prerender ja sitemap lukevat tämän, joten
 * uusi kategoria tulee reitiksi, prerenderiin ja sitemapiin yhdellä rivillä
 * categories.ts:ssä.
 *
 * `/gift-guides` ja `/shipping` ovat mukana Task 12:sta alkaen, koska sivut
 * ovat olemassa. Reittiä ei julisteta ennen kuin sillä on sivu: muuten linkki
 * navissa veisi 404:ään, jonka päälle murupolku piirtäisi oikean näköisen
 * polun.
 */
export const CONTENT_PATHS: string[] = [
  '/',
  ...CATEGORIES.map((c) => c.slug),
  // Teemasivut tulevat datasta samoin kuin kategoriat: uusi teema saa
  // reitin, prerenderin ja sitemap-rivin yhdella rivilla themes.ts:ssa.
  ...THEMES.map((t) => `/theme/${t.id}`),
  ...BRANDS.map((b) => `/brand/${b.id}`),
  '/gift-guides',
  // Opassivu "Finnische Spezialitäten": sisältö de+en, muut kielet saavat
  // englannin (sama malli kuin /gift-guides ja /shipping ennen käännöstään).
  '/finnish-specialties',
  // Keräilijäsivu (fi+en, ks. MoominMugs.tsx). Suomenkielinen slug on
  // tarkoituksellinen: kohdetermi on suomenkielinen hakusana.
  '/harvinaiset-muumimukit',
  // Opassivu pakurista (fi+en, ks. Pakuri.tsx). Suomenkielinen slug on
  // tarkoituksellinen: kohdetermi "pakuri" on suomenkielinen hakusana.
  '/pakuri',
  '/shipping',
  '/boutiques',
  '/brands',
  '/luxury',
  // Paikkakuntapolut tulevat datasta: kynnyksen ylittävä paikkakunta saa
  // reitin, prerenderin ja sitemap-rivin ilman käsityötä.
  ...boutiqueTownPaths(),
  // LaplandVibesin omat tuotteet: hylly, tuotteet, ilmoituslista ja tilausehdot.
  ...omatSivut(),
]

/** Lakisivut. Ei sitemapiin eikä murupolkuun, mutta reitit tarvitaan. */
export const LEGAL_PATHS: string[] = ['/privacy', '/terms', '/cookie-policy', '/unsubscribe']

/** Oman kaupan tilauksen vaiheet: 200-vastaus, mutta ei hakutuloksiin eikä sivukarttaan (scripts/noindex-routes.mjs). */
export const OMA_VAIHEET: string[] = omatVaiheet()

/**
 * Polku → sivu. Mikä tahansa polku, jota tässä ei ole, on kategoriasivu:
 * Category lukee kategorian polusta itse.
 */
const ELEMENTS: Record<string, ReactElement> = {
  '/': <Home />,
  '/gift-guides': <GiftGuides />,
  '/finnish-specialties': <Specialties />,
  '/harvinaiset-muumimukit': <MoominMugs />,
  '/pakuri': <Pakuri />,
  '/shipping': <Shipping />,
  '/boutiques': <Boutiques />,
  '/brands': <Brands />,
  '/luxury': <Luxury />,
  ...Object.fromEntries(THEMES.map((t) => [`/theme/${t.id}`, <Theme />])),
  ...Object.fromEntries(BRANDS.map((b) => [`/brand/${b.id}`, <Brand />])),
  // 🔴 Ilman tätä riviä ELEMENTSin fallback tekisi /boutiques/rovaniemistä
  // kategoriasivun, joka ei löydä kategoriaa ja palauttaisi NotFoundin.
  // Vika näkyisi vasta selaimessa, ei buildissa.
  ...Object.fromEntries(boutiqueTownPaths().map((p) => [p, <BoutiqueTown />])),
  [OMA]: <OmaHylly />,
  ...Object.fromEntries(LUETTELO.map((t) => [omaPolku(t), t.kysely ? <OmaKysely slug={t.slug} /> : <OmaTuoteSivu />])),
  [VERKKARIT]: <OmaVerkkarit />,
  [EHDOT]: <OmaEhdot />,
  [TILAUS]: <OmaTilaus />,
  [TESTIKASSA]: <OmaTestikassa />,
  [KIITOS]: <OmaKiitos />,
  [PERUUTUS]: <OmaPeruutus />,
  '/privacy': <Privacy />,
  '/terms': <Terms />,
  '/cookie-policy': <CookiePolicy />,
  '/unsubscribe': <Unsubscribe />,
}

export default function AppRoutes() {
  const prefixes = Object.values(LANG_PREFIX).map((p) => (p ? `/${p}` : ''))
  return (
    <Routes>
      {prefixes.map((prefix) => (
        <Fragment key={prefix || 'en'}>
          {[...CONTENT_PATHS, ...LEGAL_PATHS, ...OMA_VAIHEET].map((path) => {
            const full = prefix + (path === '/' ? '' : path)
            const element = ELEMENTS[path] ?? <Category />
            return <Route key={full || '/'} path={full || '/'} element={element} />
          })}
          <Route path={`${prefix}/product/:slug`} element={<Product />} />
          <Route path={`${prefix}/boutique/:slug`} element={<Boutique />} />
        </Fragment>
      ))}
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
