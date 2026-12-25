import type { Lang } from '../i18n/useLang'
import type { PageCopy } from './Specialties'

export const SPECIALTIES_OTHER: Record<Exclude<Lang, 'en'>, PageCopy> = {
  "fi": {
    "h1": "Suomalaiset erikoisuudet, mitä kannattaa ostaa?",
    "lead": "Yhdeksän klassikkoa rehellisesti arvioituna. Mitä suomalaiset oikeasti syövät, mitä löytyy vain matkamuistohyllystä ja mikä kestää postin.",
    "intro": [
      "Kun haluat viedä Suomesta jotain tai tilata sitä myöhemmin, seisot hyllyn edessä, jossa arkiruoka ja turistitavara ovat vierekkäin. Tämä opas lajittelee tunnetuimmat suomalaiset erikoisuudet sen mukaan, ostavatko suomalaiset niitä itse ja kestävätkö ne matkan tai paketin.",
      "Jokainen arvio on mielipide arjesta, ei mainos. Salmiakki jakaa mielipiteet täälläkin, ja se sanotaan suoraan. Tilauslinkit vievät Suomikauppaan, suomalaiseen verkkokauppaan, joka lähettää ruokaa myös ulkomaille."
    ],
    "itemsH2": "Klassikot yksi kerrallaan",
    "items": {
      "salmiakki": {
        "name": "Salmiakki",
        "kicker": "Ensin rehellinen varoitus",
        "body": [
          "Ammoniumkloridilla maustettu lakritsi on suomalaisista karkeista suomalaisin, ja se jakaa jokaisen seurueen kahteen leiriin, yleensä jo ensimmäisestä palasta. Suolaista, kirpeää ja tottumattomalle melkoinen yllätys. Suomalaiset syövät sitä silti pussikaupalla kioskilta elokuviin.",
          "Tuliaisena juuri siinä on sen juju. Salmiakki on halpaa, kevyttä ja hyvin säilyvää, ja siitä syntyy aina keskustelu. Pehmeä palalaku on lempein aloitus. Tosissaan oleva ottaa suoraan Fazerin Super Salmiakin."
        ],
        "travel": "Kestää kaiken. Kevyt, ei mene rikki ja säilyy kuukausia.",
        "buyLabel": "Palalaku salmiakki Suomikaupassa",
        "productLabel": "Katso tuote kaupassamme"
      },
      "fazer": {
        "name": "Fazerin Sininen",
        "kicker": "Aitoa arkea, ei matkamuisto",
        "body": [
          "Sinikääreinen maitosuklaa (Karl Fazer Maitosuklaa) on jokaisen suomalaisen ruokakaupan kassalla ja useimpien keittiöiden laatikossa. Se on turistitavaran vastakohta. Suomalaiset antavat sitä toisilleen nimipäivänä, kiitokseksi ja sairaalavierailulla.",
          "Se on kermaisempaa ja miedompaa kuin useimmat keskieurooppalaiset suklaalevyt. Jos viet Suomesta vain yhden ruokatuotteen, sinisellä levyllä et mene vikaan."
        ],
        "travel": "Matkustaa hyvin, mutta sulaa keskikesän paketissa niin kuin mikä tahansa suklaa.",
        "buyLabel": "Karl Fazer maitosuklaa Suomikaupassa"
      },
      "ruisleipa": {
        "name": "Ruisleipä",
        "kicker": "Koti-ikävän ykkösruoka",
        "body": [
          "Suomalainen ruisleipä on tummempaa, happamampaa ja tiiviimpää kuin useimmat muut ruisleivät. Sitä ulkosuomalaiset kaipaavat eniten ja pyytävät lähettämään paketissa.",
          "Tuore limppu ei kestä matkaa. Lähetettävä muoto on jälkiuunileipä, joka on kuivattu kovaksi uunin jälkilämmössä ja säilyy viikkoja. Oululaisen Jälkiuuni on lajin klassikko."
        ],
        "travel": "Tuoretta ei voi lähettää. Jälkiuunileipä ja näkkileipä kulkevat ongelmitta.",
        "buyLabel": "Oululainen Jälkiuuni Suomikaupassa"
      },
      "leipajuusto": {
        "name": "Leipäjuusto ja lakkahillo",
        "kicker": "Syö Suomessa, älä postita",
        "body": [
          "Leipäjuusto on litteä, paistettu tuorejuusto, joka narskuu hampaissa. Se tarjotaan lämpimänä lakkahillon kanssa, ja pelkästään sen yhdistelmän vuoksi kannattaa astua kahvilaan Lapissa.",
          "Juusto on tuoretuote eikä kestä postia. Lakkahillon voi lähettää, mutta se loppuu välillä suomalaisestakin verkkokaupasta, sillä marja kasvaa villinä suolla ja poimitaan käsin."
        ],
        "travel": "Juusto vain paikan päällä. Lakkahillo kulkee postissa, mutta on välillä loppu.",
        "buyLabel": "Finnish Flavours lakkahillo Suomikaupassa",
        "productLabel": "Katso tuote kaupassamme"
      },
      "korvapuusti": {
        "name": "Korvapuusti",
        "kicker": "Tuoreena tai ei ollenkaan",
        "body": [
          "Suomalaisen korvapuustin erottaa muiden maiden kanelipullista taikinan kardemumma ja pinnan raesokeri. Se kuuluu iltapäiväkahville niin kuin muualla kakkupala.",
          "Eilinen pulla ei ole enää sama asia, ja postitettu vielä vähemmän. Korvapuusti on syy etsiä kahvila Suomessa tai leipoa itse kotona. Kardemummaa on jokaisessa maustehyllyssä."
        ],
        "travel": "Ei kestä postia. Syö paikan päällä tai leivo itse."
      },
      "kuivaliha": {
        "name": "Poron kuivaliha",
        "kicker": "Tämän listan lappilaisin ruoka",
        "body": [
          "Ilmakuivattu poronliha on Lapissa eväs eikä kuriositeetti. Se on kevyttä, säilyy pitkään ja maistuu voimakkaasti. Se maksaa selvästi enemmän kuin naudan kuivaliha, koska poro on herkkua Suomessakin.",
          "EU:n sisällä sen saa postittaa ongelmitta. Pienet pussit ovat hyvä tuliainen ihmiselle, jolla on jo kaikkea."
        ],
        "travel": "EU:n sisällä postitus onnistuu hyvin. EU:n ulkopuolelle sitä ei saa lähettää, koska se on eläinperäinen tuote.",
        "buyLabel": "Poron kuivaliha Suomikaupassa",
        "productLabel": "Katso poron kuivaliha kaupassamme"
      },
      "lonkero": {
        "name": "Lonkero",
        "kicker": "Giniä ja greippiä vuodesta 1952",
        "body": [
          "Valmiiksi sekoitettu ginin ja greippilimonadin juoma keksittiin Helsingin olympialaisiin 1952, jotta baarit pysyivät ruuhkan perässä, ja se jäi. Ruokakaupan kylmähyllyssä se on yhtä luonteva näky kuin siideri.",
          "Tilata sitä ei voi. Suomalaiset kaupat eivät saa postittaa alkoholia ulkomaille. Maista tölkki ruokakaupasta matkan aikana. Alkuperäinen on Hartwallin ja nimeltään yksinkertaisesti Original Long Drink."
        ],
        "travel": "Ei postitusta (alkoholi). Ruokakaupasta paikan päällä tai tölkkeinä matkalaukussa."
      },
      "salmiakkikossu": {
        "name": "Salmiakkikossu",
        "kicker": "Juhlien klassikko",
        "body": [
          "Salmiakkilikööri vodkapohjalla, yleensä Koskenkorvasta, mistä nimikin tulee. Se maistuu liuenneelta salmiakilta, menee alas paljon helpommin kuin luulisi ja kuuluu suomalaisiin juhliin.",
          "Sama sääntö pätee tähänkin. Alkoholia ei postiteta. Pullo myydään Alkossa ja lentokentän tax free -myymälässä."
        ],
        "travel": "Ei postitusta (alkoholi). Alkosta tai lentokentän tax free -myymälästä."
      },
      "terva": {
        "name": "Terva",
        "kicker": "Kuulostaa oudolta, on aitoa",
        "body": [
          "Männystä poltettu terva on vanha suomalainen aine ja samalla maku. Savuinen, pihkainen ja jotain nuotion ja saunan väliltä. Sitä on karkeissa, siirapissa, jäätelössä ja saippuassa, ja salmiakin tapaan se jakaa vieraat varmasti kahteen leiriin.",
          "Tervaleijona-pastillit ovat klassinen aloitus taskukoossa. Tervasaippua tuoksuu suomalaiselta saunalta, ja se on niitä harvoja matkamuistoja, joita käytetään joka päivä eikä jätetä pölyttymään."
        ],
        "travel": "Pastillit ja saippuan voi viedä ja postittaa ongelmitta.",
        "buyLabel": "Rento tervasaippua Suomikaupassa",
        "productLabel": "Katso tervasaippua kaupassamme"
      }
    },
    "touristH2": "Mikä sitten on turistitavaraa?",
    "tourist": [
      "Helpoin nyrkkisääntö on, että suomalaiset eivät syö sellaista, mitä myydään vain matkamuistomyymälöissä. Pehmoporot, Lapland-mukit ja lumiukkopulloihin pakatut marjaliköörit on tehty matkailijoille. Siinä ei ole mitään pahaa, kunhan sen tietää eikä luule niitä maan ruokakulttuuriksi.",
      "Ruoissa kannattaa lukea etiketti. Jos siinä on suomalainen valmistaja ja suomalainen osoite, tuote on yleensä sama kuin ruokakaupassa, vain kalliimpi matkamuistomyymälässä. Kaikkea tällä sivulla myydään tavallisissa suomalaisissa ruokakaupoissa."
    ],
    "shippingH2": "Mikä kestää postin",
    "shipping": [
      "Lyhyesti sanottuna kuivat ja pakatut kulkevat hyvin (salmiakki, suklaa, jälkiuunileipä, kuivaliha, tervapastillit), tuoreet eivät (leipäjuusto, korvapuusti), eikä alkoholia saa postittaa lainkaan (lonkero, salmiakkikossu). Lihatuotteita, kuten poron kuivalihaa, saa lähettää EU:n sisällä mutta ei sen ulkopuolelle."
    ],
    "shippingLink": "Kumppanikauppojen toimitusalueet",
    "moreH2": "Jatka selailua",
    "moreTreats": "Kaikki suomalaiset herkut kaupassamme",
    "moreGuides": "Lahjaoppaat tilaisuuden mukaan",
    "moreSuperfoods": "Lapin marjajauheet ja superfoodit",
    "adLabel": "Mainos"
  },
  "de": {
    "h1": "Finnische Spezialitäten, was lohnt sich wirklich?",
    "lead": "Neun Klassiker, ehrlich bewertet. Was Finnen selbst essen, was nur im Souvenirregal existiert und was den Postweg nach Deutschland übersteht.",
    "intro": [
      "Wer aus Finnland etwas mitbringen oder nach Hause bestellen will, steht vor einem Regal, in dem Alltagslebensmittel und Touristenware direkt nebeneinander liegen. Dieser Ratgeber sortiert die bekanntesten finnischen Spezialitäten danach, ob Finnen sie tatsächlich kaufen und ob sie eine Reise oder den Versand überstehen.",
      "Jede Bewertung ist eine Meinung aus dem Alltag und keine Werbung. Salmiakki spaltet die Gemüter auch hier, und das steht dann auch so da. Die Bestelllinks führen zu Suomikauppa, einem finnischen Versandhändler, der Lebensmittel auch nach Deutschland schickt."
    ],
    "itemsH2": "Die Klassiker im Einzelnen",
    "items": {
      "salmiakki": {
        "name": "Salmiakki",
        "kicker": "Die ehrliche Warnung zuerst",
        "body": [
          "Lakritz mit Salmiak (Ammoniumchlorid) ist die finnische Süßigkeit schlechthin, und sie spaltet jede Runde in zwei Lager, meist schon beim ersten Stück. Salzig, scharf und für Ungeübte erst einmal ein Schreck. Finnen essen sie trotzdem tütenweise, vom Kiosk bis zum Kino.",
          "Als Mitbringsel ist genau das der Reiz. Salmiakki ist billig, leicht, lange haltbar und garantiert ein Gesprächsthema. Weiche Palalaku-Stücke sind der mildeste Einstieg. Wer es ernst meint, greift zu Fazer Super Salmiakki."
        ],
        "travel": "Übersteht alles. Leicht, unzerbrechlich und lange haltbar.",
        "buyLabel": "Palalaku-Salmiakki bei Suomikauppa",
        "productLabel": "Produktdetails im Shop ansehen"
      },
      "fazer": {
        "name": "Fazer, die blaue Tafel",
        "kicker": "Echter Alltag, kein Souvenir",
        "body": [
          "Die Milchschokolade im blauen Papier (Karl Fazer Maitosuklaa) liegt in jedem finnischen Supermarkt an der Kasse und in den meisten Haushalten in der Schublade. Sie ist das Gegenteil von Touristenware. Finnen schenken sie einander zum Namenstag, als Dankeschön und beim Krankenbesuch.",
          "Geschmacklich ist sie cremiger und milder als die meisten deutschen Tafeln. Wer nur ein einziges finnisches Lebensmittel mitbringt, macht mit der blauen Tafel nichts falsch."
        ],
        "travel": "Reist gut, nur im Hochsommer schmilzt sie im Paket wie jede Schokolade.",
        "buyLabel": "Karl Fazer Maitosuklaa bei Suomikauppa"
      },
      "ruisleipa": {
        "name": "Ruisleipä, finnisches Roggenbrot",
        "kicker": "Das Heimweh-Lebensmittel Nummer eins",
        "body": [
          "Finnisches Roggenbrot ist dunkler, saurer und dichter als deutsches und auch für geübte Roggenbrot-Esser ein eigenes Erlebnis. Es ist das Lebensmittel, das Finnen im Ausland am meisten vermissen und sich in Paketen schicken lassen.",
          "Frische Laibe halten die Reise nicht durch. Verschicken lässt sich Jälkiuunileipä, ein Roggenbrot, das in der Restwärme des Ofens hart getrocknet wird und wochenlang hält. Oululainen Jälkiuuni ist der Klassiker."
        ],
        "travel": "Frisches Brot lässt sich nicht verschicken. Jälkiuunileipä und Knäckebrot sind kein Problem.",
        "buyLabel": "Oululainen Jälkiuuni bei Suomikauppa"
      },
      "leipajuusto": {
        "name": "Leipäjuusto mit Moltebeerenkonfitüre",
        "kicker": "In Finnland essen, nicht verschicken",
        "body": [
          "Leipäjuusto ist ein flacher, gebackener Frischkäse, der beim Kauen quietscht, daher der Spitzname „Quietschkäse“. Serviert wird er warm mit Moltebeerenkonfitüre (lakkahillo), und diese Kombination ist der beste einzelne Grund, in Lappland ein Café zu betreten.",
          "Der Käse ist ein Frischprodukt und lässt sich nicht verschicken, die Konfitüre dagegen schon. Allerdings ist sie selbst beim finnischen Versandhändler zeitweise ausverkauft, denn die Beere wächst wild im Moor und wird von Hand gepflückt."
        ],
        "travel": "Den Käse gibt es nur vor Ort. Die Moltebeerenkonfitüre kommt per Post, ist aber zeitweise ausverkauft.",
        "buyLabel": "Finnish Flavours Moltebeerenkonfitüre bei Suomikauppa",
        "productLabel": "Produktdetails im Shop ansehen"
      },
      "korvapuusti": {
        "name": "Korvapuusti, die finnische Zimtschnecke",
        "kicker": "Frisch oder gar nicht",
        "body": [
          "Die finnische Zimtschnecke unterscheidet sich von der deutschen durch Kardamom im Teig und Hagelzucker obendrauf. Sie gehört zum Nachmittagskaffee wie in Deutschland das Stück Kuchen.",
          "Ein Gebäck vom Vortag ist schon nicht mehr dasselbe, ein verschicktes erst recht nicht. Korvapuusti ist ein Grund, in Finnland ein Café zu suchen oder zu Hause selbst zu backen. Kardamom gibt es in jedem Gewürzregal."
        ],
        "travel": "Übersteht keinen Versand. Vor Ort essen oder selbst backen."
      },
      "kuivaliha": {
        "name": "Poron kuivaliha, getrocknetes Rentierfleisch",
        "kicker": "Das lappländischste Lebensmittel auf dieser Liste",
        "body": [
          "Luftgetrocknetes Rentierfleisch ist in Lappland Proviant und kein Gag. Es ist leicht, haltbar und intensiv im Geschmack. Es kostet deutlich mehr als Trockenfleisch vom Rind, denn Rentierfleisch gilt auch in Finnland als Delikatesse.",
          "Innerhalb der EU darf es problemlos verschickt werden. Die kleinen Tüten sind ein gutes Mitbringsel für Leute, die schon alles haben."
        ],
        "travel": "Versand innerhalb der EU problemlos. In Länder außerhalb der EU nicht erlaubt, weil es ein tierisches Erzeugnis ist.",
        "buyLabel": "Poron kuivaliha bei Suomikauppa",
        "productLabel": "Rentier-Trockenfleisch im Shop ansehen"
      },
      "lonkero": {
        "name": "Lonkero, der finnische Longdrink",
        "kicker": "Gin und Grapefruit seit 1952",
        "body": [
          "Der fertig gemischte Longdrink aus Gin und Grapefruitlimonade wurde für die Olympischen Spiele 1952 in Helsinki erfunden, damit die Bars dem Ansturm nachkamen, und er ist geblieben. Im Supermarktregal steht er so selbstverständlich wie das Radler in Deutschland.",
          "Bestellen lässt er sich nicht. Finnische Händler dürfen Alkohol nicht per Post ins Ausland verkaufen. Probieren Sie im Urlaub eine Dose aus dem Supermarkt. Das Original stammt von Hartwall und heißt schlicht Original Long Drink."
        ],
        "travel": "Kein Versand (Alkohol). Vor Ort im Supermarkt oder als Dosen im Koffer."
      },
      "salmiakkikossu": {
        "name": "Salmiakkikossu",
        "kicker": "Der Partyklassiker",
        "body": [
          "Salmiakki-Likör auf Wodkabasis, meist mit Koskenkorva, daher der Name. Er schmeckt wie aufgelöstes Salzlakritz, trinkt sich deutlich leichter, als es klingt, und hat in Finnland einen festen Platz auf jeder Feier.",
          "Auch hier gilt, dass Alkohol nicht per Post verschickt wird. Die Flasche gibt es bei Alko, dem staatlichen Alkoholgeschäft, und am Flughafen im Duty-free."
        ],
        "travel": "Kein Versand (Alkohol). Bei Alko oder im Duty-free am Flughafen."
      },
      "terva": {
        "name": "Terva, Holzteer",
        "kicker": "Klingt falsch, ist echt",
        "body": [
          "Holzteer aus Kiefern ist ein alter finnischer Werkstoff und zugleich ein Aroma. Rauchig, harzig und irgendwo zwischen Lagerfeuer und Sauna. Er steckt in Bonbons, Sirup, Eis und Seife, und wie Salmiakki trennt er Besucher zuverlässig in zwei Lager.",
          "Tervaleijona-Pastillen sind der klassische Einstieg im Taschenformat. Teerseife riecht nach finnischer Sauna und ist das seltene Souvenir, das täglich benutzt wird, statt zu verstauben."
        ],
        "travel": "Pastillen und Seife lassen sich problemlos mitnehmen und verschicken.",
        "buyLabel": "Rento Teerseife bei Suomikauppa",
        "productLabel": "Teerseife im Shop ansehen"
      }
    },
    "touristH2": "Und was ist Touristenkram?",
    "tourist": [
      "Die einfachste Faustregel lautet, dass Finnen nicht essen, was es nur in Souvenirläden gibt. Plüsch-Rentiere, Tassen mit der Aufschrift Lapland und Beerenliköre in Schneemann-Flaschen sind für Besucher gemacht. Das ist nicht schlimm, solange man es weiß und sie nicht für die Landesküche hält.",
      "Bei Lebensmitteln lohnt der Blick aufs Etikett. Steht dort ein finnischer Hersteller mit finnischer Adresse, ist es meist dieselbe Ware wie im Supermarkt, nur im Souvenirladen teurer. Alles auf dieser Seite gibt es in jedem normalen finnischen Lebensmittelgeschäft."
    ],
    "shippingH2": "Was den Versand nach Deutschland übersteht",
    "shipping": [
      "Kurz gesagt reist Trockenes und Verpacktes gut (Salmiakki, Schokolade, Jälkiuunileipä, Trockenfleisch, Teerpastillen), Frisches gar nicht (Leipäjuusto, Korvapuusti), und Alkohol darf nicht verschickt werden (Lonkero, Salmiakkikossu). Fleischerzeugnisse wie getrocknetes Rentierfleisch dürfen innerhalb der EU verschickt werden, in andere Länder nicht."
    ],
    "shippingLink": "Alle Liefergebiete unserer Partnershops im Detail",
    "moreH2": "Weiterstöbern",
    "moreTreats": "Alle finnischen Leckereien im Shop",
    "moreGuides": "Geschenke-Ratgeber nach Anlass",
    "moreSuperfoods": "Arktische Superfoods aus Lappland",
    "adLabel": "Anzeige"
  },
  "ja": {
    "h1": "フィンランドの名物、本当に買う価値があるのは？",
    "lead": "定番の九つを正直に評価しました。フィンランド人が本当に食べるもの、土産物の棚にしかないもの、郵送に耐えるものがわかります。",
    "intro": [
      "フィンランドから何か持ち帰りたいとき、あるいは後で取り寄せたいとき、目の前の棚には日常の食品と観光客向けの品が並んでいます。このガイドでは、よく知られたフィンランドの名物を、地元の人が実際に買うか、旅や郵送に耐えるかで分けました。",
      "どの評価も日々の暮らしからの意見で、広告ではありません。サルミアッキは地元でも好みが分かれるので、そのとおりに書きました。注文のリンク先は、海外にも発送するフィンランドの食品通販店 Suomikauppa です。"
    ],
    "itemsH2": "定番を一つずつ",
    "items": {
      "salmiakki": {
        "name": "サルミアッキ",
        "kicker": "まずは正直な警告から",
        "body": [
          "塩化アンモニウムを加えた塩味のリコリスは、フィンランドを代表するお菓子です。たいてい最初の一粒で、好きな人と苦手な人にはっきり分かれます。しょっぱくて刺激が強く、慣れない人には衝撃的です。それでもフィンランド人は、売店でも映画館でも袋ごと食べます。",
          "贈り物としては、そこが面白いところです。サルミアッキは安くて軽く、日持ちがし、必ず話題になります。やわらかいパララクは最も穏やかな入門編です。本気で試すなら Fazer Super Salmiakki をどうぞ。"
        ],
        "travel": "何にでも耐えます。軽くて割れず、数か月もちます。",
        "buyLabel": "Suomikauppa のパララク サルミアッキ",
        "productLabel": "ショップで商品を見る"
      },
      "fazer": {
        "name": "ファッツェルの青い板チョコ",
        "kicker": "土産物ではない、本物の日常",
        "body": [
          "青い包み紙のミルクチョコレート（Karl Fazer Maitosuklaa）は、フィンランドのどのスーパーのレジ横にも、多くの家の台所の引き出しにもあります。観光客向けの品とは正反対です。名前の日やお礼、お見舞いに、フィンランド人どうしで贈り合います。",
          "中央ヨーロッパの多くの板チョコよりも、クリーミーでやさしい味です。フィンランドの食品を一つだけ持ち帰るなら、青い板チョコなら間違いありません。"
        ],
        "travel": "旅に向いていますが、真夏の荷物の中では普通のチョコと同じように溶けます。",
        "buyLabel": "Suomikauppa の Karl Fazer ミルクチョコレート"
      },
      "ruisleipa": {
        "name": "ルイスレイパ（ライ麦パン）",
        "kicker": "故郷が恋しくなる食べ物の第一位",
        "body": [
          "フィンランドのライ麦パンは、他の国の多くのライ麦パンより色が濃く、酸味が強く、ずっしりしています。海外に住むフィンランド人が最も恋しがり、荷物で送ってもらう食べ物です。",
          "焼きたてのパンは旅に耐えません。送れるのは、オーブンの余熱で硬く乾かした jälkiuunileipä（ヤルキウーニレイパ）で、何週間ももちます。定番は Oululainen Jälkiuuni です。"
        ],
        "travel": "焼きたては送れません。jälkiuunileipä とクリスプブレッドなら問題ありません。",
        "buyLabel": "Suomikauppa の Oululainen Jälkiuuni"
      },
      "leipajuusto": {
        "name": "レイパユーストとクラウドベリージャム",
        "kicker": "郵送せず、フィンランドで食べるもの",
        "body": [
          "レイパユーストは平たく焼いたフレッシュチーズで、かむときゅっと鳴ることから「鳴るチーズ」とも呼ばれます。温めてクラウドベリージャム（lakkahillo）を添えます。この組み合わせだけでも、ラップランドのカフェに入る理由になります。",
          "チーズは生鮮品なので送れません。ジャムは送れますが、フィンランドの通販店でも時々売り切れます。クラウドベリーは湿原に自生し、手で摘まれるからです。"
        ],
        "travel": "チーズは現地だけ。ジャムは郵送できますが、売り切れのこともあります。",
        "buyLabel": "Suomikauppa の Finnish Flavours クラウドベリージャム",
        "productLabel": "ショップで商品を見る"
      },
      "korvapuusti": {
        "name": "コルヴァプースティ（シナモンロール）",
        "kicker": "焼きたてでなければ意味がない",
        "body": [
          "フィンランドのシナモンロールは、生地に入れたカルダモンと、上にのせた粒の大きい砂糖が特徴です。ほかの国でケーキを一切れ食べるように、午後のコーヒーに添えます。",
          "前の日のものはもう別物で、郵送したものはなおさらです。コルヴァプースティは、フィンランドでカフェを探す理由にも、家で焼く理由にもなります。カルダモンはスパイス売り場で手に入ります。"
        ],
        "travel": "郵送には耐えません。現地で食べるか、自分で焼きましょう。"
      },
      "kuivaliha": {
        "name": "ポロン・クイヴァリハ（トナカイの干し肉）",
        "kicker": "このリストで最もラップランドらしい一品",
        "body": [
          "風で乾かしたトナカイの肉は、ラップランドでは珍味ではなく携帯食です。軽くて日持ちがし、味は濃厚です。フィンランドでもトナカイはごちそうとされ、牛のジャーキーよりかなり高価です。",
          "EU の中なら問題なく送れます。小さな袋入りは、何でも持っている人への贈り物に向いています。"
        ],
        "travel": "EU の中なら問題なく送れます。動物性の食品なので、EU の外へは送れません。",
        "buyLabel": "Suomikauppa のトナカイの干し肉",
        "productLabel": "ショップでトナカイの干し肉を見る"
      },
      "lonkero": {
        "name": "ロンケロ（フィンランドのロングドリンク）",
        "kicker": "1952年から続くジンとグレープフルーツ",
        "body": [
          "ジンとグレープフルーツソーダをあらかじめ混ぜたこの飲み物は、1952年のヘルシンキ五輪で混み合うバーのために考え出され、そのまま定着しました。スーパーの冷蔵棚に当たり前のように並んでいます。",
          "取り寄せはできません。フィンランドの店は酒類を海外へ送れないからです。旅の間にスーパーの缶を試してみてください。元祖は Hartwall の品で、名前もそのまま Original Long Drink です。"
        ],
        "travel": "郵送できません（酒類）。現地のスーパーで買うか、缶をスーツケースに入れます。"
      },
      "salmiakkikossu": {
        "name": "サルミアッキコッス",
        "kicker": "パーティーの定番",
        "body": [
          "ウォッカをもとにしたサルミアッキのリキュールです。多くは Koskenkorva を使い、名前もそこから来ています。溶かした塩味のリコリスのような味で、想像よりずっと飲みやすく、フィンランドのパーティーには欠かせません。",
          "こちらも同じで、酒類は郵送できません。国営の酒類販売店 Alko と、空港の免税店で買えます。"
        ],
        "travel": "郵送できません（酒類）。Alko か空港の免税店で。"
      },
      "terva": {
        "name": "テルヴァ（松のタール）",
        "kicker": "変に聞こえるけれど、本物",
        "body": [
          "松から採る木タールは、フィンランドで古くから使われてきた素材で、風味づけにも使われます。煙と樹脂の香りがあり、たき火とサウナの間のような味です。あめ、シロップ、アイスクリーム、せっけんに入り、サルミアッキと同じく必ず好みが分かれます。",
          "ポケットサイズの Tervaleijona のトローチが定番の入門編です。タールせっけんはフィンランドのサウナの香りがして、ほこりをかぶらず毎日使われる、数少ないお土産です。"
        ],
        "travel": "トローチもせっけんも、問題なく持ち帰りも郵送もできます。",
        "buyLabel": "Suomikauppa の Rento タールせっけん",
        "productLabel": "ショップでタールせっけんを見る"
      }
    },
    "touristH2": "では、観光客向けの品とは？",
    "tourist": [
      "いちばん簡単な目安は、土産物店にしかない食べ物はフィンランド人も食べないということです。トナカイのぬいぐるみ、Lapland と書かれたマグ、雪だるまの瓶に入ったベリーのリキュールは、旅行者のために作られています。それを承知で、この国の料理だと思わなければ、何も問題はありません。",
      "食品はラベルを見てください。フィンランドのメーカー名と住所があれば、たいていスーパーと同じ品で、土産物店のほうが高いだけです。このページの品は、どれもフィンランドの普通の食料品店で買えます。"
    ],
    "shippingH2": "郵送に耐えるもの",
    "shipping": [
      "まとめると、乾いた包装品は旅に向き（サルミアッキ、チョコレート、jälkiuunileipä、干し肉、タールのトローチ）、生鮮品は向かず（レイパユースト、コルヴァプースティ）、酒類は送れません（ロンケロ、サルミアッキコッス）。トナカイの干し肉のような肉製品は EU の中なら送れますが、外へは送れません。"
    ],
    "shippingLink": "提携ショップの配送地域をすべて見る",
    "moreH2": "ほかも見る",
    "moreTreats": "ショップのフィンランドのお菓子をすべて見る",
    "moreGuides": "機会ごとのギフトガイド",
    "moreSuperfoods": "ラップランドの北極圏スーパーフード",
    "adLabel": "広告"
  },
  "es": {
    "h1": "Productos típicos de Finlandia, ¿cuáles merecen la pena?",
    "lead": "Nueve clásicos valorados con franqueza. Qué comen de verdad los finlandeses, qué existe solo en el estante de recuerdos y qué aguanta el correo.",
    "intro": [
      "Quien quiere llevarse algo de Finlandia, o pedirlo después, se encuentra ante una estantería donde la comida de diario y los artículos para turistas están uno al lado del otro. Esta guía ordena los productos finlandeses más conocidos según si los finlandeses los compran de verdad y si aguantan un viaje o un paquete.",
      "Cada valoración es una opinión de la vida diaria, no publicidad. El salmiakki también divide a la gente aquí, y así lo decimos. Los enlaces de compra llevan a Suomikauppa, una tienda finlandesa de alimentación por correo que envía al extranjero."
    ],
    "itemsH2": "Los clásicos, uno a uno",
    "items": {
      "salmiakki": {
        "name": "Salmiakki",
        "kicker": "Primero, un aviso sincero",
        "body": [
          "El regaliz salado con cloruro de amonio es el dulce finlandés por excelencia, y divide a cualquier grupo en dos bandos, casi siempre al primer trozo. Salado, intenso y todo un susto para quien no está acostumbrado. Aun así, los finlandeses lo comen a bolsas, del quiosco al cine.",
          "Como regalo, ahí está la gracia. El salmiakki es barato, pesa poco, dura mucho y da conversación asegurada. Los trozos blandos de palalaku son la forma más suave de empezar. Los más decididos van directos al Fazer Super Salmiakki."
        ],
        "travel": "Lo aguanta todo. Ligero, irrompible y dura meses.",
        "buyLabel": "Salmiakki palalaku en Suomikauppa",
        "productLabel": "Ver el producto en la tienda"
      },
      "fazer": {
        "name": "Fazer, la tableta azul",
        "kicker": "Vida diaria auténtica, no un recuerdo",
        "body": [
          "El chocolate con leche de papel azul (Karl Fazer Maitosuklaa) está en la caja de todos los supermercados finlandeses y en la mayoría de los cajones de cocina. Es lo contrario de un artículo para turistas. Los finlandeses se lo regalan entre ellos, por el santo, para dar las gracias y en las visitas al hospital.",
          "Es más cremoso y suave que la mayoría de las tabletas de Europa central. Si solo se lleva un producto finlandés, con la tableta azul acertará."
        ],
        "travel": "Viaja bien, aunque en pleno verano se derrite en el paquete como cualquier chocolate.",
        "buyLabel": "Chocolate con leche Karl Fazer en Suomikauppa"
      },
      "ruisleipa": {
        "name": "Ruisleipä, pan de centeno",
        "kicker": "El alimento de la nostalgia número uno",
        "body": [
          "El pan de centeno finlandés es más oscuro, más ácido y más denso que la mayoría de los panes de centeno de otros lugares. Es lo que más echan de menos los finlandeses que viven fuera, y lo que piden que les manden en paquetes.",
          "Las hogazas frescas no aguantan el viaje. La versión que se puede enviar es el jälkiuunileipä, un pan de centeno secado con el calor que queda en el horno, que dura semanas. El Oululainen Jälkiuuni es el clásico."
        ],
        "travel": "El pan fresco no se puede enviar. El jälkiuunileipä y el pan crujiente viajan sin problema.",
        "buyLabel": "Oululainen Jälkiuuni en Suomikauppa"
      },
      "leipajuusto": {
        "name": "Leipäjuusto con mermelada de mora de los pantanos",
        "kicker": "Cómalo en Finlandia, no lo envíe",
        "body": [
          "El leipäjuusto es un queso fresco plano y horneado que chirría al masticar, de ahí el apodo de «queso que chirría». Se sirve caliente con mermelada de mora de los pantanos (lakkahillo), y esa combinación es la mejor razón para entrar en una cafetería de Laponia.",
          "El queso es un producto fresco y no se puede enviar. La mermelada sí, aunque a veces se agota incluso en la tienda finlandesa. La baya crece silvestre en las turberas y se recoge a mano."
        ],
        "travel": "El queso, solo allí. La mermelada va por correo y a veces está agotada.",
        "buyLabel": "Mermelada de mora de los pantanos Finnish Flavours en Suomikauppa",
        "productLabel": "Ver el producto en la tienda"
      },
      "korvapuusti": {
        "name": "Korvapuusti, rollo de canela",
        "kicker": "Recién hecho o nada",
        "body": [
          "El rollo de canela finlandés se distingue por el cardamomo de la masa y el azúcar perlado de encima. Acompaña el café de la tarde como en otros sitios un trozo de tarta.",
          "Un korvapuusti del día anterior ya no es lo mismo, y uno enviado por correo, menos aún. Es una razón para buscar una cafetería en Finlandia, o para hornearlo en casa. El cardamomo está en cualquier estante de especias."
        ],
        "travel": "No aguanta el envío. Cómalo allí o hágalo en casa."
      },
      "kuivaliha": {
        "name": "Poron kuivaliha, carne seca de reno",
        "kicker": "Lo más típico de Laponia en esta lista",
        "body": [
          "En Laponia, la carne de reno secada al aire es provisión para el camino, no una curiosidad. Pesa poco, dura mucho y tiene un sabor intenso. Cuesta bastante más que la cecina de vacuno, porque el reno se considera un manjar también en Finlandia.",
          "Dentro de la Unión Europea se puede enviar sin problema. Las bolsas pequeñas son un buen regalo para quien ya lo tiene todo."
        ],
        "travel": "Se envía bien dentro de la Unión Europea. Fuera no está permitido, por ser un producto de origen animal.",
        "buyLabel": "Carne seca de reno en Suomikauppa",
        "productLabel": "Ver la carne seca de reno en la tienda"
      },
      "lonkero": {
        "name": "Lonkero, el long drink finlandés",
        "kicker": "Ginebra y pomelo desde 1952",
        "body": [
          "Esta mezcla lista de ginebra y refresco de pomelo se inventó para los Juegos Olímpicos de Helsinki de 1952, para que los bares dieran abasto, y ya no se fue. En la nevera del supermercado está con la misma naturalidad que la clara en otros sitios.",
          "No se puede pedir. Las tiendas finlandesas no pueden enviar alcohol al extranjero. Pruebe una lata del supermercado durante el viaje. El original es de Hartwall y se llama simplemente Original Long Drink."
        ],
        "travel": "No se envía (alcohol). En el supermercado de allí, o en latas en la maleta."
      },
      "salmiakkikossu": {
        "name": "Salmiakkikossu",
        "kicker": "El clásico de las fiestas",
        "body": [
          "Licor de salmiakki con base de vodka, normalmente Koskenkorva, de ahí el nombre. Sabe a regaliz salado disuelto, entra mucho mejor de lo que parece y tiene sitio fijo en las fiestas finlandesas.",
          "Vale la misma regla. El alcohol no se envía por correo. La botella se vende en Alko, la tienda estatal de bebidas alcohólicas, y en la tienda libre de impuestos del aeropuerto."
        ],
        "travel": "No se envía (alcohol). En Alko o en la tienda libre de impuestos del aeropuerto."
      },
      "terva": {
        "name": "Terva, alquitrán de pino",
        "kicker": "Suena raro, pero es auténtico",
        "body": [
          "El alquitrán de madera de pino es un material finlandés antiguo y también un sabor. Ahumado, resinoso, entre la hoguera y la sauna. Está en caramelos, siropes, helados y jabones y, como el salmiakki, divide sin falta a los visitantes en dos bandos.",
          "Las pastillas Tervaleijona son la forma clásica de empezar, en formato de bolsillo. El jabón de alquitrán huele a sauna finlandesa y es uno de los pocos recuerdos que se usan a diario en vez de coger polvo."
        ],
        "travel": "Las pastillas y el jabón se llevan y se envían sin problema.",
        "buyLabel": "Jabón de alquitrán Rento en Suomikauppa",
        "productLabel": "Ver el jabón de alquitrán en la tienda"
      }
    },
    "touristH2": "¿Y qué es para turistas?",
    "tourist": [
      "La regla más sencilla es que los finlandeses no comen lo que solo se vende en tiendas de recuerdos. Los renos de peluche, las tazas con la palabra Lapland y los licores de bayas en botellas de muñeco de nieve están hechos para los visitantes. No pasa nada, siempre que uno lo sepa y no los tome por la cocina del país.",
      "En los alimentos, mire la etiqueta. Si figura un fabricante finlandés con dirección en Finlandia, casi siempre es el mismo producto que en el supermercado, solo que más caro en la tienda de recuerdos. Todo lo de esta página se vende en cualquier supermercado finlandés."
    ],
    "shippingH2": "Qué aguanta el correo",
    "shipping": [
      "En resumen, lo seco y envasado viaja bien (salmiakki, chocolate, jälkiuunileipä, carne seca, pastillas de alquitrán), lo fresco no (leipäjuusto, korvapuusti), y el alcohol no se puede enviar (lonkero, salmiakkikossu). Los productos cárnicos como la carne seca de reno pueden enviarse dentro de la Unión Europea, pero no fuera."
    ],
    "shippingLink": "Todas las zonas de entrega de nuestras tiendas asociadas",
    "moreH2": "Siga mirando",
    "moreTreats": "Todos los dulces finlandeses de la tienda",
    "moreGuides": "Ideas de regalos para cada ocasión",
    "moreSuperfoods": "Superalimentos árticos de Laponia",
    "adLabel": "Publicidad"
  },
  "pt-BR": {
    "h1": "Produtos típicos da Finlândia, quais valem a pena?",
    "lead": "Nove clássicos avaliados com franqueza. O que os finlandeses comem de verdade, o que só existe na prateleira de lembranças e o que aguenta o correio.",
    "intro": [
      "Quem quer levar algo da Finlândia, ou encomendar depois, fica diante de uma prateleira em que comida do dia a dia e artigos para turistas aparecem lado a lado. Este guia separa os produtos finlandeses mais conhecidos por dois critérios. Os finlandeses compram mesmo? E o produto aguenta uma viagem ou um pacote?",
      "Cada avaliação é uma opinião do dia a dia, não propaganda. O salmiakki também divide as pessoas por aqui, e nós dizemos isso. Os links de compra levam à Suomikauppa, uma loja finlandesa de alimentos por correspondência que envia para o exterior."
    ],
    "itemsH2": "Os clássicos, um a um",
    "items": {
      "salmiakki": {
        "name": "Salmiakki",
        "kicker": "Primeiro, o aviso sincero",
        "body": [
          "O alcaçuz salgado com cloreto de amônio é o doce finlandês por excelência e divide qualquer grupo em dois times, em geral já no primeiro pedaço. Salgado, forte, um susto de verdade para quem não está acostumado. Mesmo assim, os finlandeses comem pacotes inteiros, da banca ao cinema.",
          "Como presente, a graça é justamente essa. O salmiakki é barato, leve, dura bastante e rende conversa na certa. Os pedaços macios de palalaku são o começo mais suave. Os decididos vão direto ao Fazer Super Salmiakki."
        ],
        "travel": "Aguenta tudo. Leve, não quebra e dura meses.",
        "buyLabel": "Salmiakki palalaku na Suomikauppa",
        "productLabel": "Ver o produto na loja"
      },
      "fazer": {
        "name": "Fazer, a barra azul",
        "kicker": "Dia a dia de verdade, não lembrancinha",
        "body": [
          "O chocolate ao leite de papel azul (Karl Fazer Maitosuklaa) está no caixa de todo supermercado finlandês e na maioria das gavetas de cozinha. É o contrário de um artigo para turistas. Os finlandeses dão de presente uns aos outros, no dia do nome, como agradecimento e em visitas ao hospital.",
          "É mais cremoso e suave do que a maioria das barras da Europa central. Se você levar um único produto finlandês, a barra azul é a escolha certa."
        ],
        "travel": "Viaja bem, mas no auge do verão derrete no pacote como qualquer chocolate.",
        "buyLabel": "Chocolate ao leite Karl Fazer na Suomikauppa"
      },
      "ruisleipa": {
        "name": "Ruisleipä, pão de centeio",
        "kicker": "A comida da saudade número um",
        "body": [
          "O pão de centeio finlandês é mais escuro, mais ácido e mais denso do que a maioria dos pães de centeio de outros lugares. É a comida de que os finlandeses no exterior mais sentem falta e que pedem para receber em pacotes.",
          "Pães frescos não aguentam a viagem. A versão que pode ser enviada é o jälkiuunileipä, um pão de centeio seco no calor que sobra do forno, que dura semanas. O Oululainen Jälkiuuni é o clássico."
        ],
        "travel": "Pão fresco não dá para enviar. Jälkiuunileipä e pão crocante viajam sem problema.",
        "buyLabel": "Oululainen Jälkiuuni na Suomikauppa"
      },
      "leipajuusto": {
        "name": "Leipäjuusto com geleia de amora-ártica",
        "kicker": "Coma na Finlândia, não envie",
        "body": [
          "O leipäjuusto é um queijo fresco achatado e assado que range quando você mastiga, daí o apelido de “queijo que range”. É servido quente com geleia de amora-ártica (lakkahillo), e essa combinação é o melhor motivo para entrar em um café na Lapônia.",
          "O queijo é um produto fresco e não pode ser enviado. A geleia pode, embora às vezes se esgote até na loja finlandesa. A fruta cresce solta nas turfeiras e é colhida à mão."
        ],
        "travel": "O queijo, só lá. A geleia vai pelo correio e às vezes está esgotada.",
        "buyLabel": "Geleia de amora-ártica Finnish Flavours na Suomikauppa",
        "productLabel": "Ver o produto na loja"
      },
      "korvapuusti": {
        "name": "Korvapuusti, rolinho de canela",
        "kicker": "Fresco ou nada",
        "body": [
          "O rolinho de canela finlandês se diferencia pelo cardamomo na massa e pelo açúcar perolado por cima. Ele acompanha o café da tarde como, em outros lugares, uma fatia de bolo.",
          "Um korvapuusti do dia anterior já não é a mesma coisa, e um enviado pelo correio, menos ainda. É um motivo para procurar um café na Finlândia, ou para assar em casa. Cardamomo se encontra em qualquer seção de temperos."
        ],
        "travel": "Não aguenta o envio. Coma lá ou faça em casa."
      },
      "kuivaliha": {
        "name": "Poron kuivaliha, carne seca de rena",
        "kicker": "O mais típico da Lapônia nesta lista",
        "body": [
          "Na Lapônia, a carne de rena seca ao ar é provisão de viagem, não uma curiosidade. É leve, dura muito e tem sabor intenso. Custa bem mais do que a carne bovina seca, porque a rena é considerada uma iguaria também na Finlândia.",
          "Dentro da União Europeia ela pode ser enviada sem problema. Os pacotinhos são um bom presente para quem já tem tudo."
        ],
        "travel": "Pode ser enviada dentro da União Europeia. Fora dela não é permitido, por ser um produto de origem animal.",
        "buyLabel": "Carne seca de rena na Suomikauppa",
        "productLabel": "Ver a carne seca de rena na loja"
      },
      "lonkero": {
        "name": "Lonkero, o long drink finlandês",
        "kicker": "Gim e toranja desde 1952",
        "body": [
          "Essa mistura pronta de gim com refrigerante de toranja foi criada para as Olimpíadas de Helsinque de 1952, para que os bares dessem conta do movimento, e nunca mais foi embora. Está na geladeira do supermercado com a maior naturalidade.",
          "Não dá para encomendar. As lojas finlandesas não podem enviar álcool para o exterior. Experimente uma lata do supermercado durante a viagem. O original é da Hartwall e se chama simplesmente Original Long Drink."
        ],
        "travel": "Não é enviado (álcool). No supermercado de lá, ou em latas na mala."
      },
      "salmiakkikossu": {
        "name": "Salmiakkikossu",
        "kicker": "O clássico das festas",
        "body": [
          "Licor de salmiakki à base de vodca, em geral Koskenkorva, daí o nome. Tem gosto de alcaçuz salgado dissolvido, desce muito mais fácil do que parece e tem lugar garantido nas festas finlandesas.",
          "Vale a mesma regra. Álcool não vai pelo correio. A garrafa é vendida na Alko, a loja estatal de bebidas alcoólicas, e no duty free do aeroporto."
        ],
        "travel": "Não é enviado (álcool). Na Alko ou no duty free do aeroporto."
      },
      "terva": {
        "name": "Terva, alcatrão de pinheiro",
        "kicker": "Parece estranho, mas é autêntico",
        "body": [
          "O alcatrão de madeira de pinheiro é um material finlandês antigo e também um sabor. Defumado, resinoso, entre a fogueira e a sauna. Vai em balas, xarope, sorvete e sabonete e, como o salmiakki, sempre divide os visitantes em dois times.",
          "As pastilhas Tervaleijona são o começo clássico, em tamanho de bolso. O sabonete de alcatrão tem cheiro de sauna finlandesa e é uma daquelas raras lembranças usadas todo dia em vez de juntar poeira."
        ],
        "travel": "Pastilhas e sabonete podem ser levados e enviados sem problema.",
        "buyLabel": "Sabonete de alcatrão Rento na Suomikauppa",
        "productLabel": "Ver o sabonete de alcatrão na loja"
      }
    },
    "touristH2": "E o que é coisa para turista?",
    "tourist": [
      "A regra mais simples é que os finlandeses não comem o que só existe em loja de lembranças. Renas de pelúcia, canecas escritas Lapland e licores de frutas em garrafas de boneco de neve são feitos para visitantes. Não há nada de errado nisso, desde que você saiba e não os confunda com a cozinha do país.",
      "Nos alimentos, leia o rótulo. Se houver um fabricante finlandês com endereço na Finlândia, em geral é o mesmo produto do supermercado, só que mais caro na loja de lembranças. Tudo nesta página é vendido em qualquer supermercado finlandês."
    ],
    "shippingH2": "O que aguenta o correio",
    "shipping": [
      "Em resumo, o que é seco e embalado viaja bem (salmiakki, chocolate, jälkiuunileipä, carne seca, pastilhas de alcatrão), o que é fresco não (leipäjuusto, korvapuusti), e álcool não pode ser enviado (lonkero, salmiakkikossu). Produtos de carne como a carne seca de rena podem ser enviados dentro da União Europeia, mas não para fora dela."
    ],
    "shippingLink": "Todas as áreas de entrega das lojas parceiras",
    "moreH2": "Continue explorando",
    "moreTreats": "Todos os doces finlandeses da loja",
    "moreGuides": "Ideias de presentes para cada ocasião",
    "moreSuperfoods": "Superalimentos árticos da Lapônia",
    "adLabel": "Publicidade"
  },
  "zh-CN": {
    "h1": "芬兰特产，哪些真的值得买？",
    "lead": "九种经典，如实评价。哪些是芬兰人真正在吃的，哪些只出现在纪念品货架上，哪些经得起邮寄。",
    "intro": [
      "想从芬兰带点什么回家，或者以后再订购，您会站在一排货架前，日常食品和游客商品就摆在一起。这份指南把最知名的芬兰特产分了类，看芬兰人自己买不买，也看它们经不经得起旅途或邮寄。",
      "每一条评价都是日常生活里的看法，不是广告。咸甘草糖在本地也是有人爱有人怕，我们照实写。订购链接指向 Suomikauppa，这是一家向国外寄送的芬兰食品邮购店。"
    ],
    "itemsH2": "逐一看看这些经典",
    "items": {
      "salmiakki": {
        "name": "咸甘草糖（salmiakki）",
        "kicker": "先说一句实话",
        "body": [
          "加了氯化铵的咸味甘草糖是最有代表性的芬兰糖果，通常第一口就把人分成两派。又咸又冲，没吃惯的人会吓一跳。芬兰人照样一袋一袋地吃，从小卖部吃到电影院。",
          "当礼物，妙就妙在这里。它便宜、轻、耐放，而且一定能带来话题。软的 palalaku 是最温和的入门款。想动真格的，直接选 Fazer Super Salmiakki。"
        ],
        "travel": "什么都经得起。轻便，不会碎，可以放好几个月。",
        "buyLabel": "在 Suomikauppa 看 Palalaku 咸甘草糖",
        "productLabel": "在店里查看商品"
      },
      "fazer": {
        "name": "Fazer 蓝色巧克力",
        "kicker": "真正的日常，不是纪念品",
        "body": [
          "蓝色包装的牛奶巧克力（Karl Fazer Maitosuklaa）摆在芬兰每家超市的收银台旁，也放在大多数人家的厨房抽屉里。它和游客商品正好相反。芬兰人自己互相送，命名日送，表示感谢时送，去医院探望时也送。",
          "它比中欧大多数巧克力更细滑、更柔和。如果只带一样芬兰食品回家，选蓝色巧克力不会错。"
        ],
        "travel": "适合旅途，不过盛夏放在包裹里会像所有巧克力一样融化。",
        "buyLabel": "在 Suomikauppa 看 Karl Fazer 牛奶巧克力"
      },
      "ruisleipa": {
        "name": "黑麦面包（ruisleipä）",
        "kicker": "思乡食物第一名",
        "body": [
          "芬兰黑麦面包比别处的大多数黑麦面包颜色更深、更酸、更扎实。它是旅居国外的芬兰人最想念的食物，常常让人用包裹寄过来。",
          "新鲜面包经不起旅途。能寄的是 jälkiuunileipä，一种用烤箱余温烘得又干又硬的黑麦面包，可以放好几周。Oululainen Jälkiuuni 是其中的经典。"
        ],
        "travel": "新鲜的不能寄。jälkiuunileipä 和脆面包没有问题。",
        "buyLabel": "在 Suomikauppa 看 Oululainen Jälkiuuni"
      },
      "leipajuusto": {
        "name": "面包奶酪（leipäjuusto）配云莓果酱",
        "kicker": "在芬兰吃，不要寄",
        "body": [
          "面包奶酪是一种扁平的烤制鲜奶酪，嚼起来吱吱响，所以有个外号叫“吱吱奶酪”。它要热着吃，配云莓果酱（lakkahillo），单凭这个组合，就值得走进拉普兰的一家咖啡馆。",
          "奶酪是生鲜食品，不能寄。果酱可以寄，不过连芬兰的邮购店也不时断货，因为云莓野生在沼泽里，全靠手工采摘。"
        ],
        "travel": "奶酪只能在当地吃。果酱可以邮寄，有时会断货。",
        "buyLabel": "在 Suomikauppa 看 Finnish Flavours 云莓果酱",
        "productLabel": "在店里查看商品"
      },
      "korvapuusti": {
        "name": "肉桂卷（korvapuusti）",
        "kicker": "要么新鲜，要么别吃",
        "body": [
          "芬兰肉桂卷的特点，是面团里的小豆蔻和表面的粗粒糖。它配下午的咖啡，就像别处配一块蛋糕。",
          "隔夜的肉桂卷已经不是那个味道，寄来的更不用说。它是在芬兰找一家咖啡馆的理由，也是在家自己烤的理由。小豆蔻在香料货架上就能买到。"
        ],
        "travel": "经不起邮寄。在当地吃，或者自己烤。"
      },
      "kuivaliha": {
        "name": "驯鹿肉干（poron kuivaliha）",
        "kicker": "这份清单里最有拉普兰味道的",
        "body": [
          "在拉普兰，风干的驯鹿肉是路上的干粮，不是噱头。轻、耐放、味道浓郁。它比牛肉干贵不少，因为驯鹿肉在芬兰本地也算美味珍品。",
          "在欧盟境内寄送没有问题。小包装很适合送给什么都不缺的人。"
        ],
        "travel": "在欧盟境内寄送没有问题。它是动物源性食品，不能寄到欧盟以外。",
        "buyLabel": "在 Suomikauppa 看驯鹿肉干",
        "productLabel": "在店里查看驯鹿肉干"
      },
      "lonkero": {
        "name": "Lonkero，芬兰长饮",
        "kicker": "1952 年至今的金酒加西柚",
        "body": [
          "这种用金酒和西柚汽水预先调好的饮料，是为 1952 年赫尔辛基奥运会发明的，好让酒吧应付得过来，之后就一直留了下来。它在超市冰柜里再平常不过。",
          "它不能订购。芬兰的商店不得把酒寄往国外。旅行时在超市买一罐试试。最初的那一款来自 Hartwall，名字就叫 Original Long Drink。"
        ],
        "travel": "不能邮寄（含酒精）。在当地超市买，或把罐装的放进行李箱。"
      },
      "salmiakkikossu": {
        "name": "Salmiakkikossu 咸甘草酒",
        "kicker": "聚会经典",
        "body": [
          "以伏特加为基酒的咸甘草利口酒，通常用 Koskenkorva，名字也由此而来。味道像化开的咸甘草糖，比听上去好入口得多，在芬兰的聚会上总有它的位置。",
          "规则也一样，酒不能邮寄。国营酒类专卖店 Alko 和机场免税店有售。"
        ],
        "travel": "不能邮寄（含酒精）。在 Alko 或机场免税店购买。"
      },
      "terva": {
        "name": "松焦油（terva）",
        "kicker": "听着奇怪，却是真的",
        "body": [
          "用松木炼出的焦油是芬兰古老的材料，也是一种风味。带烟熏和松脂的味道，介于篝火和桑拿之间。糖果、糖浆、冰淇淋和肥皂里都有它，而且和咸甘草糖一样，总能把来客分成两派。",
          "Tervaleijona 含片是经典的口袋装入门款。焦油皂闻起来像芬兰桑拿，是少有的每天都会用到、不会积灰的纪念品。"
        ],
        "travel": "含片和肥皂都可以放心携带和邮寄。",
        "buyLabel": "在 Suomikauppa 看 Rento 焦油皂",
        "productLabel": "在店里查看焦油皂"
      }
    },
    "touristH2": "那么哪些是卖给游客的？",
    "tourist": [
      "最简单的判断方法是，只有纪念品店才卖的食品，芬兰人自己不吃。毛绒驯鹿、印着 Lapland 的杯子、装在雪人瓶里的浆果利口酒，都是为游客做的。这没什么不好，只要您心里有数，不把它们当成这个国家的饮食就行。",
      "买食品要看标签。如果上面有芬兰厂家和芬兰地址，通常就是超市里的同一种商品，只是在纪念品店更贵。这个页面上的所有东西，在芬兰任何一家普通食品店都能买到。"
    ],
    "shippingH2": "哪些经得起邮寄",
    "shipping": [
      "简单说，干的、有包装的适合邮寄（咸甘草糖、巧克力、jälkiuunileipä、肉干、焦油含片），新鲜的不行（面包奶酪、肉桂卷），酒完全不能寄（Lonkero、Salmiakkikossu）。驯鹿肉干这类肉制品可以在欧盟境内寄送，但不能寄到欧盟以外。"
    ],
    "shippingLink": "查看所有合作店铺的配送地区",
    "moreH2": "继续看看",
    "moreTreats": "店里的全部芬兰甜食",
    "moreGuides": "按场合挑选的礼物指南",
    "moreSuperfoods": "拉普兰的北极超级食物",
    "adLabel": "广告"
  },
  "ko": {
    "h1": "핀란드 특산품, 정말 살 만한 것은?",
    "lead": "대표 식품 아홉 가지를 솔직하게 평가했습니다. 핀란드 사람이 실제로 먹는 것, 기념품 진열대에만 있는 것, 우편을 견디는 것을 알 수 있습니다.",
    "intro": [
      "핀란드에서 무언가 가져오거나 나중에 주문하려고 하면, 일상 식료품과 관광 상품이 나란히 놓인 진열대 앞에 서게 됩니다. 이 가이드는 잘 알려진 핀란드 특산품을 현지인이 실제로 사는지, 여행이나 배송을 견디는지에 따라 나누었습니다.",
      "모든 평가는 일상에서 나온 의견이며 광고가 아닙니다. 살미아키는 현지에서도 호불호가 갈리고, 그대로 적었습니다. 주문 링크는 해외로도 배송하는 핀란드 식품 통신판매점 Suomikauppa로 연결됩니다."
    ],
    "itemsH2": "대표 식품 하나씩 보기",
    "items": {
      "salmiakki": {
        "name": "살미아키",
        "kicker": "먼저 솔직한 경고",
        "body": [
          "염화암모늄을 넣은 짭짤한 감초 사탕은 핀란드를 대표하는 과자이고, 대개 첫 조각에서 사람들을 두 편으로 가릅니다. 짜고 톡 쏘는 맛이라 처음 먹으면 꽤 충격적입니다. 그래도 핀란드 사람들은 매점에서도 영화관에서도 봉지째 먹습니다.",
          "선물로는 바로 그 점이 재미있습니다. 살미아키는 싸고 가볍고 오래가며 반드시 이야깃거리가 됩니다. 부드러운 팔라라쿠가 가장 순한 입문용입니다. 제대로 도전하려면 Fazer Super Salmiakki로 가세요."
        ],
        "travel": "무엇이든 견딥니다. 가볍고 깨지지 않으며 몇 달 갑니다.",
        "buyLabel": "Suomikauppa의 팔라라쿠 살미아키",
        "productLabel": "상점에서 상품 보기"
      },
      "fazer": {
        "name": "파제르의 파란 초콜릿",
        "kicker": "기념품이 아닌 진짜 일상",
        "body": [
          "파란 포장지의 밀크초콜릿(Karl Fazer Maitosuklaa)은 핀란드의 모든 슈퍼마켓 계산대와 대부분의 주방 서랍에 있습니다. 관광 상품과는 정반대입니다. 핀란드 사람들은 이름의 날에, 고마움을 전할 때, 병문안 갈 때 서로 선물합니다.",
          "중부 유럽의 여느 초콜릿보다 더 크림 같고 순합니다. 핀란드 식품을 하나만 가져간다면 파란 초콜릿이 가장 안전합니다."
        ],
        "travel": "잘 견디지만 한여름 소포 안에서는 여느 초콜릿처럼 녹습니다.",
        "buyLabel": "Suomikauppa의 Karl Fazer 밀크초콜릿"
      },
      "ruisleipa": {
        "name": "루이스레이파(호밀빵)",
        "kicker": "향수를 부르는 음식 1위",
        "body": [
          "핀란드 호밀빵은 다른 나라의 호밀빵보다 색이 진하고 더 시큼하며 묵직합니다. 해외에 사는 핀란드 사람이 가장 그리워하고 소포로 받는 음식입니다.",
          "갓 구운 빵은 여행을 견디지 못합니다. 보낼 수 있는 것은 오븐의 남은 열로 딱딱하게 말린 jälkiuunileipä이며 몇 주 동안 갑니다. 대표 제품은 Oululainen Jälkiuuni입니다."
        ],
        "travel": "갓 구운 빵은 보낼 수 없습니다. jälkiuunileipä와 크리스프브레드는 문제없습니다.",
        "buyLabel": "Suomikauppa의 Oululainen Jälkiuuni"
      },
      "leipajuusto": {
        "name": "레이파유스토와 클라우드베리 잼",
        "kicker": "보내지 말고 핀란드에서 드세요",
        "body": [
          "레이파유스토는 납작하게 구운 신선 치즈로, 씹으면 뽀드득 소리가 나서 ‘뽀드득 치즈’라고도 합니다. 따뜻하게 데워 클라우드베리 잼(lakkahillo)과 함께 냅니다. 이 조합 하나만으로도 라플란드의 카페에 들어갈 이유가 됩니다.",
          "치즈는 신선 식품이라 보낼 수 없습니다. 잼은 보낼 수 있지만 핀란드 판매점에서도 가끔 품절됩니다. 클라우드베리는 습지에서 저절로 자라고 손으로 따기 때문입니다."
        ],
        "travel": "치즈는 현지에서만. 잼은 우편으로 보낼 수 있고 가끔 품절됩니다.",
        "buyLabel": "Suomikauppa의 Finnish Flavours 클라우드베리 잼",
        "productLabel": "상점에서 상품 보기"
      },
      "korvapuusti": {
        "name": "코르바푸스티(시나몬롤)",
        "kicker": "갓 구운 것이 아니면 의미 없음",
        "body": [
          "핀란드 시나몬롤은 반죽에 넣은 카다멈과 위에 뿌린 굵은 설탕이 특징입니다. 다른 나라에서 케이크 한 조각을 먹듯 오후 커피에 곁들입니다.",
          "하루 지난 빵은 이미 다른 맛이고, 우편으로 보낸 빵은 더합니다. 코르바푸스티는 핀란드에서 카페를 찾거나 집에서 직접 구울 이유입니다. 카다멈은 향신료 코너에 있습니다."
        ],
        "travel": "배송을 견디지 못합니다. 현지에서 먹거나 직접 구우세요."
      },
      "kuivaliha": {
        "name": "포론 쿠이발리하(순록 육포)",
        "kicker": "이 목록에서 가장 라플란드다운 식품",
        "body": [
          "바람에 말린 순록 고기는 라플란드에서 별난 간식이 아니라 길 떠날 때 챙기는 식량입니다. 가볍고 오래가며 맛이 진합니다. 핀란드에서도 순록은 별미로 여겨져 소고기 육포보다 훨씬 비쌉니다.",
          "EU 안에서는 문제없이 보낼 수 있습니다. 작은 봉지는 무엇이든 다 가진 사람에게 좋은 선물입니다."
        ],
        "travel": "EU 안에서는 배송에 문제가 없습니다. 동물성 식품이라 EU 밖으로는 보낼 수 없습니다.",
        "buyLabel": "Suomikauppa의 순록 육포",
        "productLabel": "상점에서 순록 육포 보기"
      },
      "lonkero": {
        "name": "론케로(핀란드 롱드링크)",
        "kicker": "1952년부터 이어진 진과 자몽",
        "body": [
          "진과 자몽 소다를 미리 섞은 이 음료는 1952년 헬싱키 올림픽 때 바가 몰려드는 손님을 감당하도록 만들어졌고, 그 뒤로 계속 남았습니다. 슈퍼마켓 냉장고에 당연한 듯 놓여 있습니다.",
          "주문할 수는 없습니다. 핀란드 상점은 술을 해외로 보낼 수 없습니다. 여행 중에 슈퍼마켓에서 한 캔 맛보세요. 원조는 Hartwall 제품이고 이름도 그대로 Original Long Drink입니다."
        ],
        "travel": "배송 불가(주류). 현지 슈퍼마켓에서 사거나 캔을 여행 가방에 넣으세요."
      },
      "salmiakkikossu": {
        "name": "살미아키코수",
        "kicker": "파티의 단골",
        "body": [
          "보드카를 바탕으로 한 살미아키 리큐어입니다. 보통 Koskenkorva를 써서 이런 이름이 붙었습니다. 녹인 짠 감초 맛이 나고, 생각보다 훨씬 쉽게 넘어가며, 핀란드 파티에 빠지지 않습니다.",
          "여기에도 같은 규칙이 적용됩니다. 술은 우편으로 보내지 않습니다. 국영 주류 판매점 Alko와 공항 면세점에서 팝니다."
        ],
        "travel": "배송 불가(주류). Alko나 공항 면세점에서."
      },
      "terva": {
        "name": "테르바(소나무 타르)",
        "kicker": "이상하게 들려도 진짜입니다",
        "body": [
          "소나무에서 얻은 목타르는 핀란드에서 오래 써 온 재료이자 향입니다. 연기와 송진 향이 나며 모닥불과 사우나의 중간쯤 되는 맛입니다. 사탕, 시럽, 아이스크림, 비누에 들어가고, 살미아키처럼 방문객을 어김없이 두 편으로 가릅니다.",
          "Tervaleijona 목캔디는 주머니에 들어가는 대표적인 입문용입니다. 타르 비누는 핀란드 사우나 향이 나고, 먼지만 쌓이는 대신 매일 쓰이는 드문 기념품입니다."
        ],
        "travel": "목캔디와 비누는 문제없이 가져가고 보낼 수 있습니다.",
        "buyLabel": "Suomikauppa의 Rento 타르 비누",
        "productLabel": "상점에서 타르 비누 보기"
      }
    },
    "touristH2": "그럼 관광객용은 무엇일까요?",
    "tourist": [
      "가장 쉬운 기준은 기념품점에만 있는 먹을거리는 핀란드 사람도 먹지 않는다는 것입니다. 순록 인형, Lapland라고 적힌 머그, 눈사람 병에 든 베리 리큐어는 여행자를 위해 만든 물건입니다. 그 사실을 알고, 이 나라의 음식으로 착각하지만 않으면 아무 문제 없습니다.",
      "식품은 라벨을 보세요. 핀란드 제조사와 핀란드 주소가 있으면 대개 슈퍼마켓과 같은 제품이고 기념품점에서 더 비쌀 뿐입니다. 이 페이지에 나온 식품은 모두 핀란드의 일반 식료품점에서 팝니다."
    ],
    "shippingH2": "우편을 견디는 것",
    "shipping": [
      "정리하면 마르고 포장된 식품은 잘 견디고(살미아키, 초콜릿, jälkiuunileipä, 육포, 타르 목캔디), 신선 식품은 그렇지 않으며(레이파유스토, 코르바푸스티), 술은 보낼 수 없습니다(론케로, 살미아키코수). 순록 육포 같은 육류 제품은 EU 안에서는 보낼 수 있지만 밖으로는 보낼 수 없습니다."
    ],
    "shippingLink": "제휴 상점의 배송 지역 모두 보기",
    "moreH2": "더 둘러보기",
    "moreTreats": "상점의 핀란드 과자 모두 보기",
    "moreGuides": "상황별 선물 가이드",
    "moreSuperfoods": "라플란드의 북극 슈퍼푸드",
    "adLabel": "광고"
  },
  "fr": {
    "h1": "Spécialités finlandaises, lesquelles valent la peine ?",
    "lead": "Neuf classiques jugés avec franchise. Ce que les Finlandais mangent vraiment, ce qui n’existe qu’au rayon souvenirs et ce qui supporte la poste.",
    "intro": [
      "Quand on veut rapporter quelque chose de Finlande, ou le commander plus tard, on se retrouve devant un rayon où les produits du quotidien côtoient les articles pour touristes. Ce guide classe les spécialités finlandaises les plus connues selon deux critères. Les Finlandais les achètent-ils vraiment, et supportent-elles un voyage ou un colis ?",
      "Chaque avis vient du quotidien, ce n’est pas de la publicité. Le salmiakki divise les gens ici aussi, et nous le disons. Les liens de commande mènent à Suomikauppa, une épicerie finlandaise de vente par correspondance qui expédie à l’étranger."
    ],
    "itemsH2": "Les classiques, un par un",
    "items": {
      "salmiakki": {
        "name": "Le salmiakki",
        "kicker": "D’abord, un avertissement honnête",
        "body": [
          "La réglisse salée au chlorure d’ammonium est la friandise finlandaise par excellence, et elle divise chaque tablée en deux camps, souvent dès le premier morceau. Salée, piquante, un vrai choc quand on n’en a pas l’habitude. Les Finlandais en mangent pourtant par sachets entiers, du kiosque au cinéma.",
          "En cadeau, c’est justement ce qui fait son charme. Le salmiakki est bon marché, léger, se garde longtemps et lance la conversation à coup sûr. Les morceaux tendres de palalaku sont l’entrée en matière la plus douce. Les plus décidés passent directement au Fazer Super Salmiakki."
        ],
        "travel": "Résiste à tout. Léger, incassable, il se garde des mois.",
        "buyLabel": "Salmiakki palalaku chez Suomikauppa",
        "productLabel": "Voir le produit dans la boutique"
      },
      "fazer": {
        "name": "Fazer, la tablette bleue",
        "kicker": "Le vrai quotidien, pas un souvenir",
        "body": [
          "Le chocolat au lait sous papier bleu (Karl Fazer Maitosuklaa) se trouve à la caisse de chaque supermarché finlandais et dans la plupart des tiroirs de cuisine. C’est tout le contraire d’un article pour touristes. Les Finlandais se l’offrent entre eux, pour une fête, pour dire merci ou lors d’une visite à l’hôpital.",
          "Il est plus crémeux et plus doux que la plupart des tablettes d’Europe centrale. Si vous ne rapportez qu’un seul produit finlandais, la tablette bleue est le choix sûr."
        ],
        "travel": "Voyage bien, mais fond en plein été comme tout chocolat.",
        "buyLabel": "Chocolat au lait Karl Fazer chez Suomikauppa"
      },
      "ruisleipa": {
        "name": "Le pain de seigle, ruisleipä",
        "kicker": "L’aliment du mal du pays numéro un",
        "body": [
          "Le pain de seigle finlandais est plus sombre, plus acide et plus dense que la plupart des pains de seigle d’ailleurs. C’est l’aliment qui manque le plus aux Finlandais de l’étranger et qu’ils se font envoyer par colis.",
          "Les miches fraîches ne supportent pas le trajet. La forme qui s’expédie est le jälkiuunileipä, un pain de seigle séché dans la chaleur restante du four, qui se garde des semaines. L’Oululainen Jälkiuuni en est le classique."
        ],
        "travel": "Le pain frais ne s’expédie pas. Le jälkiuunileipä et le pain croustillant voyagent sans problème.",
        "buyLabel": "Oululainen Jälkiuuni chez Suomikauppa"
      },
      "leipajuusto": {
        "name": "Leipäjuusto et confiture de plaquebières",
        "kicker": "À manger en Finlande, pas à poster",
        "body": [
          "Le leipäjuusto est un fromage frais plat, cuit au four, qui couine sous la dent, d’où son surnom de « fromage qui couine ». On le sert chaud avec de la confiture de plaquebières (lakkahillo), et cette association est la meilleure raison de pousser la porte d’un café en Laponie.",
          "Le fromage est un produit frais et ne voyage pas. La confiture, elle, peut partir par la poste, même si l’épicerie finlandaise en ligne en manque parfois. La baie pousse à l’état sauvage dans les tourbières et se cueille à la main."
        ],
        "travel": "Le fromage se mange sur place. La confiture part par la poste, parfois en rupture.",
        "buyLabel": "Confiture de plaquebières Finnish Flavours chez Suomikauppa",
        "productLabel": "Voir le produit dans la boutique"
      },
      "korvapuusti": {
        "name": "Le korvapuusti, brioche à la cannelle",
        "kicker": "Frais ou rien",
        "body": [
          "La brioche à la cannelle finlandaise se distingue par la cardamome dans la pâte et le sucre perlé sur le dessus. Elle accompagne le café de l’après-midi comme ailleurs une part de gâteau.",
          "Un korvapuusti de la veille n’est déjà plus le même, et posté encore moins. C’est une raison de chercher un café en Finlande, ou de se mettre aux fourneaux chez soi. La cardamome se trouve au rayon épices."
        ],
        "travel": "Ne supporte pas l’envoi. À manger sur place ou à faire soi-même."
      },
      "kuivaliha": {
        "name": "La viande de renne séchée, poron kuivaliha",
        "kicker": "Le plus typique de la Laponie dans cette liste",
        "body": [
          "En Laponie, la viande de renne séchée à l’air est une provision de route, pas un gadget. Légère, de longue conservation, au goût intense. Elle coûte nettement plus cher que le bœuf séché, car le renne est un mets recherché en Finlande même.",
          "Elle peut circuler par la poste sans difficulté dans l’Union européenne. Les petits sachets font un bon cadeau pour ceux qui ont déjà tout."
        ],
        "travel": "S’expédie bien dans l’Union européenne. Interdit en dehors, car c’est un produit d’origine animale.",
        "buyLabel": "Viande de renne séchée chez Suomikauppa",
        "productLabel": "Voir la viande de renne séchée dans la boutique"
      },
      "lonkero": {
        "name": "Le lonkero, long drink finlandais",
        "kicker": "Gin et pamplemousse depuis 1952",
        "body": [
          "Ce mélange prêt à boire de gin et de soda au pamplemousse a été inventé pour les Jeux olympiques d’Helsinki en 1952, afin que les bars tiennent le rythme face à la foule, et il n’est jamais reparti. Il a sa place au rayon frais du supermarché aussi naturellement que le panaché ailleurs.",
          "Impossible de le commander. Les magasins finlandais n’ont pas le droit d’expédier de l’alcool à l’étranger. Goûtez une canette du supermarché pendant votre séjour. L’original vient de Hartwall et s’appelle simplement Original Long Drink."
        ],
        "travel": "Pas d’envoi (alcool). Au supermarché sur place, ou en canettes dans la valise."
      },
      "salmiakkikossu": {
        "name": "Le salmiakkikossu",
        "kicker": "Le classique des fêtes",
        "body": [
          "Une liqueur de salmiakki à base de vodka, le plus souvent de la Koskenkorva, d’où son nom. Elle a le goût de la réglisse salée fondue, se boit bien plus facilement qu’on ne l’imagine et a sa place dans toutes les fêtes finlandaises.",
          "La même règle s’applique. Pas d’envoi postal pour l’alcool. La bouteille se vend chez Alko, le magasin d’alcool de l’État, et à la boutique hors taxes de l’aéroport."
        ],
        "travel": "Pas d’envoi (alcool). Chez Alko ou à la boutique hors taxes de l’aéroport."
      },
      "terva": {
        "name": "Le goudron de pin, terva",
        "kicker": "Surprenant, mais authentique",
        "body": [
          "Le goudron de pin est un vieux matériau finlandais, et aussi un arôme. Fumé, résineux, quelque part entre le feu de camp et le sauna. On le trouve dans des bonbons, du sirop, des glaces et du savon, et comme le salmiakki, il partage à coup sûr les visiteurs en deux camps.",
          "Les pastilles Tervaleijona sont l’entrée en matière classique, au format de poche. Le savon au goudron sent le sauna finlandais, et c’est l’un des rares souvenirs qui servent tous les jours au lieu de prendre la poussière."
        ],
        "travel": "Pastilles et savon s’emportent et s’expédient sans problème.",
        "buyLabel": "Savon au goudron Rento chez Suomikauppa",
        "productLabel": "Voir le savon au goudron dans la boutique"
      }
    },
    "touristH2": "Et les attrape-touristes ?",
    "tourist": [
      "La règle la plus simple est que les Finlandais ne mangent pas ce qui ne se vend que dans les boutiques de souvenirs. Les rennes en peluche, les tasses marquées Lapland et les liqueurs de baies en bouteille bonhomme de neige sont faits pour les visiteurs. Rien de mal à cela, tant qu’on le sait et qu’on ne les prend pas pour la cuisine du pays.",
      "Pour les aliments, lisez l’étiquette. Un fabricant finlandais avec une adresse en Finlande, c’est en général le même produit qu’au supermarché, en plus cher à la boutique de souvenirs. Tout ce qui figure sur cette page se vend dans n’importe quelle épicerie finlandaise."
    ],
    "shippingH2": "Ce qui supporte la poste",
    "shipping": [
      "En bref, le sec et l’emballé voyagent bien (salmiakki, chocolat, jälkiuunileipä, viande séchée, pastilles au goudron), le frais non (leipäjuusto, korvapuusti), et l’alcool ne peut pas être expédié du tout (lonkero, salmiakkikossu). Les produits à base de viande comme le renne séché peuvent être envoyés dans l’Union européenne, mais pas en dehors."
    ],
    "shippingLink": "Toutes les zones de livraison de nos boutiques partenaires",
    "moreH2": "Poursuivre la visite",
    "moreTreats": "Toutes les gourmandises finlandaises de la boutique",
    "moreGuides": "Idées de cadeaux par occasion",
    "moreSuperfoods": "Superaliments arctiques de Laponie",
    "adLabel": "Publicité"
  },
  "it": {
    "h1": "Prodotti tipici finlandesi, che cosa vale la pena comprare?",
    "lead": "Nove classici giudicati con franchezza. Che cosa mangiano davvero i finlandesi, che cosa esiste solo sullo scaffale dei souvenir e che cosa regge la posta.",
    "intro": [
      "Chi vuole portare a casa qualcosa dalla Finlandia, o ordinarlo più tardi, si trova davanti a uno scaffale dove i prodotti di tutti i giorni stanno accanto a quelli per turisti. Questa guida ordina le specialità finlandesi più note in base a due domande. I finlandesi le comprano davvero? E reggono un viaggio o un pacco?",
      "Ogni giudizio è un’opinione di vita quotidiana, non pubblicità. Il salmiakki divide anche qui, e lo diciamo. I link per ordinare portano a Suomikauppa, un negozio finlandese di alimentari per corrispondenza che spedisce all’estero."
    ],
    "itemsH2": "I classici, uno per uno",
    "items": {
      "salmiakki": {
        "name": "Salmiakki",
        "kicker": "Prima l’avvertimento sincero",
        "body": [
          "La liquirizia salata con cloruro di ammonio è il dolce finlandese per eccellenza, e divide ogni compagnia in due schieramenti, di solito al primo pezzo. Salata, pungente, un vero shock per chi non ci è abituato. I finlandesi la mangiano comunque a sacchetti, dal chiosco al cinema.",
          "Come regalo il bello è proprio questo. Il salmiakki costa poco, pesa poco, si conserva a lungo e fa sicuramente parlare. I pezzi morbidi di palalaku sono l’inizio più delicato. Chi fa sul serio va dritto al Fazer Super Salmiakki."
        ],
        "travel": "Resiste a tutto. Leggero, infrangibile, dura mesi.",
        "buyLabel": "Salmiakki palalaku da Suomikauppa",
        "productLabel": "Vedi il prodotto nel negozio"
      },
      "fazer": {
        "name": "Fazer, la tavoletta blu",
        "kicker": "Vera quotidianità, non un souvenir",
        "body": [
          "Il cioccolato al latte nella carta blu (Karl Fazer Maitosuklaa) sta alla cassa di ogni supermercato finlandese e in quasi tutti i cassetti di cucina. È il contrario di un articolo per turisti. I finlandesi se lo regalano tra loro, per l’onomastico, per ringraziare, quando si va a trovare qualcuno in ospedale.",
          "È più cremoso e delicato della maggior parte delle tavolette dell’Europa centrale. Se porta a casa un solo prodotto finlandese, con la tavoletta blu non sbaglia."
        ],
        "travel": "Viaggia bene, ma in piena estate si scioglie nel pacco come ogni cioccolato.",
        "buyLabel": "Cioccolato al latte Karl Fazer da Suomikauppa"
      },
      "ruisleipa": {
        "name": "Ruisleipä, pane di segale",
        "kicker": "Il cibo della nostalgia numero uno",
        "body": [
          "Il pane di segale finlandese è più scuro, più acido e più compatto della maggior parte dei pani di segale di altri Paesi. È il cibo che manca di più ai finlandesi all’estero, che se lo fanno spedire nei pacchi.",
          "Le pagnotte fresche non reggono il viaggio. La versione che si può spedire è il jälkiuunileipä, un pane di segale fatto seccare con il calore residuo del forno, che dura settimane. L’Oululainen Jälkiuuni è il classico."
        ],
        "travel": "Il pane fresco non si spedisce. Jälkiuunileipä e pane croccante viaggiano senza problemi.",
        "buyLabel": "Oululainen Jälkiuuni da Suomikauppa"
      },
      "leipajuusto": {
        "name": "Leipäjuusto con confettura di camemoro",
        "kicker": "Da mangiare in Finlandia, non da spedire",
        "body": [
          "Il leipäjuusto è un formaggio fresco, piatto e cotto al forno, che cigola sotto i denti, da cui il soprannome di «formaggio che cigola». Si serve caldo con confettura di camemoro (lakkahillo), e questo abbinamento è il miglior motivo per entrare in un caffè della Lapponia.",
          "Il formaggio è un prodotto fresco e non si può spedire. La confettura sì, anche se a volte si esaurisce perfino nel negozio finlandese. La bacca cresce selvatica nelle torbiere e si raccoglie a mano."
        ],
        "travel": "Il formaggio solo sul posto. La confettura arriva per posta, a volte è esaurita.",
        "buyLabel": "Confettura di camemoro Finnish Flavours da Suomikauppa",
        "productLabel": "Vedi il prodotto nel negozio"
      },
      "korvapuusti": {
        "name": "Korvapuusti, girella alla cannella",
        "kicker": "Fresca o niente",
        "body": [
          "La girella alla cannella finlandese si distingue per il cardamomo nell’impasto e la granella di zucchero in superficie. Accompagna il caffè del pomeriggio come altrove una fetta di torta.",
          "Una girella del giorno prima non è già più la stessa, e una spedita ancora meno. Il korvapuusti è un motivo per cercare un caffè in Finlandia, o per farlo in casa. Il cardamomo si trova in ogni reparto spezie."
        ],
        "travel": "Non regge la spedizione. Da mangiare sul posto o da fare in casa."
      },
      "kuivaliha": {
        "name": "Poron kuivaliha, carne di renna essiccata",
        "kicker": "Il più tipico della Lapponia in questa lista",
        "body": [
          "In Lapponia la carne di renna essiccata all’aria è una provvista da viaggio, non una curiosità. Pesa poco, dura a lungo e ha un gusto intenso. Costa parecchio più della carne di manzo essiccata, perché la renna è considerata una prelibatezza anche in Finlandia.",
          "All’interno dell’Unione europea si può spedire senza problemi. I sacchetti piccoli sono un buon regalo per chi ha già tutto."
        ],
        "travel": "Si spedisce bene nell’Unione europea. Fuori non è permesso, perché è un prodotto di origine animale.",
        "buyLabel": "Carne di renna essiccata da Suomikauppa",
        "productLabel": "Vedi la carne di renna essiccata nel negozio"
      },
      "lonkero": {
        "name": "Lonkero, il long drink finlandese",
        "kicker": "Gin e pompelmo dal 1952",
        "body": [
          "Questa miscela pronta di gin e bibita al pompelmo fu inventata per le Olimpiadi di Helsinki del 1952, perché i bar riuscissero a servire tutti, e da allora è rimasta. Nel frigo del supermercato è di casa come altrove la birra con la limonata.",
          "Non si può ordinare. I negozi finlandesi non possono spedire alcolici all’estero. Durante il viaggio provi una lattina del supermercato. L’originale è di Hartwall e si chiama semplicemente Original Long Drink."
        ],
        "travel": "Non si spedisce (alcol). Al supermercato sul posto, o in lattina nella valigia."
      },
      "salmiakkikossu": {
        "name": "Salmiakkikossu",
        "kicker": "Il classico delle feste",
        "body": [
          "Un liquore al salmiakki a base di vodka, di solito Koskenkorva, da cui il nome. Sa di liquirizia salata sciolta, va giù molto più facilmente di quanto si creda e ha un posto fisso alle feste finlandesi.",
          "Vale la stessa regola. Gli alcolici non si spediscono per posta. La bottiglia si vende da Alko, il negozio statale di alcolici, e al duty free dell’aeroporto."
        ],
        "travel": "Non si spedisce (alcol). Da Alko o al duty free dell’aeroporto."
      },
      "terva": {
        "name": "Terva, catrame di pino",
        "kicker": "Suona strano, ma è autentico",
        "body": [
          "Il catrame di legno di pino è un antico materiale finlandese e anche un aroma. Affumicato, resinoso, a metà tra il falò e la sauna. Finisce in caramelle, sciroppi, gelati e saponi e, come il salmiakki, divide puntualmente i visitatori in due schieramenti.",
          "Le pastiglie Tervaleijona sono l’inizio classico in formato tascabile. Il sapone al catrame profuma di sauna finlandese ed è uno dei pochi souvenir che si usano ogni giorno invece di prendere polvere."
        ],
        "travel": "Pastiglie e sapone si portano e si spediscono senza problemi.",
        "buyLabel": "Sapone al catrame Rento da Suomikauppa",
        "productLabel": "Vedi il sapone al catrame nel negozio"
      }
    },
    "touristH2": "E che cosa è roba da turisti?",
    "tourist": [
      "La regola più semplice è che i finlandesi non mangiano ciò che si trova solo nei negozi di souvenir. Le renne di peluche, le tazze con la scritta Lapland e i liquori di bacche nelle bottiglie a pupazzo di neve sono fatti per i visitatori. Non c’è niente di male, purché lo si sappia e non li si scambi per la cucina del Paese.",
      "Per gli alimenti legga l’etichetta. Se c’è un produttore finlandese con un indirizzo in Finlandia, di solito è lo stesso prodotto del supermercato, solo più caro nel negozio di souvenir. Tutto ciò che trova in questa pagina si vende in qualsiasi negozio di alimentari finlandese."
    ],
    "shippingH2": "Che cosa regge la posta",
    "shipping": [
      "In breve, i prodotti secchi e confezionati viaggiano bene (salmiakki, cioccolato, jälkiuunileipä, carne essiccata, pastiglie al catrame), quelli freschi no (leipäjuusto, korvapuusti), e gli alcolici non si possono spedire (lonkero, salmiakkikossu). I prodotti a base di carne, come la renna essiccata, si possono spedire nell’Unione europea ma non fuori."
    ],
    "shippingLink": "Tutte le zone di consegna dei negozi partner",
    "moreH2": "Continui a guardare",
    "moreTreats": "Tutti i dolci finlandesi nel negozio",
    "moreGuides": "Idee regalo per ogni occasione",
    "moreSuperfoods": "Superfood artici dalla Lapponia",
    "adLabel": "Pubblicità"
  },
  "nl": {
    "h1": "Finse specialiteiten, wat is het kopen echt waard?",
    "lead": "Negen klassiekers, eerlijk beoordeeld. Wat Finnen echt eten, wat alleen in het souvenirschap bestaat en wat de post overleeft.",
    "intro": [
      "Wie iets uit Finland wil meenemen of later wil bestellen, staat voor een schap waar gewone boodschappen en toeristenspullen naast elkaar liggen. Deze gids sorteert de bekendste Finse specialiteiten op twee vragen. Kopen Finnen het echt, en overleeft het een reis of een pakket?",
      "Elk oordeel is een mening uit het dagelijks leven, geen reclame. Salmiak verdeelt de mensen hier ook, en dat zeggen we er gewoon bij. De bestellinks gaan naar Suomikauppa, een Finse postorderwinkel voor levensmiddelen die naar het buitenland verstuurt."
    ],
    "itemsH2": "De klassiekers een voor een",
    "items": {
      "salmiakki": {
        "name": "Salmiak, salmiakki",
        "kicker": "Eerst de eerlijke waarschuwing",
        "body": [
          "Drop met ammoniumchloride is hét Finse snoep, en het verdeelt elk gezelschap in twee kampen, meestal al bij het eerste stukje. Wie van zoute drop houdt, heeft een voorsprong, maar de Finse soort is scherper dan de meeste. Finnen eten het met zakken tegelijk, van de kiosk tot de bioscoop.",
          "Als cadeau is dat precies de grap. Salmiak is goedkoop, licht, lang houdbaar en gegarandeerd een gespreksonderwerp. Zachte stukjes palalaku zijn het mildste begin. Wie het serieus meent, gaat meteen voor Fazer Super Salmiakki."
        ],
        "travel": "Overleeft alles. Licht, onbreekbaar en maanden houdbaar.",
        "buyLabel": "Palalaku-salmiak bij Suomikauppa",
        "productLabel": "Bekijk het product in de winkel"
      },
      "fazer": {
        "name": "Fazer, de blauwe reep",
        "kicker": "Echt dagelijks leven, geen souvenir",
        "body": [
          "De melkchocolade in het blauwe papier (Karl Fazer Maitosuklaa) ligt in elke Finse supermarkt bij de kassa en in de meeste keukenlades. Het is het tegendeel van een toeristenproduct. Finnen geven hem aan elkaar, op naamdagen, als bedankje en bij ziekenbezoek.",
          "De smaak is romiger en milder dan die van de meeste repen uit Midden-Europa. Neemt u maar één Fins product mee naar huis, dan zit u met de blauwe reep altijd goed."
        ],
        "travel": "Reist goed, maar smelt hartje zomer in het pakket zoals elke chocolade.",
        "buyLabel": "Karl Fazer melkchocolade bij Suomikauppa"
      },
      "ruisleipa": {
        "name": "Ruisleipä, Fins roggebrood",
        "kicker": "Heimweevoedsel nummer één",
        "body": [
          "Fins roggebrood is donkerder, zuurder en compacter dan het meeste roggebrood elders. Het is wat Finnen in het buitenland het meest missen en zich in pakketten laten opsturen.",
          "Verse broden overleven de reis niet. De vorm die u kunt versturen is jälkiuunileipä, roggebrood dat hard is gedroogd in de restwarmte van de oven en weken houdbaar is. Oululainen Jälkiuuni is de klassieker."
        ],
        "travel": "Vers brood kan niet per post. Jälkiuunileipä en knäckebröd wel, zonder problemen.",
        "buyLabel": "Oululainen Jälkiuuni bij Suomikauppa"
      },
      "leipajuusto": {
        "name": "Leipäjuusto met kruipbraamjam",
        "kicker": "Eet het in Finland, verstuur het niet",
        "body": [
          "Leipäjuusto is een platte, gebakken verse kaas die piept als u kauwt, vandaar de bijnaam ‘piepkaas’. Hij wordt warm geserveerd met kruipbraamjam (lakkahillo), en die combinatie is de beste reden om in Lapland een café binnen te stappen.",
          "De kaas is een vers product en kan niet per post. De jam wel, al is die zelfs bij de Finse exportwinkel af en toe uitverkocht. De bes groeit in het wild in het veen en wordt met de hand geplukt."
        ],
        "travel": "De kaas alleen ter plaatse. De jam kan per post, soms is hij uitverkocht.",
        "buyLabel": "Finnish Flavours kruipbraamjam bij Suomikauppa",
        "productLabel": "Bekijk het product in de winkel"
      },
      "korvapuusti": {
        "name": "Korvapuusti, Fins kaneelbroodje",
        "kicker": "Vers of helemaal niet",
        "body": [
          "Het Finse kaneelbroodje onderscheidt zich door kardemom in het deeg en parelsuiker erop. Het hoort bij de koffie in de middag, zoals elders een stuk taart.",
          "Een broodje van gisteren is al niet meer hetzelfde, en een verstuurd broodje al helemaal niet. Korvapuusti is een reden om in Finland een café te zoeken of om thuis zelf te bakken. Kardemom staat in elk kruidenschap."
        ],
        "travel": "Overleeft de post niet. Eet het daar of bak het zelf."
      },
      "kuivaliha": {
        "name": "Poron kuivaliha, gedroogd rendiervlees",
        "kicker": "Het meest Laplandse op deze lijst",
        "body": [
          "Aan de lucht gedroogd rendiervlees is in Lapland proviand en geen aardigheidje. Licht, lang houdbaar en vol van smaak. Het kost duidelijk meer dan gedroogd rundvlees, want rendier geldt ook in Finland als delicatesse.",
          "Binnen de EU mag het zonder problemen per post. De kleine zakjes zijn een goed cadeau voor mensen die alles al hebben."
        ],
        "travel": "Kan prima per post binnen de EU. Daarbuiten mag het niet, omdat het een dierlijk product is.",
        "buyLabel": "Gedroogd rendiervlees bij Suomikauppa",
        "productLabel": "Bekijk het gedroogde rendiervlees in de winkel"
      },
      "lonkero": {
        "name": "Lonkero, de Finse longdrink",
        "kicker": "Gin en grapefruit sinds 1952",
        "body": [
          "De kant-en-klare mix van gin en grapefruitlimonade is bedacht voor de Olympische Spelen van 1952 in Helsinki, zodat de bars de drukte aankonden, en is nooit meer weggegaan. In de koeling van de supermarkt staat hij even vanzelfsprekend als radler elders.",
          "Bestellen kan niet. Finse winkels mogen geen alcohol naar het buitenland sturen. Probeer tijdens uw reis een blikje uit de supermarkt. Het origineel is van Hartwall en heet gewoon Original Long Drink."
        ],
        "travel": "Geen verzending (alcohol). Ter plaatse in de supermarkt, of als blikjes in de koffer."
      },
      "salmiakkikossu": {
        "name": "Salmiakkikossu",
        "kicker": "De feestklassieker",
        "body": [
          "Salmiaklikeur op basis van wodka, meestal Koskenkorva, vandaar de naam. Hij smaakt naar opgeloste zoute drop, drinkt veel makkelijker weg dan het klinkt en heeft een vaste plek op Finse feesten.",
          "Ook hier geldt dat alcohol niet per post gaat. De fles is te koop bij Alko, de staatswinkel voor alcohol, en in de taxfreewinkel op de luchthaven."
        ],
        "travel": "Geen verzending (alcohol). Bij Alko of taxfree op de luchthaven."
      },
      "terva": {
        "name": "Terva, dennenteer",
        "kicker": "Klinkt gek, is echt",
        "body": [
          "Houtteer van dennen is een oud Fins materiaal en ook een smaak. Rokerig, harsig en ergens tussen kampvuur en sauna in. Het zit in snoep, siroop, ijs en zeep, en net als salmiak verdeelt het bezoekers steevast in twee kampen.",
          "Tervaleijona-pastilles zijn de klassieke kennismaking in zakformaat. Teerzeep ruikt naar een Finse sauna en is zo’n zeldzaam souvenir dat elke dag wordt gebruikt in plaats van stof te vangen."
        ],
        "travel": "Pastilles en zeep kunnen zonder problemen mee en per post.",
        "buyLabel": "Rento teerzeep bij Suomikauppa",
        "productLabel": "Bekijk de teerzeep in de winkel"
      }
    },
    "touristH2": "En wat is er dan voor toeristen?",
    "tourist": [
      "De eenvoudigste vuistregel is dat Finnen niet eten wat alleen in souvenirwinkels ligt. Pluchen rendieren, mokken met Lapland erop en bessenlikeur in sneeuwpopflessen zijn voor bezoekers gemaakt. Daar is niets mis mee, zolang u het weet en ze niet voor de keuken van het land aanziet.",
      "Kijk bij levensmiddelen op het etiket. Staat daar een Finse fabrikant met een Fins adres, dan is het meestal hetzelfde product als in de supermarkt, alleen duurder in de souvenirwinkel. Alles op deze pagina is te koop in elke gewone Finse supermarkt."
    ],
    "shippingH2": "Wat de post overleeft",
    "shipping": [
      "Kort gezegd reist alles wat droog en verpakt is goed (salmiak, chocolade, jälkiuunileipä, gedroogd vlees, teerpastilles), vers niet (leipäjuusto, korvapuusti), en alcohol mag helemaal niet per post (lonkero, salmiakkikossu). Vleesproducten zoals gedroogd rendiervlees mogen binnen de EU worden verstuurd, maar niet daarbuiten."
    ],
    "shippingLink": "Alle leveringsgebieden van onze partnerwinkels",
    "moreH2": "Verder kijken",
    "moreTreats": "Al het Finse lekkers in de winkel",
    "moreGuides": "Cadeau-ideeën per gelegenheid",
    "moreSuperfoods": "Arctische superfoods uit Lapland",
    "adLabel": "Advertentie"
  },
  "sv": {
    "h1": "Finska delikatesser, vad är värt att köpa?",
    "lead": "Nio klassiker med ärliga omdömen. Vad finländarna själva äter, vad som bara finns på souvenirhyllan och vad som klarar posten.",
    "intro": [
      "Den som vill ta med sig något från Finland, eller beställa det senare, står framför en hylla där vardagsmat och turistvaror ligger sida vid sida. Den här guiden sorterar de mest kända finska delikatesserna efter om finländarna faktiskt köper dem och om de klarar en resa eller ett paket.",
      "Varje omdöme är en åsikt ur vardagen, inte reklam. Salmiak delar folk i två läger också här, och det säger vi. Beställningslänkarna går till Suomikauppa, en finländsk postorderbutik för mat som skickar utomlands."
    ],
    "itemsH2": "Klassikerna en i taget",
    "items": {
      "salmiakki": {
        "name": "Salmiak",
        "kicker": "Den ärliga varningen först",
        "body": [
          "Lakrits med ammoniumklorid är det finska godiset framför andra, och det delar varje sällskap i två läger, oftast redan vid första biten. Salt, skarpt och en riktig chock för den som är ovan. Finländarna äter det ändå påsvis, från kiosken till biografen.",
          "Som present är det just det som är poängen. Salmiak är billigt, lätt, håller länge och ger garanterat något att prata om. Mjuka palalaku-bitar är den mildaste starten. Den som menar allvar går direkt på Fazer Super Salmiakki."
        ],
        "travel": "Klarar allt. Lätt, går inte sönder och håller i månader.",
        "buyLabel": "Palalaku-salmiak hos Suomikauppa",
        "productLabel": "Se produkten i butiken"
      },
      "fazer": {
        "name": "Fazers blå chokladkaka",
        "kicker": "Äkta vardag, ingen souvenir",
        "body": [
          "Mjölkchokladen i blått papper (Karl Fazer Maitosuklaa) ligger vid kassan i varje finländsk matbutik och i de flesta kökslådor. Den är motsatsen till en turistvara. Finländare ger den till varandra, på namnsdagar, som tack och vid sjukbesök.",
          "Den är krämigare och mildare än de flesta chokladkakor från Centraleuropa. Tar du bara med dig en enda matvara från Finland är den blå kakan ett säkert kort."
        ],
        "travel": "Reser bra, men smälter i ett sommarpaket som all choklad.",
        "buyLabel": "Karl Fazer mjölkchoklad hos Suomikauppa"
      },
      "ruisleipa": {
        "name": "Rågbröd, ruisleipä",
        "kicker": "Hemlängtans mat nummer ett",
        "body": [
          "Finskt rågbröd är mörkare, surare och kompaktare än det mesta rågbröd på andra håll. Det är den mat som finländare utomlands saknar mest och får skickad till sig i paket.",
          "Färska limpor klarar inte resan. Den form som går att skicka är jälkiuunileipä, rågbröd som torkats hårt i eftervärmen i ugnen och håller i veckor. Oululainen Jälkiuuni är klassikern."
        ],
        "travel": "Färskt går inte att skicka. Jälkiuunileipä och knäckebröd går utan problem.",
        "buyLabel": "Oululainen Jälkiuuni hos Suomikauppa"
      },
      "leipajuusto": {
        "name": "Leipäjuusto med hjortronsylt",
        "kicker": "Ät den i Finland, skicka den inte",
        "body": [
          "Leipäjuusto är en platt, gräddad färskost som gnisslar när du tuggar, nära släkt med svensk kaffeost. Den serveras varm med hjortronsylt (lakkahillo), och den kombinationen är det bästa enskilda skälet att kliva in på ett kafé i Lappland.",
          "Osten är en färskvara och går inte att skicka. Hjortronsylten går att posta, men även den finländska exportbutiken får slut på den ibland. Bären växer vilt på myrar och plockas för hand."
        ],
        "travel": "Osten bara i Finland. Hjortronsylten per post, ibland slutsåld.",
        "buyLabel": "Finnish Flavours hjortronsylt hos Suomikauppa",
        "productLabel": "Se produkten i butiken"
      },
      "korvapuusti": {
        "name": "Kanelbulle, korvapuusti",
        "kicker": "Färsk eller inte alls",
        "body": [
          "Den finska kanelbullen är släkt med den svenska, med kardemumma i degen och pärlsocker på toppen. Den hör till eftermiddagskaffet.",
          "En bulle från i går är redan något annat, och en postad ännu mer. Korvapuusti är ett skäl att leta upp ett kafé i Finland eller att baka hemma."
        ],
        "travel": "Klarar inte posten. Ät den på plats eller baka själv."
      },
      "kuivaliha": {
        "name": "Torkat renkött, poron kuivaliha",
        "kicker": "Det mest lappländska på listan",
        "body": [
          "Lufttorkat renkött är färdkost i Lappland och inget skämt. Det är lätt, håller länge och smakar mycket. Det kostar klart mer än torkat nötkött, för ren räknas som en delikatess också i Finland.",
          "Inom EU får det skickas utan problem. De små påsarna passar bra till den som redan har allt."
        ],
        "travel": "Går bra att skicka inom EU. Utanför EU är det inte tillåtet, eftersom det är en animalisk produkt.",
        "buyLabel": "Torkat renkött hos Suomikauppa",
        "productLabel": "Se torkat renkött i butiken"
      },
      "lonkero": {
        "name": "Lonkero, finsk long drink",
        "kicker": "Gin och grapefrukt sedan 1952",
        "body": [
          "Den färdigblandade drycken av gin och grapefruktläsk togs fram till OS i Helsingfors 1952 så att barerna skulle hinna med trängseln, och den blev kvar. Den står lika självklart i butikens kylhylla som cider gör på andra håll.",
          "Du kan inte beställa den. Finländska butiker får inte skicka alkohol utomlands. Prova en burk från matbutiken när du är på plats. Originalet kommer från Hartwall och heter kort och gott Original Long Drink."
        ],
        "travel": "Skickas inte (alkohol). Finns i matbutiken på plats, eller som burkar i resväskan."
      },
      "salmiakkikossu": {
        "name": "Salmiakkikossu",
        "kicker": "Festens klassiker",
        "body": [
          "Salmiaklikör på vodka, oftast Koskenkorva, därav namnet. Smakar som upplöst salmiak, är mycket lättare att dricka än det låter och har en given plats på finska fester.",
          "Samma regel gäller här. Alkohol skickas inte med posten. Flaskan säljs på Alko, den statliga alkoholbutiken, och i taxfreebutiken på flygplatsen."
        ],
        "travel": "Skickas inte (alkohol). Alko eller taxfree på flygplatsen."
      },
      "terva": {
        "name": "Tjära, terva",
        "kicker": "Låter fel, är på riktigt",
        "body": [
          "Trätjära från tall är ett gammalt finskt material och en smak. Rökig, kådig och någonstans mellan lägereld och bastu. Den finns i godis, sirap, glass och tvål, och precis som salmiak delar den besökarna i två läger.",
          "Pastillerna Tervaleijona är den klassiska starten i fickformat. Tjärtvål doftar finsk bastu och är en av de få souvenirer som används varje dag i stället för att samla damm."
        ],
        "travel": "Pastiller och tvål går utan problem att ta med och skicka.",
        "buyLabel": "Rento tjärtvål hos Suomikauppa",
        "productLabel": "Se tjärtvålen i butiken"
      }
    },
    "touristH2": "Vad är då turistvaror?",
    "tourist": [
      "Den enklaste tumregeln är att finländare inte äter det som bara finns i souvenirbutiker. Mjukisrenar, muggar med texten Lapland och bärlikörer i snögubbeflaskor är gjorda för besökare. Det är helt i sin ordning, så länge du vet om det och inte tar dem för landets mat.",
      "Läs etiketten på maten. Står det en finländsk tillverkare med finländsk adress är det oftast samma vara som i matbutiken, bara dyrare i souvenirbutiken. Allt på den här sidan säljs i vilken vanlig finländsk matbutik som helst."
    ],
    "shippingH2": "Vad som klarar posten",
    "shipping": [
      "Kort sagt reser torra och förpackade varor bra (salmiak, choklad, jälkiuunileipä, torkat kött, tjärpastiller). Färskvaror gör det inte (leipäjuusto, korvapuusti), och alkohol får inte skickas alls (lonkero, salmiakkikossu). Köttvaror som torkat renkött får skickas inom EU men inte utanför."
    ],
    "shippingLink": "Alla partnerbutikers leveransområden",
    "moreH2": "Titta vidare",
    "moreTreats": "Allt finskt godis i butiken",
    "moreGuides": "Presentguider efter tillfälle",
    "moreSuperfoods": "Arktiska superfoods från Lappland",
    "adLabel": "Annons"
  }
};
