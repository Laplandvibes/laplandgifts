import type { Lang } from '../i18n/useLang'

/** Etusivun lahjahaun tekstit. Maavalinnan nimi ja "Kaikki maat" tulevat shopCopy.ts:stä. */
export interface LahjahakuCopy {
  kind: string
  price: string
  country: string
  anyPrice: string
  upTo: (euros: string) => string
  cta: (n: number) => string
  openOne: string
  empty: string
  credits: string
}

export const LAHJAHAKU_COPY: Record<Lang, LahjahakuCopy> = {
  fi: { kind: 'Millaista lahjaa etsit?', price: 'Mihin hintaan?', country: 'Mihin maahan?', anyPrice: 'Kaikki hinnat', upTo: (e) => `Enintään ${e}`, cta: (n) => `Näytä ${n} lahjaa`, openOne: 'Avaa lahja', empty: 'Näillä valinnoilla ei löytynyt lahjaa. Kokeile toista hintaa tai maata.', credits: 'Kuvien tekijät' },
  en: { kind: 'What kind of gift?', price: 'What price?', country: 'Which country?', anyPrice: 'Any price', upTo: (e) => `Up to ${e}`, cta: (n) => `See ${n} gifts`, openOne: 'See the gift', empty: 'No gifts match. Try another price or country.', credits: 'Photo credits' },
  de: { kind: 'Was für ein Geschenk?', price: 'Zu welchem Preis?', country: 'In welches Land?', anyPrice: 'Alle Preise', upTo: (e) => `Bis ${e}`, cta: (n) => `${n} Geschenke ansehen`, openOne: 'Geschenk ansehen', empty: 'Zu dieser Auswahl gibt es kein Geschenk. Versuchen Sie einen anderen Preis oder ein anderes Land.', credits: 'Bildnachweise' },
  sv: { kind: 'Vilken sorts present?', price: 'Till vilket pris?', country: 'Till vilket land?', anyPrice: 'Alla priser', upTo: (e) => `Högst ${e}`, cta: (n) => `Visa ${n} presenter`, openOne: 'Visa presenten', empty: 'Ingen present matchar. Prova ett annat pris eller land.', credits: 'Fotografer' },
  fr: { kind: 'Quel genre de cadeau ?', price: 'À quel prix ?', country: 'Vers quel pays ?', anyPrice: 'Tous les prix', upTo: (e) => `Jusqu’à ${e}`, cta: (n) => `Voir ${n} cadeaux`, openOne: 'Voir le cadeau', empty: 'Aucun cadeau ne correspond. Essayez un autre prix ou un autre pays.', credits: 'Crédits photo' },
  es: { kind: '¿Qué tipo de regalo?', price: '¿A qué precio?', country: '¿A qué país?', anyPrice: 'Todos los precios', upTo: (e) => `Hasta ${e}`, cta: (n) => `Ver ${n} regalos`, openOne: 'Ver el regalo', empty: 'Ningún regalo coincide. Pruebe con otro precio u otro país.', credits: 'Créditos de las fotos' },
  it: { kind: 'Che tipo di regalo?', price: 'A che prezzo?', country: 'In quale paese?', anyPrice: 'Tutti i prezzi', upTo: (e) => `Fino a ${e}`, cta: (n) => `Vedi ${n} regali`, openOne: 'Vedi il regalo', empty: 'Nessun regalo corrisponde. Provi un altro prezzo o un altro paese.', credits: 'Crediti fotografici' },
  nl: { kind: 'Wat voor cadeau?', price: 'Voor welke prijs?', country: 'Naar welk land?', anyPrice: 'Alle prijzen', upTo: (e) => `Tot ${e}`, cta: (n) => `Bekijk ${n} cadeaus`, openOne: 'Bekijk het cadeau', empty: 'Geen cadeau gevonden. Probeer een andere prijs of een ander land.', credits: 'Fotocredits' },
  'pt-BR': { kind: 'Que tipo de presente?', price: 'Qual faixa de preço?', country: 'Para qual país?', anyPrice: 'Todos os preços', upTo: (e) => `Até ${e}`, cta: (n) => `Ver ${n} presentes`, openOne: 'Ver o presente', empty: 'Nenhum presente corresponde. Tente outro preço ou outro país.', credits: 'Créditos das fotos' },
  ja: { kind: 'どんな贈り物をお探しですか？', price: 'ご予算は？', country: 'どの国へ？', anyPrice: 'すべての価格', upTo: (e) => `${e}以下`, cta: (n) => `${n}点のギフトを見る`, openOne: 'ギフトを見る', empty: '該当するギフトがありません。予算か配送先を変えてみてください。', credits: '写真のクレジット' },
  'zh-CN': { kind: '想找什么样的礼物？', price: '预算多少？', country: '送到哪个国家？', anyPrice: '所有价格', upTo: (e) => `${e} 以内`, cta: (n) => `查看 ${n} 件礼物`, openOne: '查看礼物', empty: '没有符合条件的礼物。请换个价格或国家试试。', credits: '图片来源' },
  ko: { kind: '어떤 선물을 찾으세요?', price: '가격대는?', country: '어느 나라로?', anyPrice: '모든 가격', upTo: (e) => `${e} 이하`, cta: (n) => `선물 ${n}개 보기`, openOne: '선물 보기', empty: '조건에 맞는 선물이 없습니다. 가격이나 국가를 바꿔 보세요.', credits: '사진 출처' },
}
