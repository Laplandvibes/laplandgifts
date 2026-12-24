import type { Lang } from '../i18n/useLang'

/**
 * Etusivun otsikko ja kuvaus 12 kielellä. Yksi lähde, kolme lukijaa:
 *
 *   1. `src/pages/Home.tsx` renderöi näistä `<title>`- ja description-tagit.
 *      Tämä on se, jonka selain lopulta näyttää.
 *   2. `scripts/build-routes-json.mjs` kirjoittaa näistä root-reitin metat
 *      `scripts/routes.json`iin, jonka prerender paistaa staattisiin kuoriin.
 *   3. Sama generaattori vertaa näitä `index.html`:n LV-LOCALE-TITLE-lohkon
 *      T-taulukkoon ja kaataa buildin, jos ne eroavat.
 *
 * 🔴 Ennen tätä tiedostoa etusivun otsikko oli kolmessa paikassa kolmella eri
 * tekstillä: index.html lupasi vielä avautuvaa kauppaa, routes.json lupasi
 * samaa ja Home.tsx sanoi jotain kolmatta. Selaimessa voitti Home.tsx,
 * hakukoneen ensimmäisessä tavussa routes.json. Sivu näytti siis eri
 * otsikkoa riippuen siitä, ajoiko lukija JavaScriptin.
 *
 * index.html:n T-taulukkoa ei voi lukea täältä (se on staattinen kuori, joka
 * tarjoillaan ennen kuin yhtään moduulia on ladattu), joten se on ainoa
 * kopio, ja generaattorin portti vahtii sitä.
 */
export const HOME_META: Record<Lang, { title: string; description: string }> = {
  // 🔴 en ja fi kirjoitettiin uusiksi 1.8.2026 vastaamaan heron h1:tä. Vanha
  // englanninkielinen otsikko oli 69 merkkiä eli katkesi hakutuloksessa, eikä
  // kummassakaan lukenut termiä jolla asiaa haetaan ("finnish gifts",
  // "lapin tuliaiset"). Brändi siirtyi loppuun, jotta hakusana on ensin.
  // Muut kymmenen otsikkoa ovat käännettyjä ja jäävät ennalleen.
  en: {
    title: 'Finnish gifts and Lapland souvenirs',
    description:
      'Moomin and Arabia design, Marttiini puukko knives, Finnish sweets, Arctic berry powders and Lapland experience gifts, from the shops that ship them home.',
  },
  fi: {
    title: 'Lapin tuliaiset ja suomalaiset lahjat',
    description:
      'Tuliaiset Lapista ja lahjat Suomesta kotiin tilattuna. Muumit, Arabia, Marttiinin puukot, herkut, marjajauheet ja elämyslahjat kaupoista, jotka toimittavat ne.',
  },
  de: {
    title: 'Finnisches Design und Geschenke aus Lappland',
    description:
      'Souvenirs aus Finnland und Geschenke aus Lappland online bestellen. Design, Handwerk, Delikatessen und Erlebnisse aus Shops, die nach Hause liefern.',
  },
  // 🔴 ja, pt-BR, ko ja fr kirjoitettiin uusiksi 15.8.2026 GSC-datan pohjalta:
  // kaikki neljä kielijuurta olivat top-10-tuntumassa 0 klikillä, ja otsikko
  // alkoi brändillä eikä hakusanalla ("que ramener de laponie", "boutique
  // souvenir laponie en ligne" jne.). Hakusana siirtyi alkuun, brändi loppuun —
  // sama korjaus kuin en/fi 1.8.
  ja: {
    title: 'フィンランドのお土産・ラップランドのギフト',
    description:
      'フィンランドのお土産をオンラインで。ムーミンやイッタラのデザイン、ラップランドの手工芸品、フィンランドのお菓子、スーパーフード、体験ギフト。提携ショップからご自宅の国へ届きます。',
  },
  es: {
    title: 'Souvenirs de Laponia, diseño finlandés y artesanía',
    description:
      'Souvenirs de Finlandia y regalos de Laponia para comprar en línea. Diseño, artesanía, delicias y experiencias de tiendas asociadas que envían a su país.',
  },
  'pt-BR': {
    title: 'Presentes finlandeses e souvenirs da Lapônia',
    description:
      'Souvenirs da Lapônia e presentes finlandeses para comprar online. Moomin, Iittala, facas Marttiini e doces de lojas parceiras que entregam no seu país.',
  },
  'zh-CN': {
    title: '芬兰纪念品与礼物，芬兰设计和拉普兰手工艺',
    description:
      '在线选购芬兰礼物与拉普兰纪念品。芬兰设计、手工艺品、特色食品、超级食物和体验礼物，在合作商店下单，商品直接寄送到您所在的国家。',
  },
  ko: {
    title: '핀란드 기념품과 라플란드 선물',
    description:
      '핀란드 기념품과 라플란드 선물을 온라인으로 만나 보세요. 무민과 아라비아 디자인, 수공예품, 핀란드 과자, 슈퍼푸드, 체험 선물을 제휴 상점에서 주문하면 사는 나라로 배송됩니다.',
  },
  fr: {
    title: 'Souvenirs de Laponie et artisanat finlandais',
    description:
      'Que ramener de Laponie ? Souvenirs et artisanat finlandais, Moomin, Iittala, Marttiini et gourmandises, dans des boutiques en ligne qui livrent chez vous.',
  },
  it: {
    title: 'Design finlandese e artigianato della Lapponia',
    description:
      'Souvenir dalla Finlandia e regali dalla Lapponia da ordinare online. Design, artigianato, specialità ed esperienze da negozi che spediscono a casa Sua.',
  },
  nl: {
    title: 'Fins design en Laplands ambacht thuisbezorgd',
    description:
      'Souvenirs uit Lapland en Finse cadeaus online bestellen. Design, ambacht, lekkernijen, superfoods en belevenissen van partnerwinkels die in uw land bezorgen.',
  },
  sv: {
    title: 'Finsk design och lappländskt hantverk',
    description:
      'Finska presenter och souvenirer från Lappland på nätet. Design, hantverk, godis, superfoods och upplevelser från partnerbutiker som levererar till ditt hemland.',
  },
}
