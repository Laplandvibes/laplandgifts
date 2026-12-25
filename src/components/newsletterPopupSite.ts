import type { NewsletterPopupLetter } from '../shared/NewsletterPopup';
import { onJoulukausi } from '../lib/joulukausi';

/**
 * laplandgifts.com: uutiskirjeikkunan oma kirje (Vesa 19.12.2026). Asettelu, otsikko ja aloitusvirke ovat verkoston yhteiset
 * (shared/NewsletterPopup.tsx), mutta lause, aiheet ja kuvat ovat tämän sivuston omat: lahjat.
 * Lause on sama, jonka ikkuna kertoi jo ennen uutta ulkoasua. Kuvat: public/kirje/aihe-1…4.webp, rajattu sivuston omista kuvista prod-marttiini-napapiirin-puukko, prod-arabia-moomin-mug-snufkin, prod-halti-warm-merino-socks ja exp-husky.
 * 🔴 Ei hälytyksiä, ei lähetystahtia, ei "ensimmäisenä" (9.8.2026 lupauspurku). Aiheiden kielet: Kielilokalisoija 19.12.2026.
 */

/**
 * SUOMI: eri aiheet kuin muilla kielillä, koska suomenkielinen lahjaputki (`GIFTS_MESSAGES` päivät 3/7/12) on eri kirje.
 * Portti `scripts/check_finnish_copy.py` (lv-ops) lukee tämän lohkon nimellä `GIFTS_FI_COPY`: älä nimeä vakiota uudelleen.
 * Joululahjan takarajasta kertova lause tulee alkuun vain 1.11.–23.12. (JOULULAUSE). Jos putken aiheet muuttuvat, muuta myös tämä.
 */
const GIFTS_FI_COPY: NonNullable<NewsletterPopupLetter['fi']> = {
  text:
    'Uutiskirjeessä kerron, mitkä lahjat on tehty Suomessa, miten valitset muumimukin ja mitä elämyslahjasta kannattaa tarkistaa.',
  topics: ['Tehty Suomessa', 'Muumimukit', 'Elämyslahjat'],
  images: ['/kirje/aihe-1.webp', '/kirje/aihe-2.webp', '/kirje/aihe-4.webp'],
};

const JOULULAUSE = 'Joululahjan takaraja vaihtelee kaupoittain, joten katso se kaupan sivulta ennen tilaamista.';

/**
 * MUUT 11 KIELTÄ: 🔴 ei takarajalupausta (he saavat verkoston matkailuputken, eivät lahjaputkea), ei väitettä, että LaplandVibes myy
 * tai lähettää: kauppa toimittaa. Puukon ja muumien nimet sivuston omasta tekstistä.
 */
export const POPUP_LETTER: NewsletterPopupLetter = {
  en: {
    text: 'Puukko knives, Moomin mugs, woollen socks and salty liquorice from Finnish makers. I tell you what makes a good gift, who makes it and which shop delivers to your country.',
    topics: ['Puukko knives', 'Moomin mugs', 'Wool socks'],
  },
  fi: onJoulukausi() ? { ...GIFTS_FI_COPY, text: `${JOULULAUSE} ${GIFTS_FI_COPY.text}` } : GIFTS_FI_COPY,
  de: {
    text: 'Puukko-Messer, Mumin-Becher, Wollsocken und Salzlakritz von finnischen Herstellern. Ich erzähle Ihnen, was sich als Geschenk lohnt, wer es herstellt und welcher Shop es in Ihr Land liefert.',
    topics: ['Puukko-Messer', 'Mumin-Becher', 'Wollsocken'],
  },
  ja: {
    text: 'プーッコナイフ、ムーミンのマグ、ウールの靴下、サルミアッキなど、フィンランドのメーカーが作る品々。贈り物に向くもの、作り手、お住まいの国へ届けてくれるショップをお伝えします。',
    topics: ['プーッコナイフ', 'ムーミンマグ', 'ウールの靴下'],
  },
  es: {
    text: 'Cuchillos puukko, tazas de los Moomin, calcetines de lana y regaliz salado de fabricantes finlandeses. Le cuento qué vale la pena regalar, quién lo fabrica y qué tienda lo envía a su país.',
    topics: ['Cuchillos puukko', 'Tazas Moomin', 'Calcetines de lana'],
  },
  'pt-BR': {
    text: 'Facas puukko, canecas Moomin, meias de lã e alcaçuz salgado de fabricantes finlandeses. Conto o que vale a pena dar de presente, quem fabrica e qual loja entrega no seu país.',
    topics: ['Facas puukko', 'Canecas Moomin', 'Meias de lã'],
  },
  'zh-CN': {
    text: '普科刀、姆明马克杯、羊毛袜、咸甘草糖，都出自芬兰本土厂商。什么适合送礼、由谁制作、哪家店能寄到你所在的国家，我都会告诉你。',
    topics: ['普科刀', '姆明马克杯', '羊毛袜'],
  },
  ko: {
    text: '푸코 나이프, 무민 머그, 울 양말, 살미아키까지 핀란드 제조사가 만든 제품들. 선물하기 좋은 것은 무엇인지, 누가 만드는지, 어느 쇼핑몰이 사시는 나라까지 배송해 주는지 알려드립니다.',
    topics: ['푸코 나이프', '무민 머그', '울 양말'],
  },
  fr: {
    text: 'Couteaux puukko, mugs Moomin, chaussettes en laine et réglisse salée de fabricants finlandais. Je vous dis ce qui fait un bon cadeau, qui le fabrique et quelle boutique le livre dans votre pays.',
    topics: ['Couteaux puukko', 'Mugs Moomin', 'Chaussettes en laine'],
  },
  it: {
    text: 'Coltelli puukko, tazze Moomin, calze di lana e liquirizia salata di produttori finlandesi. Le racconto cosa vale la pena regalare, chi lo produce e quale negozio lo spedisce nel Suo paese.',
    topics: ['Coltelli puukko', 'Tazze Moomin', 'Calze di lana'],
  },
  nl: {
    text: 'Puukko-messen, Moomin-mokken, wollen sokken en zoute drop van Finse makers. Ik vertel u wat een goed cadeau is, wie het maakt en welke winkel naar uw land levert.',
    topics: ['Puukko-messen', 'Moomin-mokken', 'Wollen sokken'],
  },
  sv: {
    text: 'Puukkoknivar, Muminmuggar, ullsockor och salmiak från finska tillverkare. Jag berättar vad som är en bra present, vem som tillverkar den och vilken butik som skickar den till ditt land.',
    topics: ['Puukkoknivar', 'Muminmuggar', 'Ullsockor'],
  },
};
