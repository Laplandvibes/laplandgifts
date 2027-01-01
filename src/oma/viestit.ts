import { ASETUKSET, MYYJA, type Kieli } from './asetukset.ts'
import { arvioituSaapuminen, euro, prosentti } from './hinta.ts'
import { EHDOT, PERUUTUS } from './polut.ts'
import { summa, type Tilaus, type ViestiId } from './tilaus.ts'
import { omaTuote, vaihto } from './tuotteet.ts'

/** Asiakkaan viestit puhtaana tekstinä. Brändipohja lisätään lähetyksessä, sisältö on tässä kerran. */
export interface Viesti { aihe: string; kappaleet: string[]; liite?: 'ehdot' }

const SIVU = 'https://laplandgifts.com'
const osoite = (kieli: Kieli, polku: string) => `${SIVU}${kieli === 'fi' ? '/fi' : ''}${polku}/`

export function rivinNimi(slug: string, v: string | undefined, kieli: Kieli): string {
  const t = omaTuote(slug)
  if (!t) return slug
  const x = vaihto(t, v)
  return x ? `${t.nimi[kieli]}, ${x.nimi[kieli]}` : t.nimi[kieli]
}

export const palautusosoite = (kieli: Kieli) => `${MYYJA.nimi}, ${MYYJA.katu}, ${MYYJA.postinumero} ${MYYJA.kaupunki}, ${MYYJA.maa[kieli]}`

export function aikaleima(iso: string, kieli: Kieli): string {
  return new Intl.DateTimeFormat(kieli === 'fi' ? 'fi-FI' : 'en-GB', { dateStyle: 'long', timeStyle: 'short', timeZone: 'Europe/Helsinki' }).format(new Date(iso))
}

export function viesti(id: ViestiId, t: Tilaus): Viesti {
  const fi = t.kieli === 'fi'
  const s = summa(t)
  const rivit = t.rivit.map((r) => `${r.maara} × ${rivinNimi(r.slug, r.vaihto, t.kieli)}, ${euro(r.maara * r.kplSentit, t.kieli)}`)
  const vero = s.alv ? (fi ? `Summassa on arvonlisäveroa ${euro(s.vero, t.kieli)} (${prosentti(s.alv, t.kieli)}).` : `The total includes ${euro(s.vero, t.kieli)} VAT (${prosentti(s.alv, t.kieli)}).`) : ''
  const o = t.osoite
  const perille = o ? `${o.nimi}, ${o.katu}, ${o.postinumero} ${o.kaupunki}` : ''
  const saapuu = arvioituSaapuminen(new Date(t.luotu), t.kieli)
  const allekirjoitus = fi ? `Terveisin LaplandVibes, ${MYYJA.nimi}, ${MYYJA.ytunnus}, ${MYYJA.sahkoposti}, ${MYYJA.puhelin}` : `LaplandVibes, ${MYYJA.nimi}, ${MYYJA.ytunnus}, ${MYYJA.sahkoposti}, ${MYYJA.puhelin}`
  const koko = (aihe: string, ...k: string[]): Viesti => ({ aihe, kappaleet: [...k.filter(Boolean), allekirjoitus] })

  switch (id) {
    case 'vahvistus':
      return { liite: 'ehdot', ...(fi
        ? koko(`Kiitos tilauksesta ${t.numero}`, 'Maksu on tullut perille, ja tuote tehdään sinulle seuraavaksi.', ...rivit,
            t.toimitusSentit ? `Toimitus ${euro(t.toimitusSentit, t.kieli)}` : 'Toimitus sisältyy hintaan.', `Maksoit yhteensä ${euro(s.loppusumma, t.kieli)}. ${vero}`,
            `Paketti tulee osoitteeseen ${perille} arviolta ${saapuu} Saat seurantatunnuksen, kun se lähtee.`,
            `Voit perua tilauksen heti, ja paketin saatuasi sinulla on ${ASETUKSET.peruutusPaivat} päivää aikaa muuttaa mielesi. Peruminen onnistuu osoitteessa ${osoite(t.kieli, PERUUTUS)}. Maksat palautuslähetyksen itse, ja saat takaisin koko summan.`,
            `Tilausehdot, peruutusohje ja peruutuslomake ovat osoitteessa ${osoite(t.kieli, EHDOT)} ja tämän viestin liitteenä.`)
        : koko(`Thank you for your order ${t.numero}`, 'Your payment has arrived, and your item will be made next.', ...rivit,
            t.toimitusSentit ? `Delivery ${euro(t.toimitusSentit, t.kieli)}` : 'Delivery is included.', `You paid ${euro(s.loppusumma, t.kieli)} in total. ${vero}`,
            `The parcel goes to ${perille} and should arrive ${saapuu}. We will send you a tracking code when it leaves.`,
            `You can cancel right away, and you have ${ASETUKSET.peruutusPaivat} days after the parcel arrives to change your mind. Cancel at ${osoite(t.kieli, PERUUTUS)}. You pay for the return parcel and get the full amount back.`,
            `The terms, the withdrawal instructions and the withdrawal form are at ${osoite(t.kieli, EHDOT)} and attached to this email.`)) }
    case 'maksu_epaonnistui':
      return fi
        ? koko('Maksu ei onnistunut', `Tilauksen ${t.numero} maksu ei mennyt läpi, joten sinulta ei veloitettu mitään eikä tilausta tehty.`, 'Voit yrittää uudelleen tuotteen sivulla toisella kortilla tai toisella maksutavalla.')
        : koko('The payment did not go through', `The payment for order ${t.numero} failed, so you have not been charged and no order was placed.`, 'You can try again on the product page with another card or payment method.')
    case 'lahetys':
      return fi
        ? koko(`Tilauksesi ${t.numero} on matkalla`, 'Paketti on lähtenyt kohti sinua.', ...rivit, t.seuranta ? `Voit seurata matkaa osoitteessa ${t.seuranta}` : '', 'Jos tuotteessa on vikaa, lähetä meille kuva ja tilausnumero. Saat uuden tuotteen, ja jos se ei onnistu, rahat takaisin. Viallista ei tarvitse palauttaa ennen kuin pyydämme.')
        : koko(`Your order ${t.numero} is on its way`, 'Your parcel has left and is heading to you.', ...rivit, t.seuranta ? `Follow it at ${t.seuranta}` : '', 'If something is wrong with the item, send us a photo and your order number. You get a new one, or your money back if that does not work out. There is no need to return the faulty item unless we ask.')
    case 'peruutuskuittaus':
      return fi
        ? koko(`Peruutus vastaanotettu, tilaus ${t.numero}`, `Saimme peruutuksesi ${aikaleima(t.peruutettu ?? t.luotu, 'fi')}. Peruutus koskee koko tilausta.`, ...rivit,
            `Palautamme ${euro(s.loppusumma, t.kieli)} samalle maksutavalle viimeistään ${ASETUKSET.peruutusPaivat} päivän kuluessa. Jos paketti on jo matkalla, odotamme, että se palaa meille tai näytät kuitin palautuksesta.`, 'Säilytä tämä viesti. Se on todiste peruutuksesta.')
        : koko(`Cancellation received, order ${t.numero}`, `We received your cancellation on ${aikaleima(t.peruutettu ?? t.luotu, 'en')}. It covers the whole order.`, ...rivit,
            `We will refund ${euro(s.loppusumma, t.kieli)} to the same payment method within ${ASETUKSET.peruutusPaivat} days. If the parcel is already on its way, we wait until it is back with us or you show us the return receipt.`, 'Keep this email. It is your proof of cancellation.')
    case 'palautusohje':
      return fi
        ? koko(`Näin palautat tilauksen ${t.numero}`, 'Tuote on jo matkalla sinulle, joten palauta se, kun se on perillä.', `Lähetä paketti ${ASETUKSET.peruutusPaivat} päivän kuluessa siitä, kun olet saanut sen, osoitteeseen ${palautusosoite('fi')}. Kirjoita pakettiin tilausnumero ${t.numero}.`, 'Maksat palautuslähetyksen itse. Pidä kuitti tallessa, kunnes rahat ovat tililläsi.')
        : koko(`How to return order ${t.numero}`, 'The item is already on its way to you, so please send it back once it arrives.', `Post it within ${ASETUKSET.peruutusPaivat} days of receiving it to ${palautusosoite('en')}. Write the order number ${t.numero} on the parcel.`, 'You pay for the return parcel. Keep the receipt until the money is back in your account.')
    case 'hyvitys':
      return fi
        ? koko(`Rahat palautettu, tilaus ${t.numero}`, `Palautimme ${euro(s.loppusumma, t.kieli)} samalle maksutavalle, jolla maksoit. Raha näkyy tililläsi pankista riippuen muutaman päivän kuluessa.`)
        : koko(`Refund sent, order ${t.numero}`, `We have refunded ${euro(s.loppusumma, t.kieli)} to the payment method you used. Depending on your bank, it shows in your account within a few days.`)
  }
}
