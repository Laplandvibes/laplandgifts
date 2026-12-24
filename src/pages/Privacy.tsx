import ShopNav from '../components/ShopNav'
import PrivacyContent from '../shared/Legal/PrivacyContent'
import Footer from '../components/Footer'
import { useLang, useLocalePath, type Lang } from '../i18n/useLang'
import LEGAL_META from '../locales/legalMeta.json'

const META: Record<Lang, { title: string; description: string }> = LEGAL_META['/privacy']

export default function Privacy() {
  const lang = useLang()
  const to = useLocalePath()
  const meta = META[lang]
  return (
    <>
      <title>{meta.title}</title>
      <meta name="description" content={meta.description} />
      <link rel="canonical" href={`https://laplandgifts.com${to('/privacy/')}`} />

      <ShopNav />
      <main className="asa-laki" id="main-content" tabIndex={-1}>
        <div className="ev-sisus">
          <PrivacyContent siteName="LaplandGifts" lang={lang} variant="shop" />
        </div>
      </main>
      <Footer />
    </>
  )
}
