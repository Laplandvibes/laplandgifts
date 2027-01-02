import { ASETUKSET, MYYJA, type Kieli } from './asetukset.ts'
import { palautusosoite } from './viestit.ts'

export interface Osio { id: string; otsikko: string; kappaleet: string[]; lista?: string[] }
const P = ASETUKSET.peruutusPaivat
const [A, B] = ASETUKSET.toimitusArkipaivat
const myyja = (k: Kieli) => `${MYYJA.nimi}, ${MYYJA.ytunnus}, ${MYYJA.katu}, ${MYYJA.postinumero} ${MYYJA.kaupunki}, ${MYYJA.maa[k]}`

/** Ehdot tilausvahvistuksen liitteeksi: laki vaatii ne pysyvällä tavalla (KSL 6 luku 13 §), pelkkä linkki ei riitä. */
export const ehdotTekstina = (k: Kieli) =>
  ehdot(k).map((x) => [x.otsikko, ...x.kappaleet, ...(x.lista ?? []).map((l) => `${l}\n\n____________________`)].join('\n\n')).join('\n\n\n')

/**
 * LUONNOS 1.1.2027. Pohjana kuluttajansuojalain 5 ja 6 luku, EU:n tietosuoja-asetuksen 13 artikla ja asetus 2023/988.
 * Tarkistetaan ennen avaamista.
 */
export function ehdot(k: Kieli): Osio[] {
  if (k === 'fi')
    return [
      { id: 'myyja', otsikko: 'Myyjä', kappaleet: [`Ostat tuotteen LaPeso Oy:ltä, joka ylläpitää LaplandVibesiä. ${myyja('fi')}.`, `Saat meidät kiinni sähköpostilla ${MYYJA.sahkoposti} ja puhelimella ${MYYJA.puhelin}. Nämä ehdot koskevat vain LaplandVibesin omia tuotteita. Kumppanien tuotteissa myyjä on kumppanin kauppa, ja siellä ovat voimassa sen omat ehdot.`] },
      { id: 'tilaus', otsikko: 'Hinta, tilaus ja maksu', kappaleet: [
        ASETUKSET.alvProsentti ? 'Hinnat ovat euroina ja sisältävät arvonlisäveron. Toimituskulu näkyy ennen tilaamista.' : 'Hinnat ovat euroina. Toimituskulu näkyy ennen tilaamista.',
        'Tilaus syntyy, kun maksat sen maksusivulla ja maksu menee läpi. Maksun välittää Stripe. Emme näe emmekä tallenna korttisi numeroa. Jos maksu ei onnistu, tilausta ei tehdä eikä sinulta veloiteta mitään.',
        'Saat sähköpostiisi vahvistuksen, jossa ovat tilauksen tiedot, nämä ehdot, peruutusohje ja peruutuslomake.'] },
      { id: 'toimitus', otsikko: 'Toimitus', kappaleet: [
        `Toimitamme nyt vain Suomeen. Tuote tehdään tilauksestasi painotalossa Latviassa ja lähtee sieltä suoraan sinulle. Paketti on perillä arviolta ${A}–${B} arkipäivässä ja viimeistään 30 päivän kuluttua tilauksesta.`,
        'Saat seurantatunnuksen, kun paketti lähtee. Me vastaamme paketista siihen asti, kunnes se on sinulla. Jos se katoaa tai rikkoutuu matkalla, lähetämme uuden tai palautamme rahat.',
        'Jos toimitus myöhästyy, voit antaa meille kohtuullisen lisäajan ja perua kaupan, jos tuote ei silloinkaan tule.'] },
      { id: 'peruutus', otsikko: `Peruutusoikeus ${P} päivää`, kappaleet: [
        `Voit perua tilauksen kertomatta syytä. Aikaa on ${P} päivää siitä, kun sait paketin, ja voit perua myös ennen kuin paketti tulee. Jos tilasit monta tuotetta, aika alkaa viimeisestä paketista.`,
        'Peruuta Peruuta sopimus tästä -sivulla, alla olevalla lomakkeella tai muulla selvällä viestillä, esimerkiksi sähköpostilla. Riittää, että lähetät ilmoituksen ennen kuin aika päättyy.',
        `Palautamme koko maksamasi summan, myös edullisimman toimituksen hinnan, viimeistään ${P} päivän kuluttua peruutuksesta samalla maksutavalla. Voimme odottaa, että paketti on palannut tai olet näyttänyt kuitin sen lähettämisestä.`,
        'Saat kokeilla tuotetta niin kuin kaupassa. Jos olet käyttänyt sitä enemmän, voimme vähentää palautuksesta arvon alenemisen.'] },
      { id: 'palautus', otsikko: 'Näin palautat', kappaleet: [
        `Lähetä tuote ${P} päivän kuluessa peruutuksesta osoitteeseen ${palautusosoite('fi')}. Jos peruit ennen kuin paketti tuli, aika alkaa vasta siitä, kun saat paketin. Kirjoita pakettiin tilausnumero.`,
        'Maksat palautuslähetyksen itse. Älä palauta pakettia painotaloon Latviaan, koska se ei löydä sieltä meille.'] },
      { id: 'virhe', otsikko: 'Jos tuotteessa on vikaa', kappaleet: [
        `Kerro viasta osoitteeseen ${MYYJA.sahkoposti} mahdollisimman pian. Kahden kuukauden kuluessa vian huomaamisesta tehty ilmoitus on aina ajoissa. Liitä mukaan kuva ja tilausnumero.`,
        'Lähetämme yleensä uuden tuotteen. Voit myös pyytää korjausta. Jos kumpikaan ei onnistu kohtuullisessa ajassa, saat alennusta tai rahat takaisin. Viallisen tuotteen palautus ei maksa sinulle mitään.',
        'Jos vika näkyy vuoden kuluessa, sen katsotaan olleen tuotteessa jo sen saapuessa, ellei toisin osoiteta. Vastuumme voi jatkua tätä pidempään. Alla on EU:n virallinen ilmoitus oikeuksistasi.'] },
      { id: 'riidat', otsikko: 'Jos emme pääse sopuun', kappaleet: ['Ota ensin yhteyttä meihin. Jos asia ei ratkea, voit kysyä neuvoa kuluttajaneuvonnasta (kkv.fi) ja viedä asian kuluttajariitalautakuntaan (kuluttajariita.fi). Kauppaan sovelletaan Suomen lakia.'] },
      { id: 'tietosuoja', otsikko: 'Tietosuoja', kappaleet: [
        'Rekisterinpitäjä on LaPeso Oy. Tarvitsemme nimesi, osoitteesi, sähköpostisi ja tilauksesi tiedot, jotta voimme täyttää kaupan. Ilman niitä emme voi toimittaa tuotetta.',
        'Annamme nimesi, osoitteesi ja tilaamasi tuotteen tiedot painotalolle (Printful), joka tekee tuotteen, ja kuljetusyritykselle, joka tuo sen. Maksun käsittelee Stripe, ja viestit lähtevät Resendin kautta. Osa näistä yrityksistä voi käsitellä tietoja myös EU:n ulkopuolella, jolloin suojana ovat EU:n hyväksymät sopimusehdot.',
        'Säilytämme kirjanpitoon kuuluvat tilaustiedot vähintään kuusi vuotta sen vuoden lopusta, jona tilikausi päättyi, koska laki vaatii sitä. Emme käytä tilaustasi markkinointiin emmekä lisää sinua uutiskirjeen tilaajaksi.',
        `Voit pyytää tietosi nähtäväksi, korjattavaksi tai poistettavaksi osoitteesta ${MYYJA.sahkoposti}. Voit myös valittaa tietosuojavaltuutetulle (tietosuoja.fi).`] },
      { id: 'lomake', otsikko: 'Peruutuslomake', kappaleet: [`Kopioi tämä sähköpostiin tai lähetä kirjeenä. Vastaanottaja on ${myyja('fi')}, ${MYYJA.sahkoposti}.`], lista: ['Ilmoitan, että haluan peruuttaa tekemäni sopimuksen seuraavista tuotteista', 'Tilausnumero', 'Tilauspäivä ja vastaanottopäivä', 'Nimi', 'Osoite', 'Allekirjoitus, jos lomake lähetetään paperilla', 'Päiväys'] },
    ]
  return [
    { id: 'myyja', otsikko: 'Seller', kappaleet: [`You buy from LaPeso Oy, the company behind LaplandVibes. ${myyja('en')}.`, `Reach us by email at ${MYYJA.sahkoposti} or by phone on ${MYYJA.puhelin}. These terms cover LaplandVibes’ own products only. Partner products are sold by the partner’s shop on its own terms.`] },
    { id: 'tilaus', otsikko: 'Price, order and payment', kappaleet: [
      ASETUKSET.alvProsentti ? 'Prices are in euros and include VAT. The delivery cost is shown before you order.' : 'Prices are in euros. The delivery cost is shown before you order.',
      'The order is placed when you pay on the payment page and the payment goes through. Stripe handles the payment. We never see or store your card number. If the payment fails, no order is placed and you are not charged.',
      'You get a confirmation by email with the order details, these terms, the withdrawal instructions and the withdrawal form.'] },
    { id: 'toimitus', otsikko: 'Delivery', kappaleet: [
      `For now we deliver to Finland only. Your item is made to order at a print house in Latvia and sent straight to you. It should arrive in ${A}–${B} working days and no later than 30 days after you order.`,
      'We send a tracking code when the parcel leaves. The parcel is our responsibility until you have it. If it gets lost or breaks on the way, we send a new one or refund you.',
      'If delivery is late, you can give us a reasonable extra period and cancel the purchase if the item still does not arrive.'] },
    { id: 'peruutus', otsikko: `${P} days to change your mind`, kappaleet: [
      `You can withdraw without giving a reason. You have ${P} days from the day you receive the parcel, and you can also withdraw before it arrives. If you ordered several items, the time starts from the last parcel.`,
      'Use the Withdraw from contract here page, the form below or any other clear message such as an email. It is enough to send it before the time runs out.',
      `We refund the full amount you paid, including the cheapest delivery, within ${P} days of your withdrawal and to the same payment method. We may wait until the parcel is back or you have shown us the posting receipt.`,
      'You may try the item as you would in a shop. If you have used it more than that, we can deduct the loss in value from the refund.'] },
    { id: 'palautus', otsikko: 'How to return', kappaleet: [
      `Post the item within ${P} days of withdrawing to ${palautusosoite('en')}. If you withdrew before the parcel arrived, the time starts when you receive it. Write the order number on the parcel.`,
      'You pay for the return parcel. Please do not send it to the print house in Latvia, because it will not reach us from there.'] },
    { id: 'virhe', otsikko: 'If something is wrong', kappaleet: [
      `Tell us at ${MYYJA.sahkoposti} as soon as you can. A message sent within two months of noticing the fault is always in time. Add a photo and your order number.`,
      'We usually send a new item. You can also ask for a repair. If neither works out within a reasonable time, you get a price reduction or your money back. Returning a faulty item costs you nothing.',
      'If the fault shows within a year, it is taken to have been there on arrival unless shown otherwise. Our responsibility can last longer than that. The official EU notice on your rights is below.'] },
    { id: 'riidat', otsikko: 'If we cannot agree', kappaleet: ['Contact us first. If that does not settle it, you can ask the Finnish Consumer Advisory Services (kkv.fi) and take the matter to the Consumer Disputes Board (kuluttajariita.fi). Finnish law applies.'] },
    { id: 'tietosuoja', otsikko: 'Privacy', kappaleet: [
      'LaPeso Oy is the data controller. We need your name, address, email and order details to fulfil the purchase. Without them we cannot deliver.',
      'We pass your name, address and the item you ordered to the print house (Printful) that makes it and to the carrier that brings it. Stripe handles the payment and our emails are sent through Resend. Some of these companies may process data outside the EU, protected by contract terms approved by the EU.',
      'We keep order details that belong to our accounts for at least six years from the end of the year in which the financial year ended, as the law requires. We do not use your order for marketing or add you to the newsletter.',
      `You can ask to see, correct or delete your data at ${MYYJA.sahkoposti}. You can also complain to the Data Protection Ombudsman (tietosuoja.fi).`] },
    { id: 'lomake', otsikko: 'Withdrawal form', kappaleet: [`Copy this into an email or send it by post to ${myyja('en')}, ${MYYJA.sahkoposti}.`], lista: ['I hereby give notice that I withdraw from my contract for the following goods', 'Order number', 'Ordered on and received on', 'Name', 'Address', 'Signature, if sent on paper', 'Date'] },
  ]
}
