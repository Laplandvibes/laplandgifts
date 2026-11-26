import type { Product } from '../data/types'
import { hintaTuore } from './hinnanTuoreus'

/**
 * Loppunut tuote luettelossa (Vesa 26.11.2026: malli A, "merkki hyllyssä").
 *
 * Miksi: viikkoajo löysi 26.11. aamulla 11 loppunutta tuotetta, ja jokainen oli vaatinut käsin tehdyn korvaajan
 * (uusi tuote, kumppanin kuva, tekstit 12 kielellä, ohjaukset). Saman päivän iltana neljä oli palannut kauppaan, ja
 * 19.11. korvatuista kaksi palasi viikossa. Loppunut tuote ei siksi katoa eikä vaihdu heti: kortti jää hyllyyn
 * viimeiseksi merkillä "Tilapäisesti loppu" (rivit pysyvät täysinä), tuotesivulla ostonapin tilalla kerrotaan
 * loppumisesta ja näytetään saman hyllyn saatavilla olevat tuotteet. Korvaajaa ehdotetaan vasta, kun tuote on ollut
 * loppu kahdessa peräkkäisessä viikkoajossa tai kaupan tuotesivu on poistettu (scripts/lue-hinnat.mjs).
 *
 * Merkinnän (`outOfStockSince`) kirjoittaa ja poistaa lukija, ei kukaan käsin.
 */
export const onLoppu = (p: Product): boolean => Boolean(p.outOfStockSince)

/** Hinta näkyy vain, kun tuote on saatavilla ja hinta luettu enintään 10 päivää sitten. */
export const hintaNakyy = (p: Product, now: number = Date.now()): boolean => !onLoppu(p) && hintaTuore(p.priceCheckedAt, now)

/**
 * Saatavilla olevat ensin, loppuneet perään, kumpikin ryhmä omassa järjestyksessään. Ruudukko pysyy saman
 * kokoisena (mitään ei piiloteta), ja nosto, joka leikkaa listan alusta (`.slice(0, n)`), ottaa loppuneen vain,
 * jos saatavilla olevia ei ole tarpeeksi.
 */
export function loppuViimeiseksi<T extends Product>(products: T[]): T[] {
  return [...products.filter((p) => !onLoppu(p)), ...products.filter(onLoppu)]
}
