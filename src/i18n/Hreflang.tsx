import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { stripLocale, useLang } from './useLang'
import { NATIVE_LOCALES } from './nativeLocales'

const BASE = 'https://laplandgifts.com'
const LANGS: Array<{ code: string; prefix: string }> = [
  { code: 'en', prefix: '' },
  { code: 'fi', prefix: '/fi' },
  { code: 'de', prefix: '/de' },
  { code: 'ja', prefix: '/ja' },
  { code: 'es', prefix: '/es' },
  { code: 'pt-BR', prefix: '/br' },
  { code: 'zh-CN', prefix: '/cn' },
  { code: 'ko', prefix: '/kr' },
  { code: 'fr', prefix: '/fr' },
  { code: 'it', prefix: '/it' },
  { code: 'nl', prefix: '/nl' },
  { code: 'sv', prefix: '/sv' },
]

/**
 * Emits hreflang alternates for the current page across all 11 locales (+ x-default).
 * Cleans up its own link tags on unmount/route change.
 *
 * A route in NATIVE_LOCALES lists only its native locales, and a locale outside that list
 * (which serves the English page) lists only English: the same rule as the prerenderer
 * (`nativeLocales` in scripts/routes.json). Until 2026-11-29 this listed all twelve on those
 * pages while the prerendered HTML listed two (gate:og-js hreflang conflict on 10 live URLs).
 */
export default function Hreflang() {
  const { pathname } = useLocation()
  const lang = useLang()
  useEffect(() => {
    const bare = stripLocale(pathname)
    const native = NATIVE_LOCALES[bare.replace(/\/+$/, '') || '/']
    const langs = native
      ? LANGS.filter(({ code }) => (native.includes(lang) ? native.includes(code) : code === 'en'))
      : LANGS
    const created: HTMLLinkElement[] = []
    for (const { code, prefix } of langs) {
      // Trailing-slash form matches the prerendered HTML and sitemap.xml
      // (no-slash URLs 308-redirect on Cloudflare Pages).
      const href = `${BASE}${prefix}${bare === '/' ? '' : bare}`.replace(/\/?$/, '/')
      const link = document.createElement('link')
      link.rel = 'alternate'
      link.hreflang = code
      link.href = href
      link.dataset.lvHreflang = '1'
      document.head.appendChild(link)
      created.push(link)
    }
    const xDefault = document.createElement('link')
    xDefault.rel = 'alternate'
    xDefault.hreflang = 'x-default'
    // x-default = the page's own EN URL, trailing-slash form.
    xDefault.href = `${BASE}${bare === '/' ? '' : bare}`.replace(/\/?$/, '/')
    xDefault.dataset.lvHreflang = '1'
    document.head.appendChild(xDefault)
    created.push(xDefault)
    return () => {
      for (const el of created) el.remove()
    }
  }, [pathname, lang])
  return null
}
