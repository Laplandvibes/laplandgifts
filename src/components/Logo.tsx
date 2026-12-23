import { Link } from 'react-router-dom'
import type { CSSProperties } from 'react'
import { useLocalePath } from '../i18n/useLang'
import Sanamerkki, { SANAMERKKI_SUHDE } from './Sanamerkki'

// Koko puhelimella ja tabletilla vapaan tilan mukaan (index.css LV-NAV-SANAMERKKI ja shared/uusiIlme/ylapalkki.css, .lv-wm).
const WM_STYLE = { '--lv-wm-k': SANAMERKKI_SUHDE, '--lv-wm-max-md': '30px' } as CSSProperties

/** Yläpalkin sanamerkki. Linkki etusivulle on tässä, joten kutsuja ei kääri sitä toiseen linkkiin. */
export default function Logo({ pohja }: { pohja?: 'tumma' | 'vaalea' }) {
  const lp = useLocalePath()
  return (
    <Link to={lp('/')} className="flex min-h-11 items-center">
      <span translate="no" className="notranslate lv-wm inline-block text-2xl leading-none sm:text-3xl" data-lv-sanamerkki="" style={WM_STYLE}>
        <Sanamerkki pohja={pohja} />
      </span>
    </Link>
  )
}
