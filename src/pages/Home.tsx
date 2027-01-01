import ShopNav from '../components/ShopNav'
import Hero from '../components/Hero'
import ProductCategories from '../components/ProductCategories'
import HowItWorks from '../components/HowItWorks'
import FinlandFans from '../components/FinlandFans'
import ProductGrid from '../components/ProductGrid'
import OmaNosto from '../components/oma/OmaNosto'
import GiftGuide from '../components/GiftGuide'
import Guides from '../components/Guides'
import Newsletter from '../components/Newsletter'
import FAQ from '../components/FAQ'
import RelatedSites from '../components/RelatedSites'
import Footer from '../components/Footer'
import { useLang, LANG_PREFIX } from '../i18n/useLang'
// 🔴 Etusivun metat tulevat yhdestä lähteestä, jonka myös routes.json-
// generaattori lukee. Oma taulukko tässä tiedostossa ajautui eri mieltä
// prerenderin kanssa: selain näytti eri otsikkoa kuin hakukone.
import { HOME_META } from '../locales/homeMeta'
import ProductRail from '../shared/ads/ProductRail'
import { SuomikauppaKortti } from '../shared/ads/KampanjaKortti'
import { SUOMIKAUPPA_COPY_BY_LANG } from '../data/suomikauppaAd'
import ivaloRail from '../shared/ads/rails/ivalo'
import ivaloPicks from '../shared/ads/data/ivaloPicks'
import { saatavillaOlevat } from '../data/mainosrivit'
import KalevalaRail from '../shared/ads/KalevalaRail'
import { trackAffiliateClick } from '../lib/analytics'
import HomeAdSlots from '../shared/HomeAdSlots'
import { AD_SLOTS } from '../data/adSlots'
import { AppPromoHero } from '../components/AppPromo'
import PageCredits from '../components/PageCredits'
import { CATEGORIES } from '../data/categories'
import { taustat } from '../components/evOsat'

/** Ivalo.comin rivi näkyy vain, kun vähintään neljä sen tuotteista on myynnissä. */
const ivalo = saatavillaOlevat(ivaloPicks)

/** Open-licence photographs shown on the home page: hero, the seven category cards, the two guide covers. */
const HOME_PHOTOS = ['hero-lahjat', ...CATEGORIES.map((c) => c.image), 'hero-shop', 'store-kuksa', 'guide-craft', 'guide-itinerary', 'exp-santavillage', 'exp-korouoma']

/**
 * ETUSIVUN JÄRJESTYS (uusi ilme 23.12.2026, pohjana Vesan 5.9.2026 palaute "ei ole yhtään mietitty miksi ja mitä on missäkin").
 *
 *   1  Hero            otsikko ja lahjahaku: laji, hinta ja maa, heti kolme sopivaa lahjaa
 *   2  ProductGrid     tavara ensin (Vesa 1.8.: sivun pitää alkaa tuotteista)
 *   3  Categories      mitä Lapista kannattaa ostaa, kahdeksan ovea
 *   4  Suomi-fanit     (Vesa 7.11.: "nostaa aina tunteita")
 *   5  Lahjaopas       lukija, joka ei tiedä mitä ostaa: tilaisuus ja neljä tuotetta
 *   6  Kumppanit       Keloa kerran, Suomikauppa (ei suomeksi), Ivalo ja Kalevala samassa osiossa
 *   7  Näin ostaminen  epäilijälle: miten osto tapahtuu ja kuka vastaa paketista
 *   8  Oppaat · FAQ · Verkosto · Sovellus · Uutiskirje. Oppaan nappi vierittää uutiskirjeeseen ja kohdistaa kenttään.
 *
 * Etusivulla ovat vain mainosrivit, jotka renderöityvät kaikilla 12 kielellä (Suomikauppa ei suomeksi, koska kauppa myy ulkomaille).
 */
export default function Home() {
  const lang = useLang()
  const meta = HOME_META[lang]

  return (
    <>
      <title>{meta.title}</title>
      <meta name="description" content={meta.description} />
      {/* Per-kieli-canonical: kovakoodattu juuri ylikirjoitti prerenderin oikean
          /fi/-canonicalin ajonaikaisesti kaikilla 12 kielellä (nature-bugin sisarcase). */}
      <link rel="canonical" href={`https://laplandgifts.com/${LANG_PREFIX[lang] ? `${LANG_PREFIX[lang]}/` : ''}`} />
      <meta name="robots" content="index, follow, max-image-preview:large" />

      <div className="min-h-screen">
        <ShopNav />

        <main id="main-content" tabIndex={-1}>
          <Hero />
          <OmaNosto />
          <ProductGrid />
          <ProductCategories />
          <FinlandFans />
          <GiftGuide />

          {/* Kumppanit ja mainosrivit yhdessä osiossa. HomeAdSlots: tyhjät kortit ja premium-ruudukko eivät renderöidy (jaettu sääntö 4.9.). */}
          <section className="ev-osio" style={taustat('jaa', 'jaa')}>
            <div className="ev-sisus lg-mainokset">
              <HomeAdSlots config={AD_SLOTS} locale={lang} surface="light" wide />
              {lang !== 'fi' && (
                <SuomikauppaKortti
                  lang={lang}
                  sid="home_gifts_suomikauppa"
                  copyByLang={SUOMIKAUPPA_COPY_BY_LANG}
                  logoSrc="/images/partners/suomikauppa.png"
                  unmodifiedTiles
                  onCtaClick={(k, sid, url) => trackAffiliateClick(k, `ad_unit:${sid}`, url)}
                />
              )}
              {ivalo && (
                <ProductRail partner={ivaloRail} snapshot={ivalo} lang={lang} sid="home_gifts_ivalo" variant="light"
                  onCtaClick={(k, sid, url) => trackAffiliateClick(k, `ad_unit:${sid}`, url)} />
              )}
              <KalevalaRail lang={lang} sid="home_gifts_kalevala" variant="light"
                onCtaClick={(specKey, sid, url) => trackAffiliateClick(specKey, `ad_unit:${sid}`, url)} />
            </div>
          </section>

          <HowItWorks />
          <Guides />
          <FAQ />
          <RelatedSites />

          <section className="ev-osio lg-sovellus" style={taustat('lumi', 'lumi')}>
            <div className="ev-sisus"><AppPromoHero /></div>
          </section>

          <div className="lg-loppu">
            <PageCredits images={HOME_PHOTOS} />
          </div>
          <Newsletter />
        </main>

        <Footer />
      </div>
    </>
  )
}
