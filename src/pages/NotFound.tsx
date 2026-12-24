import ShopNav from '../components/ShopNav'
import Footer from '../components/Footer'
import { useLang, useLocalePath } from '../i18n/useLang'
import { COPY } from '../locales/copy'
import { SHOP_COPY } from '../locales/shopCopy'
import SharedNotFound from '../shared/NotFound'

export default function NotFound() {
  const lang = useLang()
  const to = useLocalePath()
  const t = COPY[lang].nav

  return (
    <>
      <ShopNav />
      <SharedNotFound
        lang={lang}
        siteName="LaplandGifts"
        homeHref={to('/')}
        variant="light"
        accentHex="#DB2777"
        className="asa-404"
        links={[
          { href: to('/design'), label: t.categories },
          { href: to('/gift-guides'), label: t.guides },
          { href: to('/boutiques'), label: SHOP_COPY[lang].boutique.hubTitle },
        ]}
      />
      <Footer />
    </>
  )
}
