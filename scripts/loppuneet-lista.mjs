/**
 * Loppuneiden tuotteiden lista muille (sääntö 115): hubi, sovellus ja muut sivustot jättävät samat tuotteet pois.
 * Käyttö: node scripts/loppuneet-lista.mjs [polku]. Hintalukija kutsuu tätä joka ajon lopussa (--kirjoita).
 * Kansiossa voi olla muiden sivustojen löytämiä rivejä: vain laplandgiftsin omat vaihdetaan.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'
import { LOPPUNEET } from '../src/data/products.ts'
import { PARTNERS } from '../src/data/partners.ts'

const POLKU = process.argv[2] ?? 'C:/Users/pesol/OpenBot/Shared/tuotteiden-saatavuus/loppuneet.json'
const vanha = existsSync(POLKU) ? JSON.parse(readFileSync(POLKU, 'utf8')) : { tuotteet: [] }
const omat = LOPPUNEET.map((p) => ({
  tuotetunnus: p.slug, nimi: p.name.fi, kauppa: PARTNERS[p.partnerId].name, osoite: p.partnerProductUrl, paiva: p.outOfStockSince, lahde: 'laplandgifts',
}))
const tuotteet = [...vanha.tuotteet.filter((t) => t.lahde !== 'laplandgifts'), ...omat]
mkdirSync(dirname(POLKU), { recursive: true })
writeFileSync(POLKU, `${JSON.stringify({ paivitetty: new Date().toISOString(), ohje: 'Näitä tuotteita ei näytetä missään (sääntö 115). Vertaa osoitteella: sama tuote voi olla eri sivustolla eri tunnuksella.', tuotteet }, null, 2)}\n`)
console.log(`[loppuneet] ${omat.length} tuotetta laplandgiftsistä, yhteensä ${tuotteet.length} → ${POLKU}`)
