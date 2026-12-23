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
 * Nimi on kaksi osaa, merkki ja tuote. Kun ne mahtuvat, ne ovat samalla rivillä: "Karl Fazer -piparkakkusuklaalevy".
 * Kun eivät (puhelimen kaksipalstainen kortti on 134 px), rivi vaihtuu merkin ja tuotteen välissä, eikä kumpikaan rivi
 * ala tai pääty viivaan. Viiva on tuotteen edessä säiliön reunan ulkopuolella, joten se näkyy vain samalla rivillä
 * (index.css .lv-nimi). DOMissa on koko nimi viivoineen, joten haku ja ruudunlukija saavat oikean kirjoitusasun.
 */
export default function Tuotenimi({ nimi, lang }: { nimi: string; lang: Lang }) {
  const osat = jaaNimi(nimi, lang)
  // Selaimen oma tavutus pois: se katkoi lyhyetkin sanat (saksa, "Salmiakki-ruutu"), vaikka ne mahtuvat seuraavalle riville.
  if (!osat.tuote) return <span className="hyphens-manual">{sanat(osat.merkki)}</span>
  return (
    <span className="lv-nimi hyphens-manual" data-tiivis={osat.tiivis || undefined}>
      <span>{sanat(osat.merkki)}</span>
      {osat.tiivis ? '' : ' '}
      <span>
        <span className="lv-nimi-viiva">-</span>
        {sanat(osat.tuote)}
      </span>
    </span>
  )
}
