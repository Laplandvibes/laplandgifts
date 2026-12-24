import type { CategoryId } from './types'

/**
 * Paikkakunnat joilla on listattuja putiikkeja. Lista on Lapin kuntia:
 * Oulu, Kuusamo ja Ruka eivät kuulu tänne, koska hakemisto lupaa
 * "vain lappilaisia yrityksiä".
 *
 * Joulupukin Pajakylä ei ole oma paikkakunta vaan Rovaniemen kaupunginosa.
 * Se säilyy `district`-kentässä, jotta osoitetieto ei katoa, mutta
 * ryhmittely menee Rovaniemen alle.
 */
export type TownId =
  | 'rovaniemi' | 'inari' | 'posio' | 'levi' | 'sodankyla'
  | 'yllas' | 'saariselka' | 'enontekio' | 'utsjoki'

export const TOWN_IDS: TownId[] = [
  'rovaniemi', 'inari', 'posio', 'levi', 'sodankyla',
  'yllas', 'saariselka', 'enontekio', 'utsjoki',
]

export interface Boutique {
  /** URL-slug: /boutique/<slug>. */
  slug: string
  /** Yrityksen oma nimi. Ei käännetä. */
  name: string
  town: TownId
  /** Kaupunginosa tai käyntikohde, esim. "Joulupukin Pajakylä". */
  district?: string
  /** Yrityksen oma sivu ilman query-osaa. UTM lisätään linkitettäessä. */
  url: string
  /**
   * Katuosoite. Puuttuu v1:ssä: lähdedatassa (laplandstore-new/LocalShops.tsx)
   * ei ole osoitteita, ja keksitty osoite on pahempi kuin puuttuva. Kenttä on
   * olemassa jotta osoitteet voi lisätä myöhemmin ilman datamuutosta, kun ne
   * on luettu yrityksen omalta sivulta.
   *
   * 🔴 Aukioloaikoja ei lisätä tähän eikä muuallekaan: ne vanhenevat eikä
   * niille ole ylläpitoprosessia. Väärä aukioloaika on huonompi kuin ei
   * aukioloaikaa.
   */
  address?: string
  hasOnlineStore: boolean
  hasPhysicalStore: boolean
  /**
   * Giftsin tuotekategoria johon putiikkisivu ristiinlinkittää. Tämä on se
   * mekanismi jolla hakemisto ansaitsee paikkansa kaupan sisällä.
   */
  giftsCategory: CategoryId
  /**
   * Auktorisoitu saamelaiskäsityön myyjä. Verkoston sääntö: saamelaistuotteita
   * myydään vain auktorisoitujen kautta, ei koskaan imitaatioita.
   */
  samiAuthorized?: boolean
  /** Päivä jona URL ja myyntikanavat tarkistettiin yrityksen omalta sivulta. */
  verifiedAt: string
  /**
   * Piilota listauksesta (24.12.2026, Sisältöstrategin tarkistus). Sivu ja reitti
   * säilyvät, kunnes Hero päättää sivun kohtalosta; piilotettuja ei lasketa eikä
   * näytetä luettelossa, korteissa eikä määrissä.
   */
  hidden?: boolean
}

/**
 * Kaikki URLit mitattiin 2026-08-07 selain-UA:lla: portti oli 200 **ja**
 * yrityksen oma title, ei pelkkä 200.
 *
 * 🔴 Kolme storen listausta ei läpäissyt porttia, vaikka lähdedatan kommentti
 * lupasi "Verified April 2026, confirmed URLs". Ne olivat livenä laplandstore.fi:llä:
 *   - Lapin Kelloseppä: lapinkelloseppa.fi ei ratkea (ENOTFOUND, myös www),
 *     eikä yritystä löydy haulla. Poistettu.
 *   - Arctic Design Shop: arcticdesignshop.com on myynnissä GoDaddyssa;
 *     runko on 114 tavua JS-ohjausta parkkisivulle. Poistettu.
 *   - Taigakoru: Oulu ei ole Lappia. Poistettu (Vesa 2026-08-07).
 *
 * 🔴 Duodji Shop palauttaa nodelle 403 mutta on täysin kunnossa oikealla
 * selaimella. Botintorjunta ei ole kuollut linkki: älä poista sitä
 * automaattisen tarkistuksen perusteella.
 *
 * ── Laajennuskierros 2026-08-07: 20 ehdokasta, 6 läpäisi ──────────────────
 * Hylätyt ja syyt, jotta samoja ei tutkita uudelleen:
 *   Pieni Lankapuoti (Kemi)      TLS-kättely epäonnistuu
 *   Gift Shop Näkkäläjärvi       ei vastaa
 *   Otson Pesä (Enontekiö)       ei omaa sivua, vain pns.fi-yrityshakemistossa
 *   Galdotieva (Enontekiö)       majoitusyritys, ei putiikki
 *   Oarri (Enontekiö)            ECONNRESET kahdesti
 *   Lappituote (Rovaniemi)       tukkuri; sen Levin myymälä on listattu
 *   Rakkapuoti (Pyhätunturi)     rakkapuoti.fi on parkkisivu
 *   Harianna Souvenirs (Luosto)  vain Facebook
 *   Lahjapuoti Helmi (Keminmaa)  vain Facebook
 *   Posion verkkokauppa          Posion KUNNAN asiointikauppa: pitäjähistoriaa,
 *                                karttoja, vesipisteavaimia, lämmityspaikkoja
 *
 * 🔴 Meri-Lappi (Kemi, Tornio, Keminmaa) ja Pyhä-Luosto tuottivat NOLLA
 * läpäissyttä. Enemmistöllä pienistä lappilaisista putiikeista ei ole omaa
 * verkkosivua; ne ovat Facebookissa tai kunnan hakemistossa. Vesan linjaus
 * 2026-08-07: **Facebook-sivu ei kelpaa linkkikohteeksi**, koska hakemisto
 * lupaa viedä yrityksen omille sivuille. Loput kasvavat yrittäjäkampanjan
 * kautta, jossa liikkeet ottavat itse yhteyttä.
 */
export const BOUTIQUES: Boutique[] = [
  { slug: 'lauri-handicrafts', name: 'Lauri Handicrafts', town: 'rovaniemi',
    url: 'https://www.laurihouse.com', hasOnlineStore: true, hasPhysicalStore: true,
    giftsCategory: 'handicrafts', verifiedAt: '2026-08-07' },
  { slug: 'marttiini', name: 'Marttiini', town: 'rovaniemi',
    url: 'https://www.marttiini.fi', hasOnlineStore: true, hasPhysicalStore: true,
    giftsCategory: 'handicrafts', verifiedAt: '2026-08-07' },
  { slug: 'pentik', name: 'Pentik', town: 'posio',
    url: 'https://www.pentik.com', hasOnlineStore: true, hasPhysicalStore: true,
    giftsCategory: 'design', verifiedAt: '2026-08-07' },
  { slug: 'duodji-shop', name: 'Duodji Shop', town: 'inari', district: 'Sajos',
    url: 'https://duodjishop.fi', hasOnlineStore: true, hasPhysicalStore: true,
    giftsCategory: 'handicrafts', samiAuthorized: true, verifiedAt: '2026-08-07' },
  // Nimi on 'Samekki', ei 'Samekki, Sámi Duodji': se on yrityksen oma title
  // (mitattu 2026-08-07), ja nimessä oleva pilkku luki luettelossa kahtena
  // putiikkina ("3 putiikkia: Duodji Shop, Samekki, Sámi Duodji, Siida Shop").
  { slug: 'samekki', name: 'Samekki', town: 'inari',
    url: 'https://samekki.fi', hasOnlineStore: true, hasPhysicalStore: true,
    giftsCategory: 'handicrafts', samiAuthorized: true, verifiedAt: '2026-08-07' },
  { slug: 'piece-of-lapland', name: 'Piece of Lapland', town: 'rovaniemi',
    url: 'https://www.pieceoflapland.fi', hasOnlineStore: true, hasPhysicalStore: true,
    giftsCategory: 'handicrafts', verifiedAt: '2026-08-07' },
  { slug: 'rovaniemi-souvenirs-shop', name: 'Rovaniemi Souvenirs Shop', town: 'rovaniemi',
    district: 'Joulupukin Pajakylä', url: 'https://www.rovaniemisouvenirsshop.fi',
    hasOnlineStore: true, hasPhysicalStore: true, giftsCategory: 'handicrafts',
    verifiedAt: '2026-08-07' },
  { slug: 'christmas-house-shop', name: 'Christmas House Santa’s Gift Shop', town: 'rovaniemi',
    district: 'Joulupukin Pajakylä', url: 'https://christmashousesanta.fi',
    hasOnlineStore: false, hasPhysicalStore: true, giftsCategory: 'treats',
    verifiedAt: '2026-12-24' },
  // Kauppa asuu kulttuuritalon sisällä, joten linkki menee sen omalle sivulle
  // eikä talon juureen: juuri kertoo konserteista eikä myymälästä.
  { slug: 'korundi-shop', name: 'Korundi Shop', town: 'rovaniemi',
    url: 'https://korundi.fi/fi/kavijalle/korundi-shop',
    hasOnlineStore: false, hasPhysicalStore: true,
    giftsCategory: 'design', verifiedAt: '2026-08-07' },
  // SHOPPI Craft & Design (Levi) poistettu 19.11.2026 (Vesa: "Poista SHOPPI"): levi.fi poisti
  // sen palvelusivun, eikä liikettä löydy Levin kauppaluettelosta talvikauden alussa.
  // Vanhat /boutique/shoppi-craft-design/-osoitteet ohjataan 301:llä putiikkilistaukseen.
  { slug: 'siida-shop', name: 'Siida Shop', town: 'inari', district: 'Saamelaismuseo Siida',
    url: 'https://siida.fi/museokauppa/', hasOnlineStore: true, hasPhysicalStore: true,
    giftsCategory: 'handicrafts', samiAuthorized: true, verifiedAt: '2026-12-24' },
  // Piilotettu listauksesta 24.12.2026: sivulla ei kerrota myymälästä (Sisältöstrategi).
  { slug: 'tankavaaran-kultakyla', name: 'Tankavaaran Kultakylä', town: 'sodankyla',
    district: 'Tankavaara', url: 'https://www.tankavaara.fi',
    hasOnlineStore: false, hasPhysicalStore: true, giftsCategory: 'design',
    verifiedAt: '2026-08-07', hidden: true },

  // ── 2026-08-07 laajennuserä ────────────────────────────────────────────────
  // Kuusi lisäystä, kaikki portin läpäisseitä. Kartoitus kattoi 20 ehdokasta;
  // saanto oli noin 50 %, koska useimmilla pienillä lappilaisilla putiikeilla
  // ei ole omaa verkkosivua lainkaan. Ks. hylkäysperusteet alempaa.
  { slug: 'mailan-putiikki', name: 'Mailan Putiikki', town: 'yllas',
    district: 'Äkäslompolo', url: 'https://mailanputiikki.fi',
    hasOnlineStore: false, hasPhysicalStore: true, giftsCategory: 'handicrafts',
    verifiedAt: '2026-08-07' },
  { slug: 'kuukkeli-shop', name: 'Kuukkeli Shop', town: 'saariselka',
    url: 'https://www.kuukkeli.org/',
    hasOnlineStore: true, hasPhysicalStore: true, giftsCategory: 'treats',
    verifiedAt: '2026-12-24' },
  { slug: 'mariellen-vaatehuone', name: 'Mariellen Vaatehuone', town: 'enontekio',
    url: 'https://www.mariellenvaatehuone.fi/',
    hasOnlineStore: false, hasPhysicalStore: true, giftsCategory: 'clothing',
    verifiedAt: '2026-08-07' },
  // 🔴 Myymälä KYLLÄ (luettu 15.11.2026 tiinuska.fi/pages.php?page=yhteystiedot):
  // kaksi myymälää, Rovakatu 28 ja "Tiinuska side alley" Sampokeskuksen
  // 1. kerroksessa, kummallekin aukioloajat ja yrityksellä myymäläpäällikkö.
  // 7.8. merkintä "ei käyntiosoitetta" oli väärä, ja appi jätti Tiinuskan siksi
  // pois paikan päällä olevista lahjakaupoista. Verkkokauppa on lisäksi.
  // Aukioloaikoja ei kirjata (ks. Boutique.address).
  { slug: 'lahjapuoti-tiinuska', name: 'Lahjapuoti Tiinuska', town: 'rovaniemi',
    url: 'https://www.tiinuska.fi/',
    hasOnlineStore: true, hasPhysicalStore: true, giftsCategory: 'design',
    verifiedAt: '2026-11-15' },
  // Lappituote on tukkuri jonka kuluttajatilaus on kirjautumisen takana;
  // listattu on sen Levin vähittäismyymälä, jolla on oma sivu ja osoite.
  // Piilotettu listauksesta 24.12.2026: samassa osoitteessa on Levin sivun mukaan toinen liike.
  { slug: 'lappi-shop-levi', name: 'Lappi Shop Levi', town: 'levi',
    district: 'Sirkka', url: 'https://www.lappituote.fi/lappi-shop-levi/',
    hasOnlineStore: false, hasPhysicalStore: true, giftsCategory: 'handicrafts',
    verifiedAt: '2026-08-07', hidden: true },
  // Piilotettu listauksesta 24.12.2026: kaksi eri osoitetta (Sisältöstrategi).
  { slug: 'utsjoki-handicraft', name: 'Utsjoki Handicraft', town: 'utsjoki',
    url: 'https://utsjokihandicraft.fi/',
    hasOnlineStore: true, hasPhysicalStore: true, giftsCategory: 'handicrafts',
    verifiedAt: '2026-08-07', hidden: true },
]

export const LISTED_BOUTIQUES: Boutique[] = BOUTIQUES.filter((b) => !b.hidden)

export function boutiqueBySlug(slug: string): Boutique | undefined {
  return BOUTIQUES.find((b) => b.slug === slug)
}

export function boutiquesByTown(town: TownId): Boutique[] {
  return LISTED_BOUTIQUES.filter((b) => b.town === town)
}

/**
 * Uloslinkki yrityksen omille sivuille. Nämä eivät ole affiliate-linkkejä
 * vaan tavallisia viittauksia, joten `rel="sponsored"` olisi väärin: se
 * kertoisi Googlelle maksetusta suhteesta jota ei ole.
 */
export function boutiqueOutboundUrl(b: Boutique): string {
  const sep = b.url.includes('?') ? '&' : '?'
  return `${b.url}${sep}utm_source=laplandvibes&utm_medium=referral&utm_campaign=store_${b.slug}`
}

/**
 * Kuinka monta putiikkia paikkakunnalla on oltava ennen kuin se saa oman
 * sivun. Yhden putiikin paikkakuntasivu on ohut sisältö, ja Google kohtelee
 * sitä sen mukaisesti.
 *
 * Kynnys on funktio eikä käsin ylläpidetty lista: kun yrittäjäkampanja tuo
 * Leville kaksi putiikkia lisää, /boutiques/levi ilmestyy itsestään reitteihin,
 * prerenderiin ja sitemapiin.
 */
export const TOWN_PAGE_MIN_BOUTIQUES = 3

export function townsWithPages(): TownId[] {
  return TOWN_IDS
    .filter((t) => boutiquesByTown(t).length >= TOWN_PAGE_MIN_BOUTIQUES)
    .sort()
}

export function townsWithoutPages(): TownId[] {
  return TOWN_IDS
    .filter((t) => boutiquesByTown(t).length < TOWN_PAGE_MIN_BOUTIQUES)
    .sort()
}

export function boutiqueTownPaths(): string[] {
  return townsWithPages().map((t) => `/boutiques/${t}`)
}
