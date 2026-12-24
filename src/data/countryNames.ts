import type { Lang } from '../i18n/useLang'
import type { CountryCode } from './types'

/**
 * Maakoodi → maan nimi. Vain ne maat, joita kaupan toimitusrajaukset oikeasti
 * tarvitsevat: EU:n 27, toimitusmaavalitsimen kaukomarkkinat ja Etelä-Amerikka
 * (jonka Moomin Shop rajaa elintarvikkeistaan pois).
 *
 * 🔴 MIKSI OMA TAULUKKO EIKÄ Intl.DisplayNames: tuotesivu prerenderöidään
 * Nodella, ja ICU:n täysi maakäännösdata ei ole kaikissa ajoympäristöissä
 * mukana. Väärä tai puuttuva nimi tuotesivulla ("US" maan nimen sijaan) on
 * juuri se tieto, jonka takia lukija ei osaa arvioida koskeeko rajaus häntä.
 * Taulukko on käsin kirjoitettu, joten se on aina sama joka ympäristössä.
 *
 * Kaikki 12 kieltä 23.12.2026: kymmenellä kielellä lukija sai maiden nimet englanniksi
 * ("Kein Versand in diese Länder: United States"). Nimet ovat CLDR-aineistosta.
 *
 * Tuntematon koodi palautuu sellaisenaan: koodi on huono nimi mutta ei valhe.
 */
export const COUNTRY_NAMES: Record<string, Record<Lang, string>> = {
  // EU 27
  AT: { en: 'Austria', fi: 'Itävalta', de: 'Österreich', sv: 'Österrike', fr: 'Autriche', es: 'Austria', it: 'Austria', nl: 'Oostenrijk', 'pt-BR': 'Áustria', ja: 'オーストリア', 'zh-CN': '奥地利', ko: '오스트리아' },
  BE: { en: 'Belgium', fi: 'Belgia', de: 'Belgien', sv: 'Belgien', fr: 'Belgique', es: 'Bélgica', it: 'Belgio', nl: 'België', 'pt-BR': 'Bélgica', ja: 'ベルギー', 'zh-CN': '比利时', ko: '벨기에' },
  BG: { en: 'Bulgaria', fi: 'Bulgaria', de: 'Bulgarien', sv: 'Bulgarien', fr: 'Bulgarie', es: 'Bulgaria', it: 'Bulgaria', nl: 'Bulgarije', 'pt-BR': 'Bulgária', ja: 'ブルガリア', 'zh-CN': '保加利亚', ko: '불가리아' },
  CY: { en: 'Cyprus', fi: 'Kypros', de: 'Zypern', sv: 'Cypern', fr: 'Chypre', es: 'Chipre', it: 'Cipro', nl: 'Cyprus', 'pt-BR': 'Chipre', ja: 'キプロス', 'zh-CN': '塞浦路斯', ko: '키프로스' },
  CZ: { en: 'Czechia', fi: 'Tšekki', de: 'Tschechien', sv: 'Tjeckien', fr: 'Tchéquie', es: 'Chequia', it: 'Cechia', nl: 'Tsjechië', 'pt-BR': 'Tchéquia', ja: 'チェコ', 'zh-CN': '捷克', ko: '체코' },
  DE: { en: 'Germany', fi: 'Saksa', de: 'Deutschland', sv: 'Tyskland', fr: 'Allemagne', es: 'Alemania', it: 'Germania', nl: 'Duitsland', 'pt-BR': 'Alemanha', ja: 'ドイツ', 'zh-CN': '德国', ko: '독일' },
  DK: { en: 'Denmark', fi: 'Tanska', de: 'Dänemark', sv: 'Danmark', fr: 'Danemark', es: 'Dinamarca', it: 'Danimarca', nl: 'Denemarken', 'pt-BR': 'Dinamarca', ja: 'デンマーク', 'zh-CN': '丹麦', ko: '덴마크' },
  EE: { en: 'Estonia', fi: 'Viro', de: 'Estland', sv: 'Estland', fr: 'Estonie', es: 'Estonia', it: 'Estonia', nl: 'Estland', 'pt-BR': 'Estônia', ja: 'エストニア', 'zh-CN': '爱沙尼亚', ko: '에스토니아' },
  ES: { en: 'Spain', fi: 'Espanja', de: 'Spanien', sv: 'Spanien', fr: 'Espagne', es: 'España', it: 'Spagna', nl: 'Spanje', 'pt-BR': 'Espanha', ja: 'スペイン', 'zh-CN': '西班牙', ko: '스페인' },
  FI: { en: 'Finland', fi: 'Suomi', de: 'Finnland', sv: 'Finland', fr: 'Finlande', es: 'Finlandia', it: 'Finlandia', nl: 'Finland', 'pt-BR': 'Finlândia', ja: 'フィンランド', 'zh-CN': '芬兰', ko: '핀란드' },
  FR: { en: 'France', fi: 'Ranska', de: 'Frankreich', sv: 'Frankrike', fr: 'France', es: 'Francia', it: 'Francia', nl: 'Frankrijk', 'pt-BR': 'França', ja: 'フランス', 'zh-CN': '法国', ko: '프랑스' },
  GR: { en: 'Greece', fi: 'Kreikka', de: 'Griechenland', sv: 'Grekland', fr: 'Grèce', es: 'Grecia', it: 'Grecia', nl: 'Griekenland', 'pt-BR': 'Grécia', ja: 'ギリシャ', 'zh-CN': '希腊', ko: '그리스' },
  HR: { en: 'Croatia', fi: 'Kroatia', de: 'Kroatien', sv: 'Kroatien', fr: 'Croatie', es: 'Croacia', it: 'Croazia', nl: 'Kroatië', 'pt-BR': 'Croácia', ja: 'クロアチア', 'zh-CN': '克罗地亚', ko: '크로아티아' },
  HU: { en: 'Hungary', fi: 'Unkari', de: 'Ungarn', sv: 'Ungern', fr: 'Hongrie', es: 'Hungría', it: 'Ungheria', nl: 'Hongarije', 'pt-BR': 'Hungria', ja: 'ハンガリー', 'zh-CN': '匈牙利', ko: '헝가리' },
  IE: { en: 'Ireland', fi: 'Irlanti', de: 'Irland', sv: 'Irland', fr: 'Irlande', es: 'Irlanda', it: 'Irlanda', nl: 'Ierland', 'pt-BR': 'Irlanda', ja: 'アイルランド', 'zh-CN': '爱尔兰', ko: '아일랜드' },
  IT: { en: 'Italy', fi: 'Italia', de: 'Italien', sv: 'Italien', fr: 'Italie', es: 'Italia', it: 'Italia', nl: 'Italië', 'pt-BR': 'Itália', ja: 'イタリア', 'zh-CN': '意大利', ko: '이탈리아' },
  LT: { en: 'Lithuania', fi: 'Liettua', de: 'Litauen', sv: 'Litauen', fr: 'Lituanie', es: 'Lituania', it: 'Lituania', nl: 'Litouwen', 'pt-BR': 'Lituânia', ja: 'リトアニア', 'zh-CN': '立陶宛', ko: '리투아니아' },
  LU: { en: 'Luxembourg', fi: 'Luxemburg', de: 'Luxemburg', sv: 'Luxemburg', fr: 'Luxembourg', es: 'Luxemburgo', it: 'Lussemburgo', nl: 'Luxemburg', 'pt-BR': 'Luxemburgo', ja: 'ルクセンブルク', 'zh-CN': '卢森堡', ko: '룩셈부르크' },
  LV: { en: 'Latvia', fi: 'Latvia', de: 'Lettland', sv: 'Lettland', fr: 'Lettonie', es: 'Letonia', it: 'Lettonia', nl: 'Letland', 'pt-BR': 'Letônia', ja: 'ラトビア', 'zh-CN': '拉脱维亚', ko: '라트비아' },
  MT: { en: 'Malta', fi: 'Malta', de: 'Malta', sv: 'Malta', fr: 'Malte', es: 'Malta', it: 'Malta', nl: 'Malta', 'pt-BR': 'Malta', ja: 'マルタ', 'zh-CN': '马耳他', ko: '몰타' },
  NL: { en: 'Netherlands', fi: 'Alankomaat', de: 'Niederlande', sv: 'Nederländerna', fr: 'Pays-Bas', es: 'Países Bajos', it: 'Paesi Bassi', nl: 'Nederland', 'pt-BR': 'Países Baixos', ja: 'オランダ', 'zh-CN': '荷兰', ko: '네덜란드' },
  PL: { en: 'Poland', fi: 'Puola', de: 'Polen', sv: 'Polen', fr: 'Pologne', es: 'Polonia', it: 'Polonia', nl: 'Polen', 'pt-BR': 'Polônia', ja: 'ポーランド', 'zh-CN': '波兰', ko: '폴란드' },
  PT: { en: 'Portugal', fi: 'Portugali', de: 'Portugal', sv: 'Portugal', fr: 'Portugal', es: 'Portugal', it: 'Portogallo', nl: 'Portugal', 'pt-BR': 'Portugal', ja: 'ポルトガル', 'zh-CN': '葡萄牙', ko: '포르투갈' },
  RO: { en: 'Romania', fi: 'Romania', de: 'Rumänien', sv: 'Rumänien', fr: 'Roumanie', es: 'Rumanía', it: 'Romania', nl: 'Roemenië', 'pt-BR': 'Romênia', ja: 'ルーマニア', 'zh-CN': '罗马尼亚', ko: '루마니아' },
  SE: { en: 'Sweden', fi: 'Ruotsi', de: 'Schweden', sv: 'Sverige', fr: 'Suède', es: 'Suecia', it: 'Svezia', nl: 'Zweden', 'pt-BR': 'Suécia', ja: 'スウェーデン', 'zh-CN': '瑞典', ko: '스웨덴' },
  SI: { en: 'Slovenia', fi: 'Slovenia', de: 'Slowenien', sv: 'Slovenien', fr: 'Slovénie', es: 'Eslovenia', it: 'Slovenia', nl: 'Slovenië', 'pt-BR': 'Eslovênia', ja: 'スロベニア', 'zh-CN': '斯洛文尼亚', ko: '슬로베니아' },
  SK: { en: 'Slovakia', fi: 'Slovakia', de: 'Slowakei', sv: 'Slovakien', fr: 'Slovaquie', es: 'Eslovaquia', it: 'Slovacchia', nl: 'Slowakije', 'pt-BR': 'Eslováquia', ja: 'スロバキア', 'zh-CN': '斯洛伐克', ko: '슬로바키아' },

  // Toimitusmaavalitsimen EU:n ulkopuoliset maat
  AU: { en: 'Australia', fi: 'Australia', de: 'Australien', sv: 'Australien', fr: 'Australie', es: 'Australia', it: 'Australia', nl: 'Australië', 'pt-BR': 'Austrália', ja: 'オーストラリア', 'zh-CN': '澳大利亚', ko: '오스트레일리아' },
  CA: { en: 'Canada', fi: 'Kanada', de: 'Kanada', sv: 'Kanada', fr: 'Canada', es: 'Canadá', it: 'Canada', nl: 'Canada', 'pt-BR': 'Canadá', ja: 'カナダ', 'zh-CN': '加拿大', ko: '캐나다' },
  CH: { en: 'Switzerland', fi: 'Sveitsi', de: 'Schweiz', sv: 'Schweiz', fr: 'Suisse', es: 'Suiza', it: 'Svizzera', nl: 'Zwitserland', 'pt-BR': 'Suíça', ja: 'スイス', 'zh-CN': '瑞士', ko: '스위스' },
  GB: { en: 'United Kingdom', fi: 'Britannia', de: 'Vereinigtes Königreich', sv: 'Storbritannien', fr: 'Royaume-Uni', es: 'Reino Unido', it: 'Regno Unito', nl: 'Verenigd Koninkrijk', 'pt-BR': 'Reino Unido', ja: 'イギリス', 'zh-CN': '英国', ko: '영국' },
  JP: { en: 'Japan', fi: 'Japani', de: 'Japan', sv: 'Japan', fr: 'Japon', es: 'Japón', it: 'Giappone', nl: 'Japan', 'pt-BR': 'Japão', ja: '日本', 'zh-CN': '日本', ko: '일본' },
  KR: { en: 'South Korea', fi: 'Etelä-Korea', de: 'Südkorea', sv: 'Sydkorea', fr: 'Corée du Sud', es: 'Corea del Sur', it: 'Corea del Sud', nl: 'Zuid-Korea', 'pt-BR': 'Coreia do Sul', ja: '韓国', 'zh-CN': '韩国', ko: '대한민국' },
  NO: { en: 'Norway', fi: 'Norja', de: 'Norwegen', sv: 'Norge', fr: 'Norvège', es: 'Noruega', it: 'Norvegia', nl: 'Noorwegen', 'pt-BR': 'Noruega', ja: 'ノルウェー', 'zh-CN': '挪威', ko: '노르웨이' },
  US: { en: 'United States', fi: 'Yhdysvallat', de: 'Vereinigte Staaten', sv: 'USA', fr: 'États-Unis', es: 'Estados Unidos', it: 'Stati Uniti', nl: 'Verenigde Staten', 'pt-BR': 'Estados Unidos', ja: 'アメリカ合衆国', 'zh-CN': '美国', ko: '미국' },

  // Etelä-Amerikka
  AR: { en: 'Argentina', fi: 'Argentiina', de: 'Argentinien', sv: 'Argentina', fr: 'Argentine', es: 'Argentina', it: 'Argentina', nl: 'Argentinië', 'pt-BR': 'Argentina', ja: 'アルゼンチン', 'zh-CN': '阿根廷', ko: '아르헨티나' },
  BO: { en: 'Bolivia', fi: 'Bolivia', de: 'Bolivien', sv: 'Bolivia', fr: 'Bolivie', es: 'Bolivia', it: 'Bolivia', nl: 'Bolivia', 'pt-BR': 'Bolívia', ja: 'ボリビア', 'zh-CN': '玻利维亚', ko: '볼리비아' },
  BR: { en: 'Brazil', fi: 'Brasilia', de: 'Brasilien', sv: 'Brasilien', fr: 'Brésil', es: 'Brasil', it: 'Brasile', nl: 'Brazilië', 'pt-BR': 'Brasil', ja: 'ブラジル', 'zh-CN': '巴西', ko: '브라질' },
  CL: { en: 'Chile', fi: 'Chile', de: 'Chile', sv: 'Chile', fr: 'Chili', es: 'Chile', it: 'Cile', nl: 'Chili', 'pt-BR': 'Chile', ja: 'チリ', 'zh-CN': '智利', ko: '칠레' },
  CO: { en: 'Colombia', fi: 'Kolumbia', de: 'Kolumbien', sv: 'Colombia', fr: 'Colombie', es: 'Colombia', it: 'Colombia', nl: 'Colombia', 'pt-BR': 'Colômbia', ja: 'コロンビア', 'zh-CN': '哥伦比亚', ko: '콜롬비아' },
  EC: { en: 'Ecuador', fi: 'Ecuador', de: 'Ecuador', sv: 'Ecuador', fr: 'Équateur', es: 'Ecuador', it: 'Ecuador', nl: 'Ecuador', 'pt-BR': 'Equador', ja: 'エクアドル', 'zh-CN': '厄瓜多尔', ko: '에콰도르' },
  FK: { en: 'Falkland Islands', fi: 'Falklandinsaaret', de: 'Falklandinseln', sv: 'Falklandsöarna', fr: 'Îles Malouines', es: 'Islas Malvinas', it: 'Isole Falkland', nl: 'Falklandeilanden', 'pt-BR': 'Ilhas Malvinas', ja: 'フォークランド諸島', 'zh-CN': '福克兰群岛', ko: '포클랜드 제도' },
  GF: { en: 'French Guiana', fi: 'Ranskan Guayana', de: 'Französisch-Guayana', sv: 'Franska Guyana', fr: 'Guyane française', es: 'Guayana Francesa', it: 'Guyana Francese', nl: 'Frans-Guyana', 'pt-BR': 'Guiana Francesa', ja: '仏領ギアナ', 'zh-CN': '法属圭亚那', ko: '프랑스령 기아나' },
  GY: { en: 'Guyana', fi: 'Guyana', de: 'Guyana', sv: 'Guyana', fr: 'Guyana', es: 'Guyana', it: 'Guyana', nl: 'Guyana', 'pt-BR': 'Guiana', ja: 'ガイアナ', 'zh-CN': '圭亚那', ko: '가이아나' },
  PE: { en: 'Peru', fi: 'Peru', de: 'Peru', sv: 'Peru', fr: 'Pérou', es: 'Perú', it: 'Perù', nl: 'Peru', 'pt-BR': 'Peru', ja: 'ペルー', 'zh-CN': '秘鲁', ko: '페루' },
  PY: { en: 'Paraguay', fi: 'Paraguay', de: 'Paraguay', sv: 'Paraguay', fr: 'Paraguay', es: 'Paraguay', it: 'Paraguay', nl: 'Paraguay', 'pt-BR': 'Paraguai', ja: 'パラグアイ', 'zh-CN': '巴拉圭', ko: '파라과이' },
  SR: { en: 'Suriname', fi: 'Suriname', de: 'Suriname', sv: 'Surinam', fr: 'Suriname', es: 'Surinam', it: 'Suriname', nl: 'Suriname', 'pt-BR': 'Suriname', ja: 'スリナム', 'zh-CN': '苏里南', ko: '수리남' },
  UY: { en: 'Uruguay', fi: 'Uruguay', de: 'Uruguay', sv: 'Uruguay', fr: 'Uruguay', es: 'Uruguay', it: 'Uruguay', nl: 'Uruguay', 'pt-BR': 'Uruguai', ja: 'ウルグアイ', 'zh-CN': '乌拉圭', ko: '우루과이' },
  VE: { en: 'Venezuela', fi: 'Venezuela', de: 'Venezuela', sv: 'Venezuela', fr: 'Venezuela', es: 'Venezuela', it: 'Venezuela', nl: 'Venezuela', 'pt-BR': 'Venezuela', ja: 'ベネズエラ', 'zh-CN': '委内瑞拉', ko: '베네수엘라' },
}

/**
 * Etelä-Amerikan maat ISO-koodeina, YK:n aluejaon mukaan. Kun kumppani
 * kirjoittaa toimitusrajauksen mantereena ("South America"), se puretaan
 * tähän listaan: suodatin vertaa maakoodeja, ei mantereita.
 */
export const SOUTH_AMERICA: CountryCode[] = [
  'AR', 'BO', 'BR', 'CL', 'CO', 'EC', 'FK', 'GF', 'GY', 'PE', 'PY', 'SR', 'UY', 'VE',
]

/** Maan nimi valitulla kielellä. */
export function countryName(code: CountryCode, lang: string): string {
  const row = COUNTRY_NAMES[code]
  if (!row) return code
  return row[lang as Lang] ?? row.en
}

/** Poikkeuslista maiden niminä, aakkosjärjestyksessä valitulla kielellä. */
export function countryNames(codes: CountryCode[], lang: string): string[] {
  return codes
    .map((c) => countryName(c, lang))
    .sort((a, b) => a.localeCompare(b, lang))
}
