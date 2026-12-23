/**
 * Estää rivinvaihdon tuotenimen sanaa aloittavan yhdysmerkin jälkeen.
 *
 * Suomen nimissä on rakenne "Sisu Kaamos -suolalakritsipastilli 80 g". Selain
 * saa katkaista rivin yhdysmerkin JÄLKEEN, jolloin puhelimella näkyi
 * "Sisu Kaamos -" ja seuraavalla rivillä "suolalakritsipastilli" (mitattu 19.11.2026
 * livestä: /fi-kategoriasivuilla 96 tällaista katkoa 320 ja 390 px:n leveydellä).
 * Oikea katko on ennen yhdysmerkkiä, koska yhdysmerkki kuuluu sanaan.
 *
 * Yhdysmerkin perään lisätään näkymätön sanaliitos (U+2060 WORD JOINER), joka
 * kieltää vain tämän yhden katkon. Muut rivitysmahdollisuudet säilyvät, joten pitkä
 * sana kapeassa kortissa rivittyy kuten ennenkin eikä vuoda yli. (Ensimmäinen
 * versio kääri osan inline-blockiin: 320 px:n korteissa 17 nimeä vuoti yli.)
 * Käytä vain näytettävään nimeen, ei hakuun, kuvatekstiin eikä metatietoihin.
 */
export function sidoYhdysmerkki(text: string): string {
  return text.replace(/(?<=\s)-(?=[\p{L}\p{N}])/gu, '-\u2060')
}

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

/** Tuotenimi ja kuvausteksti näytölle: sanan alussa oleva viiva pysyy sanassaan, ja pitkä sana katkeaa osien välistä. */
export function naytolle(text: string): string {
  return tavutaPitkat(sidoYhdysmerkki(text))
}
