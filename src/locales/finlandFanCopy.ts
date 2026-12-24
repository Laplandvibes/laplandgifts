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
  en: { lead: 'Blue and white for match night, or for a friend who loves Finland.' },
  fi: { lead: 'Sinivalkoista kisakatsomoon ja lahjaksi Suomen ystävälle.' },
  sv: { lead: 'Blått och vitt till matchkvällen eller till en vän som älskar Finland.' },
  de: { lead: 'Blau und Weiß für den Länderspielabend oder für Finnland-Fans.' },
  fr: { lead: 'Du bleu et du blanc pour les soirs de match ou pour un ami qui aime la Finlande.' },
  es: { lead: 'Azul y blanco para las noches de partido o para quien ama Finlandia.' },
  it: { lead: 'Blu e bianco per le sere delle partite o per chi ama la Finlandia.' },
  'pt-BR': { lead: 'Azul e branco para a noite de jogo ou para quem ama a Finlândia.' },
  nl: { lead: 'Blauw-wit voor de wedstrijdavond of voor een vriend die van Finland houdt.' },
  ja: { lead: '青と白のアイテムは、試合観戦の夜にも、フィンランド好きの方への贈り物にもぴったりです。' },
  ko: { lead: '파란색과 흰색 아이템은 경기가 있는 밤에도, 핀란드를 좋아하는 친구에게 주는 선물로도 좋습니다.' },
  'zh-CN': { lead: '蓝白色的单品，适合看比赛的夜晚，也适合送给喜爱芬兰的朋友。' },
}
