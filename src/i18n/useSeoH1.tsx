import type { ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { useLang, stripLocale } from './useLang'
import SEO_H1 from '../locales/seoH1.json'

const H1 = SEO_H1 as Record<string, Partial<Record<string, string>>>

/**
 * Sivun H1 OpenSEO-taulukosta (sääntö 135, 24.12.2026). Jos reitille ei ole
 * taulukossa omaa H1:tä, palautetaan sivun oma otsikko ennallaan.
 */
export function useSeoH1<T>(fallback: T): T | string {
  const lang = useLang()
  const { pathname } = useLocation()
  const path = stripLocale(pathname).replace(/\/+$/, '') || '/'
  return H1[path]?.[lang] ?? fallback
}

export function SeoH1Text({ fallback }: { fallback: ReactNode }) {
  return <>{useSeoH1(fallback)}</>
}
