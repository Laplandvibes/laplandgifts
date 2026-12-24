/**
 * Pitkien yhdyssanojen tavutuskohdat (Hero 23.12.2026): kapeassa kortissa "piparkakkusuklaalevy" katkesi
 * kirjaimen kohdalta ("-piparkakkusuklaalev / y 200 g"). Selaimet eivät tavuta suomea, joten sanan osien väliin
 * lisätään pehmeä tavuviiva (U+00AD). Se näkyy vain, kun rivi oikeasti katkeaa siitä. Mukana tuotenimien vähintään
 * 15 kirjaimen sanat. Testi nimiRivitys.test.ts kaatuu, jos uudesta tuotenimestä puuttuu kohta.
 */
const OSAT = `
merino|kaula|liina merino|neule|pusero marja|hillo|lajitelma pakuri|uute|jauhe kuusen|kerkkä|jauhe väinön|putken|juuri|eliksiiri pakuri|kääpä|rouhe
nuuska|muikkunen salmiakki|karkit salmiakki|pastillit mentoli|salmiakki|pastilli hassel|pähkinä|rouhe maito|suklaa|levy merino|kypärä|myssy
merino|sormikkaat merino|neule|takki merino|vetoketju|poolo merino|alus|kerrasto väli|kerros|takki laskettelu|käsineet merino|villa|sukat
moottori|kelkalla kullan|kaivuu|päivä ametisti|kaivokselle moottori|kelkoilla moottori|kelkka|safari pussi|lakana|setti satiini|pussi|lakana|setti
pellava|pussi|lakana|setti kannatus|propelli|lippis tuikku|kynttilän|jalka villa|sukka|tehdas salmiakki|pastilli poron|liha|levite pakaste|kuivattu
musta|herukan|lehti luomu|kuohu|juoma pakuri|kääpä|jauhe mustikka|tryffeli|konvehdit kuusen|kerkkä|juoma variksen|marja|jauhe siirtola|puutarha
merino|tuubi|huivi villa|fleece|lapaset suklaa|konvehdit piparkakku|suklaa|levy lakritsi|sekoitus kuiva|liha|kundin kuiva|liha|pussia
tee|joulu|kalenteri sauna|lahja|pakkaus merino|poolo|neule villa|sekoite|neule laskettelu|toppa|takki laskettelu|housut kannatus|sormi|käsine
kannatus|pysty|peruukki laskettelu|lasit laskettelu|kypärä lämpö|pohjalliset nasta|liuku|esteet heijastin|pannat merino|alus|haalari
kapuzen|pullover beeren|konfitüren fichten|sprossen|pulver brennnessel|pulver fichten|sprossen rücken|schrubber salmiak|pastillen milch|schokolade
orangen|trüffel|tafel orangen|küchlein merino|handschuhe zwischen|schicht|jacke merino|woll|socken schneeschuh|tour mitternachts|sonne schneemobil|safari
grob|strick|mütze fleece|handschuhe sauna|thermometer salz|lakritz|fische schokoladen|tafel schokoladen|dragees molte|beeren|konfitüre gefrier|getrocknete
heidelbeer|pulver johannisbeer|blatt milch|schokoladen krähenbeeren|pulver weihnachts|kugeln weihnachts|kugel weihnachts|geschenk|box pralinen|schachtel
weihnachts|pralinen pfefferkuchen|schokolade lakritz|mischung advents|kalender weihnachts|kaffee rollkragen|pullover schaumstoff|hand wieder|aufladbarer
reflektor|bänder unterzieh|overall waxinelicht|houder chaga|extract|poeder sparren|scheut|poeder brandnetel|poeder engelwortel|elixer sparren|scheut|drank
paddenstoelen|mix naaldboom|extract|drank salmiak|pastilles menthol|salmiak|pastilles sinaasappel|truffel|reep sinaasappel|cakejes merino|bivakmuts
merino|handschoenen merino|nekwarmer onder|kleding|set ski|handschoenen noorderlicht|tocht sneeuwschoen|tocht middernachts|zon sneeuwscooter|safari
dekbed|overtrek|set berken|twijg|bundel supporters|shirt fleece|handschoenen lemmet|beschermer chocolade|dragees rendier|vlees|spread bosbessen|poeder
zwarte|bessen|blad sparren|scheuten paddenstoel|chips hattifnatten|kussen melk|chocolade|bonbons sparren|scheuten|drank duindoorn|poeder kraaiheide|poeder
honingraat|kaars kerst|cadeau|doos värmeljus|hållare sprängticke|extrakt granskotts|pulver kvannerots|elixir granskotts|dryck barrträds|extrakt
salmiak|pastiller mentol|salmiak|pastiller apelsin|tryffel|kaka merino|balaklava merino|halskrage merino|underställ mellanlager|jacka merino|ull|strumpor
snöskoter|safari moomin|glas|flaska satin|påslakans|set linne|påslakans|set lapplands|puukko bastu|termometer salt|lakrits|fiskar svartvinbärs|blad
hattifnatt|kudde mjölk|choklad|praliner choklad|praliner jul|lakrits|blandning glögg|koncentrat underställs|overall
`.trim().split(/\s+/)
const TAVUT = new Map(OSAT.map((o) => [o.replaceAll('|', ''), o.split('|').map((x) => x.length)]))

export function tavutaPitkat(text: string): string {
  return text.replace(/\p{L}{15,}/gu, (sana) => {
    const osat = TAVUT.get(sana.toLowerCase())
    if (!osat) return sana
    let i = 0
    return osat.map((n) => sana.slice(i, (i += n))).join('\u00ad')
  })
}

/** Moniosaiset merkit ja tuotesarjat, joiden sanat eivät eroa toisistaan leipätekstissä. */
const MERKIT = [
  'Remix Xmas + Choco', 'Dumle Winter Mix', 'Golden Crown Levin Iglut', 'Pesosen Mehiläistarhat', 'Wild About Lapland', 'Finnish Flavours',
  'Arctic Warriors', 'Aurora Borealis', 'Kääpä Mushrooms', 'Poikain Parhaat', 'Vihreät kuulat', 'Tyrkisk Peber', 'North Outdoor', 'Kaavi Porcini',
  'KAINO Drinks', 'Karl Fazer', '칼 파제르', 'Moomin Classics',
]
/** Näin pitkä nimi mahtuu puhelimessa yhdelle riville (360 px, 18 px:n teksti). */
export const SIDO_ENINTAAN = 34
const NBSP = '\u00a0', WJ = '\u2060'

/**
 * Merkki ja tuote samalle riville leipätekstissä ja luetteloissa (sääntö 116): "Karl Fazer -piparkakkusuklaalevy" ja
 * "Marianne-minttusuklaapiparkakut" eivät katkea, kun ne ovat enintään 34 merkkiä. Pidemmässä nimessä viiva pysyy
 * viimeisen merkkisanan ja tuotteen välissä.
 */
export function sidoNimet(text: string): string {
  let t = text
  for (const m of MERKIT) t = t.replaceAll(m, m.replaceAll(' ', NBSP))
  t = t.replace(/((?:(?:\p{Lu}[\p{L}\d.’']*|\+|\d+)[ \u00a0]){0,5})([^\s]+)[ \u00a0]-\u2060?(\p{L}+)/gu, (koko, alku: string, viimeinen: string, tuote: string) =>
    koko.length <= SIDO_ENINTAAN
      ? `${alku.replaceAll(' ', NBSP)}${viimeinen}${NBSP}-${WJ}${tuote}`
      : `${alku}${viimeinen}${viimeinen.length + tuote.length + 2 <= SIDO_ENINTAAN ? NBSP : ' '}-${WJ}${tuote}`)
  t = t.replace(/\p{L}+-\p{L}+/gu, (sana) => (sana.length <= SIDO_ENINTAAN ? sana.replace('-', `-${WJ}`) : sana))
  return sidoLuvut(t)
}

/** "180 g" ja "EU 36-42" eivät katkea luvun ja yksikön tai lukujen välistä. */
function sidoLuvut(text: string): string {
  return text.replace(/(\d) (?=(?:g|kg|mg|ml|cl|dl|l|cm|mm|m|kpl|x|×|€|%)(?![\p{L}\d]))/gu, `$1${NBSP}`).replace(/([x×]) (?=\d)/gu, `$1${NBSP}`).replace(/(\d)-(?=\d)/g, `$1-${WJ}`).replace(/(^|\s)(EU|UK|US) (?=\d)/g, `$1$2${NBSP}`)
}

/** Kuvausteksti ja tuotetiedot näytölle: merkki ja tuote, luku ja yksikkö samalla rivillä. */
export const naytolle = sidoNimet

/**
 * Nimi osiin: merkki ja tuote (components/shop/Tuotenimi.tsx). "Karl Fazer -piparkakkusuklaalevy 200 g" ja "Muurla
 * Muumi-lasipullo 1 l" jakautuvat, "Marttiini Lapinleuku 255" ei. `tiivis` = viivan edessä ei ole välilyöntiä.
 * Muu viiva sanan sisällä ei katkea, jos sana mahtuu kapeimmankin kortin riville (16 merkkiä; "Moomin-Glasflasche" on 18 ja katkeaa viivasta).
 */
export function jaaNimi(nimi: string, lang = 'fi'): { merkki: string; tuote?: string; tiivis?: boolean } {
  const siisti = (x: string) =>
    tavutaPitkat(sidoLuvut(x.replace(/([ ,])-(?=\p{L})/gu, '$1').replaceAll(' - ', ', ').replace(/[\p{L}\d]+(?:-[\p{L}\d]+)+/gu, (s) => (s.length <= 16 ? s.replaceAll('-', `-${WJ}`) : s))))
  const vali = nimi.match(/^(.+?) -(\p{L}.*)$/u)
  if (vali) return { merkki: siisti(vali[1]), tuote: siisti(vali[2]) }
  // Vain suomessa yhdysmerkki erottaa merkin tuotteesta. Portugalin "amora-ártica" ja saksan "Rentier-Trockenfleisch" ovat yksi sana.
  const kiinni = lang === 'fi' ? nimi.match(/^(.*\p{L}{3,})-(\p{Ll}{4,}.*)$/u) : null
  if (kiinni) return { merkki: siisti(kiinni[1]), tuote: siisti(kiinni[2]), tiivis: true }
  return { merkki: siisti(nimi) }
}
