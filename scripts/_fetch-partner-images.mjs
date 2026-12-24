/**
 * Hakee kumppanien omat tuotekuvat ja muuntaa ne sivuston kuvapareiksi.
 *
 * Lähde on aina kumppanin tuotesivun og:image tai tuotegallerian pääkuva:
 * kuva jonka kauppa itse tarjoaa jaettavaksi. Alkuperäinen tallennetaan
 * `raw/`-hakemistoon (gitignoroitu työhakemisto), julkaistava pari menee
 * `public/images/prod-<slug>.{webp,avif}`, leveys 800.
 *
 * Aja tämän jälkeen `node scripts/build-image-variants.mjs`, joka tekee
 * responsiiviset 320/480/640-variantit ja päivittää src/data/imageVariants.ts.
 *
 * Käyttö:
 *   node scripts/_fetch-partner-images.mjs            # kaikki puuttuvat
 *   node scripts/_fetch-partner-images.mjs slug slug  # vain nämä
 *
 * JOBS: [tuoteslug, kuvan URL]. Slug on sama kuin products.ts:n slug, jolloin
 * kohdetiedosto on prod-<slug>. Rivit jätetään paikoilleen kun erä on ajettu,
 * jotta seuraava agentti näkee mistä kukin kuva on peräisin.
 */
import sharp from 'sharp'
import fs from 'node:fs'
import path from 'node:path'

const RAW = 'raw'
const OUT = 'public/images'
const WIDTH = 800
const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'

/** @type {Array<[string, string]>} */
const JOBS = [
  // ── handicrafts, erä 2026-08-01 ────────────────────────────────────────────
  [
    'kupilka-classic-cup-21',
    'https://scandinavianoutdoor.imgix.net/dynamic/productimages/sizes/full/b01414a9-313d-47af-8080-359c5ab703db.jpeg?w=1200&auto=format',
  ],
  [
    'kupilka-bowl-55',
    'https://scandinavianoutdoor.imgix.net/dynamic/productimages/sizes/full/a6fe439b-da27-493a-8873-361ecd4bcb72.jpeg?w=1200&auto=format',
  ],
  [
    'kupilka-cutlery-set',
    'https://scandinavianoutdoor.imgix.net/dynamic/productimages/sizes/full/47ac221f-032c-4010-b3cd-c7958c14c1c5.jpeg?w=1200&auto=format',
  ],
  [
    'lapuan-kankurit-poro-towel',
    'https://lapuankankurit.fi/wp-content/uploads/2024/09/lapuankankurit_poro_towel_linen-green.jpg',
  ],
  [
    'lapuan-kankurit-kaamos-blanket',
    'https://lapuankankurit.fi/wp-content/uploads/2025/01/lapuankankurit_kaamos_blanket_100x150cm_white-black.jpg',
  ],
  [
    'pentik-posio-mug',
    'https://cdn.shopify.com/s/files/1/0419/8554/0246/files/md5-98d9f1662134276600aa9fc8ad654ba5-12JAO050P41_1.png?width=1200',
  ],
  [
    'pentik-tunturiretki-studio-dish',
    'https://cdn.shopify.com/s/files/1/0419/8554/0246/files/md5-86aae2231427011919e22b2680816f5d-12ST353TT61_1.png?width=1200',
  ],

  // ── design, erä 2026-08-01 ────────────────────────────────────────────────
  [
    'iittala-aalto-vase-160',
    'https://www.nordicnest.com/assets/blobs/iittala-alvar-aalto-vase-savoy-clear-160-mm/999-01_1_ProductImageMain-719c949ad5.png',
  ],
  [
    'iittala-kivi-candleholder',
    'https://www.nordicnest.com/assets/blobs/iittala-kivi-candle-holder-60-mm-pine-green/636883-01_1_ProductImageMain-5b488172fb.png',
  ],
  [
    'marimekko-unikko-mug',
    'https://www.nordicnest.com/assets/blobs/marimekko-unikko-mug-25-cl-white-dark-green-beige-light-sand/666236-01_01_ProductImageMain-4e10d7c021.png',
  ],
  [
    'aarikka-prinsessa-candleholder',
    'https://cdn.shopify.com/s/files/1/1295/6161/files/B08633_Prinsessa-kynttilanjalka_U300K.jpg?width=1200',
  ],
  [
    'aarikka-pore-glass-vase',
    'https://cdn.shopify.com/s/files/1/1295/6161/files/WEB_B08706_PORE_LASIMALJAKKO_PIENI_U999.jpg?width=1200',
  ],

  // ── clothing, erä 2026-08-01 ──────────────────────────────────────────────
  [
    'halti-kroka-mitten',
    'https://halti.com/cdn/shop/files/0840757_P99_KrokaIImitten_main.jpg?v=1765356553&width=1200',
  ],
  [
    'halti-tunturit-ski-socks',
    'https://halti.com/cdn/shop/files/0870471_G36_Tunturitskisocks_main.jpg?v=1761286168&width=1200',
  ],
  [
    'north-outdoor-huuru-beanie',
    'https://northoutdoor.com/cdn/shop/files/N34232B13_northoutdoor-merino-wool_1_ee0e51f2-e42d-401b-b7ab-1320fc18c618.png?v=1764006119&width=1200',
  ],
  [
    'north-outdoor-pyry-scarf',
    'https://northoutdoor.com/cdn/shop/files/N34507G03_northoutdoor-merino-wool-clothing_1.png?v=1754408704&width=1200',
  ],
  [
    'north-outdoor-honka-jumper',
    'https://northoutdoor.com/cdn/shop/files/N11733B13_northoutdoor-merino-wool-clothing-m12_1.jpg?v=1754412687&width=1200',
  ],

  // ── treats, erä 2026-08-01 ────────────────────────────────────────────────
  [
    'kuivalihakundi-poro-jerky-200g',
    'https://cdn.shopify.com/s/files/1/1004/1819/1689/files/2025_5-reindeer-jerky-200g.jpg?v=1774433121&width=1200',
  ],
  [
    'kuivalihakundi-beef-jerky-smoked',
    'https://cdn.shopify.com/s/files/1/1004/1819/1689/files/2023_4-smoked-50g-vk_d6d14a87-d5bd-4cf9-9251-38558d4c0abf.jpg?v=1774433473&width=1200',
  ],
  [
    'fazer-geisha-chocolate-bar',
    'https://cdn.shopify.com/s/files/1/0608/9123/4523/files/06416453015562_H1N1.jpg?v=1710934050&width=1200',
  ],
  [
    'nordqvist-moomin-forest-berry-tea',
    'https://cdn.shopify.com/s/files/1/0518/9530/4385/files/Muumi_mets_marjainen_hibiskustee.png?v=1767008677&width=1200',
  ],
  [
    'nordqvist-cranberry-toffee-tea',
    'https://cdn.shopify.com/s/files/1/0518/9530/4385/files/karpalo-suolakinuski-pussitee-uutuus-nordqvist-teekauppa-967.jpg?v=1761622148&width=1200',
  ],

  // ── treats, erä 2026-08-01 b: Moomin Shopin elintarvikkeet ────────────────
  // Nämä jäivät aiemmasta erästä pois, koska toimitusmallissa ei ollut tapaa
  // sanoa "maailmanlaajuinen paitsi USA, Etelä-Amerikka ja Australia".
  // Product.shipsExcept kertoo sen nyt, joten tuotteet ovat mukana.
  [
    'moomin-wild-blueberry-coffee',
    'https://cdn.shopify.com/s/files/1/0713/7997/files/7391508253023moomintrollcoffee4.jpg?v=1759210313',
  ],
  [
    'moomin-lingonberry-blueberry-dark-chocolate',
    'https://cdn.shopify.com/s/files/1/0713/7997/files/7350079030112blueberryandlingonberrychocolatemoomintroll2.jpg?v=1745917565',
  ],
  [
    'moomin-berry-picking-tea',
    'https://cdn.shopify.com/s/files/1/0713/7997/files/f2c931d17af2683468f2985749a03979d236ee6d_37188g_Muumi_Marjaretki_20x1_75_g_RFA6413440000334.jpg?v=1756445677',
  ],

  // ── superfoods, erä 2026-08-01 ────────────────────────────────────────────
  [
    'arctic-warriors-spruce-sprout-powder',
    'https://arcticwarriors.fi/wp-content/uploads/2023/09/AW_KUUSENKERKKAJAUHE_40_no_BG.png',
  ],
  [
    'arctic-warriors-nettle-powder',
    'https://arcticwarriors.fi/wp-content/uploads/2024/03/AW-pakkaukset-nokkonen-150g.png',
  ],
  [
    'omega7-sea-buckthorn-olive-oil',
    'https://www.ruohonjuuri.fi/cdn/shop/files/Omega_tyrni_oliivioljy_150ml_lippu.jpg?v=1780470364&width=1200',
  ],
  // 🔴 Pesosen tattarikukkahunaja jäi pois: kumppanin ainoa tuotekuva on
  // 241 x 301 px, eli sitä ei saa 800 pikselin korttikuvaksi ilman venytystä.
  [
    'kaino-spruce-sprout-sparkling',
    'https://www.ruohonjuuri.fi/cdn/shop/files/edd12775157c79a540b46ef6ee62970b.png?v=1775047394&width=1200',
  ],
  // Era 2.8.2026: North Outdoorin ja Haltin varusteet. Lahde on kummankin
  // kaupan oma tuotegallerian paakuva (Shopify /products.json, images[0]).
  [
    'north-outdoor-arctic-250-balaclava',
    'https://cdn.shopify.com/s/files/1/0619/0933/6273/files/N34109A01-ONE-SIZE_northoutdoor-merino-wool-clothing.jpg?v=1773738509',
  ],
  [
    'north-outdoor-kevo-gloves',
    'https://cdn.shopify.com/s/files/1/0619/0933/6273/files/N34307B13_northoutdoor-merino-wool_1.png?v=1754416725',
  ],
  [
    'north-outdoor-heavyweight-gaiter',
    'https://cdn.shopify.com/s/files/1/0619/0933/6273/files/N34010A01_northoutdoor-merino-wool-clothing_1.png?v=1754411624',
  ],
  [
    'north-outdoor-sointu-cardigan',
    'https://cdn.shopify.com/s/files/1/0619/0933/6273/files/N28702R16_northoutdoor-merino-wool-clothing-w12_1.jpg?v=1777023352',
  ],
  [
    'halti-hossa-baselayer-men',
    'https://cdn.shopify.com/s/files/1/0071/6197/0786/files/0880286_G34_HossaMIIMerinolayerset_main.jpg?v=1771923866',
  ],
  [
    'halti-hossa-baselayer-women',
    'https://cdn.shopify.com/s/files/1/0071/6197/0786/files/0880285_G60_Halti_Hossa_II_Merino_Base_Layer_Womens_main.png?v=1768381058',
  ],
  [
    'halti-sykli-ski-gloves',
    'https://cdn.shopify.com/s/files/1/0071/6197/0786/files/0840754_P00_SykliSkiGloves_main.jpg?v=1764847280',
  ],
  [
    'halti-taival-dx-jacket',
    'https://cdn.shopify.com/s/files/1/0071/6197/0786/files/0640882_H24_Taival_MDX3Ljacket_ai_generated_main.jpg?v=1783581362',
  ],
  [
    'halti-merino-socks-2pack',
    'https://cdn.shopify.com/s/files/1/0071/6197/0786/files/0870467_F5599_Merinostripedcrew2packsocks_main.jpg?v=1761202099',
  ],
  [
    'halti-heatgrid-midlayer',
    'https://cdn.shopify.com/s/files/1/0071/6197/0786/files/0880211_G34_HeatGrid_Mlayerjacket_ai_generated_main.jpg?v=1783581364',
  ],
  [
    'north-outdoor-arctic-260-zip-neck',
    'https://cdn.shopify.com/s/files/1/0619/0933/6273/files/N11507GA2_northoutdoor-merino-wool-clothing-m12_1.jpg?v=1754409413',
  ],
  // Era 2.8.2026: suomalaiset makeisklassikot Suomikaupasta. Lahde on
  // kaupan oma tuotekuva (JSON-LD image), hinta ja teksti samasta lahteesta.
  [
    'fazer-pantteri-salmiakki',
    'https://suomikauppa.fi/cdn/shop/files/06416453051355_C1C1.jpg?v=1759735718&width=1920',
  ],
  [
    'fazer-super-salmiakki',
    'https://suomikauppa.fi/cdn/shop/products/06411401037696_C1N1.jpg?v=1678738263&width=1920',
  ],
  [
    'halva-salmiakkiruutu',
    'https://suomikauppa.fi/cdn/shop/files/06420900004795_C1N1_1d55897d-d6d6-46b3-8ca8-53b90bd41b39.jpg?v=1710934436&width=1920',
  ],
  [
    'fazer-fazerina',
    'https://suomikauppa.fi/cdn/shop/files/06416453056107_C3C1.jpg?v=1758091757&width=1920',
  ],
  [
    'fazer-jaffa-orange',
    'https://suomikauppa.fi/cdn/shop/files/06416453554641_C1L1_4a18536a-7454-4702-9e1b-75cb6198b063.jpg?v=1710932137&width=1920',
  ],
  [
    'sisu-xylitol-salmiakki',
    'https://suomikauppa.fi/cdn/shop/products/06420256001783_A1N1.jpg?v=1678735730&width=1920',
  ],
  // Era 2.8.2026 osa 2: Muumi-design ja saunatuotteet Suomikaupasta.
  [
    'arabia-moomin-mug-snufkin',
    'https://suomikauppa.fi/cdn/shop/products/Moominmug0-3LSnufkingreen_1.jpg?v=1635498092&width=1920',
  ],
  [
    'arabia-moomin-mug-mymble',
    'https://suomikauppa.fi/cdn/shop/products/6411800055598.jpg?v=1635498325&width=1920',
  ],
  [
    'arabia-moomin-mug-friendship',
    'https://suomikauppa.fi/cdn/shop/products/6411801005578.jpg?v=1635501278&width=1920',
  ],
  [
    'fiskars-moominmamma-scissors',
    'https://suomikauppa.fi/cdn/shop/files/6411509951528-2.jpg?v=1769147006&width=1920',
  ],
  [
    'arabia-moomin-figurine-moomintroll',
    'https://suomikauppa.fi/cdn/shop/products/6411801003338.jpg?v=1635500106&width=1920',
  ],
  [
    'arabia-moomin-figurine-snorkmaiden',
    'https://suomikauppa.fi/cdn/shop/products/6411801003321.jpg?v=1635500106&width=1920',
  ],
  [
    'hackman-moomin-cutlery-set',
    'https://suomikauppa.fi/cdn/shop/files/seikkailumuutto.jpg?v=1701429025&width=1920',
  ],
  [
    'rento-tar-sauna-soap',
    'https://suomikauppa.fi/cdn/shop/files/RentoTervasaunasaippua150g.jpg?v=1742365576&width=1920',
  ],
  [
    'rento-birch-sauna-honey',
    'https://suomikauppa.fi/cdn/shop/products/6410413175327-scaled.jpg?v=1635499682&width=1920',
  ],
  [
    'rento-blueberry-sauna-honey',
    'https://suomikauppa.fi/cdn/shop/products/6410412850454-scaled.jpg?v=1635499649&width=1920',
  ],
  [
    'rento-sauna-pillow',
    'https://suomikauppa.fi/cdn/shop/files/Rento_Pino_Saunatyyny_50x22_cm_musta.jpg?v=1766316100&width=1920',
  ],
  [
    'rento-linen-back-scrubber',
    'https://suomikauppa.fi/cdn/shop/products/6410412651440.jpg?v=1635499211&width=1920',
  ],
  [
    'rento-linen-wash-mitt',
    'https://suomikauppa.fi/cdn/shop/products/6410412651419.jpg?v=1635499211&width=1920',
  ],
  [
    'emendo-sauna-scents',
    'https://suomikauppa.fi/cdn/shop/products/emendotuoksut3puuteline.jpg?v=1663843787&width=1920',
  ],
  [
    'aurora-mini-kuksa',
    'https://suomikauppa.fi/cdn/shop/products/6410411828607-scaled.jpg?v=1635499702&width=1920',
  ],
  [
    'rento-sauna-gift-box',
    'https://suomikauppa.fi/cdn/shop/products/6410416116860_kuva1.jpg?v=1650971256&width=1920',
  ],
  // Era 2026-08-03: Elamyslahjat.fi-elamyslahjakortit. Lahde on tuotesivun
  // og:image ILMAN query-parametreja: parametrillinen URL on 140 px:n
  // thumbnail (?w=140&h=97&fit=crop), stripattuna sama polku antaa
  // taysikokoisen (mitattu 2500x1407).
  [
    'husky-farm-safari-rovaniemi',
    'https://cdn.elamyslahjat.fi/storage/photos/products/106217/16209.jpg',
  ],
  [
    'reindeer-safari-rovaniemi',
    'https://cdn.elamyslahjat.fi/storage/photos/products/106181/16139.jpg',
  ],
  [
    'aurora-tour-kilpisjarvi',
    'https://cdn.elamyslahjat.fi/storage/photos/products/119541/50246.jpg',
  ],
  [
    'glass-igloo-night-levi',
    'https://cdn.elamyslahjat.fi/storage/photos/products/116317/23100.jpg',
  ],
  [
    'gold-panning-day-inari',
    'https://cdn.elamyslahjat.fi/storage/photos/products/116437/23910.jpg',
  ],
  // Erä 6.11.2026: seitsemän uutta Lapin elämyslahjakorttia (5 → 12). Sama
  // lähde ja sama sääntö: og:image ilman query-parametreja = 1904-2500 px.
  ['korouoma-waterfalls-rovaniemi', 'https://cdn.elamyslahjat.fi/storage/photos/products/106205/16183.jpg'],
  ['amethyst-mine-snowshoe-luosto', 'https://cdn.elamyslahjat.fi/storage/photos/products/106206/16184.jpg'],
  ['midnight-sun-canoe-rovaniemi', 'https://cdn.elamyslahjat.fi/storage/photos/products/106233/16273.jpg'],
  ['halti-snowmobile-kilpisjarvi', 'https://cdn.elamyslahjat.fi/storage/photos/products/119538/50222.jpg'],
  ['fell-ice-fishing-kilpisjarvi', 'https://cdn.elamyslahjat.fi/storage/photos/products/119536/50209.jpg'],
  ['wilderness-cabin-ivalo', 'https://cdn.elamyslahjat.fi/storage/photos/products/117821/36023.jpg'],
  ['katka-snowmobile-levi', 'https://cdn.elamyslahjat.fi/storage/photos/products/1844220/54897.jpg'],
  // Erä 6.11.2026: käsintehdyt kuksat provisiollisista kaupoista (Adtraction-syötteet).
  ['pahkataide-kuksa-bear', 'https://scandinavianoutdoor.imgix.net/dynamic/productimages/sizes/full/7c6c56e1-6737-4581-be87-b0b805740c4c.jpeg?w=1200&auto=format'],
  ['pahkataide-curly-birch-kuksa', 'https://scandinavianoutdoor.imgix.net/dynamic/productimages/sizes/full/acda2d7a-3e09-4966-a37f-4430f70b80b7.jpeg?w=1200&auto=format'],
  ['koivumaa-kuksa-reindeer-bone', 'https://media.partioaitta.fi/detail/200085333196_c_luukuksa_2reikaenen_kuksa_e_koivumaa_110.jpg'],
  ['koivumaa-burl-kuksa', 'https://media.partioaitta.fi/detail/200085333202_d_isokuksa_1reikaenen_kuksa_e_koivumaa_110.jpg'],
  // Era 6.8.2026: superfoodit Ruohonjuuresta (Vesa: "enemman taytetta").
  [
    'foodin-six-mushroom-blend',
    'https://www.ruohonjuuri.fi/cdn/shop/files/aeccde427cd2f1d756e4b8c6b9d60a58.jpg?v=1745627672&width=1024',
  ],
  [
    'foodin-nordic-berry-powder',
    'https://www.ruohonjuuri.fi/cdn/shop/files/FOODIN-6430055218824-2.jpg?v=1720009193&width=1024',
  ],
  [
    'foodin-chaga-tincture',
    'https://www.ruohonjuuri.fi/cdn/shop/products/d0d569ab77caa10fbc8498ae081b033d.png?v=1597236923&width=1024',
  ],
  [
    'kaavi-chaga-chunks',
    'https://www.ruohonjuuri.fi/cdn/shop/files/KAAVI-6430060220430-2.jpg?v=1726726998&width=1024',
  ],
  // Era 24.8.2026: Nordicbuddiesin Love-retrosukat loppuivat kaupasta. Kaupan
  // oma feed (Daisycon 20538, luettu 24.8.) kertoo kolmesta samannimisesta
  // listauksesta vain YHDEN olevan varastossa: -2 eli vaaleansininen MOOMIN20H,
  // kun kortin vanha kuva oli valkoinen MOOMIN20G (-1, loppu). Kuva vaihdetaan
  // siksi samalla kun linkki: sama sukka eri varissa, ja lukijan pitaa nahda
  // se jonka voi ostaa.
  [
    'nb-moomintroll-love-socks',
    'https://cdn.shopify.com/s/files/1/0532/9843/0106/files/MOOMIN20H-1.png?width=1200',
  ],
  // ── katalogin täydennys, erä 2026-09-05 (Shopify products.json → images[0]) ──
  ['makia-kontio-hoodie', 'https://cdn.shopify.com/s/files/1/0855/1360/1302/files/M40205_996_21913.jpg?v=1786702693'], // makia.com/products/kontio-hooded-sweatshirt
  ['makia-trademark-hoodie', 'https://cdn.shopify.com/s/files/1/0855/1360/1302/files/M40203_744_21854.jpg?v=1786704323'], // makia.com/products/trademark-hooded-sweatshirt
  ['makia-moray-zip-knit', 'https://cdn.shopify.com/s/files/1/0855/1360/1302/files/HARMAA_NEULE_4601.jpg?v=1764013118'], // makia.com/products/moray-zip-knit
  ['makia-form-jacket', 'https://cdn.shopify.com/s/files/1/0855/1360/1302/files/M31050_774_1_1.jpg?v=1788590282'], // makia.com/products/form-jacket-1
  ['makia-martin-beanie', 'https://cdn.shopify.com/s/files/1/0855/1360/1302/files/0d95d96d39194213b6cfc6c95e954fe2U82198_773_M_231.png?v=1764342983'], // makia.com/products/martin-beanie
  ['makia-mari-balaclava', 'https://cdn.shopify.com/s/files/1/0855/1360/1302/files/U882197_920_6403_47c72926-2a06-4ee0-a758-4dec4ad5cd77.jpg?v=1764567859'], // makia.com/products/mari-balaclava
  ['sk-muurla-moomin-lantern-tahtihetki', 'https://cdn.shopify.com/s/files/1/0608/9123/4523/files/MuurlaMuumikynttilalyhtyTahtihetki18cm.png?v=1760940434'], // suomikauppa.fi/products/muurla-muumi-kynttilalyhty-tahtihetki-18cm
  ['sk-hukka-soapstone-candle', 'https://cdn.shopify.com/s/files/1/0608/9123/4523/files/hukkastore-lahjat-jatkankynttila.jpg?v=1686661635'], // suomikauppa.fi/products/hukka-jatkankynttila
  ['sk-muurla-moomin-enamel-mug-lumipyry', 'https://cdn.shopify.com/s/files/1/0608/9123/4523/files/6416114970049.png?v=1737011061'], // suomikauppa.fi/products/muurla-muumi-lumipyry-emalimuki-3-7dl
  ['sk-arabia-moomintroll-mini-figurine', 'https://cdn.shopify.com/s/files/1/0608/9123/4523/products/6411801003338.jpg?v=1635500106'], // suomikauppa.fi/products/arabia-muumi-minifiguriini-muumipeikko
  ['sk-arabia-snorkmaiden-mini-figurine', 'https://cdn.shopify.com/s/files/1/0608/9123/4523/products/6411801003321.jpg?v=1635500106'], // suomikauppa.fi/products/arabia-muumi-niiskuneiti-minifiguuri
  ['sk-lapin-puukko-gift-box', 'https://cdn.shopify.com/s/files/1/0608/9123/4523/files/Lapinpuukkoterasuojalla_lahjapakkaus.jpg?v=1730715987'], // suomikauppa.fi/products/lapin-puukko-terasuojalla-lahjapakkaus
  ['sk-helsingin-villasukkatehdas-wool-socks', 'https://cdn.shopify.com/s/files/1/0608/9123/4523/files/Helsingin_Villasukkatehdas_1.png?v=1732531803'], // suomikauppa.fi/products/helsingin-villasukkatehdas-villasukat-lampaanvilla-70-useita-vareja-ja-kokoja
  ['sk-loimu-sauna-thermometer', 'https://cdn.shopify.com/s/files/1/0608/9123/4523/files/Saunamittariloimu.png?v=1734006387'], // suomikauppa.fi/products/loimu-saunamittari-koivu
  ['sk-halva-salmiakkikalat', 'https://cdn.shopify.com/s/files/1/0608/9123/4523/files/06420900014039_C1L1.jpg?v=1763103641'], // suomikauppa.fi/products/halva-salmiakkikalat-230g
  ['sk-kouvolan-lakritsi-500g', 'https://cdn.shopify.com/s/files/1/0608/9123/4523/files/Kouvolan_lakritsi_500g.webp?v=1785750272'], // suomikauppa.fi/products/kouvolan-lakritsi-lakritsipala-500g-2
  ['sk-fazer-omar-chocolate-bar', 'https://cdn.shopify.com/s/files/1/0608/9123/4523/files/06416453095168_A1C1.jpg?v=1776926642'], // suomikauppa.fi/products/fazer-omar-suklaalevy-180-g
  ['sk-fazer-salty-suffeli-puffi', 'https://cdn.shopify.com/s/files/1/0608/9123/4523/files/06416453095199_C1C1.jpg?v=1787156015'], // suomikauppa.fi/products/karl-fazer-salty-suffeli-puff-160g
  ['sk-tyrkisk-peber-chewy', 'https://cdn.shopify.com/s/files/1/0608/9123/4523/files/06416453041431_C1L1.jpg?v=1787155317'], // suomikauppa.fi/products/tyrkisk-peber-chewy-salmiakkipastilli-38g
  ['sk-tyrkisk-peber-sour-foams', 'https://cdn.shopify.com/s/files/1/0608/9123/4523/files/06416453051188_C1C1.jpg?v=1787155250'], // suomikauppa.fi/products/tyrkisk-peber-hot-sour-vaahto-makeispussi-150g
  ['sk-marianne-toffee-rae', 'https://cdn.shopify.com/s/files/1/0608/9123/4523/files/06416453040557_C1C1.jpg?v=1787155005'], // suomikauppa.fi/products/marianne-toffee-suklaarae-150-g
  ['sk-fasupala-lakritsi', 'https://cdn.shopify.com/s/files/1/0608/9123/4523/files/06416453077294_C1L1.jpg?v=1787154757'], // suomikauppa.fi/products/fasupala-lakritsi-vohvelikeksi-199-g
  ['sk-finnish-flavours-cloudberry-jam', 'https://cdn.shopify.com/s/files/1/0608/9123/4523/files/Finnish_Flavours_Suomalainen_premium_lakkahillo_250g.png?v=1764266509'], // suomikauppa.fi/products/finnish-flavours-suomalainen-premium-lakkahillo-250g
  ['sk-vaasan-ruispalat-5pack', 'https://cdn.shopify.com/s/files/1/0608/9123/4523/files/4_378585eb-5a41-49d7-86d1-5c835caef54b.png?v=1788338772'], // suomikauppa.fi/products/5-pack-vaasan-ruispalat-330-g-6-kpl-revitty-taysjyvaruisleipa
  ['sk-poikain-parhaat-freeze-dried-blueberry', 'https://cdn.shopify.com/s/files/1/0608/9123/4523/files/pk_mustikka.png?v=1762782832'], // suomikauppa.fi/products/poikain-parhaat-pakastekuivattu-mustikka-15g
  ['rj-arctic-warriors-blueberry-powder', 'https://cdn.shopify.com/s/files/1/0373/5434/0485/files/ARTIC-6430055010527-1.jpg?v=1733221029'], // www.ruohonjuuri.fi/products/arctic-warriors-mustikkajauhe-45-g
  ['rj-nordic-koivu-birch-sap', 'https://cdn.shopify.com/s/files/1/0373/5434/0485/products/NORDIC-6420610341012-2.jpg?v=1614686271'], // www.ruohonjuuri.fi/products/nordic-koivu-koivunmahla-500-ml
  ['rj-kaino-spruce-sprout-sparkling-075', 'https://cdn.shopify.com/s/files/1/0373/5434/0485/files/949fd7453d59a6b987eb5c21252f61ae.jpg?v=1713573422'], // www.ruohonjuuri.fi/products/kaino-drinks-kuusenkerkka-luomukuohujuoma-075-l
  ['rj-yrttipaja-chaga-powder', 'https://cdn.shopify.com/s/files/1/0373/5434/0485/files/0f44bd83691bab32db064f7f80709c07.jpg?v=1713833450'], // www.ruohonjuuri.fi/products/yrttipaja-pakurikaapa-jauhe-35-g
  ['rj-forestly-mushroom-chips-chili', 'https://cdn.shopify.com/s/files/1/0373/5434/0485/files/abc2be85b85065245bf48c08aee9ee92.jpg?v=1719907228'], // www.ruohonjuuri.fi/products/forestly-foods-sienisipsi-chili-50-g
['halti-pehmee-merino-beanie', 'https://cdn.shopify.com/s/files/1/0718/0913/files/0801347_A38_Pehmeebeanie.jpg?v=1764836097'], // www.halti.fi/products/pehmee-merinopipo
  ['halti-rockmoon-fleece-hoodie', 'https://cdn.shopify.com/s/files/1/0718/0913/files/0880284_H28_RockmoonMHoodedfleece_main.jpg?v=1784893458'], // www.halti.fi/products/rockmoon-fleecehuppari-miesten
  ['halti-viiri-fleece-gloves', 'https://cdn.shopify.com/s/files/1/0718/0913/files/0840751_P99_ViiriStormwallGloves.jpg?v=1755772758'], // www.halti.fi/products/viiri-fleece-hanskat
  ['nb-moomin-classics-beanie', 'https://cdn.shopify.com/s/files/1/0532/9843/0106/files/MOOMIN26D_d94aa65e-ebc8-4350-9a66-cc38ec803e61.jpg?v=1728983826'], // www.nordicbuddies.com/products/moomin-classics-winter-hat-beanie-4817
  ['nb-snufkin-mens-socks', 'https://cdn.shopify.com/s/files/1/0532/9843/0106/files/SNUFKIN17E_2.png?v=1784265009'], // www.nordicbuddies.com/products/snufkin-mens-socks-1
  ['sk-moomin-duvet-set-merella', 'https://cdn.shopify.com/s/files/1/0608/9123/4523/files/5904209606658.jpg?v=1707814575'], // suomikauppa.fi/products/muumi-merella-pussilakanasetti-140cmx200cm-50cmx70cm
  ['sk-suomi-propeller-cap', 'https://cdn.shopify.com/s/files/1/0608/9123/4523/products/108007SuomiKannatusPropellilippis.png?v=1680585294'], // suomikauppa.fi/products/suomi-kannatus-propellilippis
  ['sk-muurla-moomin-80v-tray', 'https://cdn.shopify.com/s/files/1/0608/9123/4523/files/6416114971794.png?v=1737010853'], // suomikauppa.fi/products/muurla-muumi-80v-tarjotin-27cmx20cm
  ['sk-muurla-moomin-glass-box-yhdessa', 'https://cdn.shopify.com/s/files/1/0608/9123/4523/files/6416114971961.png?v=1737011998'], // suomikauppa.fi/products/muurla-muumi-lasirasia-yhdessa-11-5cm
  // ── provisiottomien tilalle 2026-09-05 ilta (Vesa: Moomin Shop, Aarikka, Lapuan Kankurit pois) ──
  ['sk-aurora-borealis-reindeer-tealight', 'https://cdn.shopify.com/s/files/1/0608/9123/4523/files/6410411157158porokynttila.jpg?v=1747740785'], // suomikauppa.fi/products/aurora-borealis-kynttilanjalka-poro-kiiltava-10-cm
  ['sk-muurla-moomin-bottle-05l-marjat', 'https://cdn.shopify.com/s/files/1/0608/9123/4523/files/6416114963355.png?v=1737011309'], // suomikauppa.fi/products/muurla-muumi-lasipullo-0-5l-marjat
  ['nb-hattifatteners-cushion', 'https://cdn.shopify.com/s/files/1/0532/9843/0106/files/HATT77A-1.png?v=1784100355'], // www.nordicbuddies.com/products/hattifatteners-cushion
  ['sk-emendo-moomin-sauna-seat-cover', 'https://cdn.shopify.com/s/files/1/0608/9123/4523/files/EmendoRakkausmuumilaudeliina_ruskea150x50cm.jpg?v=1761576031'], // suomikauppa.fi/products/emendo-rakkausmuumi-laudeliina-ruskea
  ['sk-rento-pino-sauna-seat-cover', 'https://cdn.shopify.com/s/files/1/0608/9123/4523/products/6410413148451-scaled.jpg?v=1635499650'], // suomikauppa.fi/products/rento-pino-laudeliina-50x150-cm-harmaa
  ['sk-paulig-cafe-new-york-beans', 'https://cdn.shopify.com/s/files/1/0608/9123/4523/files/06411300169788_H1N1_8e32dd29-2c17-46f3-b8b4-2f5d4e5a4b19.png?v=1763457986'], // suomikauppa.fi/products/paulig-cafe-new-york-450g-papukahvi-rfa
  ['rj-korpihilla-spruce-sprout-sparkling-750', 'https://cdn.shopify.com/s/files/1/0373/5434/0485/products/05e612632a389a5732a9964cf5a6f7d6.jpg?v=1618960800'], // www.ruohonjuuri.fi/products/korpihilla-kuohuva-kuusenkerkka-kuohujuoma-750-ml
  ['rj-raitaniemi-sea-buckthorn-powder', 'https://cdn.shopify.com/s/files/1/0373/5434/0485/products/RAITA-6420616473090-2.jpg?v=1613737307'], // www.ruohonjuuri.fi/products/marjatila-raitaniemi-tyrnijauhe-100-g
  ['rj-raitaniemi-crowberry-powder', 'https://cdn.shopify.com/s/files/1/0373/5434/0485/files/dc7478f35effde50e770b9ca83cda190.jpg?v=1729679541'], // www.ruohonjuuri.fi/products/marjatila-raitaniemi-variksenmarjajauhe-100g
  ['sk-poikain-parhaat-puolukka', 'https://cdn.shopify.com/s/files/1/0608/9123/4523/files/pk_puolukka.png?v=1762782835'], // suomikauppa.fi/products/poikain-parhaat-pakastekuivattu-puolukka-15g (slug lyhyt: Workerin 50 merkin sid-katkaisu)
  // ── 19.11.2026: loppuneiden ja poistettujen 14 tuotteen korvaajat (Vesa: "Hyväksy kaikki") ──
  ['sk-fiskars-snorkmaiden-kids-scissors', 'https://cdn.shopify.com/s/files/1/0608/9123/4523/files/niiskuneitisakset.jpg?v=1701428757'], // suomikauppa.fi/products/fiskars-niiskuneiti-lasten-sakset
  ['sk-karl-fazer-hazelnut-crunch-bar', 'https://cdn.shopify.com/s/files/1/0608/9123/4523/files/06416453014428_C1C1.jpg?v=1710934094'], // suomikauppa.fi/products/fazer-hasselpahkinarouhe-maitosuklaa-200g
  ['sk-karl-fazer-milk-chocolate-bar', 'https://cdn.shopify.com/s/files/1/0608/9123/4523/files/06416453095014_C3C1_64f1cce3-0bba-4a48-9f48-111275a764e8.jpg?v=1770183436'], // suomikauppa.fi/products/karl-fazer-maitosuklaa-suklaalevy-180g
  ['sk-karl-fazer-blueberry-truffle-chocolates', 'https://cdn.shopify.com/s/files/1/0608/9123/4523/files/06416453053144_C1L1.jpg?v=1747385000'], // suomikauppa.fi/products/karl-fazer-mustikkatryffelitaytteisia-maitosuklaakonvehteja-250g
  ['rj-arctic-warriors-angelica-elixir', 'https://cdn.shopify.com/s/files/1/0373/5434/0485/files/1ab252a43ba41eaad58b35b72e1f4579.jpg?v=1729754086'], // www.ruohonjuuri.fi/products/arctic-warriors-vainonputkenjuurieliksiiri-100-ml
  ['rj-puhdistamo-chaga-extract', 'https://cdn.shopify.com/s/files/1/0373/5434/0485/files/PUHDIS-6430039220348-1.jpg?v=1699377132'], // www.ruohonjuuri.fi/products/puhdistamo-pakuriuute-50-ml
  ['rj-kaino-blackcurrant-leaf-sparkling-075', 'https://cdn.shopify.com/s/files/1/0373/5434/0485/files/548470cbd92787df95eb20cc51a52d9f.jpg?v=1713573414'], // www.ruohonjuuri.fi/products/kaino-drinks-mustaherukanlehti-luomukuohujuoma-075-l
  ['north-outdoor-polku-neck-tube', 'https://cdn.shopify.com/s/files/1/0619/0933/6273/files/N34012R12_northoutdoor-merino-wool-clothing_1.png?v=1786015166'], // northoutdoor.com/products/polku-merinotuubihuivi-uni-manteli (tuotekuva, ei mallikuvaa)
  ['nb-hattifatteners-celebration-socks', 'https://cdn.shopify.com/s/files/1/0532/9843/0106/files/HATT17I_3219b096-d428-445e-80f0-066f59bd1515.png?v=1793022804'], // www.nordicbuddies.com/products/hattifatteners-celebration-womens-active-socks
  ['arabia-moomin-friends-forever-mug-plate', 'https://prod.nordicnest.dev/assets/blobs/moomin-arabia-ystavat-ikuisesti-muumi-muki-ja-lautanen-2-osaa/700063-01_01_ProductImageMain-2546bbd79b.png'], // www.nordicnest.fi og:image, variantId 700063-01
  ['nb-moomin-adventure-neckpillow', 'https://cdn.shopify.com/s/files/1/0532/9843/0106/files/mooin69b_3b0dec9c-7bf5-4291-af51-1d3dd5ca4cd2.jpg?v=1728829283'], // www.nordicbuddies.com/products/moomin-adventure-neckpillow
  ['sk-halva-vanhat-autot-advent-calendar', 'https://cdn.shopify.com/s/files/1/0608/9123/4523/files/06420900015258_C1R1.jpg?v=1781669940'], // suomikauppa.fi/products/halva-vanhat-autot-salmiakki-ja-hedelmakarkki-joulukalenteri-200-g
  // ── 26.11.2026: loppuneiden ja poistettujen 8 tuotteen korvaajat (viikkoajon raportti 26.11.) ──
  ['sk-poikain-parhaat-berry-jams', 'https://cdn.shopify.com/s/files/1/0608/9123/4523/files/06430065313168_C1N1_ef7c6dc9-45d8-4479-bfa2-453c3370e151.jpg?v=1792577490'], // suomikauppa.fi/products/poikain-parhaat-suomalaiset-marjahillot-hillolajitelma-4-x-45g
  ['sk-riipinen-reindeer-spread', 'https://cdn.shopify.com/s/files/1/0608/9123/4523/files/06420616880966_C1C1_fi_96939412-351a-4fd5-b304-2002f51e41af.jpg?v=1736404499'], // suomikauppa.fi/products/riipisen-poronlihalevite-tuubi-125g
  ['sk-karl-fazer-collection-chocolates', 'https://cdn.shopify.com/s/files/1/0608/9123/4523/files/06416453025127_C1L1.jpg?v=1784877623'], // suomikauppa.fi/products/karl-fazer-collection-160-g-1
  ['kuivalihakundi-jerky-box', 'https://cdn.shopify.com/s/files/1/1004/1819/1689/files/2022_9-Musta-lihalaatikko-VK.jpg?v=1774433419'], // kuivalihakundi.com/products/lihalaatikko-2
  ['rj-puhdistamo-conifer-drink', 'https://cdn.shopify.com/s/files/1/0373/5434/0485/products/14f97e26743bdb87c447fca0cd91e134.jpg?v=1614062711'], // ruohonjuuri.fi/products/puhdistamo-havupuu-uutejuoma-lasipullo1-l
  ['nb-little-my-party-poster', 'https://cdn.shopify.com/s/files/1/0532/9843/0106/files/LMY61B_1.png?v=1784032368'], // nordicbuddies.com/products/little-my-party-poster
  ['sk-sisu-kide-menthol-salmiakki', 'https://cdn.shopify.com/s/files/1/0608/9123/4523/files/06420256016848_H1N1.jpg?v=1790749428'], // suomikauppa.fi/products/sisu-kide-menthol-salmiakki-pastilli-80g
  ['sk-arabia-moomin-pitcher-adventure-move', 'https://cdn.shopify.com/s/files/1/0608/9123/4523/files/6411800188180.jpg?v=1738138502'], // suomikauppa.fi/products/arabia-muumi-kaadin-1-0l-seikkailu-muutto
  // Varusteet Lappiin (gear) 29.11.2026: kauppojen omat tuotekuvat (Scandinavian Outdoor, Partioaitta, North Outdoor).
  ['salomon-sentry-pro-otg-goggles', 'https://scandinavianoutdoor.imgix.net/dynamic/productimages/sizes/full/salomon-centry-p-otg-sigma-green-27-m58029.jpeg?w=1200&auto=format'],
  ['smith-blazer-ski-goggles', 'https://scandinavianoutdoor.imgix.net/dynamic/productimages/sizes/full/smith-blazer-black-27-m58203.jpeg?w=1200&auto=format'],
  ['salomon-pioneer-3-ski-helmet', 'https://scandinavianoutdoor.imgix.net/dynamic/productimages/sizes/full/salomon-pioneer-3-27-kypara-m58017-22.jpeg?w=1200&auto=format'],
  ['smith-rodeo-mips-ski-helmet', 'https://scandinavianoutdoor.imgix.net/dynamic/productimages/sizes/full/49c063f6-28a4-48e7-9077-85222a0af80b.jpeg?w=1200&auto=format'],
  ['devold-expedition-zip-neck-men', 'https://scandinavianoutdoor.imgix.net/dynamic/productimages/sizes/full/aa106199-79ea-45f1-9131-ec053d4b8e3b.jpeg?w=1200&auto=format'],
  ['devold-expedition-zip-neck-women', 'https://scandinavianoutdoor.imgix.net/dynamic/productimages/sizes/full/f24f1b63-da85-4e59-9ef8-7f891d7fcbe5.jpeg?w=1200&auto=format'],
  ['stanley-classic-bottle-094', 'https://scandinavianoutdoor.imgix.net/dynamic/productimages/sizes/full/487a5b0c-c10d-47ee-94da-958dfe69e02b.jpeg?w=1200&auto=format'],
  ['petzl-tikka-core-headlamp', 'https://scandinavianoutdoor.imgix.net/dynamic/productimages/sizes/full/d17c87d7-cfd7-493b-bb2b-5b669c3f61a1.jpeg?w=1200&auto=format'],
  ['black-diamond-storm-headlamp', 'https://scandinavianoutdoor.imgix.net/dynamic/productimages/sizes/full/6949342a-8d5f-4240-9a41-8d78fda21a3e.jpeg?w=1200&auto=format'],
  ['thaw-rc-handwarmer-10k', 'https://scandinavianoutdoor.imgix.net/dynamic/productimages/sizes/full/9f357664-2101-4eae-9209-668161ff6eb6.jpeg?w=1200&auto=format'],
  ['kaps-alu-super-insoles', 'https://scandinavianoutdoor.imgix.net/dynamic/productimages/sizes/full/0e6d1429-929e-44b6-8379-00e7570e9485.jpeg?w=1200&auto=format'],
  ['fjallraven-nordic-heater-hat', 'https://media.partioaitta.fi/detail/5637522265_a_nordic_heater_fjaellraeven_24.jpg'],
  ['halti-kenai-mid-2-spike-women', 'https://scandinavianoutdoor.imgix.net/dynamic/productimages/sizes/full/0b6b5971-a657-46e6-8b33-fac7b3f62d3d.jpeg?w=1200&auto=format'],
  ['icebug-moen-bugrip', 'https://media.partioaitta.fi/detail/400004694509_a_icebug_1.png'],
  ['devisys-studded-ice-grips', 'https://scandinavianoutdoor.imgix.net/dynamic/productimages/sizes/full/52a53568-702a-4ae0-b4c4-6d76f5a699e2.jpeg?w=1200&auto=format'],
  ['clr-sports-reflective-bands', 'https://scandinavianoutdoor.imgix.net/dynamic/productimages/sizes/full/fed2ecec-5acd-4f4d-97f5-ab4605f9300a.jpeg?w=1200&auto=format'],
  ['savotta-kahakka-15', 'https://scandinavianoutdoor.imgix.net/dynamic/productimages/sizes/full/c5ea9c06-a052-4ddf-aa1c-d8712bdc9d7c.jpeg?w=1200&auto=format'],
  ['fjallraven-kanken-16', 'https://scandinavianoutdoor.imgix.net/dynamic/productimages/sizes/full/ec80814f-3751-4dc9-9c7c-d109953a991d.jpeg?w=1200&auto=format'],
  ['gv-nyflex-expedition-snowshoes', 'https://scandinavianoutdoor.imgix.net/dynamic/productimages/sizes/full/d7647e8f-c5e8-4cb3-a0a6-415cf7a48f95.jpeg?w=1200&auto=format'],
  ['julbo-shield-m-sunglasses', 'https://scandinavianoutdoor.imgix.net/dynamic/productimages/sizes/full/afc14eba-fb3c-4a6d-bd96-57892e4f9be4.jpeg?w=1200&auto=format'],
  ['marttiini-fire-steel', 'https://scandinavianoutdoor.imgix.net/dynamic/productimages/sizes/full/90916dcb-6f10-4e13-9115-c28dab4e125e.jpeg?w=1200&auto=format'],
  ['thermos-king-food-jar-710', 'https://scandinavianoutdoor.imgix.net/dynamic/productimages/sizes/full/0d01732b-8b78-43a0-abe1-c2ffa5dacbba.jpeg?w=1200&auto=format'],
  ['reima-stavanger-overall', 'https://scandinavianoutdoor.imgix.net/dynamic/productimages/sizes/full/1ba71f50-4149-4067-af69-bba247e0a3c5.jpeg?w=1200&auto=format'],
  ['reima-kumpula-winter-jacket', 'https://scandinavianoutdoor.imgix.net/dynamic/productimages/sizes/full/38325681-27dc-4dcf-9edf-f64268d98258.jpeg?w=1200&auto=format'],
  ['halti-tornio-jr-dx-boots', 'https://scandinavianoutdoor.imgix.net/dynamic/productimages/sizes/full/halti-tornio-jr-dx-boot-m57547.jpeg?w=1200&auto=format'],
  ['atomic-four-jr-ski-helmet', 'https://scandinavianoutdoor.imgix.net/dynamic/productimages/sizes/full/9e9d0999-c87e-4088-a36b-c1a2cc2fe31a.jpeg?w=1200&auto=format'],
  ['reima-lapanen-wool-mittens', 'https://scandinavianoutdoor.imgix.net/dynamic/productimages/sizes/full/43b7d499-44e7-4bd0-9b53-5f765e5fc543.jpeg?w=1200&auto=format'],
  ['reima-starrie-balaclava', 'https://scandinavianoutdoor.imgix.net/dynamic/productimages/sizes/full/a577d15f-a801-4061-8e35-3cbfa926bd52.jpeg?w=1200&auto=format'],
  ['north-outdoor-sensitive-jr-overall', 'https://cdn.shopify.com/s/files/1/0619/0933/6273/files/N46504A11_northoutdoor-merino-wool-clothing_1.png?v=1754414049'],
  ['north-outdoor-all-day-socks-jr', 'https://cdn.shopify.com/s/files/1/0619/0933/6273/files/N43603AW2_northoutdoor-merino-wool-clothing_1.png?v=1785166842'],
]

const only = new Set(process.argv.slice(2))
fs.mkdirSync(RAW, { recursive: true })

for (const [slug, url] of JOBS) {
  if (only.size && !only.has(slug)) continue
  const name = `prod-${slug}`
  if (fs.existsSync(path.join(OUT, `${name}.webp`)) && !only.has(slug)) {
    console.log(`ohitettu (on jo) ${name}`)
    continue
  }
  const res = await fetch(url, { headers: { 'user-agent': UA, accept: 'image/*,*/*' } })
  if (!res.ok) {
    console.error(`HTTP ${res.status} ${url}`)
    process.exitCode = 1
    continue
  }
  const buf = Buffer.from(await res.arrayBuffer())
  const ext = (res.headers.get('content-type') || '').includes('png') ? 'png' : 'jpg'
  fs.writeFileSync(path.join(RAW, `${slug}.${ext}`), buf)

  const base = sharp(buf).resize({ width: WIDTH, withoutEnlargement: true })
  await base.clone().webp({ quality: 82 }).toFile(path.join(OUT, `${name}.webp`))
  await base.clone().avif({ quality: 55 }).toFile(path.join(OUT, `${name}.avif`))
  const meta = await sharp(path.join(OUT, `${name}.webp`)).metadata()
  console.log(`${name}  ${meta.width}x${meta.height}`)
}
