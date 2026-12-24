import { useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import { useLang } from '../i18n/useLang'
import type { Lang } from '../i18n/useLang'
import { johdantoPitka } from '../shared/uusiIlme/johdanto'

/**
 * Etusivun osat hubin järjestelmästä (shared/uusiIlme/osat.css, luokat ev-*): osion otsikko, nuoli ja taustaliuku.
 * Osion alaväri (`ala`) on aina seuraavan osion yläväri (`yla`), joten rajakohdassa väri ei taitu.
 */
const VARIT = { lumi: 'var(--ev-lumi)', jaa: 'var(--ev-jaa)' } as const
type Vari = keyof typeof VARIT

// eslint-disable-next-line react-refresh/only-export-components
export const taustat = (yla: Vari, ala: Vari): CSSProperties =>
  ({ '--yla': VARIT[yla], '--ala': VARIT[ala], ...(yla === ala ? { '--keski': VARIT[ala] } : {}) }) as CSSProperties

export function Nuoli() {
  return (
    <svg className="ev-nuoli" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

export function OsionOtsikko({ otsikko, johdanto, id, children }: { otsikko: ReactNode; johdanto?: string; id?: string; children?: ReactNode }) {
  return (
    <header className={johdantoPitka(johdanto) ? 'ev-ots ev-ots--vasen' : 'ev-ots'}>
      <div>
        <h2 id={id}>{otsikko}</h2>
        {johdanto && <p className="ev-ots-johdanto">{johdanto}</p>}
      </div>
      {children && <div className="ev-ots-oikea">{children}</div>}
    </header>
  )
}

const NAYTA_KAIKKI: Record<Lang, string> = {
  en: 'Show all', fi: 'Näytä kaikki', sv: 'Visa alla', de: 'Alle anzeigen', fr: 'Tout afficher', es: 'Ver todo', it: 'Mostra tutto',
  'pt-BR': 'Ver tudo', nl: 'Alles tonen', ja: 'すべて表示', 'zh-CN': '显示全部', ko: '모두 보기',
}

/** Tuoteruudukko: puhelimella neljä ensimmäistä ja nappi (SAANNOT 53), muualla kaikki. Tuotteet ja linkit ovat sivulla koko ajan. */
export function Tuotelista({ children, className = '' }: { children: ReactNode; className?: string }) {
  const lang = useLang()
  const [kaikki, setKaikki] = useState(false)
  return (
    <>
      <div className={`lg-lista ${className}`} data-kaikki={kaikki ? '' : undefined}>{children}</div>
      {!kaikki && (
        <button type="button" onClick={() => setKaikki(true)} className="ev-nappi ev-nappi--toinen lg-nayta-kaikki">
          {NAYTA_KAIKKI[lang]}
        </button>
      )}
    </>
  )
}
