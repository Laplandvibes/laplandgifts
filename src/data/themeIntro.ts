import { PRODUCTS } from './products.ts'
import { THEME_COPY } from '../locales/themeCopy.ts'
import type { ThemeId } from './themes'
import type { Lang } from '../i18n/useLang'

/**
 * Teemasivun johdanto ja hakukuvaus. Jouluteeman lause alkaa kalentereilla: kun kaikki kalenterit ovat loppu kaupasta
 * (sääntö 115), ne jäävät lauseesta pois ja palaavat, kun kalentereita on taas.
 */
export function themeIntro(id: ThemeId, lang: Lang): string {
  const teksti = THEME_COPY[lang].intro[id]
  if (id !== 'christmas' || PRODUCTS.some((p) => /calendar/.test(p.slug))) return teksti
  const ilman = teksti.replace(/^[^,、，]+[,、，]\s*/u, '')
  return ilman.charAt(0).toLocaleUpperCase(lang) + ilman.slice(1)
}
