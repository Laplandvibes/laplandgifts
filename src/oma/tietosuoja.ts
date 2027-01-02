import type { Kieli } from './asetukset.ts'

/** Tietosuojaselosteen kohta ilmoituslistasta (GDPR 13 artikla). Säilytysajat ovat samat kuin palvelimen siivouksessa (merch_waitlist_siivous). */
export const TIETOSUOJA: Record<Kieli, { paivitetty: string; otsikko: string; kohdat: [string, string][]; oikeudet: string }> = {
  fi: {
    paivitetty: 'Päivitetty tammikuussa 2027',
    otsikko: 'Ilmoita minulle, kun tuote tulee myyntiin',
    kohdat: [
      ['Mitä keräämme', 'Tämä täydentää kohtia 2, 5 ja 6. Kun pyydät ilmoituksen omasta tuotteestamme, tallennamme sähköpostiosoitteesi, tuotteen, jota odotat, ja valitsemasi hahmon tai paikan. Tallennamme myös kielen, suostumuksesi sanamuodon ja ajan sekä sen, mistä palvelusta tulit sivulle, jos linkki kertoo sen.'],
      ['Mihin käytämme tietoja', 'Lähetämme sinulle ensin viestin, jossa vahvistat osoitteesi. Kun tuote tulee myyntiin, lähetämme yhden viestin siitä. Laskemme lisäksi, kuinka moni odottaa kutakin tuotetta. Et liity uutiskirjeen tilaajaksi.'],
      ['Millä perusteella', 'Peruste on suostumuksesi (GDPR 6 artiklan 1 kohdan a alakohta). Voit perua sen milloin tahansa vahvistusviestin linkistä tai kirjoittamalla meille, ja poistamme silloin tietosi.'],
      ['Kuka tietoja käsittelee', 'Tiedot ovat Supabasen tietokannassa, ja viestit lähtevät Resendin kautta. Emme anna niitä mainostajille emmekä tuotteiden valmistajalle.'],
      ['Kuinka kauan säilytämme', 'Jos et vahvista osoitettasi, poistamme tiedot 30 päivän kuluttua. Jos vahvistat, poistamme ne kolmen päivän kuluessa siitä, kun olemme kertoneet myynnin alkamisesta. Jos myynti ei ala, poistamme ne viimeistään vuoden kuluttua vahvistuksesta.'],
    ],
    oikeudet: 'Voit pyytää tietosi nähtäväksi, oikaistavaksi tai poistettavaksi. Kirjoita osoitteeseen',
  },
  en: {
    paivitetty: 'Updated in January 2027',
    otsikko: 'Notify me when a product goes on sale',
    kohdat: [
      ['What we collect', 'This adds to sections 2, 5 and 6. When you ask to be told about one of our own products, we store your email address, the product you are waiting for and the character or place you picked. We also store your language, the wording and time of your consent and, if the link tells us, the service you came from.'],
      ['What we use it for', 'We first send you an email in which you confirm your address. When the product goes on sale, we send you one email about it. We also count how many people are waiting for each product. You are not added to the newsletter.'],
      ['Legal basis', 'The legal basis is your consent (GDPR Art. 6(1)(a)). You can withdraw it at any time with the link in the confirmation email or by writing to us, and we then delete your details.'],
      ['Who handles the data', 'The data is stored in a Supabase database and the emails are sent through Resend. We do not give it to advertisers or to the manufacturer of the products.'],
      ['How long we keep it', 'If you do not confirm your address, we delete the data after 30 days. If you do, we delete it within three days of telling you that sales are open. If sales never open, we delete it no later than one year after you confirmed.'],
    ],
    oikeudet: 'You can ask to see, correct or delete your data. Write to',
  },
}
