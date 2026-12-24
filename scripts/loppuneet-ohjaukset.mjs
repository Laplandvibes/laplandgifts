/**
 * Loppuneiden tuotteiden väliaikaiset ohjaukset (Vesa 23.12.2026, sääntö 115). Ajetaan rakennuksen lopussa: lisää
 * dist/_redirects-tiedostoon 302-rivit kaikilla 12 kielellä tuotteen osoitteesta oman hyllyn kohdalle.
 *
 * Väliaikainen (302) eikä pysyvä (301), koska tuote palaa: kun hintalukija poistaa merkinnän, seuraava rakennus ei
 * enää kirjoita riviä ja tuotesivu on taas omassa osoitteessaan, sivukartassa ja kielilinkeissä.
 *
 * Cloudflare Pages lukee enintään 2 000 kiinteää riviä. Jos raja ylittyisi, vinoviivattomat muodot jätetään pois
 * (ne antavat silloin 404:n), ja jos sekään ei riitä, rakennus kaatuu eikä yksikään ohjaus katoa hiljaa.
 */
import { appendFileSync, existsSync, readFileSync } from 'node:fs'
import { LOPPUNEET } from '../src/data/products.ts'
import { CATEGORIES } from '../src/data/categories.ts'
import { subgroupOf } from '../src/data/subgroups.ts'

const RAJA = 2000
const KIELET = ['', '/fi', '/de', '/ja', '/es', '/br', '/cn', '/kr', '/fr', '/it', '/nl', '/sv']
const TIEDOSTO = process.argv[2] ?? 'dist/_redirects'

export function ohjausrivit(loppuneet, vinoviivattomat = true) {
  return loppuneet.flatMap((p) => {
    const hylly = CATEGORIES.find((c) => c.id === p.category)?.slug
    if (!hylly) throw new Error(`${p.slug}: kategorian ${p.category} sivua ei löydy`)
    return KIELET.flatMap((k) => {
      const kohde = `${k}${hylly}/#${subgroupOf(p.slug)}`
      const rivit = [`${k}/product/${p.slug}/ ${kohde} 302`]
      if (vinoviivattomat) rivit.push(`${k}/product/${p.slug} ${kohde} 302`)
      return rivit
    })
  })
}

if (process.argv[1]?.replaceAll('\\', '/').endsWith('scripts/loppuneet-ohjaukset.mjs')) {
  if (!existsSync(TIEDOSTO)) { console.error(`[loppuneet] ${TIEDOSTO} puuttuu`); process.exit(1) }
  const nykyiset = readFileSync(TIEDOSTO, 'utf8').split('\n').filter((r) => r.trim() && !r.trim().startsWith('#')).length
  let rivit = ohjausrivit(LOPPUNEET)
  if (nykyiset + rivit.length > RAJA) rivit = ohjausrivit(LOPPUNEET, false)
  if (nykyiset + rivit.length > RAJA) { console.error(`[loppuneet] ohjauksia ${nykyiset + rivit.length}, raja ${RAJA}`); process.exit(1) }
  if (rivit.length) appendFileSync(TIEDOSTO, `\n# Loppuneet tuotteet, väliaikainen (scripts/loppuneet-ohjaukset.mjs)\n${rivit.join('\n')}\n`)
  console.log(`[loppuneet] ${LOPPUNEET.length} tuotetta, ${rivit.length} ohjausriviä, yhteensä ${nykyiset + rivit.length}/${RAJA}`)
}
