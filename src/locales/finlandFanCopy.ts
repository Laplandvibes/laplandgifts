import type { Lang } from '../i18n/useLang'

/**
 * Etusivun Suomi-fanituotteet-kaistan ingressi (7.11.2026). Otsikko on hyllyn oma nimi
 * (subgroups.ts LABELS.finlandtheme), joten se pysyy samana etusivulla ja vaatesivulla.
 *
 * 🔴 "toimittaa myös ulkomaille" pitää paikkansa vain koska jokainen hyllyn tuote on
 * Suomikaupasta (partners.ts: shipsTo 'worldwide'). Jos hyllyyn tulee toisen kaupan
 * tuote, tämä lause on muutettava. Testi `finlandFans.test.ts` vahtii sitä.
 */
export const FINLAND_FAN_COPY: Record<Lang, { lead: string }> = {
  en: { lead: 'Blue and white for match night, or for a friend who loves Finland. Everything comes from Suomikauppa, which also ships abroad.' },
  fi: { lead: 'Sinivalkoista kisakatsomoon ja lahjaksi Suomen ystävälle. Tuotteet tulevat Suomikaupasta, joka toimittaa myös ulkomaille.' },
  sv: { lead: 'Blått och vitt till matchkvällen eller till en vän som älskar Finland. Allt kommer från Suomikauppa, som även skickar utomlands.' },
  de: { lead: 'Blau und Weiß für den Länderspielabend oder für Finnland-Fans. Alles kommt von Suomikauppa, einem Shop, der auch ins Ausland liefert.' },
  fr: { lead: 'Du bleu et du blanc pour les soirs de match ou pour un ami qui aime la Finlande. Tout vient de Suomikauppa, qui livre aussi à l’étranger.' },
  es: { lead: 'Azul y blanco para las noches de partido o para quien ama Finlandia. Todo viene de Suomikauppa, que también envía al extranjero.' },
  it: { lead: 'Blu e bianco per le sere delle partite o per chi ama la Finlandia. Tutto arriva da Suomikauppa, che spedisce anche all’estero.' },
  'pt-BR': { lead: 'Azul e branco para a noite de jogo ou para quem ama a Finlândia. Tudo vem da Suomikauppa, que também envia para o exterior.' },
  nl: { lead: 'Blauw-wit voor de wedstrijdavond of voor een vriend die van Finland houdt. Alles komt van Suomikauppa, dat ook naar het buitenland verzendt.' },
  ja: { lead: '青と白のアイテムは、試合観戦の夜にも、フィンランド好きの方への贈り物にもぴったりです。商品はすべてSuomikauppaの取り扱いで、海外にも発送しています。' },
  ko: { lead: '파란색과 흰색 아이템은 경기가 있는 밤에도, 핀란드를 좋아하는 친구에게 주는 선물로도 좋습니다. 모든 상품은 Suomikauppa에서 판매하며 해외로도 배송합니다.' },
  'zh-CN': { lead: '蓝白色的单品，适合看比赛的夜晚，也适合送给喜爱芬兰的朋友。所有商品均来自 Suomikauppa，该店也寄往海外。' },
}
