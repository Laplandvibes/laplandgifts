import type { Product } from '../data/types'
import { hintaTuore } from './hinnanTuoreus'

/**
 * Loppunut tuote (Vesa 23.12.2026, sääntö 115: "mitä hittoa me tällaista pidetään, jos se on loppu").
 *
 * Kaupasta loppunutta tuotetta ei näytetä missään. Se jää luetteloon (KAIKKI_TUOTTEET), mutta PRODUCTS, josta kaikki
 * sivut lukevat, ei sisällä sitä. Tuotesivu ohjaa oman hyllynsä sivulle väliaikaisesti (302), eikä sitä ole
 * sivukartassa. Merkinnän (`outOfStockSince`) kirjoittaa ja poistaa hintalukija (scripts/lue-hinnat.mjs), ei kukaan
 * käsin, joten tuote palaa kaikkialle itsestään, kun kaupassa on sitä taas. Malli A (merkki hyllyssä) on kumottu.
 */
export const onLoppu = (p: Product): boolean => Boolean(p.outOfStockSince)

/** Hinta näkyy vain, kun tuote on saatavilla ja hinta luettu enintään 10 päivää sitten. */
export const hintaNakyy = (p: Product, now: number = Date.now()): boolean => !onLoppu(p) && hintaTuore(p.priceCheckedAt, now)
