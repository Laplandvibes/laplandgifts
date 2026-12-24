import { Fragment } from 'react'
import type { Lang } from '../../i18n/useLang'
import { jaaNimi } from '../../lib/nimiRivitys'

/** Pitkä yhdyssana siirtyy kokonaan seuraavalle riville ja katkeaa osien välistä vain, jos se ei mahdu yhdelle riville. */
const sanat = (teksti: string) =>
  teksti.split(' ').map((s, i) => (
    <Fragment key={i}>
      {i > 0 && ' '}
      {/[\u00ad-]/.test(s) ? <span className="inline-block max-w-full">{s}</span> : s}
    </Fragment>
  ))

/**
 * Tuotenimi kortissa, nostossa ja tuotesivun otsikossa (Vesa 23.12.2026, sääntö 116: "karl fazer
 * -piparkakkusuklaalevy pitää olla samalla rivillä, muuten näyttää sekavalta").
 *
 * Merkki ja tuotteen ensimmäinen sana ovat samalla rivillä aina, kun ne mahtuvat: "Iittala Kivi -kynttilälyhty". Kun
 * eivät (puhelimen kaksipalstainen kortti on 134 px), rivi vaihtuu niiden välissä eikä kumpikaan rivi ala tai pääty
 * viivaan. Sanat ovat rivittyviä laatikoita, ja viiva on tuotteen edessä: rivin alussa se jää säiliön vasemman reunan
 * ulkopuolelle ja leikkautuu (index.css .lv-nimi). DOMissa on koko nimi viivoineen hakua ja ruudunlukijaa varten.
 */
export default function Tuotenimi({ nimi, lang }: { nimi: string; lang: Lang }) {
  const { merkki, tuote, tiivis } = jaaNimi(nimi, lang)
  // Selaimen oma tavutus pois: se katkoi lyhyetkin sanat (saksa, "Salmiakki-ruutu"), vaikka ne mahtuvat seuraavalle riville.
  if (!tuote) return <span className="hyphens-manual">{sanat(merkki)}</span>
  const alku = merkki.split(' ')
  return (
    <span className="lv-nimi hyphens-manual">
      {alku.map((s, i) => (
        <Fragment key={i}>
          <span data-ennen-viivaa={i === alku.length - 1 ? (tiivis ? 'kiinni' : 'vali') : undefined}>{s}</span>
          {i < alku.length - 1 || !tiivis ? ' ' : ''}
        </Fragment>
      ))}
      {tuote.split(' ').map((s, i) => (
        <Fragment key={i}>
          {i > 0 && ' '}
          <span>
            {i === 0 && <span className="lv-nimi-viiva">-</span>}
            {s}
          </span>
        </Fragment>
      ))}
    </span>
  )
}
