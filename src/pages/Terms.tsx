import ShopNav from '../components/ShopNav'
import TermsContent from '../shared/Legal/TermsContent'
import Footer from '../components/Footer'
import { useLang, useLocalePath, type Lang } from '../i18n/useLang'
import LEGAL_META from '../locales/legalMeta.json'

const META: Record<Lang, { title: string; description: string }> = LEGAL_META['/terms']

export default function Terms() {
  const lang = useLang()
  const to = useLocalePath()
  const meta = META[lang]
  return (
    <>
      <title>{meta.title}</title>
      <meta name="description" content={meta.description} />
      <link rel="canonical" href={`https://laplandgifts.com${to('/terms/')}`} />

      <ShopNav />
      <main className="asa-laki" id="main-content" tabIndex={-1}>
        <div className="ev-sisus">
          <TermsContent siteName="LaplandGifts" siteUrl="laplandgifts.com" lang={lang} variant="shop" />
        </div>
      </main>
      <Footer />
    </>
  )
}
