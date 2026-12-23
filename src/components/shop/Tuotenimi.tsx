import { jaaNimi } from '../../lib/nimiRivitys'

/**
 * Tuotenimi kortissa, nostossa ja tuotesivun otsikossa (Vesa 23.12.2026, sääntö 116: "karl fazer
 * -piparkakkusuklaalevy pitää olla samalla rivillä, muuten näyttää sekavalta").
 *
 * Nimi on kaksi osaa, merkki ja tuote. Kun ne mahtuvat, ne ovat samalla rivillä: "Karl Fazer -piparkakkusuklaalevy".
 * Kun eivät (puhelimen kaksipalstainen kortti on 134 px), rivi vaihtuu merkin ja tuotteen välissä, eikä kumpikaan rivi
 * ala tai pääty viivaan. Viiva on tuotteen edessä säiliön reunan ulkopuolella, joten se näkyy vain samalla rivillä
 * (index.css .lv-nimi). DOMissa on koko nimi viivoineen, joten haku ja ruudunlukija saavat oikean kirjoitusasun.
 */
export default function Tuotenimi({ nimi }: { nimi: string }) {
  const osat = jaaNimi(nimi)
  if (!osat.tuote) return <>{osat.merkki}</>
  return (
    <span className="lv-nimi" data-tiivis={osat.tiivis || undefined}>
      <span>{osat.merkki}</span>
      {osat.tiivis ? '' : ' '}
      <span>
        <span className="lv-nimi-viiva">-</span>
        {osat.tuote}
      </span>
    </span>
  )
}
