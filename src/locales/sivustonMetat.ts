import type { Lang } from '../i18n/useLang'

export type SivustoMeta = { t: string; d: string; h1: string }

/** Viiden käännetyn sisältösivun title, kuvaus ja H1 (Kielilokalisoija 25.12.2026). */
export const SIVUSTON_META: Record<'/gift-guides' | '/shipping' | '/harvinaiset-muumimukit' | '/pakuri' | '/finnish-specialties', Record<Lang, SivustoMeta>> = {
  "/gift-guides": {
    "en": {
      "t": "Lapland gift guides",
      "d": "Gift ideas from Lapland for Christmas, weddings, birthdays and business. Every pick links to the shop that stocks it and states where it ships.",
      "h1": "Lapland gift guides"
    },
    "fi": {
      "t": "Lapin lahjaoppaat",
      "d": "Lahjaideoita Lapista jouluksi, häihin, syntymäpäiväksi ja yrityslahjaksi. Jokainen vinkki vie kauppaan, joka tuotteen myy, ja kertoo toimitusalueen.",
      "h1": "Lapin lahjaoppaat"
    },
    "de": {
      "t": "Geschenke aus Lappland. Ideen für jeden Anlass",
      "d": "Geschenkideen aus Lappland für Weihnachten, Hochzeit, Geburtstag und Firma. Jeder Tipp führt zum Shop, der den Artikel verkauft, und nennt das Liefergebiet.",
      "h1": "Geschenke aus Lappland"
    },
    "ja": {
      "t": "ラップランドのギフト選び、贈る機会ごとの提案",
      "d": "クリスマス、結婚、誕生日、法人向けに、ラップランドの贈り物を機会ごとに紹介します。どの品も販売店へリンクし、配送できる地域も書いてあります。",
      "h1": "ラップランドのギフトガイド"
    },
    "es": {
      "t": "Regalos de Laponia. Ideas para cada ocasión",
      "d": "Ideas de regalos de Laponia para Navidad, bodas, cumpleaños y empresas. Cada propuesta lleva a la tienda que la vende e indica a qué países envía.",
      "h1": "Regalos de Laponia"
    },
    "pt-BR": {
      "t": "Presentes da Lapônia. Ideias para cada ocasião",
      "d": "Ideias de presentes da Lapônia para Natal, casamento, aniversário e empresas. Cada sugestão leva à loja que vende o produto e mostra para onde ela envia.",
      "h1": "Presentes da Lapônia"
    },
    "zh-CN": {
      "t": "拉普兰礼物指南，按场合挑选",
      "d": "按圣诞节、婚礼、生日和商务场合挑选拉普兰礼物。每件推荐都链接到销售该商品的店铺，并注明可以寄送到哪些地区，方便您提前确认。",
      "h1": "拉普兰礼物指南"
    },
    "ko": {
      "t": "라플란드 선물 가이드, 상황별 추천",
      "d": "크리스마스, 결혼, 생일, 기업 선물까지 상황별로 고른 라플란드 선물입니다. 상품마다 판매하는 상점으로 연결되고 배송 가능한 지역도 적혀 있습니다.",
      "h1": "라플란드 선물 가이드"
    },
    "fr": {
      "t": "Cadeaux de Laponie. Des idées pour chaque occasion",
      "d": "Des idées de cadeaux de Laponie pour Noël, un mariage, un anniversaire ou une entreprise. Chaque idée mène à la boutique qui la vend et indique où elle livre.",
      "h1": "Cadeaux de Laponie"
    },
    "it": {
      "t": "Regali dalla Lapponia. Idee per ogni occasione",
      "d": "Idee regalo dalla Lapponia per Natale, matrimoni, compleanni e aziende. Ogni proposta porta al negozio che la vende e indica in quali Paesi spedisce.",
      "h1": "Regali dalla Lapponia"
    },
    "nl": {
      "t": "Cadeaus uit Lapland. Ideeën voor elke gelegenheid",
      "d": "Cadeau-ideeën uit Lapland voor kerst, bruiloft, verjaardag en bedrijf. Elke tip gaat naar de winkel die het verkoopt en vermeldt waar die levert.",
      "h1": "Cadeaus uit Lapland"
    },
    "sv": {
      "t": "Presenter från Lappland. Idéer för varje tillfälle",
      "d": "Presenttips från Lappland till jul, bröllop, födelsedag och företag. Varje förslag leder till butiken som säljer varan och visar vart den skickas.",
      "h1": "Presenter från Lappland"
    }
  },
  "/shipping": {
    "en": {
      "t": "Delivery areas and food rules",
      "d": "Which partner shop ships where, checked from their own delivery terms, plus the import rules that decide whether dried reindeer may be posted to your country.",
      "h1": "Delivery areas and food rules"
    },
    "fi": {
      "t": "Toimitusalueet ja elintarvikesäännöt",
      "d": "Mikä kumppanikauppa toimittaa minne, tarkistettuna niiden omista toimitusehdoista, ja tuontisäännöt jotka ratkaisevat saako poron kuivalihaa postittaa maahasi.",
      "h1": "Toimitusalueet ja elintarvikesäännöt"
    },
    "de": {
      "t": "Liefergebiete und Regeln für Lebensmittel",
      "d": "Welcher Partnershop wohin liefert, geprüft in den Lieferbedingungen der Shops, und welche Einfuhrregeln für getrocknetes Rentierfleisch in Ihrem Land gelten.",
      "h1": "Liefergebiete und Regeln für Lebensmittel"
    },
    "ja": {
      "t": "配送できる地域と食品の持ち込みルール",
      "d": "提携ショップごとの配送先を、各店の配送条件で確認してまとめました。トナカイの干し肉をお住まいの国へ送れるかを決める輸入ルールも紹介します。",
      "h1": "配送できる地域と食品のルール"
    },
    "es": {
      "t": "Zonas de entrega y normas para alimentos",
      "d": "Adónde envía cada tienda asociada, comprobado en sus propias condiciones, y las normas de importación que deciden si puede recibir carne seca de reno.",
      "h1": "Zonas de entrega y normas para alimentos"
    },
    "pt-BR": {
      "t": "Áreas de entrega e regras para alimentos",
      "d": "Para onde cada loja parceira envia, conferido nas condições de entrega delas, e as regras que decidem se a carne seca de rena pode ir para o seu país.",
      "h1": "Áreas de entrega e regras para alimentos"
    },
    "zh-CN": {
      "t": "配送地区与食品寄送规定",
      "d": "每家合作店铺寄往哪些地区，我们都按店铺自己的配送条款核对过。这里还整理了进口规定，帮您确认驯鹿肉干能不能寄到您所在的国家。",
      "h1": "配送地区与食品寄送规定"
    },
    "ko": {
      "t": "배송 가능 지역과 식품 반입 규정",
      "d": "제휴 상점이 어디로 배송하는지 각 상점의 배송 조건에서 직접 확인했습니다. 순록 육포를 살고 계신 나라로 보낼 수 있는지 정하는 수입 규정도 정리했습니다.",
      "h1": "배송 가능 지역과 식품 규정"
    },
    "fr": {
      "t": "Zones de livraison et règles pour les aliments",
      "d": "Où livre chaque boutique partenaire, vérifié dans ses propres conditions, et les règles d’importation qui décident si la viande de renne peut vous être postée.",
      "h1": "Zones de livraison et règles pour les aliments"
    },
    "it": {
      "t": "Zone di consegna e regole per gli alimenti",
      "d": "Dove spedisce ogni negozio partner, verificato nelle sue condizioni di consegna, e le regole che decidono se la carne di renna può essere spedita da Lei.",
      "h1": "Zone di consegna e regole per gli alimenti"
    },
    "nl": {
      "t": "Leveringsgebieden en regels voor voedsel",
      "d": "Waar elke partnerwinkel levert, nagekeken in hun eigen voorwaarden, en de invoerregels die bepalen of gedroogd rendiervlees naar uw land mag.",
      "h1": "Leveringsgebieden en regels voor voedsel"
    },
    "sv": {
      "t": "Leveransområden och regler för mat i posten",
      "d": "Vart varje partnerbutik skickar, kontrollerat i deras egna leveransvillkor, och importreglerna som avgör om torkat renkött får postas till ditt land.",
      "h1": "Leveransområden och regler för mat"
    }
  },
  "/harvinaiset-muumimukit": {
    "en": {
      "t": "Rare Arabia Moomin mugs and their value",
      "d": "Why retired designs, seasonal mugs and special editions raise the value of Arabia Moomin mugs, how the base stamp dates a mug, and where to buy current designs.",
      "h1": "Rare Arabia Moomin mugs and their value"
    },
    "fi": {
      "t": "Harvinaiset muumimukit ja niiden arvo",
      "d": "Miksi lopetetut kuviot, kausimukit ja erikoiserät nostavat Arabian muumimukien arvoa, miten pohjaleima ajoittaa mukin ja mistä nykymalleja voi yhä ostaa.",
      "h1": "Harvinaiset muumimukit ja niiden arvo"
    },
    "de": {
      "t": "Seltene Mumin-Becher von Arabia und ihr Wert",
      "d": "Warum eingestellte Motive, Saisonbecher und Sondereditionen den Wert von Arabias Mumin-Bechern steigern und wie der Bodenstempel das Alter verrät.",
      "h1": "Seltene Mumin-Becher von Arabia und ihr Wert"
    },
    "ja": {
      "t": "ムーミンマグの廃盤デザインと価値、年代の見分け方",
      "d": "廃盤の柄、季節限定、特別版がアラビアのムーミンマグの価値を高める理由と、底のスタンプで年代を見分ける方法、今の柄を買える店を紹介します。",
      "h1": "アラビアのムーミンマグ、廃盤デザインとその価値"
    },
    "es": {
      "t": "Tazas Moomin raras y su valor para coleccionistas",
      "d": "Por qué los diseños retirados, las tazas de temporada y las ediciones especiales suben el valor de las tazas Moomin de Arabia y cómo saber su año.",
      "h1": "Tazas Moomin raras de la marca Arabia y su valor"
    },
    "pt-BR": {
      "t": "Canecas Moomin raras e quanto elas valem",
      "d": "Por que desenhos fora de linha, canecas de estação e edições especiais aumentam o valor das canecas Moomin da Arabia, e como descobrir o ano da sua.",
      "h1": "Canecas Moomin raras da Arabia e seu valor"
    },
    "zh-CN": {
      "t": "稀有姆明马克杯，停产图案与收藏价值",
      "d": "为什么停产图案、季节限定款和特别版会让 Arabia 姆明马克杯升值，怎样从杯底印章判断年份，以及哪里还能买到现售图案。",
      "h1": "稀有的 Arabia 姆明马克杯及其价值"
    },
    "ko": {
      "t": "희귀한 무민 머그컵, 단종 디자인과 가치",
      "d": "단종된 디자인, 시즌 머그, 특별판이 아라비아 무민 머그의 가치를 높이는 이유, 바닥 도장으로 연도를 알아보는 법, 현재 디자인을 살 수 있는 곳.",
      "h1": "희귀한 아라비아 무민 머그컵과 그 가치"
    },
    "fr": {
      "t": "Tasses Moomin rares d’Arabia. Quelle est leur valeur ?",
      "d": "Pourquoi les motifs arrêtés, les mugs de saison et les éditions spéciales font monter la valeur des mugs Moomin d’Arabia, et comment dater un mug.",
      "h1": "Tasses Moomin rares d’Arabia et leur valeur"
    },
    "it": {
      "t": "Tazze Moomin rare e il loro valore",
      "d": "Perché i motivi fuori produzione, le tazze stagionali e le edizioni speciali fanno salire il valore delle tazze Moomin di Arabia, e come risalire all’anno.",
      "h1": "Tazze Moomin rare di Arabia e il loro valore"
    },
    "nl": {
      "t": "Moomin mokken. Zeldzame ontwerpen en hun waarde",
      "d": "Waarom oude ontwerpen, seizoensmokken en speciale edities de waarde van Arabia’s Moomin mokken verhogen en hoe u aan de bodemstempel het jaar herkent.",
      "h1": "Zeldzame Moomin mokken van Arabia en hun waarde"
    },
    "sv": {
      "t": "Muminmuggars värde. Så känner du igen de sällsynta",
      "d": "Varför utgångna motiv, säsongsmuggar och specialutgåvor höjer värdet på Arabias muminmuggar, hur bottenstämpeln avslöjar åldern och var du köper nya.",
      "h1": "Sällsynta muminmuggar och deras värde"
    }
  },
  "/pakuri": {
    "en": {
      "t": "Chaga. What it is and how to use it",
      "d": "What chaga (pakuri) is, how chunks, extract powder and tincture are used, what research says and does not, and why harvesting needs the landowner’s permission.",
      "h1": "Chaga. What it is and how to use it"
    },
    "fi": {
      "t": "Pakuri. Käyttö, tutkimus ja pohjoinen keruu",
      "d": "Mitä pakuri eli pakurikääpä on, miten rouhetta, uutejauhetta ja tinktuuraa käytetään, mitä tutkimus sanoo ja mitä ei, ja miksi keruu vaatii maanomistajan luvan.",
      "h1": "Pakuri. Käyttö, tutkimus ja pohjoinen keruu"
    },
    "de": {
      "t": "Chaga-Pilz. Was er ist und wie man ihn verwendet",
      "d": "Was Chaga ist, wie Stücke, Extraktpulver und Tinktur verwendet werden, was die Forschung sagt und was nicht, und warum das Sammeln eine Erlaubnis braucht.",
      "h1": "Chaga-Pilz, was er ist und wie man ihn verwendet"
    },
    "ja": {
      "t": "チャーガ（カバノアナタケ）とは、お茶の淹れ方と研究",
      "d": "チャーガ（カバノアナタケ）とは何か、塊、エキスパウダー、チンキの使い方、研究でわかっていることといないこと、採取に土地所有者の許可が要る理由。",
      "h1": "チャーガ（カバノアナタケ）とは、その使い方"
    },
    "es": {
      "t": "Chaga. Qué es este hongo y cómo se toma",
      "d": "Qué es el hongo chaga, cómo se usan los trozos, el extracto en polvo y la tintura, qué dice la investigación y por qué recogerlo exige permiso del dueño.",
      "h1": "Chaga, qué es este hongo y cómo se toma"
    },
    "pt-BR": {
      "t": "Chaga. O que é este cogumelo e como usar",
      "d": "O que é o chaga, como usar pedaços, extrato em pó e tintura, o que a pesquisa diz e o que não diz, e por que a coleta exige a permissão do dono da terra.",
      "h1": "Chaga, o que é este cogumelo e como usar"
    },
    "zh-CN": {
      "t": "桦褐孔菌（白桦茸）是什么，怎么喝",
      "d": "桦褐孔菌是什么，块状、提取物粉和酊剂分别怎么用，研究能说明什么、不能说明什么，以及为什么采集需要土地所有者同意。",
      "h1": "桦褐孔菌（白桦茸）是什么，怎么喝"
    },
    "ko": {
      "t": "차가버섯이란? 먹는 법과 연구로 밝혀진 것",
      "d": "차가버섯이 무엇인지, 조각과 추출 분말, 팅크는 어떻게 쓰는지, 연구로 말할 수 있는 것과 없는 것, 채취할 때 땅 주인의 허락이 필요한 이유를 설명합니다.",
      "h1": "차가버섯이란 무엇이고 어떻게 먹을까"
    },
    "fr": {
      "t": "Chaga. Quel est ce champignon et comment l’utiliser ?",
      "d": "Ce qu’est le champignon chaga, comment utiliser morceaux, poudre et teinture, ce que dit la recherche, et pourquoi la récolte exige l’accord du propriétaire.",
      "h1": "Le chaga, ce champignon du bouleau et ses usages"
    },
    "it": {
      "t": "Chaga. Che cos’è questo fungo e come si usa",
      "d": "Che cos’è il fungo chaga, come si usano pezzi, estratto in polvere e tintura, che cosa dice la ricerca e perché per raccoglierlo serve un permesso.",
      "h1": "Chaga, che cos’è questo fungo e come si usa"
    },
    "nl": {
      "t": "Chaga. Wat het is en hoe u het gebruikt",
      "d": "Wat chaga is, hoe u stukken, extractpoeder en tinctuur gebruikt, wat onderzoek wel en niet zegt, en waarom u voor het oogsten toestemming nodig hebt.",
      "h1": "Chaga, wat het is en hoe u het gebruikt"
    },
    "sv": {
      "t": "Chaga eller sprängticka. Vad det är och hur det används",
      "d": "Vad chaga (sprängticka) är, hur bitar, extraktpulver och tinktur används, vad forskningen säger och inte säger, och varför plockning kräver markägarens lov.",
      "h1": "Chaga, vad det är och hur det används"
    }
  },
  "/finnish-specialties": {
    "en": {
      "t": "Finnish specialities. What to buy",
      "d": "Salmiakki, Fazer chocolate, rye bread, squeaky cheese and tar. Which Finnish specialities are the real thing, which are tourist bait, and what ships abroad.",
      "h1": "Finnish specialities"
    },
    "fi": {
      "t": "Tuliaiset Suomesta. Mitkä herkut kannattaa ostaa?",
      "d": "Salmiakki, Fazerin suklaa, ruisleipä, leipäjuusto ja terva. Mitä suomalaiset oikeasti syövät, mikä on turistitavaraa ja mikä kestää postimatkan.",
      "h1": "Tuliaiset Suomesta, mitkä herkut kannattaa ostaa"
    },
    "de": {
      "t": "Finnische Spezialitäten. Was lohnt sich?",
      "d": "Salmiakki, Fazer-Schokolade, Roggenbrot, Leipäjuusto und Terva. Was davon ist echt finnisch, was Touristenkram und was übersteht den Versand nach Hause?",
      "h1": "Finnische Spezialitäten"
    },
    "ja": {
      "t": "フィンランドの名物とお土産、本当に買う価値のあるもの",
      "d": "サルミアッキ、ファッツェルのチョコ、ライ麦パン、きゅっと鳴るチーズ、タール。地元の人が本当に食べるもの、観光客向けのもの、郵送できるものを紹介します。",
      "h1": "フィンランドの名物、買う価値のあるもの"
    },
    "es": {
      "t": "Comida típica de Finlandia. Qué merece la pena comprar",
      "d": "Salmiakki, chocolate Fazer, pan de centeno, queso que chirría y alquitrán. Qué comen de verdad los finlandeses, qué es para turistas y qué aguanta el envío.",
      "h1": "Comida típica de Finlandia, qué comprar"
    },
    "pt-BR": {
      "t": "Comida típica da Finlândia. O que vale a pena comprar",
      "d": "Salmiakki, chocolate Fazer, pão de centeio, queijo que range e alcatrão. O que os finlandeses comem de verdade e o que aguenta a viagem pelo correio.",
      "h1": "Comida típica da Finlândia, o que comprar"
    },
    "zh-CN": {
      "t": "芬兰特产推荐，哪些真的值得买",
      "d": "咸甘草糖、Fazer 巧克力、黑麦面包、会吱吱响的奶酪和松焦油。哪些是芬兰人真正在吃的，哪些是卖给游客的，哪些可以邮寄。",
      "h1": "芬兰特产，哪些值得买"
    },
    "ko": {
      "t": "핀란드 특산품과 기념품, 정말 살 만한 것",
      "d": "살미아키, 파제르 초콜릿, 호밀빵, 뽀드득 소리 나는 치즈, 타르. 핀란드 사람이 정말 먹는 것과 관광객용, 우편으로 보낼 수 있는 것을 알려 드립니다.",
      "h1": "핀란드 특산품, 정말 살 만한 것"
    },
    "fr": {
      "t": "Spécialités finlandaises. Lesquelles acheter ?",
      "d": "Salmiakki, chocolat Fazer, pain de seigle, fromage qui couine et goudron. Ce que les Finlandais mangent vraiment, et ce qui supporte un envoi postal.",
      "h1": "Spécialités finlandaises"
    },
    "it": {
      "t": "Prodotti tipici finlandesi. Cosa vale la pena comprare",
      "d": "Salmiakki, cioccolato Fazer, pane di segale, formaggio che cigola e catrame. Che cosa mangiano davvero i finlandesi e che cosa regge la spedizione.",
      "h1": "Prodotti tipici finlandesi"
    },
    "nl": {
      "t": "Finse specialiteiten. Wat is het kopen waard?",
      "d": "Salmiak, Fazer-chocolade, roggebrood, piepkaas en teer. Wat eten Finnen echt, wat is alleen voor toeristen en wat overleeft de post?",
      "h1": "Finse specialiteiten"
    },
    "sv": {
      "t": "Finska delikatesser. Vad är värt att köpa?",
      "d": "Salmiak, Fazers choklad, rågbröd, gnisselost och tjära. Vad finländarna själva äter, vad som bara säljs till turister och vad som klarar en resa i posten.",
      "h1": "Finska delikatesser"
    }
  }
};
