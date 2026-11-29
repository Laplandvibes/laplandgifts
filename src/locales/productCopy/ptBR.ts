import type { ProductCopyMap } from './index'

/**
 * Tuotteiden brasilianportugalinkieliset tekstit. Rakenne ja säännöt: ks. de.ts.
 *
 * `specs` on positionaalinen: indeksi vastaa `product.details.specs`-taulukon
 * järjestystä lähdedatassa. `specLabels` samoin, ja siinä on arvo vain niillä
 * riveillä joilla on oma otsikko (`key: 'other'`).
 *
 * Lukuja, mittayksiköitä, tuotekoodeja ja EAN-numeroita ei käännetä eikä
 * muunneta. Numerofragmentit kopioidaan lähteestä sellaisinaan, myös
 * välilyöntien osalta; vain desimaalierotin vaihtuu pilkuksi.
 */
export const PRODUCT_COPY_PT_BR: ProductCopyMap = {
  'iittala-aalto-vase-160': {
    name: 'Vaso Iittala Alvar Aalto 160 mm, transparente',
    description:
      'Alvar Aalto desenhou esta onda em 1936 e a Iittala ainda a sopra à boca, então o contorno de cada peça muda um pouco. O tamanho de 160 mm é o que as pessoas imaginam quando ouvem o nome.',
    specs: [
      'Altura 16 cm, largura 20,5 cm',
      'Vidro',
      'Transparente',
      '1,44 kg bruto',
      'Somente lavagem à mão',
      'Vidro soprado à boca, formato assimétrico',
      'Alvar Aalto, Iittala Alvar Aalto Collection',
      '999-01, EAN 6411920004445',
    ],
    specLabels: [
      undefined,
      undefined,
      undefined,
      undefined,
      undefined,
      'Fabricação',
      'Designer e coleção',
      'Código do artigo e EAN',
    ],
  },
  'iittala-kivi-candleholder': {
    name: 'Porta-velas Iittala Kivi 60 mm, cinza',
    description:
      'Um porta-velas de vidro prensado de Heikki Orvola, com 6 cm de altura, que transforma uma vela rechaud em um bloco de cor. É o jeito mais barato de ter uma peça da Iittala e sobrevive à bagagem de mão.',
    specs: [
      '6,5 x 6,5 cm, altura 6 cm',
      'Vidro',
      'Cinza',
      '0,338 kg bruto',
      'Somente lavagem à mão',
      'Heikki Orvola, Iittala Kivi',
      '1003-03, EAN 6411920039676',
    ],
    specLabels: [undefined, undefined, undefined, undefined, undefined, 'Designer e coleção', 'Código do artigo e EAN'],
  },
  'marimekko-unikko-mug': {
    name: 'Caneca Marimekko Unikko 25 cl',
    description:
      'Maija Isola desenhou a papoula Unikko em 1964, depois de a Marimekko ter proibido estampas florais, e o padrão sobreviveu à proibição. Esta caneca de grés tem 25 cl e leva a estampa para a mesa do café da manhã em vez da parede.',
    specs: [
      '25 cl',
      'Diâmetro 8 cm, altura 9,5 cm',
      'Grés',
      'Branco, verde escuro, bege e areia claro',
      '0,276 kg bruto',
      'Estampa de Maija Isola, caneca de Sami Ruotsalainen',
      '666236-01, EAN 6411255152033',
    ],
    specLabels: [
      undefined,
      undefined,
      undefined,
      undefined,
      undefined,
      'Designers',
      'Código do artigo e EAN',
    ],
  },
  'halti-tokoi-dx-jacket': {
    name: 'Jaqueta shell Halti Tokoi DX, masculina',
    description:
      'Uma shell resistente ao tempo com todas as costuras seladas, forro leve e capuz ajustável, com corte folgado o suficiente para levar um suéter de lã por baixo. A Halti entrega apenas na Finlândia continental.',
    specs: [
      'DrymaxX Sleek Twill, um tecido de 2 camadas impermeável e corta-vento com membrana DrymaxX. Composição 50 % poliéster reciclado e 50 % poliéster',
      'Forro macio de poliéster, 100 % poliéster reciclado',
      '10000 mm',
      '10000 g/m²/24 h',
      '0,9 kg',
      'S, M, L, XL, XXL, XXXL',
      'Fossil Beige, Four Leaf Clover Green, Black',
      'Todas as costuras seladas, capuz fixo ajustável, gola alta, zíper frontal de 2 vias, ventilação em tela, bolsos com zíper, bolso interno com botão de pressão, punhos ajustáveis, aba corta-vento, detalhes refletivos',
      'Lavar do avesso com cores parecidas e fechar antes os zíperes. Máximo 30 °C, processo suave. Não usar alvejante, não secar na secadora, não passar a ferro nem lavar a seco',
    ],
    specLabels: [
      undefined,
      'Forro',
      'Impermeabilidade',
      'Respirabilidade',
      undefined,
      undefined,
      undefined,
      'Características',
      undefined,
    ],
  },
  'makia-merino-beanie': {
    name: 'Gorro Makia Merino',
    description:
      'Um gorro nórdico simples em lã merino, que equilibra temperatura e umidade quando você sai de um café quente direto para o frio. Sem logotipo do tamanho de um punho na frente.',
    specs: [
      '100 % lã merino, ponto inglês galga 8, livre de mulesing',
      'Tamanho único',
      'Dark Brown',
      'Fabricado na Finlândia, material fabricado na Itália',
      'Lavar com cores parecidas em ciclo delicado, secar na horizontal e ajustar o formato. Arejar costuma bastar no lugar da lavagem. Podem surgir bolinhas com o uso',
    ],
  },
  'makia-aurora-hoodie': {
    name: 'Moletom com capuz Makia Aurora',
    description:
      'Um moletom com capuz de modelagem regular em 100 por cento algodão orgânico da marca de Helsinque Makia. Grosso o bastante para usar como camada externa em ambientes internos e em noites amenas de outono.',
    specs: [
      '100 % algodão orgânico, french terry de 370 g',
      'S, M, L, XL, XXL',
      'Carbon Black',
      'Modelagem regular, cordões no capuz, bolso canguru, punho e barra em ribana, etiquetas tecidas de poliéster reciclado',
      'Fabricado na Turquia, material fabricado na Turquia',
      'Lavar do avesso com cores parecidas. Não passar a ferro sobre a estampa. Encolhimento máximo 5 %. Ajustar o formato ainda úmido',
    ],
    specLabels: [undefined, undefined, undefined, 'Modelagem e detalhes', undefined, undefined],
  },
  'halti-kroka-mitten': {
    name: 'Luva mitene Halti Kroka II',
    description:
      'Uma mitene corta-vento com 60 g de isolamento e palma com aderência de silicone, de corte unissex. Mitenes ganham das luvas quando o vento aperta, porque os dedos se aquecem uns aos outros.',
    specs: [
      'Softshell Stormwall, 50 % poliéster e 50 % poliéster reciclado. Fleece macio 100 % poliéster. Punhos em malha de lycra',
      'Microtherm Dynamic 60 g, forro Active Dry soft touch, 100 % poliéster reciclado',
      '0,1 kg',
      '06, 07, 08, 09, 10, 11, 12',
      'Preto',
      'Lavar separadamente a 30 °C em ciclo suave. Não usar alvejante, não secar na secadora, não passar a ferro nem lavar a seco',
      '084-0757',
    ],
    specLabels: [
      undefined,
      'Isolamento e forro',
      undefined,
      undefined,
      undefined,
      undefined,
      'Código do produto',
    ],
  },
  'halti-tunturit-ski-socks': {
    name: 'Meias de esqui Halti Tunturit',
    description:
      'Meias até o joelho em mescla de merino com acolchoamento na canela e no tornozelo, os pontos onde a bota de esqui aperta. A Halti informa que são fabricadas na Europa.',
    specs: [
      'Mescla de lã merino: 36 % poliamida, 23 % acrílico, 23 % lã merino, 16 % polipropileno, 2 % elastano',
      '0,1 kg',
      '34-36, 37-39, 40-42, 43-45, 46-48',
      'Sargasso Sea Blue, Lemon Pepper Beige',
      'Fabricadas na Europa',
      'Acolchoamento na canela e no tornozelo, comprimento até o joelho, calcanhar e ponta reforçados, zonas de ventilação na canela e no peito do pé',
      'Máximo 40 °C, processo normal. Não passar a ferro, não usar alvejante, não lavar a seco nem secar na secadora',
      '087-0471',
    ],
    specLabels: [
      undefined,
      undefined,
      undefined,
      undefined,
      undefined,
      'Características',
      undefined,
      'Código do produto',
    ],
  },
  'north-outdoor-huuru-beanie': {
    name: 'Gorro de merino North Outdoor Huuru',
    description:
      'A North Outdoor tricota este gorro canelado na própria malharia em Oulu com 100 por cento merino livre de mulesing, de 18,5 mícrons. Tricotado no formato final em vez de cortado, então sobra pouco retalho.',
    specs: [
      '100 % lã merino, livre de mulesing, 18,5 mícrons, malha 270 g/m²',
      'Tamanho único',
      'Azul índigo',
      'Fabricado em Oulu, Finlândia',
      'Areje com frequência e lave só quando precisar. Sabão para lã, ciclo delicado a 30 °C com a centrifugação mais baixa, do avesso',
      'OEKO-TEX, Woolmark',
    ],
    specLabels: [undefined, undefined, undefined, undefined, undefined, 'Certificados'],
  },
  'north-outdoor-pyry-scarf': {
    name: 'Cachecol de merino North Outdoor Pyry',
    description:
      'Um cachecol largo e comprido em ponto inglês, 100 por cento merino, tricotado em Oulu. Comprido o bastante para enrolar de várias formas, o que importa quando o vento muda de direção em uma montanha aberta.',
    specs: [
      '100 % lã merino, 18,5 mícrons, canelado 1/1',
      'Tamanho único',
      'Cinza aveia',
      'Fabricado em Oulu, Finlândia',
      'Areje com frequência e lave só quando precisar. Sabão para lã, ciclo delicado a 30 °C com a centrifugação mais baixa, do avesso',
      'OEKO-TEX, Woolmark',
    ],
    specLabels: [undefined, undefined, undefined, undefined, undefined, 'Certificados'],
  },
  'north-outdoor-honka-jumper': {
    name: 'Suéter de merino North Outdoor Honka, masculino',
    description:
      'Um suéter grosso em ponto inglês, 100 por cento merino, com caimento solto e ombro caído. Pesado de olhar, leve de vestir, e tricotado na malharia de Oulu.',
    specs: [
      '100 % lã merino, livre de mulesing, 18,5 mícrons, canelado variável',
      'S, M, L, XL, 2XL, 3XL',
      'Azul índigo',
      'Fabricado em Oulu, Finlândia',
      'Areje com frequência e lave só quando precisar. Sabão para lã, ciclo delicado a 30 °C com a centrifugação mais baixa, do avesso',
      'OEKO-TEX, Woolmark',
    ],
    specLabels: [undefined, undefined, undefined, undefined, undefined, 'Certificados'],
  },
  'marttiini-lapinleuku-255': {
    name: 'Faca tradicional da Lapônia Marttiini 255',
    description:
      'A faca tradicional da Lapônia, 27 cm no total, com lâmina inoxidável, cabo de bétula flamejada envernizado e bainha de couro. A Marttiini faz suas facas em Rovaniemi, e esta versão do modelo tem guarda-mão.',
    specs: [
      '16 cm',
      'Comprimento total 27 cm',
      'Lâmina de aço inoxidável, cabo de bétula flamejada envernizado, bainha de couro',
      'Faca e bainha de couro com fecho de pressão',
      '255010',
    ],
    specLabels: ['Comprimento da lâmina', undefined, undefined, undefined, 'Código do produto'],
  },
  'marttiini-napapiirin-puukko': {
    name: 'Faca Marttiini Círculo Polar',
    description:
      'Uma faca pequena para o dia a dia, 20 cm no total, com lâmina de aço carbono, cabo de bétula encerado e bainha de couro marrom. O aço carbono fica mais afiado que o inoxidável, mas precisa de óleo, o que a Marttiini também lembra na página do produto.',
    specs: [
      '9 cm',
      'Comprimento total 20 cm',
      'Lâmina de aço carbono, cabo de bétula encerado, bainha de couro marrom',
      'Seque sempre bem a lâmina depois de usar e passe óleo sem sal com regularidade',
      '121019',
    ],
    specLabels: ['Comprimento da lâmina', undefined, undefined, undefined, 'Código do produto'],
  },
  'marttiini-ilves-131': {
    name: 'Marttiini Lince 131',
    description:
      'Uma faca de 22 cm com lâmina inoxidável, cabo de bétula flamejada envernizado e bainha de couro marrom. A Marttiini informa que o modelo Lince foi desenhado pelo fundador Janne Marttiini nos anos 1930.',
    specs: [
      '11 cm',
      'Comprimento total 22 cm',
      'Lâmina de aço inoxidável, cabo de bétula flamejada envernizado, bainha de couro marrom',
      '131010',
    ],
    specLabels: ['Comprimento da lâmina', undefined, undefined, 'Código do produto'],
  },
  'kupilka-classic-cup-21': {
    name: 'Caneca de acampamento Kupilka 21, 2,1 dl',
    description:
      'O formato do kuksa em um material que pode ir à máquina de lavar louça: metade fibra de celulose de pinho, metade termoplástico, moldado na Finlândia. Tem 2,1 dl, pesa 83 gramas e não queima os dedos perto do fogo.',
    specs: [
      '2,1 dl',
      '83 g',
      '60 x 93 x 165 mm',
      'Compósito de fibra natural Kareline, 50 % fibra de celulose de pinho e 50 % termoplástico, feito com energia verde',
      'Finlândia',
      'Na trilha, enxágue como um kuksa de madeira; em casa vai à máquina de lavar louça. Não vai ao micro-ondas',
      '3021011XX',
    ],
    specLabels: [undefined, undefined, undefined, undefined, undefined, undefined, 'Número do modelo'],
  },
  'kupilka-bowl-55': {
    name: 'Tigela de acampamento Kupilka 55, 5,5 dl',
    description:
      'Uma tigela de 5,5 dl com uma alça firme o bastante para segurar com uma mão enquanto a outra fica com a caneca. Mesmo compósito finlandês de fibra de pinho da caneca, 184 gramas, pode ir à máquina de lavar louça.',
    specs: [
      '5,5 dl',
      '184 g',
      '54 x 154 x 223 mm',
      'Compósito de fibra natural Kareline, 50 % fibra de celulose de pinho e 50 % termoplástico, feito com energia verde',
      'Finlândia',
      'Pode ir à máquina de lavar louça. Não vai ao micro-ondas. Aprovada para contato com alimentos quentes e frios',
      '3055013X',
    ],
    specLabels: [undefined, undefined, undefined, undefined, undefined, undefined, 'Número do modelo'],
  },
  'kupilka-cutlery-set': {
    name: 'Jogo de talheres Kupilka',
    description:
      'Colher, faca e garfo no mesmo compósito finlandês de fibra de madeira, 56 gramas o conjunto. O jeito mais barato de levar o material da Kupilka para casa e o mais fácil de caber na bagagem de mão.',
    specs: [
      'Colher, faca e garfo',
      '56 g',
      'Compósito de fibra natural Kareline, 50 % fibra de celulose de pinho e 50 % termoplástico, feito com energia verde',
      'Finlândia',
      'Na trilha, enxágue como talheres de madeira; em casa vão à máquina de lavar louça. Não vão ao micro-ondas',
      '3025025X',
    ],
    specLabels: [undefined, undefined, undefined, undefined, undefined, 'Número do modelo'],
  },
  'pentik-posio-mug': {
    name: 'Caneca Pentik Posio 0,3 l',
    description:
      'A Pentik queima esta caneca em Posio, que a empresa chama de fábrica de cerâmica mais setentrional do mundo, e toda a linha Posio é decorada com renas. Vai à máquina de lavar louça, ao forno, ao micro-ondas e ao congelador.',
    specs: [
      '0,3 l',
      'Vermelho',
      'Fabricada em Posio, na Lapônia, que a Pentik chama de fábrica de cerâmica mais setentrional do mundo',
      'Pode ir à máquina de lavar louça, ao forno elétrico, ao forno de assar, ao micro-ondas e ao congelador',
      'Posio. Cada peça da linha é decorada com renas',
      '12JAO050P41',
    ],
    specLabels: [undefined, undefined, undefined, undefined, 'Coleção', 'Código do produto'],
  },
  'pentik-tunturiretki-studio-dish': {
    name: 'Travessa triangular funda Pentik Tunturiretki Winter Studio 19 cm',
    description:
      'Anu Pentik pintou as renas que continuam aparecendo entre as árvores em uma caminhada na montanha. As peças Studio são pintadas à mão em Posio, então não há duas travessas com exatamente as mesmas pinceladas.',
    specs: [
      'Diâmetro 19 cm',
      'Azul',
      'Feita à mão em Posio, na Lapônia, desenhada por Anu Pentik',
      'Pode ir à máquina de lavar louça, ao forno elétrico, ao forno de assar, ao micro-ondas e ao congelador',
      'Pentik Studio, a linha pintada à mão',
      '12ST353TT61',
    ],
    specLabels: [undefined, undefined, undefined, undefined, 'Coleção', 'Código do produto'],
  },
  'kuivalihakundi-poro-jerky': {
    name: 'Carne seca de rena Original 2 x 20 g',
    description:
      'Dois saquinhos de 20 gramas de carne seca de rena feita com 100 por cento rena finlandesa, seca no forno e marinada com molho de soja sem glúten, pimenta-do-reino, alho e xarope de açúcar. Carne não pode ser postada para fora da União Europeia, então a entrega para na fronteira europeia.',
    specs: [
      '2 x 20 g',
      'Carne da Finlândia',
      'As datas correm cerca de um ano a partir do dia em que a carne foi seca e embalada. Não precisa de refrigeração, nem depois de aberta',
      'Fortemente salgada. Sem glúten',
      'Energia 1514 kJ / 360 kcal, gorduras 14,2 g das quais saturadas 6,2 g, carboidratos 7,9 g dos quais açúcares 5,1 g, proteínas 50,2 g, sal 9,5 g',
    ],
    specLabels: [undefined, undefined, undefined, 'Indicações do rótulo', 'Informação nutricional por 100 g'],
  },
  'finnish-flavours-palalaku-salmiakki': {
    name: 'Finnish Flavours Premium Palalaku salmiakki 150 g',
    description:
      'Um pacote de 150 gramas de alcaçuz salmiakki macio, o do cloreto de amônio que divide os visitantes em dois grupos já no primeiro pedaço. A Suomikauppa envia alimentos para bem além da Finlândia.',
    specs: [
      '150 g',
      'Energia 1316 kJ / 311 kcal, gorduras 0,5 g das quais saturadas 0 g, carboidratos 72 g dos quais açúcares 50 g, proteínas 4,1 g, sal 1,7 g',
      'Finnish Flavours, Kumitehtaankatu 5, 04260 Kerava',
    ],
    specLabels: [undefined, 'Informação nutricional por 100 g', 'Comercializado por'],
  },
  'sk-poikain-parhaat-berry-jams': {
    name: 'Seleção de geleias de frutas silvestres finlandesas Poikain Parhaat, 4 × 45 g',
    description:
      'Quatro potinhos de geleia finlandesa de frutas silvestres na mesma caixa: amora-ártica, cranberry, groselha-preta e mirtilo. As geleias são feitas artesanalmente, com frutas colhidas à mão em florestas e quintais finlandeses. Cada pote tem 75 por cento de frutas e nenhum aromatizante ou corante artificial. Um pote de 45 g dá para provar no pão, na panqueca ou no mingau.',
    specs: [
      '4 × 45 g',
      'Geleia de amora-ártica, cranberry, groselha-preta e mirtilo',
      '75 % de frutas finlandesas colhidas à mão em cada geleia',
      'Sem lactose, sem glúten, vegana',
      'Energia 512 kJ / 122 kcal, gorduras 0,8 g das quais saturadas 0 g, carboidratos 24 g dos quais açúcares 19 g, proteínas 1,1 g, sal 0,1 g',
      'Poikain Parhaat Oy Ltd, Rasulankatu 3, 33730 Tampere',
    ],
    specLabels: [undefined, undefined, undefined, 'Dieta', 'Informação nutricional por 100 g', 'Comercializado por'],
  },
  'kuivalihakundi-poro-jerky-200g': {
    name: 'Carne seca de rena Original 200 g',
    description:
      'O tamanho presente da mesma carne seca de rena, 200 gramas. O produtor informa que um quilo de carne seca exige três quilos de carne fresca, o que explica a maior parte do preço de um pacote.',
    specs: [
      '200 g',
      '100 % carne de rena, coxão, seca no forno e marinada',
      '1 kg de carne seca exige 3 kg de carne fresca',
      'As datas correm cerca de um ano a partir do dia em que a carne foi seca e embalada. Não precisa de refrigeração, nem depois de aberta',
    ],
    specLabels: [undefined, undefined, 'Carne utilizada', undefined],
  },
  'kuivalihakundi-beef-jerky-smoked': {
    name: 'Carne seca bovina Smoked 40 g',
    description:
      'Carne bovina em vez de rena, de fato defumada e não só aromatizada, 57 gramas de proteína por 100. O item mais barato desta categoria e o que sobrevive a uma mochila.',
    specs: [
      '40 g',
      'Bovino criado e abatido na União Europeia',
      '1 kg de carne seca exige 2,5 kg de carne bovina fresca',
      'Energia 1261 kJ / 298 kcal, gorduras 5,5 g das quais saturadas 2,4 g, carboidratos 5,2 g dos quais açúcares 4,4 g, proteínas 56,9 g, sal 5 g',
    ],
    specLabels: [undefined, undefined, 'Carne utilizada', 'Informação nutricional por 100 g'],
  },
  'fazer-geisha-chocolate-bar': {
    name: 'Barras de chocolate Fazer Geisha 37 g, pacote com 5',
    description:
      'Cinco barras Geisha de 37 g, com o chocolate ao leite da Fazer envolvendo um recheio crocante de torrone de avelã. A Fazer informa que o chocolate é feito sem óleo de palma.',
    specs: [
      '5 x 37 g',
      'Chocolate ao leite com pelo menos 30 % de cacau, recheio de torrone com 11 % de avelãs',
      'Energia 550 kcal / 2303 kJ, gorduras 35 g, saturadas 17 g, carboidratos 51 g, açúcares 49 g, proteínas 8 g, sal 0,19 g',
    ],
    specLabels: [undefined, undefined, 'Informação nutricional por 100 g'],
  },
  'nordqvist-moomin-forest-berry-tea': {
    name: 'Chá Nordqvist Moomin de frutas do bosque e hibisco, 20 sachês',
    description:
      'Hibisco orgânico com maçã e frutas do bosque, naturalmente sem cafeína, misturado na fábrica da Nordqvist em Nurmijärvi. Vinte sachês pesam 35 gramas, o presente mais leve desta loja.',
    specs: [
      '20 x 1,75 g, 35 g',
      'Misturado na fábrica da Nordqvist em Nurmijärvi, Finlândia',
      '95 °C por 2 a 4 minutos. Em água fria, de 5 a 10 minutos',
      'Certificado orgânico, vegano, sem glúten, naturalmente sem cafeína',
    ],
    specLabels: [undefined, undefined, 'Preparo', 'Dieta'],
  },
  'nordqvist-cranberry-toffee-tea': {
    name: 'Chá Nordqvist de cranberry e caramelo salgado, 20 sachês',
    description:
      'Cranberry ácido contra caramelo salgado sobre uma base de hibisco e rooibos, então é sem cafeína e ainda tem sabor à noite. A Nordqvist mistura chá na Finlândia desde 1883.',
    specs: [
      '20 x 1,75 g, 35 g',
      '95 °C por 2 a 5 minutos',
      'Vegano. Hibisco e rooibos têm certificação Rainforest Alliance',
    ],
    specLabels: [undefined, 'Preparo', 'Dieta e certificação'],
  },
  'kaapa-mushrooms-pakuri-powder': {
    name: 'Pó de extrato de chaga Kääpä Mushrooms 30 g',
    description:
      'Um pote de 30 gramas de pó de extrato de chaga da Kääpä Mushrooms, que colhe cogumelos funcionais em florestas nórdicas, pensado para dissolver em bebidas quentes. A Ruohonjuuri entrega apenas dentro do território aduaneiro e fiscal da União Europeia, e o rótulo lista interações com medicamentos que vale ler antes.',
    specs: [
      '30 g',
      '100 % chaga, orgânico. 100 mg de betaglucana por dose diária',
      'Finlândia',
      'Orgânico com a folha orgânica europeia. Sem glúten, sem lactose, sem laticínios, sem soja, sem açúcar, sem cafeína, sem aditivos, vegano, silvestre',
      'A chaga não deve ser usada junto com antibióticos, anticoagulantes, penicilina ou glicose intravenosa. Tome a dose indicada na embalagem e não a ultrapasse',
      '6430071310212',
    ],
    specLabels: [undefined, undefined, undefined, 'Dieta', 'Advertência', 'EAN'],
  },
  'arctic-warriors-spruce-sprout-powder': {
    name: 'Pó de brotos de abeto Arctic Warriors 40 g',
    description:
      'Brotos de abeto liofilizados, colhidos à mão em uma janela de duas semanas em florestas estatais orgânicas, e só a cada dois anos na mesma floresta. Cítrico e resina em uma colher, 382 mg de vitamina C por 100 g.',
    specs: [
      '40 g',
      'Brotos de abeto liofilizados',
      '382 mg por 100 g',
    ],
    specLabels: [undefined, undefined, 'Vitamina C'],
  },
  'arctic-warriors-nettle-powder': {
    name: 'Pó de urtiga Arctic Warriors 150 g',
    description:
      'Urtiga cultivada em fazendas orgânicas na Lapônia, liofilizada em um pó neutro o bastante para entrar em uma sopa ou no pão sem brigar com o resto do prato.',
    specs: [
      '150 g, bruto 0,162 kg',
      '4 x 16 x 23 cm',
      'Urtiga liofilizada',
      'Finlândia, cultivada em fazendas orgânicas na Lapônia',
      'De 1 a 5 colheres de chá por dia',
      'Energia 1484 kJ / 354 kcal, proteínas 23,6 g, carboidratos 56 g, gorduras 3,44 g, sal menos de 5 mg. Vitamina A 1900 µg',
    ],
    specLabels: [undefined, undefined, undefined, undefined, 'Dosagem', 'Informação nutricional por 100 g'],
  },
  'rj-arctic-warriors-angelica-elixir': {
    name: 'Elixir de raiz de angélica Arctic Warriors 100 ml',
    description:
      'Elixir de raiz de angélica, väinönputki em finlandês, da empresa finlandesa Arctic Warriors. A Ruohonjuuri o descreve como feito na Finlândia, vegano e sem glúten, e a dose indicada pelo fabricante é de uma colher de chá por dia.',
    specs: [
      '100 ml',
      'Elixir de raiz de angélica (Angelica archangelica)',
      'Finlândia, selo Avainlippu (Key Flag)',
      'Uma colher de chá por dia',
    ],
    specLabels: [undefined, undefined, undefined, 'Dose'],
  },
  'omega7-sea-buckthorn-olive-oil': {
    name: 'Omega7 SBA24 óleo de espinheiro-marítimo e azeite 150 ml',
    description:
      'Óleo da fruta e da semente do espinheiro-marítimo junto com azeite de oliva, desenvolvido e produzido na Finlândia. O produtor padroniza os níveis de vitamina A e E em vez de deixá-los por conta da colheita.',
    specs: [
      '150 ml',
      'Óleo da fruta e da semente do espinheiro-marítimo com azeite de oliva, níveis de vitamina A e E padronizados',
      'Desenvolvido e produzido na Finlândia',
      'Siga a dose da embalagem e não a ultrapasse. Um suplemento alimentar não substitui uma alimentação variada. Manter fora do alcance de crianças',
    ],
    specLabels: [undefined, undefined, undefined, 'Observação'],
  },
  'kaino-spruce-sprout-sparkling': {
    name: 'Bebida gaseificada de brotos de abeto KAINO Drinks 0,2 l',
    description:
      'Uma bebida gaseificada sem álcool feita com ingredientes orgânicos finlandeses, para que um brinde na cabana não precise envolver álcool. Sirva gelada, ou o aroma de abeto desaparece sob as bolhas.',
    specs: [
      '0,2 l',
      'Feita com 100 % ingredientes orgânicos finlandeses. Sem álcool',
      'Finlândia',
      'Energia 122,65 kJ / 29,3 kcal, gorduras menos de 0,1 g das quais saturadas menos de 0,1 g, carboidratos 6,9 g dos quais açúcares 6,9 g, proteínas menos de 0,1 g, sal menos de 0,1 g',
      'Vegana. Folha orgânica europeia',
    ],
    specLabels: [undefined, undefined, undefined, 'Informação nutricional por 100 ml', 'Dieta e certificação'],
  },
  'arabia-moomin-mug-snufkin': {
    name: 'Caneca Arabia Moomin, Snufkin',
    description:
      'A Arabia imprime os desenhos de Tove Jansson nestas canecas desde 1990, e os colecionadores acompanham por ano as que saem de linha. Snufkin é o que vai embora no outono e volta na primavera.',
    specs: ['0,3 l', 'Tove Jansson'],
    specLabels: [undefined, 'Ilustração'],
  },
  'arabia-moomin-mug-friendship': {
    name: 'Caneca Arabia Moomin, Friendship',
    description:
      'A caneca mostra Ninny, a criança invisível que tem medo do escuro e volta devagar a ficar visível quando alguém é gentil com ela. Uma escolha mais discreta do que os personagens conhecidos.',
    specs: ['0,3 l', 'Tove Jansson'],
    specLabels: [undefined, 'Ilustração'],
  },
  'arabia-moomin-figurine-moomintroll': {
    name: 'Miniatura Arabia Moomin, Moomin',
    description:
      'Uma figura de cerâmica feita à mão, desenhada por Tuulikki Pietilä nos anos 1990 e vendida na própria caixa. Pequena o bastante para voltar para casa no bolso de um casaco.',
    specs: ['Tuulikki Pietilä, anos 1990', 'Cerâmica feita à mão, vendida na própria caixa'],
    specLabels: ['Designer', 'Fabricação'],
  },
  'sk-fiskars-snorkmaiden-kids-scissors': {
    name: 'Tesoura infantil Fiskars Senhorita Snork 13 cm',
    description:
      'Tesoura infantil da linha Moomin da Fiskars, com 13 cm e pontas arredondadas. A Senhorita Snork fica dentro do próprio material do cabo, em vez de impressa na superfície. As lâminas de aço inoxidável são presas por um parafuso que pode ser reapertado, e a tesoura pode ir à lava-louças.',
    specs: [
      '13 cm',
      'Aço inoxidável, dureza HRC 57',
      'Pode ir à lava-louças',
      'Arredondadas, pensadas para crianças',
    ],
    specLabels: [undefined, undefined, undefined, 'Pontas das lâminas'],
  },
  'rento-tar-sauna-soap': {
    name: 'Sabonete de sauna de alcatrão Rento 150 g',
    description:
      'O alcatrão de pinho é um cheiro finlandês antes de ser um sabor finlandês, e o lugar dele é na sauna mais do que em qualquer outro. À base de óleo vegetal, pendurado em um cordão de juta para secar entre um uso e outro.',
    specs: ['150 g', 'Sabonete à base de óleo vegetal'],
  },
  'rento-birch-sauna-honey': {
    name: 'Mel de sauna de bétula Rento 150 ml',
    description:
      'Espalhe na pele limpa, deixe agir no calor brando e enxágue com água morna. O mel de sauna é a parte do ritual finlandês que os visitantes nunca pensam em levar para casa.',
    specs: ['150 ml'],
  },
  'rento-blueberry-sauna-honey': {
    name: 'Mel de sauna de mirtilo Rento 150 ml',
    description:
      'A versão esfoliante, com aroma de mirtilo. Mesmo uso da versão de bétula: na pele limpa, deixe o calor trabalhar e enxágue com água morna.',
    specs: ['150 ml'],
  },
  'rento-sauna-pillow': {
    name: 'Almofada de sauna Rento Pino 50 x 22 cm',
    description:
      'Uma almofada tecida em jacquard para a cabeça e a nuca no banco da sauna. Ela mantém o formato, e é justamente essa a diferença entre uma almofada de sauna e uma toalha dobrada.',
    specs: ['50 x 22 cm', 'Preto'],
  },
  'rento-linen-back-scrubber': {
    name: 'Esfregão de costas em atoalhado de linho Rento 14 x 70 cm',
    description:
      'Atoalhado de linho, comprido o bastante para alcançar as próprias costas. A pele amolece primeiro no calor e é lavada depois, e essa é a ordem que os finlandeses seguem sem pensar.',
    specs: ['14 x 70 cm', 'Atoalhado de linho'],
  },
  'rento-linen-wash-mitt': {
    name: 'Luva de banho em atoalhado de linho Rento 14 x 24 cm',
    description:
      'O mesmo atoalhado de linho do esfregão de costas, em uma luva com a palma dupla. O item mais barato desta seção e o que as pessoas realmente usam toda semana.',
    specs: ['14 x 24 cm', 'Atoalhado de linho, palma dupla'],
  },
  'emendo-sauna-scents': {
    name: 'Aromas de sauna Emendo: salmiakki, resina de pinho, sisu, 3 x 10 ml',
    description:
      'Três aromas em um suporte de madeira, e um deles é o salmiakki. Poucas coisas são mais finlandesas que salmiakki e sauna, e este conjunto coloca os dois na mesma concha.',
    specs: ['3 x 10 ml em um suporte de madeira', 'Salmiakki, resina de pinho, sisu'],
    specLabels: [undefined, 'Aromas'],
  },
  'aurora-mini-kuksa': {
    name: 'Mini kuksa com alça de couro, 4 cm',
    description:
      'Um kuksa de 4 cm pensado para uma dose e não para café, com uma alça de couro para o cinto. O jeito menor e mais barato de ter esse formato.',
    specs: ['Diâmetro 4 cm'],
  },
  'pahkataide-kuksa-bear': {
    name: 'Kuksa Pahkataide de bétula flamejada com urso em osso',
    description:
      'Uma kuksa de bétula flamejada, com uma incrustação de osso no cabo que traz um urso. A Pahkataide trata suas canecas com óleo de papoula, que protege a madeira. Ela nunca é lavada com detergente: basta enxaguar, e o café de todo dia forma na superfície uma película que a protege ainda mais.',
    specs: [
      'Bétula flamejada, incrustação de osso no cabo',
      'Enxaguar com água, sem detergente',
      'Feita na Finlândia',
    ],
    specLabels: [undefined, undefined, 'Origem'],
  },
  'pahkataide-curly-birch-kuksa': {
    name: 'Kuksa Pahkataide de bétula flamejada',
    description:
      'Uma kuksa simples de bétula flamejada, com a mesma madeira e o mesmo acabamento de óleo de papoula das canecas com incrustação da Pahkataide, sem decoração. Os veios deixam cada peça diferente, e ela comporta cerca de 1,5 dl.',
    specs: [
      'Bétula flamejada',
      'Cerca de 1,5 dl, cada peça é única',
      'Enxaguar com água, sem detergente',
      'Feita na Finlândia',
    ],
    specLabels: [undefined, undefined, undefined, 'Origem'],
  },
  'koivumaa-kuksa-reindeer-bone': {
    name: 'Kuksa E. Koivumaa de nó de bétula com osso de rena',
    description:
      'Uma kuksa entalhada de forma tradicional em um nó de bétula, com dois furos para os dedos no cabo e um enfeite de osso de rena. O nó não queima os lábios, e por isso ela é a caneca clássica para café quente perto do fogo. Deve ser preparada com café preto; depois, basta enxaguar.',
    specs: [
      'Nó de bétula, enfeite de osso de rena no cabo',
      'Cerca de 1,5 dl, dois furos no cabo',
      'Enxaguar com água, sem detergente nem lava-louças',
    ],
  },
  'koivumaa-burl-kuksa': {
    name: 'Kuksa E. Koivumaa de nó de bétula, um furo',
    description:
      'A versão simples da kuksa de nó do mesmo artesão: nó de bétula entalhado de forma tradicional, um furo para os dedos no cabo, cerca de 1,5 dl. Deve ser preparada com café preto, cujo óleo fecha os poros abertos da madeira, e nunca vai à lava-louças.',
    specs: [
      'Nó de bétula',
      'Cerca de 1,5 dl, um furo no cabo',
      'Enxaguar com água, sem detergente nem lava-louças',
    ],
  },
  'fazer-super-salmiakki': {
    name: 'Pastilhas Fazer Super Salmiakki 80 g',
    description:
      'O mais duro dos clássicos do salmiakki, vendido na mesma caixa em forma de lata desde os anos 1970. Dê uma a um visitante e você saberá em dez segundos a que grupo ele pertence.',
    specs: ['80 g'],
  },
  'fazer-pantteri-salmiakki': {
    name: 'Balas de salmiakki Fazer Pantteri 210 g',
    description:
      'Salmiakki macio de mentol, feito há mais de cinquenta anos. Mais suave que as pastilhas, então este é o pacote para quem nunca provou salmiakki.',
    specs: ['210 g'],
  },
  'halva-salmiakkiruutu': {
    name: 'Halva Salmiakkiruutu 170 g',
    description:
      'A Halva faz este salmiakki em quadradinhos desde 1960 em Pitäjänmäki, em Helsinque. Mais mastigável que as versões da Fazer e o que os finlandeses defendem como o original.',
    specs: ['170 g', 'Fabricado em Pitäjänmäki, Helsinque, desde 1960'],
  },
  'sisu-xylitol-salmiakki': {
    name: 'Pastilhas de salmiakki Sisu Xylitol 36 g',
    description:
      'Salmiakki adoçado com xilitol e com o selo da Associação Odontológica Finlandesa. A latinha cabe no bolso de um casaco, e é por isso que elas acabam em todo carro finlandês.',
    specs: ['36 g', 'Xilitol. Leva o selo da Associação Odontológica Finlandesa'],
    specLabels: [undefined, 'Adoçante'],
  },
  'sk-sisu-kide-menthol-salmiakki': {
    name: 'Pastilhas de salmiakki com mentol Sisu Kide 80 g',
    description:
      'Pastilhas Sisu cobertas de açúcar, com o sabor forte de salmiakki e alcaçuz e um toque refrescante de mentol. Salmiakki é o alcaçuz salgado temperado com cloreto de amônio, um dos doces preferidos dos finlandeses. Kide é a palavra finlandesa para cristal, como em lumikide, cristal de neve.',
    specs: [
      '80 g',
      'Energia 1269 kJ / 302 kcal, gorduras 0 g das quais saturadas 0 g, carboidratos 60 g dos quais açúcares 53 g, proteínas 1,1 g, sal 0,4 g',
      'Cloetta Suomi Oy, PL 406, 20101 Turku',
    ],
    specLabels: [undefined, 'Informação nutricional por 100 g', 'Comercializado por'],
  },
  'sk-karl-fazer-hazelnut-crunch-bar': {
    name: 'Karl Fazer chocolate ao leite com avelã picada 180 g',
    description:
      'Chocolate ao leite Fazer Blue, feito desde 1922, com avelãs picadas pela barra inteira. O chocolate ao leite tem pelo menos 30 por cento de cacau, e a Fazer compra o cacau dentro do programa Fazer Cocoa Vision.',
    specs: [
      '180 g',
      'Energia 2387 kJ / 566 kcal, gorduras 38 g das quais saturadas 19 g, carboidratos 46 g dos quais açúcares 45 g, proteínas 10 g, sal 0,28 g',
    ],
    specLabels: [undefined, 'Informação nutricional por 100 g'],
  },
  'sk-karl-fazer-milk-chocolate-bar': {
    name: 'Karl Fazer chocolate ao leite 180 g, Fazer Blue',
    description:
      'A barra que os finlandeses chamam de Fazerin Sininen, o Fazer Blue: chocolate ao leite feito com leite de verdade desde 1922, na embalagem azul com a assinatura dourada de Karl Fazer. A Fazer compra o cacau dentro do programa Fazer Cocoa Vision.',
    specs: [
      '180 g',
      'Energia 2260 kJ / 550 kcal, gorduras 33 g das quais saturadas 21 g, carboidratos 49 g dos quais açúcares 48 g, proteínas 11 g, sal 0,35 g',
    ],
    specLabels: [undefined, 'Informação nutricional por 100 g'],
  },
  'fazer-fazerina': {
    name: 'Barra de trufa de laranja Fazer Fazerina 99 g',
    description:
      'Trufa de laranja dentro de chocolate ao leite, feita desde 1953. Mais fina que a barra azul e a que sobrevive a uma mochila sem derreter em um bloco.',
    specs: ['99 g'],
  },
  'fazer-jaffa-orange': {
    name: 'Bolinhos de laranja Fazer Jaffa 300 g',
    description:
      'Base de pão de ló, geleia de laranja e chocolate amargo por cima. Não é biscoito nem bolo, e é exatamente essa a discussão que os finlandeses repetem toda vez.',
    specs: ['300 g'],
  },
  'north-outdoor-arctic-250-balaclava': {
    name: 'Balaclava de merino North Outdoor Arctic 250',
    description:
      'O tricô mais quente que a North Outdoor faz, modelado para ficar sob um capacete. Em uma moto de neve ou em um trenó de renas o frio entra primeiro pelo pescoço e pelas bochechas, e é essa abertura que esta camada fecha.',
    specs: [
      'Tricô de lã merino, gramatura Arctic 250',
      'Tamanho único',
      'Preto',
      'North Outdoor, Oulu, Finlândia',
    ],
  },
  'north-outdoor-kevo-gloves': {
    name: 'Luvas de merino North Outdoor Kevo',
    description:
      'Tricotadas com merino livre de mulesing na própria malharia da North Outdoor em Oulu. Finas o bastante para ficar sob uma mitene nos dias mais frios e para não tirar quando você faz uma foto.',
    specs: ['100 % lã merino, livre de mulesing', 'M, L, XL', 'Azul índigo', 'Tricotadas em Oulu, Finlândia'],
  },
  'north-outdoor-heavyweight-gaiter': {
    name: 'Gola de merino North Outdoor Heavyweight',
    description:
      'Fleece de merino, grosso o bastante para puxar por cima do nariz enquanto você espera as luzes aparecerem. A lã continua isolando quando a respiração condensa nela, que é justamente o problema de ficar parado no frio.',
    specs: ['Fleece de merino', 'Tamanho único', 'Preto', 'North Outdoor, Oulu, Finlândia'],
  },
  'north-outdoor-sointu-cardigan': {
    name: 'Cardigã de merino North Outdoor Sointu',
    description:
      'Um cardigã de merino de corte reto que se lê como roupa de casa mas funciona como camada intermediária. A única peça deste conjunto que você usaria no jantar depois do safári.',
    specs: ['100 % lã merino', 'XS–2XL', 'Latte', 'North Outdoor, Oulu, Finlândia'],
  },
  'north-outdoor-arctic-260-zip-neck': {
    name: 'Blusa com zíper de merino North Outdoor Arctic 260',
    description:
      'Uma blusa de gola alta com zíper em 100 por cento merino, grossa o bastante para usar sozinha em ambientes internos e para servir de camada intermediária lá fora. O zíper é o ponto: você o abre na caminhada e o fecha quando para.',
    specs: [
      '100 % lã merino',
      'S–3XL',
      'Cinza granito e preto',
      'North Outdoor, Oulu, Finlândia',
      'Gola alta protetora, zíper coberto, barra traseira alongada',
    ],
    specLabels: [undefined, undefined, undefined, undefined, 'Detalhes'],
  },
  'halti-hossa-baselayer-men': {
    name: 'Conjunto de segunda pele de merino Halti Hossa II, masculino',
    description:
      'Camiseta e ceroula na mesma caixa, merino de 190 g a 20,5 mícrons. A camada mais próxima da pele decide se o resto da roupa funciona, e é justamente a que a maioria dos visitantes não traz.',
    specs: [
      '100 % lã merino, 190 g/m², 20,5 mícrons, canelado 1x1',
      'Camiseta de manga longa e ceroula',
      'Lavar do avesso',
    ],
    specLabels: [undefined, 'Conteúdo do conjunto', undefined],
  },
  'halti-hossa-baselayer-women': {
    name: 'Conjunto de segunda pele de merino Halti Hossa II, feminino',
    description:
      'O mesmo conjunto de merino de 190 g com modelagem feminina. A lã segura o calor quando você transpira na caminhada e depois fica parada olhando, que é como realmente é um dia na Lapônia.',
    specs: [
      '100 % lã merino, 190 g/m², 20,5 mícrons, canelado 1x1',
      'Camiseta de manga longa e ceroula',
      'Lavar do avesso',
    ],
    specLabels: [undefined, 'Conteúdo do conjunto', undefined],
  },
  'halti-heatgrid-midlayer': {
    name: 'Jaqueta de camada intermediária Halti HeatGrid, feminina',
    description:
      'Uma camada intermediária Halti leve e técnica, em malha waffle macia que respira e afasta a umidade da pele. Tem zíper frontal inteiro, gola alta, bolsos com zíper e punhos e barra com elástico.',
    specs: [
      'Malha waffle no avesso 95 % poliéster reciclado / 5 % elastano; malha jersey 92 % poliéster reciclado / 8 % elastano',
      'Lavar do avesso com cores parecidas, fechar os zíperes antes da lavagem',
    ],
  },
  'halti-taival-dx-jacket': {
    name: 'Jaqueta shell Halti Taival DX 3L, masculina',
    description:
      'Uma shell de três camadas com 20 000 mm de impermeabilidade e 30 000 g de respirabilidade. Esses dois números importam em direções diferentes: o primeiro mantém a neve derretida do lado de fora, o segundo deixa o suor de uma subida sair em vez de congelar por dentro.',
    specs: [
      'Shell de malha DrymaxX Nano, 3 camadas. 100 % poliéster reciclado',
      '20 000 mm',
      '30 000 g/m²/24 h',
    ],
    specLabels: [undefined, 'Impermeabilidade', 'Respirabilidade'],
  },
  'halti-sykli-ski-gloves': {
    name: 'Luvas de esqui Halti Sykli',
    description:
      'Luva impermeável com 120 g de isolamento, palma de couro e punho snowlock que impede a neve de se acumular no pulso quando você cai. Feita para esqui com teleféricos em Levi ou Ylläs e não para caminhar pela cidade.',
    specs: [
      'DrymaxX, estica em 4 direções, impermeável e corta-vento. Palma de couro',
      '120 g Microtherm Dynamic',
      '15 000 mm / 15 000 g/m²/24 h',
    ],
    specLabels: [undefined, 'Isolamento', 'Impermeabilidade e respirabilidade'],
  },
  'halti-merino-socks-2pack': {
    name: 'Meias de lã merino Halti, pacote com 2',
    description:
      'Dois pares, porque o par que você usou hoje não estará seco amanhã de manhã. Mescla de merino em vez de lã pura, que aguenta melhor lavagens repetidas na máquina.',
    specs: [
      '40 % lã merino, 40 % acrílico, 19 % poliamida, 1 % elastano',
      '2 pares',
      'Fabricadas na Europa',
    ],
    specLabels: [undefined, 'Tamanho do pacote', undefined],
  },
  'husky-farm-safari-rovaniemi': {
    name: 'Visita a uma fazenda de huskies e safári para dois, Rovaniemi',
    description:
      'Um cartão-presente para uma visita guiada a uma fazenda de huskies de verdade perto de Rovaniemi, seguida de um passeio de trenó puxado pelos cães pela floresta de inverno. Comprado agora, entregue por e-mail, e quem recebe escolhe a data.',
    specs: [
      'Visita guiada a uma fazenda de huskies e safári de trenó para dois. O guia pode buscar em um raio de 10 km de Rovaniemi',
      'Cerca de 3,5 h',
      '2 pessoas',
      'Rovaniemi. O local exato é confirmado na reserva',
      'Meses de inverno, de novembro a abril',
      'Inglês',
      'Válido por 3 anos',
    ],
    specLabels: [undefined, 'Duração', 'Participantes', 'Local', 'Temporada', 'Idioma do guia', 'Cartão-presente'],
  },
  'reindeer-safari-rovaniemi': {
    name: 'Safári de renas para dois, Rovaniemi',
    description:
      'Um safári de renas no fim da tarde em uma fazenda de verdade perto de Rovaniemi: um percurso de 2,5 km atrás das renas, uma visita à fazenda e um pequeno lanche. Em noites limpas a aurora boreal pode aparecer, mas ninguém pode prometer.',
    specs: [
      'Entrada em uma fazenda de renas e percurso de 2,5 km em trenó puxado por renas para dois, com um pequeno lanche. Busca em um raio de 10 km de Rovaniemi',
      'De 2,5 a 3 horas',
      '2 pessoas',
      'Rovaniemi. O local exato é confirmado na reserva',
      'Meses de inverno, de dezembro a março. O safári sai no início da noite',
      'Inglês',
      'Válido por 3 anos',
    ],
    specLabels: [undefined, 'Duração', 'Participantes', 'Local', 'Temporada', 'Idioma do guia', 'Cartão-presente'],
  },
  'aurora-tour-kilpisjarvi': {
    name: 'Tour de aurora boreal de snowmobile para dois, Kilpisjärvi',
    description:
      'Kilpisjärvi é conhecida pelo céu noturno excepcionalmente limpo. Um trajeto curto de snowmobile leva vocês dois a um ponto onde observar a aurora em total paz, com bebidas quentes contra o frio. À noite, das 20h às 23h, sujeito às condições do tempo.',
    specs: [
      'Tour guiado de aurora boreal para dois, cerca de 15 km de snowmobile, bebidas quentes incluídas',
      '3 horas, das 20.00 às 23.00',
      '2 pessoas',
      'Kilpisjärvi',
      '18 anos para pilotar, 8 anos no trenó',
      'Válido por 3 anos',
    ],
    specLabels: [undefined, 'Duração', 'Participantes', 'Local', 'Idade mínima', 'Cartão-presente'],
  },
  'glass-igloo-night-levi': {
    name: 'Noite em iglu de vidro para dois, Levi',
    description:
      'Uma noite a dois em um iglu de vidro aquecido no alto do monte Levi. O vidro aquecido eletricamente fica sempre limpo enquanto vocês procuram a aurora de uma cama de casal motorizada. Drink de boas-vindas, roupões e café da manhã incluídos, com copa, chuveiro e banheiro próprios.',
    specs: [
      'Uma noite para dois em iglu de vidro classe Superior, drink de boas-vindas, roupões e pantufas, café da manhã. Transporte não incluído',
      '1 noite, check-out às 11.00',
      '2 pessoas',
      'Levi, no alto do monte',
      '23 m², vidro aquecido antiembaçante, copa, chuveiro e banheiro, cama de casal motorizada',
      'Válido para estadias de 27.08-10.11 e 01.04-12.04',
    ],
    specLabels: [undefined, 'Duração', 'Participantes', 'Local', 'Iglu', 'Cartão-presente'],
  },
  'gold-panning-day-inari': {
    name: 'Dia de garimpo de ouro para quatro, Inari',
    description:
      'Um dia em um garimpo de ouro em atividade em Inari para um grupo de quatro: primeiro a história, depois a bateia à mão e uma olhada na extração com máquinas. Refeições e transporte do centro de Saariselkä incluídos, e o ouro encontrado vai para casa com o grupo.',
    specs: [
      'Um dia de garimpo de 5 horas em uma concessão ativa para quatro, com orientação de bateia à mão e demonstração da extração com máquinas. Refeições do dia, equipamento e transporte do centro de Saariselkä até o garimpo e de volta incluídos',
      '5 horas',
      '4 pessoas',
      'Inari',
      'Temporadas de primavera e verão',
      'Válido por 3 anos',
    ],
    specLabels: [undefined, 'Duração', 'Participantes', 'Local', 'Temporada', 'Cartão-presente'],
  },
  'korouoma-waterfalls-rovaniemi': {
    name: 'Cachoeiras congeladas de Korouoma para dois, Rovaniemi',
    description:
      'No inverno, os riachos que descem pelas paredes do cânion de Korouoma congelam em quedas de gelo azul. Este passeio guiado de um dia sai de Rovaniemi rumo ao cânion, em Posio, a cerca de 110 km. A caminhada é fácil, com raquetes de neve quando a neve pede, e um almoço leve é servido no caminho.',
    specs: [
      'Passeio guiado às cachoeiras congeladas de Korouoma para dois, com transporte, almoço leve e lanche. Busca em um raio de 10 km do centro de Rovaniemi',
      'Cerca de 7 horas com o transporte',
      '2 pessoas',
      'Cânion de Korouoma, Posio. Saída de Rovaniemi',
      'Meses de inverno, de novembro a abril',
      'Inglês',
      'Válido por 3 anos',
    ],
    specLabels: [undefined, 'Duração', 'Participantes', 'Local', 'Temporada', 'Idioma do guia', 'Cartão-presente'],
  },
  'amethyst-mine-snowshoe-luosto': {
    name: 'Raquetes de neve até a mina de ametista de Luosto para dois',
    description:
      'Um dia guiado saindo de Rovaniemi até a mina de ametista no alto do Lampivaara, no Parque Nacional de Pyhä-Luosto. Primeiro se atravessa o parque com raquetes de neve, depois um trenzinho de neve sobe até a mina. Na mina, cada um pode cavar por conta própria, e a ametista que você encontrar é sua.',
    specs: [
      'Caminhada guiada com raquetes de neve e visita à mina de ametista para dois, com transporte, lanche na parada e todo o equipamento. Dá para pegar emprestadas roupas quentes e botas',
      'Cerca de 7 horas',
      '2 pessoas',
      'Lampivaara, Luosto. Saída de Rovaniemi',
      'Meses de inverno, de dezembro a abril',
      'Inglês',
      'Válido por 3 anos',
    ],
    specLabels: [undefined, 'Duração', 'Participantes', 'Local', 'Temporada', 'Idioma do guia', 'Cartão-presente'],
  },
  'midnight-sun-canoe-rovaniemi': {
    name: 'Canoa sob o sol da meia-noite para dois, Rovaniemi',
    description:
      'Uma remada guiada no fim do dia perto de Rovaniemi, na luz do sol da meia-noite, que termina com um lanche ao redor de uma fogueira. O guia ensina o básico antes da saída, então não é preciso experiência. Os passeios acontecem no verão, de junho a agosto.',
    specs: [
      'Passeio guiado de canoa para dois com equipamento, orientação de remada e segurança, lanche junto à fogueira e transporte em um raio de 10 km de Rovaniemi',
      'Cerca de 3 horas',
      '2 pessoas',
      'Rovaniemi. O local exato é confirmado na reserva',
      'Meses de verão, de junho a agosto',
      'Inglês',
      'Válido por 3 anos',
    ],
    specLabels: [undefined, 'Duração', 'Participantes', 'Local', 'Temporada', 'Idioma do guia', 'Cartão-presente'],
  },
  'halti-snowmobile-kilpisjarvi': {
    name: 'De snowmobile até o topo do Halti para dois, Kilpisjärvi',
    description:
      'O Halti é o ponto mais alto da Finlândia, bem na fronteira com a Noruega. Este passeio guiado de snowmobile saindo de Kilpisjärvi atravessa a região selvagem de Käsivarsi até o marco de fronteira 303B, cerca de 110 km no total, e no topo dá para assinar o livro de visitas do Halti. O passeio vai das 10h às 16h, e é exigida experiência prévia pilotando snowmobile.',
    specs: [
      'Passeio guiado de snowmobile de cerca de 110 km para dois, roupa de snowmobile (macacão, botas, capacete), suco quente e um doce, licença de trilha, IVA e seguros',
      'Cerca de 6 horas',
      '2 pessoas',
      'Kilpisjärvi',
      'De 1º de março a 10 de maio, se o tempo permitir',
      '18 anos para pilotar, 8 anos no trenó. Experiência prévia exigida',
      'Válido por 3 anos',
    ],
    specLabels: [undefined, 'Duração', 'Participantes', 'Local', 'Temporada', 'Idade mínima', 'Cartão-presente'],
  },
  'fell-ice-fishing-kilpisjarvi': {
    name: 'Pesca no gelo nas montanhas para dois, Kilpisjärvi',
    description:
      'Um guia leva vocês de snowmobile às montanhas perto de Kilpisjärvi, cerca de 15 km no total, onde se pesca por um buraco no gelo sentados em uma pele de rena. Salvelino ou truta podem morder a isca, e o equipamento de pesca está incluído. O passeio vai das 11h15 às 14h15.',
    specs: [
      'Passeio guiado de cerca de 15 km para dois, roupa de snowmobile (macacão, botas, capacete), equipamento de pesca, suco quente e um doce, IVA e seguros',
      'Cerca de 3 horas',
      '2 pessoas',
      'Kilpisjärvi',
      'De 20 de novembro a 10 de maio, conforme o tempo',
      '18 anos para pilotar, 8 anos no trenó',
      'Válido por 3 anos',
    ],
    specLabels: [undefined, 'Duração', 'Participantes', 'Local', 'Temporada', 'Idade mínima', 'Cartão-presente'],
  },
  'wilderness-cabin-ivalo': {
    name: 'Duas noites com pensão completa em cabana para dois, Ivalo',
    description:
      'Duas noites para dois em uma cabana à beira do rio Ivalojoki, ao lado da região selvagem de Hammastunturi, com sauna própria à beira d’água. Todas as refeições, do jantar no dia da chegada ao almoço no dia da partida, estão incluídas e são preparadas com produtos da Lapônia como rena, peixe e frutas silvestres. Também estão incluídos o traslado de Ivalo e a volta. De segunda a sexta, de meados de junho ao fim de outubro.',
    specs: [
      '2 noites para dois em uma cabana na natureza, uso livre de uma sauna separada à beira d’água, pensão completa com café da tarde junto à fogueira e traslado do centro ou do aeroporto de Ivalo e volta',
      '2 noites',
      '2 pessoas',
      'À beira do rio Ivalojoki. O local exato é confirmado na reserva',
      'De segunda a sexta, de 15 de junho a 30 de outubro',
      'Finlandês e inglês',
      'Válido por 3 anos',
    ],
    specLabels: [undefined, 'Duração', 'Participantes', 'Local', 'Temporada', 'Idioma', 'Cartão-presente'],
  },
  'katka-snowmobile-levi': {
    name: 'Safári de snowmobile pela região selvagem de Kätkä, Levi',
    description:
      'Um safári de snowmobile de cerca de 30 km saindo de Levi rumo à região selvagem do Kätkätunturi. A parada é no Hanhipirtti, um café no meio da natureza instalado em uma cabana antiga cheia de objetos retrô, antes da volta a Levi. Não é preciso experiência com snowmobile, e o cartão-presente vale para uma pessoa a partir de 13 anos.',
    specs: [
      'Safári guiado de snowmobile de cerca de 30 km para uma pessoa, com parada no café Hanhipirtti. Roupas de inverno incluídas',
      'Cerca de 2 a 3 horas',
      '1 pessoa a partir de 13 anos',
      'Levi. Saída da Leviraitti 13, Sirkka',
      'Inverno, de dezembro a março',
      'Inglês e finlandês',
      'Válido por 3 anos',
    ],
    specLabels: [undefined, 'Duração', 'Participantes', 'Local', 'Temporada', 'Idioma', 'Cartão-presente'],
  },
  'foodin-six-mushroom-blend': {
    name: 'Foodin mistura de seis cogumelos 40 g',
    description:
      'Chaga, reishi, juba de leão, cordyceps, shiitake e maitake em um só pote, moídos para café ou vitaminas. Um pote cobre a prateleira inteira de cogumelos funcionais.',
    specs: ['40 g', 'Chaga, reishi, juba de leão, cordyceps, shiitake, maitake'],
  },
  'foodin-chaga-tincture': {
    name: 'Foodin tintura de chaga 50 ml',
    description:
      'Chaga finlandês em gotas em vez de pó: um frasco de 50 ml que dispensa infusão. O formato de viagem de toda a ideia do chaga.',
    specs: ['50 ml', 'Chaga finlandês'],
  },
  'kaavi-chaga-chunks': {
    name: 'Kaavi Porcini pedaços de chaga 100 g',
    description:
      'Pedaços grossos de chaga de bétula finlandesa para infusão lenta, como se bebia aqui muito antes da palavra superalimento. Um saco rende muitos bules.',
    specs: ['100 g', 'Ferver em fogo brando como um chá de infusão longa'],
    specLabels: [undefined, 'Uso'],
  },
  'rj-puhdistamo-chaga-extract': {
    name: 'Puhdistamo extrato de chaga 50 ml',
    description:
      'Extrato duplo de chaga silvestre, colhida à mão pelos coletores treinados da Puhdistamo, principalmente na Lapônia finlandesa. A extração usa água e etanol, e o extrato é concentrado seis vezes. A dose indicada pelo fabricante é de 15 gotas duas vezes ao dia, o que faz o frasco render cerca de 65 usos, e o rótulo avisa que a chaga não pode ser usada junto com antibióticos ou anticoagulantes.',
    specs: [
      '50 ml',
      'Chaga silvestre (Inonotus obliquus), colhida à mão principalmente na Lapônia finlandesa',
      'Extração dupla com água e etanol, concentrado 6 vezes',
      '15 gotas duas vezes ao dia, cerca de 65 usos por frasco',
      'Não usar junto com antibióticos, anticoagulantes, penicilina ou glicose intravenosa. Não recomendado para pessoas alérgicas a cogumelos',
    ],
    specLabels: [undefined, undefined, 'Extração', 'Dose', 'Advertência'],
  },
  'rj-puhdistamo-conifer-drink': {
    name: 'Puhdistamo bebida de extrato de coníferas 1 l',
    description:
      'Uma bebida de casca e entrecasca de pinheiro jovem orgânico, água subterrânea e sal marinho não refinado, feita com base numa antiga receita popular finlandesa. O pinheiro é colhido nas florestas da Ostrobótnia, no oeste da Finlândia, longe da indústria. A bebida não tem aditivos, conservantes nem corantes. Vem numa garrafa de vidro de um litro e dura de 7 a 10 dias depois de aberta.',
    specs: [
      '1 l, garrafa de vidro',
      'Casca e entrecasca de pinheiro jovem orgânico, água subterrânea, sal marinho não refinado',
      'Pinheiro colhido nas florestas da Ostrobótnia, Finlândia',
      'Sem aditivos, conservantes nem corantes',
      'Dura de 7 a 10 dias depois de aberta',
    ],
    specLabels: [undefined, undefined, undefined, 'Aditivos', undefined],
  },
  'nb-little-my-beanie': {
    name: 'Gorro de tricô grosso da Pequena My',
    description:
      'Gorro grosso de tricô com a Little My na dobra, em uma mistura de lã que mantém o formato depois de uma semana sendo colocado e tirado. Um tamanho adulto, e a única personagem Moomin que aprovaria o tempo na Lapônia.',
    specs: [
      'Acrílico, náilon e lã',
      'Adulto, tamanho único',
      'Produto Moomin oficial',
    ],
    specLabels: [undefined, undefined, 'Licença'],
  },
  'nb-moomintroll-mittens': {
    name: 'Luvas Moomintroll',
    description:
      'Luvas de tricô forradas com fleece macio, 24 centímetros de altura para o punho passar da manga do casaco. Tamanho adulto, e baratas o suficiente para sobreviver a perder uma no trenó puxado por huskies.',
    specs: [
      '100 % acrílico, forro de fleece',
      'Adulto, altura 24 cm, largura acima do polegar 9,5 cm',
      'Produto Moomin oficial',
    ],
    specLabels: [undefined, undefined, 'Licença'],
  },
  'nb-moomintroll-love-socks': {
    name: 'Meias retrô Moomintroll Love',
    description:
      'Meias caneladas azul-claro com o Moomintroll bordado dentro de um coração rosa na canela, bordado e não estampado, então resiste à lavagem. Um tamanho cobre do EU 36 ao 42.',
    specs: [
      '67 % algodão, 25 % poliéster, 4 % elastodieno, 3 % náilon, 1 % elastano',
      'Tamanho único, EU 36-42',
      'Motivo bordado',
    ],
    specLabels: [undefined, undefined, 'Detalhe'],
  },
  'nb-moomin-classics-tee': {
    name: 'Camiseta pesada Moomin Classics',
    description:
      'Uma camiseta de algodão de 260 gramas na cor lavanda, caimento quadrado, com um pequeno Moomintroll bordado no peito em vez de uma estampa grande. Pesada o bastante para cair reta em vez de marcar o corpo.',
    specs: [
      '100 % algodão, 260 g/m2',
      'Unissex, caimento quadrado, do XS ao XXL',
      'Caimento quadrado, a loja recomenda pedir um tamanho abaixo',
    ],
    specLabels: [undefined, undefined, 'Observação de tamanho'],
  },
  'nb-pippi-tee': {
    name: 'Camiseta da Píppi Meialonga',
    description:
      'Píppi impressa na Finlândia em uma camiseta de algodão de 240 gramas, caimento reto unissex com barra mais longa que a média. Em algumas casas, Astrid Lindgren viaja mais longe que os Moomin.',
    specs: [
      '100 % algodão, 240 g/m2',
      'Unissex, caimento reto, do M ao XXL',
      'Impressa na Finlândia',
    ],
  },
  'nb-moomintroll-hoodie': {
    name: 'Moletom com capuz Moomintroll',
    description:
      'Um moletom com capuz de 300 gramas em algodão e poliéster, impresso na Finlândia, caimento reto unissex. Exatamente a camada em que se vive numa noite de cabana, depois que a sauna esfria.',
    specs: [
      '65 % algodão, 35 % poliéster, 300 g/m2',
      'Unissex, caimento reto, do XS ao XXL',
      'Impresso na Finlândia',
    ],
  },
  'nb-kunnas-kalevala-tote': {
    name: 'Ecobag Mauri Kunnas O Kalevala dos cães',
    description:
      'Uma ecobag de algodão estampada com ilustrações de Mauri Kunnas de O Kalevala dos cães, sua versão canina da epopeia nacional finlandesa. O item mais barato desta loja que mesmo assim explica um país inteiro.',
    specs: [
      '100 % algodão',
      '38 x 42 cm',
      'Produto Mauri Kunnas oficial',
    ],
    specLabels: [undefined, undefined, 'Licença'],
  },
  'sk-marimekko-unikko-crossbody': {
    name: 'Bolsa transversal Marimekko Neat Crossbody Unikko',
    description:
      'A papoula Unikko em uma bolsa transversal do tamanho certo para celular, carteira e um par de luvas. Unikko foi desenhada em 1964, depois que Armi Ratia proibiu estampas florais, e sobreviveu à proibição por sessenta anos.',
    specs: [
      'Neat Crossbody, tamanho M',
      'Unikko, azul e azul-escuro',
    ],
    specLabels: ['Modelo', 'Estampa'],
  },
  'sk-moomin-duvet-set': {
    name: 'Jogo de capa de edredom Moomin 150 x 210 cm, Sydänkäpyset',
    description:
      'Jogo de cama de algodão com certificação GOTS, com o Moomintroll e a Senhorita Snork. O nome finlandês da estampa, Sydänkäpyset, descreve exatamente a relação que o desenho mostra.',
    specs: [
      'Capa de edredom 150 x 210 cm',
      'GOTS, o Global Organic Textile Standard',
    ],
    specLabels: [undefined, 'Certificação'],
  },
  'sk-novita-wonder-wool': {
    name: 'Fio Novita Wonder Wool DK 50 g',
    description:
      'Fio de lã pura na espessura DK da Novita, a fiação que abastece as tricoteiras finlandesas desde 1928. Um novelo de 50 gramas tem 112 metros, e a agulha recomendada é de 4 mm.',
    specs: [
      '100 % lã',
      'Novelo de 50 g, 112 m',
      '4 mm',
    ],
    specLabels: [undefined, undefined, 'Agulha recomendada'],
  },
  'sk-aromageddon-sauna-scent': {
    name: 'Aroma para sauna Aromageddon Hankihorppy 15 ml',
    description:
      'Menta e cacau como aroma de sauna, o que soa errado até você atravessar um inverno finlandês inteiro. De duas a quatro gotas em uma concha de água, nunca sobre as pedras.',
    specs: [
      '15 ml',
      'De 2 a 4 gotas em uma concha de água',
    ],
    specLabels: [undefined, 'Uso'],
  },
  'sk-muurla-moomin-bottle': {
    name: 'Garrafa de vidro Moomin Muurla 1 l, Maçãs',
    description:
      'Uma garrafa de vidro sodo-cálcico com tampa de pressão, para água ou suco na mesa em vez da caixinha. Pode ir à máquina de lavar louça, um litro, e a estampa Maçãs é a de verão.',
    specs: [
      '1 l',
      'Vidro sodo-cálcico, tampa de pressão',
      'Pode ir à máquina de lavar louça',
    ],
    specLabels: [undefined, undefined, 'Cuidados'],
  },
  'nb-kunnas-kalevala-beanie': {
    name: 'Gorro O Kalevala dos cães',
    description:
      'Mauri Kunnas transformou o Kalevala em uma epopeia canina em 1992, e o gorro traz esse desenho. Poliéster reciclado, um tamanho adulto, e leve o bastante para ir para o bolso do casaco assim que o ônibus esquenta.',
    specs: [
      '100 % poliéster reciclado',
      'Adulto, tamanho único',
      'Mauri Kunnas, O Kalevala dos cães',
    ],
    specLabels: [undefined, undefined, 'Ilustração'],
  },
  'nb-little-my-mittens': {
    name: 'Luvas Pequena My',
    description:
      'Luvas vermelhas de tricô com o rosto da Pequena My no dorso de cada mão, forradas com acrílico. Como esticam, o tamanho único serve na maioria das mãos, e elas são um produto Moomin oficial.',
    specs: [
      '49 % viscose, 31 % poliéster, 20 % náilon; forro 100 % acrílico',
      'Tamanho único, elásticas',
      'Produto Moomin oficial',
    ],
    specLabels: [undefined, undefined, 'Licença'],
  },
  'nb-kunnas-santa-mug': {
    name: 'Copo de viagem Papai Noel',
    description:
      'Kunnas desenhou o Papai Noel de Korvatunturi do jeito que as crianças finlandesas o imaginam, e aqui ele está num copo de 450 ml feito de PLA e não de plástico fóssil. A cinta de silicone é onde se segura quando o café está quente demais para a mão nua.',
    specs: [
      '450 ml',
      'Copo e tampa em PLA, cinta em silicone de grau alimentício',
      'Mauri Kunnas',
    ],
    specLabels: [undefined, undefined, 'Ilustração'],
  },
  'nb-little-my-thermal-bottle': {
    name: 'Garrafa térmica Pequena My 0,55 l',
    description:
      'Aço de parede dupla, 550 mililitros, e o fabricante indica seis horas de calor. Isso equivale mais ou menos a um safári de snowmobile, que é justamente o teste para o qual essa garrafa é comprada.',
    specs: [
      '550 ml',
      'Aço inoxidável, tampa de PP, vedação de silicone',
      'Seis horas segundo o fabricante',
    ],
    specLabels: [undefined, undefined, 'Mantém quente'],
  },
  'nb-moomin-adventure-neckpillow': {
    name: 'Travesseiro de pescoço Moomin Adventure',
    description:
      'Travesseiro de pescoço com capa supermacia azul-petróleo, estampada com os Moomins acampando entre as suas barracas. Vai bem no trem noturno para Rovaniemi ou no voo de volta para casa.',
    specs: [
      'Capa supermacia',
      'Azul-petróleo e multicolorido',
      'Produto Moomin oficial',
    ],
    specLabels: [undefined, undefined, 'Licença'],
  },
  'nb-moomintroll-love-cushion': {
    name: 'Almofada Moomin Love',
    description:
      'Uma almofada recortada no formato do Moomin em vez de um quadrado estampado, em vários tamanhos de 45 a 75 centímetros de altura. Do tipo que vai parar no sofá da cabana e fica por lá.',
    specs: [
      'Poliéster',
      'Vários tamanhos, altura 45–75 cm',
      'Produto Moomin oficial',
    ],
    specLabels: [undefined, undefined, 'Licença'],
  },
  'nb-little-my-party-poster': {
    name: 'Pôster Pequena My em festa',
    description:
      'Um pôster da Pequena My comemorando debaixo de um varal de bandeirinhas, impresso em papel couché silk de 200 g/m². É um produto Moomin oficial da Nordicbuddies, criado e produzido em Helsinque e vendido em dois tamanhos, 30 × 40 cm e 50 × 70 cm. A moldura não está incluída.',
    specs: [
      'Papel couché silk, 200 g/m²',
      '30 × 40 cm ou 50 × 70 cm',
      'Criado e produzido em Helsinque',
      'Não incluída',
    ],
    specLabels: [undefined, undefined, undefined, 'Moldura'],
  },
  'nb-moomin-novels-poster': {
    name: 'Pôster dos romances Moomin',
    description:
      'As capas dos romances Moomin de Tove Jansson em uma única folha, mesma impressão de Helsinque e os mesmos dois tamanhos dos pôsteres de personagem. Para quem lê na família, não para quem coleciona canecas.',
    specs: [
      'Papel silk, 200 g',
      '30 × 40 cm ou 50 × 70 cm',
      'Criado e impresso em Helsinque',
    ],
    specLabels: [undefined, undefined, 'Produção'],
  },
  'sk-finland-beanie': {
    name: 'Gorro Finlândia, azul e branco',
    description:
      'O gorro azul e branco com pompom e FINLAND na aba, usado na arquibancada e depois pelo resto do inverno. Lavagem à máquina a 30.',
    specs: [
      'FINLAND',
      'Lavagem à máquina 30 °C',
    ],
    specLabels: ['Texto', 'Cuidados'],
  },
  'sk-finland-tube-scarf': {
    name: 'Gola tubular Finlândia',
    description:
      'Um tubo sem costura com a estampa da bandeira finlandesa, puxado sobre o rosto quando o vento desce da montanha. Menos de sete euros, e é por isso que as pessoas levam três.',
    specs: [
      'Bandeira da Finlândia',
      'Lavar à mão',
    ],
    specLabels: ['Estampa', 'Cuidados'],
  },
  'sk-little-my-sauna-cushion': {
    name: 'Almofada de sauna Pequena My, Emendo',
    description:
      'Uma almofada de assento para a sauna a partir dos desenhos originais de Tove Jansson, fabricada sob licença pela Emendo. O que fica entre você e um banco a noventa graus.',
    specs: [
      'A partir dos desenhos originais de Tove Jansson',
      'Produto oficial licenciado Moomin Characters',
    ],
    specLabels: ['Ilustração', 'Licença'],
  },
  'sk-rento-sauna-hat': {
    name: 'Chapéu de sauna Rento em atoalhado de linho',
    description:
      'O atoalhado de linho mantém o calor longe do couro cabeludo e do cabelo no banco de cima. Funciona ao contrário também: numa banheira ao ar livre em fevereiro, mantém a cabeça quente. Lavagem à máquina a 60.',
    specs: [
      'Atoalhado de linho',
      'Lavagem à máquina 60 °C',
    ],
    specLabels: [undefined, 'Cuidados'],
  },
  'sk-rento-birch-whisk': {
    name: 'Feixe de bétula seca Rento',
    description:
      'Um feixe de bétula seca, posto de molho em água morna antes da sauna para que as folhas e o cheiro voltem. Bater-se com ele é a parte da sauna sobre a qual os visitantes sempre perguntam e que raramente experimentam.',
    specs: [
      'Bétula seca',
      'Deixar de molho antes da sauna',
    ],
    specLabels: [undefined, 'Antes de usar'],
  },
  'sk-suomi-hockey-jersey': {
    name: 'Camisa de torcedor da Finlândia',
    description:
      'A camisa azul e branca com SUOMI no peito e o brasão do leão, no corte que as pessoas realmente vestem para ir ao jogo. Respirável, tamanhos M a XXL, e até fevereiro parece que toda casa finlandesa tem uma.',
    specs: [
      'M–XXL',
      'SUOMI e o brasão do leão',
    ],
    specLabels: [undefined, 'Estampa'],
  },
  'sk-marimekko-unikko-bath-towel': {
    name: 'Toalha de banho Marimekko Unikko 70 × 150 cm',
    description:
      'Unikko em algodão atoalhado, bege e branco, no formato inteiro de 70 por 150. O fio é 65 % algodão orgânico e 35 % reciclado, e a parte reciclada vem das sobras de corte da própria Marimekko.',
    specs: [
      '70 × 150 cm',
      'Algodão atoalhado, 65 % orgânico e 35 % reciclado',
      'Unikko, bege e branco',
    ],
    specLabels: [undefined, undefined, 'Estampa'],
  },
  'sk-marimekko-pieni-unikko-apron': {
    name: 'Avental Marimekko Pieni Unikko',
    description:
      'Um avental Marimekko de algodão orgânico com a estampa Pieni Unikko em ameixa, cranberry, off-white e rosa. Tem bolso frontal, tiras para amarrar na cintura e alça de pescoço regulável com botões de pressão.',
    specs: [
      '100 % algodão orgânico',
      'Largura 84 cm, comprimento 85 cm',
      'Lavagem à máquina 60 °C',
      'Pieni Unikko, ameixa, cranberry, off-white e rosa',
    ],
    specLabels: [undefined, undefined, undefined, 'Estampa'],
  },
  'fl-taistelevat-metsot': {
    name: 'Jogo de capa de edredom de cetim Taistelevat metsot, casal',
    description:
      'Ferdinand von Wright pintou os tetrazes em luta em 1886 e o quadro virou um dos que todo finlandês sabe nomear. A Finlayson o imprime em algodão acetinado, com impressão digital para que as cores se mantenham, verso liso e a estampa nos dois lados das fronhas.',
    specs: [
      'Algodão acetinado',
      'Casal',
      'Ferdinand von Wright, Taistelevat metsot (Os tetrazes em luta), 1886',
    ],
    specLabels: [undefined, undefined, 'Obra'],
  },
  'fl-lino-linen-duvet-set': {
    name: 'Jogo de capa de edredom de linho Lino',
    description:
      'Linho lavado com borda bordada, em verde-liquen ou marrom-piche. O linho é pesado e cai de forma mais rígida que o algodão, e amacia a cada lavagem em vez de se desgastar.',
    specs: [
      'Linho',
      '240 × 210 + 50 × 60 cm ou 150 × 210 + 50 × 60 cm',
      'Verde-liquen ou marrom-piche',
    ],
    specLabels: [undefined, undefined, 'Cores'],
  },
  'fl-elefantti-duvet-set': {
    name: 'Jogo de capa de edredom Elefantti, verde-escuro',
    description:
      'Laina Koskela desenhou o Elefantti em 1969 para um concurso de design que a Finlayson realizou com o Instituto de Artes Industriais, e ele segue em produção desde então. Percal de algodão com 152 fios por polegada, por isso a sensação é de frescor e não de maciez.',
    specs: [
      'Percal de algodão, 152 TC',
      '240 × 210 + 50 × 60 cm',
      'Laina Koskela, 1969',
    ],
    specLabels: [undefined, undefined, 'Design'],
  },
  'fl-reino-bath-towel': {
    name: 'Toalha de banho Reino 80 × 160 cm',
    description:
      'Algodão orgânico com certificação GOTS, tecido com fio retorcido fino para secar rápido em vez de ficar úmido no gancho. Tamanho de banho completo, em marrom ou rosa.',
    specs: [
      '80 × 160 cm',
      '100 % algodão orgânico, com certificação GOTS',
      'Marrom ou rosa',
    ],
    specLabels: [undefined, undefined, 'Cores'],
  },
  // katalogin täydennys 2026-09-05
  'makia-kontio-hoodie': {
    name: 'Moletom com capuz Makia Kontio',
    description:
      'Moletom com capuz de caimento regular em algodão orgânico 100 por cento, tingido depois da costura. O tingimento na peça dá uma cor mais profunda e um toque mais macio que o tingimento no fio, e o tom mantém seu ar levemente desgastado lavagem após lavagem.',
    specs: [
      '100 % algodão orgânico, tingido na peça',
      'S a XXL',
    ],
  },
  'makia-trademark-hoodie': {
    name: 'Moletom com capuz Makia Trademark',
    description:
      'O moletom mais simples da Makia: caimento regular, algodão orgânico 100 por cento e a pequena marca no peito. O que se leva para uma semana na cabana, em que o mesmo moletom vai da fogueira da manhã à varanda da sauna à noite.',
    specs: [
      '100 % algodão orgânico',
      'S a XXL',
    ],
  },
  'makia-moray-zip-knit': {
    name: 'Cardigã de tricô com zíper Makia Moray',
    description:
      'Cardigã com zíper de caimento regular, tricotado em lã merino 100 por cento. A merino aquece sem volume e seca de dentro para fora, então funciona como camada sob uma jaqueta impermeável numa caminhada nos fjells e sozinho num café aquecido.',
    specs: [
      '100 % lã merino',
      'S a XXL',
    ],
  },
  'makia-form-jacket': {
    name: 'Jaqueta de inverno Makia Form',
    description:
      'Jaqueta longa de inverno com caimento regular e isolamento em poliéster reciclado. Um punho canelado escondido na abertura da manga fecha o pulso contra o vento, o que importa mais numa rua de Rovaniemi em janeiro do que qualquer lista de recursos.',
    specs: [
      'Isolamento em poliéster reciclado, punhos canelados escondidos',
      'S a XXL',
    ],
  },
  'makia-martin-beanie': {
    name: 'Gorro de merino Makia Martin',
    description:
      'Gorro de lã merino 100 por cento com um pequeno emblema, tricotado na Finlândia. A porta de entrada mais barata para a Makia e a peça com mais chance de ser usada todo dia de outubro a abril.',
    specs: [
      '100 % lã merino',
      'Feito na Finlândia',
      'Tamanho único',
    ],
  },
  'makia-mari-balaclava': {
    name: 'Balaclava de tricô Makia Mari',
    description:
      'Balaclava tricotada em mistura de lã, poliéster, alpaca e elastano. Cobre orelhas, pescoço e bochechas de uma vez, e essa é a diferença entre um passeio de moto de neve e um passeio de moto de neve lembrado pelo motivo errado.',
    specs: [
      'Mistura de lã, poliéster, alpaca e elastano',
      'Tamanho único',
    ],
  },
  'halti-pehmee-merino-beanie': {
    name: 'Gorro de merino Halti Pehmee',
    description:
      'Gorro urbano de lã merino 100 por cento com barra canelada dupla, feito na Finlândia. A Halti o chama de Pehmee, macio, e é o gorro para os dias em que um gorro de esqui pareceria uma curva errada.',
    specs: [
      '100 % lã merino',
      'Feito na Finlândia',
      'Secar na horizontal',
      'Tamanho único',
    ],
  },
  'halti-rockmoon-fleece-hoodie': {
    name: 'Fleece com capuz Halti Rockmoon, masculino',
    description:
      'Fleece quente com capuz em tecido elástico escovado dos dois lados, com microtecido corta-vento no capuz e nos ombros, por onde o frio entra primeiro. Sob uma jaqueta impermeável no fjell, sozinho ao redor da cabana.',
    specs: [
      'Fleece elástico escovado dos dois lados, microtecido corta-vento no capuz e nos ombros',
      'S a XXXL',
    ],
  },
  'halti-viiri-fleece-gloves': {
    name: 'Luvas de fleece Halti Viiri',
    description:
      'Luvas leves de 45 gramas em fleece corta-vento Stormwall, com estampa de silicone antiderrapante na palma e pontas touchscreen no polegar e no indicador, para tirar a foto da aurora sem as mãos nuas.',
    specs: [
      'Fleece Stormwall 100 % poliéster, palma 65 % poliéster, 32 % poliamida, 3 % elastano',
      '45 g',
      'Polegar e indicador',
      'Lavagem delicada a no máximo 30 °C',
    ],
    specLabels: [undefined, undefined, 'Touchscreen', undefined],
  },
  'nb-moomin-classics-beanie': {
    name: 'Gorro Moomin Classics',
    description:
      'Gorro adulto da coleção Moomin Classics em poliéster 100 por cento reciclado, marrom, tamanho único. Um produto Moomin oficial, e é isso que o diferencia da versão de barraca de feira.',
    specs: [
      '100 % poliéster reciclado',
      'Adulto, tamanho único',
      'Marrom',
    ],
  },
  'nb-snufkin-mens-socks': {
    name: 'Meias masculinas Snufkin',
    description:
      'Meias masculinas com o Snufkin, EU 40 a 45, 60 por cento algodão com poliéster, náilon e elastano para elasticidade. O presente Moomin mais barato deste site que é usado em vez de exposto.',
    specs: [
      'EU 40-45',
      '60 % algodão, 33 % poliéster, 4 % náilon, 2 % elastano, 1 % elastodieno',
    ],
  },
  'nb-hattifatteners-celebration-socks': {
    name: 'Meias esportivas femininas Hattifatteners Celebration',
    description:
      'Meias Moomin da Nordicbuddies com os Hattifatteners erguendo um brinde, EU 36 a 42. Foram feitas para o movimento: compressão para um caimento melhor, tecido respirável, camada mais grossa na sola e proteção no tornozelo.',
    specs: [
      'EU 36-42',
      '67 % algodão, 25 % poliéster, 4 % elastodieno, 3 % náilon, 1 % elastano',
      'Compressão para um caimento melhor, tecido respirável, camada mais grossa na sola, proteção no tornozelo',
      'Produto Moomin oficial',
    ],
    specLabels: [undefined, undefined, 'Características', 'Licença'],
  },
  'sk-suomi-propeller-cap': {
    name: 'Boné de hélice de torcedor Suomi',
    description:
      'Boné de hélice azul e branco para a arquibancada, a fan zone e a final de hóquei no gelo no pub. Não é um chapéu sério, e esse é exatamente o ponto numa noite em que a Finlândia joga.',
    specs: [
      'Azul e branco',
    ],
  },
  'sk-muurla-moomin-lantern-tahtihetki': {
    name: 'Lanterna Moomin Muurla Tähtihetki 18 cm',
    description:
      'Lanterna de vidro sem chumbo feita à mão da série Tähtihetki da Muurla com detalhes dourados, 15,5 cm de diâmetro e 18 cm de altura. Serve como lanterna para velas, tigela para os doces da estação ou vaso para um buquê pequeno.',
    specs: [
      'Ø 15,5 cm, altura 18 cm',
      'Vidro sem chumbo feito à mão',
      'Lavar à mão',
    ],
  },
  'sk-hukka-soapstone-candle': {
    name: 'Porta-velas de pedra Hukka Jätkänkynttilä',
    description:
      'Porta-velas de pedra no formato de um jätkänkynttilä, a tora rachada que os lenhadores acendiam sobre a neve. 56 mm de diâmetro, 100 mm de altura, 310 gramas, para uma vela de chá de 40 mm. Fogo vivo sobre pedra fria, dentro de casa.',
    specs: [
      'Ø 56 x 100 mm, para uma vela de chá Ø 40 mm',
      '0,31 kg',
      '1 porta-velas',
    ],
  },
  'sk-muurla-moomin-enamel-mug-lumipyry': {
    name: 'Caneca esmaltada Moomin Muurla Lumipyry 3,7 dl',
    description:
      'Caneca esmaltada de 3,7 dl com núcleo de aço carbono e esmalte duplo, estampada com a cena de nevasca Lumipyry. Aceita bebidas quentes e frias, vai à lava-louças e à fogueira, não ao micro-ondas.',
    specs: [
      '3,7 dl',
      'Aço carbono com esmalte duplo',
      'Pode ir à lava-louças, não ao micro-ondas',
    ],
  },
  'sk-arabia-moomin-pitcher-adventure-move': {
    name: 'Jarra Moomin Arabia 1,0 l, Adventure Move',
    description:
      'Jarra de um litro da Arabia com a estampa Adventure Move. O cometa cresce no céu dia após dia, e a família Moomin decide fugir com os outros, levando só as coisas que mais importam. Uma jarra para suco ou água na mesa da família.',
    specs: [
      '1,0 l',
    ],
  },
  'sk-moomin-duvet-set-merella': {
    name: 'Jogo de capa de edredom Moomin 140 x 200 cm, Merellä',
    description:
      'Capa de edredom e fronha de algodão com os Moomins no mar, capa 140 x 200 cm e fronha 50 x 70 cm, fechamento com zíper. Lavar antes do primeiro uso, como toda roupa de cama de algodão estampado.',
    specs: [
      'Capa de edredom 140 x 200 cm, fronha 50 x 70 cm',
      '100 % algodão',
      'Zíper',
    ],
    specLabels: [undefined, undefined, 'Fechamento'],
  },
  'sk-arabia-moomintroll-mini-figurine': {
    name: 'Miniatura Moomintroll Arabia',
    description:
      'Moomintroll de cerâmica feito à mão com cerca de 6 cm de altura, desenhado por Tuulikki Pietilä nos anos 1990 e vendido em sua própria caixa de presente. As miniaturas são colecionadas em séries, o que faz de uma um presente seguro e de duas um hábito.',
    specs: [
      'Altura de cerca de 6 cm',
      'Cerâmica feita à mão',
      'Tuulikki Pietilä, anos 1990',
    ],
    specLabels: [undefined, undefined, 'Design'],
  },
  'sk-arabia-snorkmaiden-mini-figurine': {
    name: 'Miniatura Snorkmaiden Arabia',
    description:
      'Snorkmaiden de cerâmica feita à mão com cerca de 6 cm de altura, da série dos anos 1990 de Tuulikki Pietilä, em sua própria caixa de presente. Ao lado do Moomintroll, os dois ficam no parapeito como nas capas dos livros.',
    specs: [
      'Altura de cerca de 6 cm',
      'Cerâmica feita à mão',
      'Tuulikki Pietilä, anos 1990',
    ],
    specLabels: [undefined, undefined, 'Design'],
  },
  'sk-lapin-puukko-gift-box': {
    name: 'Faca puukko da Lapônia com protetor de lâmina, caixa de presente',
    description:
      'Puukko no estilo da Lapônia, com protetor de lâmina, entregue em caixa de presente. A loja o apresenta como a faca para passeios na floresta e tarefas do dia a dia, e como o tipo de objeto que passa de geração em geração em vez de ser trocado.',
    specs: [
      'Protetor de lâmina e caixa de presente',
    ],
    specLabels: ['Incluído'],
  },
  'sk-loimu-sauna-thermometer': {
    name: 'Termômetro de sauna Loimu, bétula',
    description:
      'Termômetro de sauna com moldura de bétula e mostrador claro. Ele responde à única pergunta que um convidado faz antes da primeira concha de água, e parece pertencer a uma parede de toras e não ao lado de uma caldeira.',
    specs: [
      'Bétula',
    ],
  },
  'sk-helsingin-villasukkatehdas-wool-socks': {
    name: 'Meias de lã Helsingin Villasukkatehdas',
    description:
      'Meias de lã cardada da única fábrica tradicional de meias de lã da Finlândia, tricotadas em Helsinque em máquinas dos anos 1950. 70 por cento de lã sem mulesing, fiada em Jämsä e tingida em Kyröskoski, em vários tamanhos e quatro cores batizadas de casca, musgo, líquen e noite.',
    specs: [
      '70 % lã (sem mulesing), 30 % poliamida',
      'Tricotadas em Helsinque, lã fiada em Jämsä e tingida em Kyröskoski',
      'Vários tamanhos, quatro cores',
    ],
  },
  'sk-halva-salmiakkikalat': {
    name: 'Peixinhos de alcaçuz salgado Halva Salmiakkikalat 230 g',
    description:
      'Balas de salmiakki em formato de peixe da Halva, 230 gramas, o saco que fica em todo porta-luvas finlandês. Mordida firme, alcaçuz salgado intenso, e a primeira coisa a entregar a um visitante que diz querer provar a Finlândia de verdade.',
    specs: [
      '230 g',
    ],
  },
  'sk-kouvolan-lakritsi-500g': {
    name: 'Pedaços de alcaçuz Kouvolan Lakritsi 500 g',
    description:
      'Meio quilo de pedaços de alcaçuz macio de Kouvola, feitos com uma receita nascida em 1945 e ajustada em 1960 por um especialista inglês em alcaçuz. É assim que o alcaçuz puro sabe quando nada é adicionado para esconder a raiz.',
    specs: [
      '500 g',
      'De 1945, ajustada em 1960',
    ],
    specLabels: [undefined, 'Receita'],
  },
  'sk-fazer-omar-chocolate-bar': {
    name: 'Barra de chocolate Fazer Omar 180 g',
    description:
      'Barra limitada de 180 gramas criada para os 60 anos do Omar: o toffee Omar suave e cremoso vendido desde 1966, dentro do chocolate ao leite Fazer com pelo menos 30 por cento de cacau. À venda só por tempo limitado.',
    specs: [
      '180 g',
      'Chocolate ao leite com pelo menos 30 % de cacau',
      'Edição limitada para o 60º aniversário',
    ],
    specLabels: [undefined, 'Cacau', 'Disponibilidade'],
  },
  'sk-fazer-salty-suffeli-puffi': {
    name: 'Barra de chocolate Karl Fazer Salty Suffeli Puffi 160 g',
    description:
      'O chocolate ao leite da Fazer feito com leite fresco, com crocantes flocos de milho Suffeli salgados e doces. 160 gramas, pelo menos 30 por cento de cacau, e a resposta para quem não consegue decidir entre salgado e doce.',
    specs: [
      '160 g',
      'Chocolate ao leite com pelo menos 30 % de cacau',
    ],
    specLabels: [undefined, 'Cacau'],
  },
  'sk-tyrkisk-peber-chewy': {
    name: 'Pastilhas de salmiakki Fazer Tyrkisk Peber Chewy 38 g',
    description:
      'O salmiakki picante da Tyrkisk Peber numa nova pastilha macia de mascar no lugar da casca dura. Embalagem de bolso de 38 gramas, listada pela loja em agosto de 2026, para quem quer salmiakki e ardência na mesma mordida.',
    specs: [
      '38 g',
    ],
  },
  'sk-tyrkisk-peber-sour-foams': {
    name: 'Balas de espuma Fazer Tyrkisk Peber Sour Foams 150 g',
    description:
      'Balas de espuma macias com a ardência leve da Tyrkisk Peber e sabores azedos de kiwi-morango e limão-lima, 150 gramas. Uma entrada mais suave na família do alcaçuz apimentado, e o saco que se abre primeiro num grupo misto.',
    specs: [
      '150 g',
    ],
  },
  'sk-marianne-toffee-rae': {
    name: 'Drágeas de chocolate Fazer Marianne Toffee 150 g',
    description:
      'A série de drágeas Marianne em versão toffee: casca brilhante e crocante em volta de um centro de chocolate ao leite com pelo menos 28 por cento de cacau, em saco de 150 gramas com fecho. Também pensadas para assar, se alguma sobreviver até lá.',
    specs: [
      '150 g',
      'Chocolate ao leite com pelo menos 28 % de cacau',
      'Saco com fecho',
    ],
    specLabels: [undefined, 'Cacau', 'Embalagem'],
  },
  'sk-fasupala-lakritsi': {
    name: 'Biscoitos wafer Fazer Fasupala Lakritsi 199 g',
    description:
      'Wafers de uma mordida com recheio sabor alcaçuz sob uma cobertura sabor chocolate ao leite, 199 gramas, sem óleo de palma. A versão de alcaçuz de um biscoito que os finlandeses já comem às caixas, listada pela loja em agosto de 2026.',
    specs: [
      '199 g',
      'Sem óleo de palma',
    ],
    specLabels: [undefined, 'Gordura'],
  },
  'sk-finnish-flavours-cloudberry-jam': {
    name: 'Geleia premium de amora-ártica Finnish Flavours 250 g',
    description:
      'Geleia com 75 por cento de amoras-árticas finlandesas e 20 por cento de açúcar, 250 gramas. As amoras-árticas amadurecem nos pântanos da Lapônia no fim de julho e não podem ser cultivadas em grande escala, por isso um pote custa o que custam dois sacos de chocolate.',
    specs: [
      '250 g',
      'Amora-ártica finlandesa 75 %, açúcar 20 %',
    ],
  },
  'sk-riipinen-reindeer-spread': {
    name: 'Patê de carne de rena Riipinen 125 g',
    description:
      'Patê de carne de rena em bisnaga, feito com 30 por cento de carne de rena finlandesa. Esprema sobre pão de centeio ou biscoito salgado, sirva como petisco ou misture à massa do bolo de carne. O restante da carne é porco e toucinho finlandeses, e o patê leva leite e ovo.',
    specs: [
      '125 g',
      'Carne de rena 30 % (Finlândia), teor total de carne 44 %',
      'Para petiscos, no pão, em bolo de carne',
      'Energia 1070 kJ / 260 kcal, gorduras 23 g das quais saturadas 5,5 g, carboidratos 1,9 g dos quais açúcares 0,8 g, fibra alimentar 0,1 g, proteínas 11 g, sal 1,9 g',
      'Riipisen Riistaherkut Oy',
    ],
    specLabels: [undefined, undefined, 'Sugestões de uso', 'Informação nutricional por 100 g', 'Comercializado por'],
  },
  'sk-vaasan-ruispalat-5pack': {
    name: 'Pão de centeio Vaasan Ruispalat 660 g, 12 unidades',
    description:
      'O Vaasan Ruispalat é um pão de centeio integral feito com fermento natural de verdade e cereais 100 por cento finlandeses. O saco de 660 gramas traz 12 unidades. A Vaasan o apresenta como o pão mais popular da Finlândia, e ele tem 12 por cento de fibras.',
    specs: [
      '660 g, 12 unidades',
      'Centeio integral 87 % do cereal, fibras 12 %',
    ],
  },
  'sk-poikain-parhaat-freeze-dried-blueberry': {
    name: 'Mirtilos liofilizados Poikain Parhaat 15 g',
    description:
      'Mirtilos silvestres finlandeses inteiros, liofilizados e nada mais: 15 gramas que não pesam nada na mala e têm gosto de agosto num pântano. Sem lactose, sem glúten, veganos, sem açúcar adicionado nem conservantes.',
    specs: [
      '15 g',
      '100 % mirtilo finlandês liofilizado',
      'Sem lactose, sem glúten, vegano, sem açúcar adicionado, sem conservantes',
    ],
    specLabels: [undefined, undefined, 'Dieta'],
  },
  'rj-arctic-warriors-blueberry-powder': {
    name: 'Pó de mirtilo Arctic Warriors 45 g',
    description:
      'Mirtilos finlandeses secos inteiros com seu suco e moídos, sem nada adicionado, 45 gramas. Uma colher no mingau, no iogurte ou no smoothie; a mesma fruta é vendida aqui pela Ruohonjuuri, que envia dentro da UE.',
    specs: [
      '45 g',
      '100 % mirtilo finlandês, seco inteiro com o suco',
    ],
  },
  'rj-kaino-blackcurrant-leaf-sparkling-075': {
    name: 'Espumante orgânico de folha de groselha-preta KAINO Drinks 0,75 l',
    description:
      'Bebida espumante sem álcool que tira o sabor de folhas orgânicas de groselha-preta da Finlândia, em garrafa de 0,75 litro para o brinde. A KAINO Drinks a produz em Vehmainen, Tampere, sem aromatizantes nem corantes artificiais.',
    specs: [
      '0,75 l',
      'Feita em Vehmainen, Tampere, Finlândia',
      'Orgânica (selo orgânico da União Europeia), vegana, sem álcool',
      'O preço inclui € 0,10 de depósito da garrafa',
    ],
    specLabels: [undefined, undefined, 'Informações do rótulo', 'Depósito da garrafa'],
  },
  'rj-nordic-koivu-birch-sap': {
    name: 'Seiva de bétula Nordic Koivu 500 ml',
    description:
      'Seiva de bétula colhida na primavera, quando a árvore sobe a água armazenada nas raízes, engarrafada direto da árvore sem tratamento térmico ou conservantes, 500 ml. Tem gosto levemente doce e sobretudo de água fria e limpa.',
    specs: [
      '500 ml',
      'Sem tratamento térmico, sem conservantes',
    ],
    specLabels: [undefined, 'Processamento'],
  },
  'rj-kaino-spruce-sprout-sparkling-075': {
    name: 'Espumante orgânico de brotos de abeto KAINO Drinks 0,75 l',
    description:
      'Bebida espumante orgânica sem álcool aromatizada com brotos de abeto, os brotos tenros de maio do abeto finlandês, em garrafa de 0,75 litro. Feita em Vehmainen, Tampere, para o brinde numa festa em que nem todos bebem.',
    specs: [
      '0,75 l',
      'Sem álcool, orgânica',
      'Feita em Vehmainen, Tampere',
    ],
    specLabels: [undefined, 'Álcool', undefined],
  },
  'rj-yrttipaja-chaga-powder': {
    name: 'Pó de chaga Yrttipaja 35 g',
    description:
      'Chaga moído, o fungo preto que cresce nos troncos de bétula, para preparar como chá: uma colher de sopa por litro de água, ferver em fogo baixo por pelo menos dez minutos e coar. 35 gramas, o jeito mais barato de experimentar o pakuri antes de comprar pedaços.',
    specs: [
      '35 g',
      '1 colher de sopa por litro de água, ferver em fogo baixo por pelo menos 10 minutos e coar',
    ],
    specLabels: [undefined, 'Uso'],
  },
  'rj-forestly-mushroom-chips-chili': {
    name: 'Chips de cogumelo Forestly Foods, pimenta 50 g',
    description:
      'Chips crocantes de shiitake de cultivo orgânico, cozidos com delicadeza e temperados com pimenta, sal e pimenta-do-reino, 50 gramas. Umami num saco, para o sofá ou esfarelados sobre uma sopa.',
    specs: [
      '50 g',
      'Shiitake de cultivo orgânico, pimenta, sal e pimenta-do-reino',
    ],
  },
  // katalogin täydennys 2026-09-05
  'sk-muurla-moomin-80v-tray': {
    name: 'Bandeja Moomin 80 anos Muurla 27 x 20 cm',
    description:
      'Bandeja de 27 x 20 cm da série Moomin 80 anos da Muurla, pode ir à lava-louças. O tamanho que leva duas canecas e um prato de biscoitos da cozinha ao sofá e, chegando lá, parece parte da mesa.',
    specs: [
      '27 x 20 cm',
      'Pode ir à lava-louças',
    ],
  },
  'sk-muurla-moomin-glass-box-yhdessa': {
    name: 'Caixa de vidro Moomin Muurla Yhdessä 11,5 cm',
    description:
      'Caixa de vidro em forma de coração da minissérie Yhdessä, juntos, da Muurla, 11,5 x 10 x 5,5 cm, lavar à mão, entregue na embalagem de venda. Feita para os pequenos tesouros: anéis, um bilhete dobrado, um primeiro dente.',
    specs: [
      '11,5 x 10 x 5,5 cm',
      'Lavar à mão',
      'Embalagem de venda',
    ],
    specLabels: [undefined, undefined, 'Embalagem'],
  },
  // katalogin täydennys 2026-09-05
  'sk-aurora-borealis-reindeer-tealight': {
    name: 'Porta-velas rena Aurora Borealis 10 cm',
    description:
      'Porta-velas de metal polido em forma de rena, 10 cm de altura. O pequeno objeto da Lapônia para o parapeito em dezembro, leve o bastante para ir num envelope acolchoado.',
    specs: [
      'Altura 10 cm',
      'Metal polido',
      'Vela de chá',
    ],
    specLabels: [undefined, undefined, 'Para'],
  },
  'sk-muurla-moomin-bottle-05l-marjat': {
    name: 'Garrafa de vidro Moomin Muurla 0,5 l, Frutas silvestres',
    description:
      'Garrafa de meio litro em vidro sodocálcico com tampa mecânica vedada e a estampa Frutas silvestres, pode ir à lava-louças. A Muurla as faz para suco e molho de salada, e o meio litro cabe na porta da geladeira.',
    specs: [
      '0,5 l',
      'Vidro sodocálcico, tampa mecânica',
      'Pode ir à lava-louças',
    ],
  },
  'nb-hattifatteners-cushion': {
    name: 'Almofada Hattifatteners',
    description:
      'Almofada de poliéster em forma de fileira de Hattifatteners, 45 a 75 x 30 a 50 x 10 cm, somente lavagem à mão. Chega embalada a vácuo e leva um dia para recuperar a forma, o único momento em que os Hattifatteners ficam parados.',
    specs: [
      'Poliéster',
      '45–75 x 30–50 x 10 cm',
      'Somente lavagem à mão',
      'Embalada a vácuo, recupera a forma ao desembalar',
    ],
    specLabels: [undefined, undefined, undefined, 'Embalagem'],
  },
  'sk-emendo-moomin-sauna-seat-cover': {
    name: 'Toalha de banco de sauna Emendo Moomin Amor 150 x 50 cm, marrom',
    description:
      'Toalha de banco de sauna em linho e algodão, 150 x 50 cm, com os desenhos originais de Tove Jansson, produto com licença oficial. O linho absorve umidade e aguenta lavagens pesadas, então vai sobre o banco ou em pé atrás das costas.',
    specs: [
      '150 x 50 cm',
      'Linho 60 %, algodão 40 %',
      'Produto oficial Moomin Characters',
    ],
    specLabels: [undefined, undefined, 'Licença'],
  },
  'sk-rento-pino-sauna-seat-cover': {
    name: 'Toalha de banco de sauna Rento Pino 50 x 150 cm, cinza',
    description:
      'Toalha de banco de sauna em algodão tecido jacquard, 50 x 150 cm, desenhada por Anna Säteri para a Rento. O algodão leve fica fresco no banco quente, absorve o suor, seca rápido, e a estampa sobrevive à lavagem.',
    specs: [
      '50 x 150 cm',
      'Algodão tecido jacquard',
      'Anna Säteri',
    ],
    specLabels: [undefined, undefined, 'Design'],
  },
  'sk-karl-fazer-blueberry-truffle-chocolates': {
    name: 'Bombons de chocolate ao leite Karl Fazer Blueberry Truffle 250 g',
    description:
      'Caixa de 250 gramas de bombons de chocolate ao leite Karl Fazer embrulhados um a um, com recheio macio de trufa que leva pedaços de mirtilo desidratado e aroma de mirtilo. A caixa já está pronta para presentear do jeito que vem.',
    specs: [
      '250 g',
      'Bombons de chocolate ao leite embrulhados, com recheio de trufa de mirtilo',
      'Energia 2281 kJ / 547 kcal, gorduras 33 g das quais saturadas 19 g, carboidratos 53 g dos quais açúcares 52 g, proteínas 8,2 g, sal 0,23 g',
    ],
    specLabels: [undefined, undefined, 'Informação nutricional por 100 g'],
  },
  'sk-paulig-cafe-new-york-beans': {
    name: 'Café em grãos Paulig Café New York 450 g',
    description:
      'Café em grãos de torra média-escura, 450 gramas, arábica latino-americano com grãos brasileiros para a doçura e um toque frutado. A Paulig torra café na Finlândia desde 1876, e os finlandeses bebem mais por pessoa do que qualquer outro povo.',
    specs: [
      '450 g',
      'Torra média-escura, grãos inteiros',
      'Arábica latino-americano e grãos brasileiros',
    ],
    specLabels: [undefined, 'Torra', undefined],
  },
  // katalogin täydennys 2026-09-05
  'rj-korpihilla-spruce-sprout-sparkling-750': {
    name: 'Espumante de brotos de abeto Korpihilla 750 ml',
    description:
      'Bebida espumante sem álcool, feita à mão com brotos de abeto na Lapônia finlandesa, 750 ml. Eleita a melhor bebida da Finlândia em 2005 pela revista Viisi Tähteä, e ainda é a garrafa que se abre quando o brinde precisa ter gosto de floresta.',
    specs: [
      '750 ml',
      'Feita à mão na Lapônia finlandesa',
      'Sem álcool',
      'Melhor bebida da Finlândia em 2005, revista Viisi Tähteä',
    ],
    specLabels: [undefined, undefined, 'Álcool', 'Prêmio'],
  },
  // katalogin täydennys 2026-09-05
  'rj-raitaniemi-sea-buckthorn-powder': {
    name: 'Pó de espinheiro-marítimo Marjatila Raitaniemi 100 g',
    description:
      'Espinheiro-marítimo seco e moído inteiro, com as sementes, numa fazenda finlandesa de frutas silvestres, 100 gramas. Uma colher de chá equivale a um decilitro de frutas frescas, e o pó é seco até 3 a 5 por cento de umidade, por isso dura anos.',
    specs: [
      '100 g',
      'Espinheiro-marítimo, moído inteiro com as sementes',
      '1 a 3 colheres de chá por dia no mingau ou no iogurte',
      '1 colher de chá de pó equivale a 1 dl de frutas frescas',
    ],
    specLabels: [undefined, undefined, 'Dose', 'Equivalência'],
  },
  'rj-raitaniemi-crowberry-powder': {
    name: 'Pó de camarinha Marjatila Raitaniemi 100 g',
    description:
      'Camarinha finlandesa colhida na natureza, seca inteira e moída, sem nada adicionado, 100 gramas. A camarinha é a fruta preta que cobre as encostas dos fjells da Lapônia e raramente chega a uma loja, então isto é o mais perto que a maioria vai chegar de prová-la.',
    specs: [
      '100 g',
      '100 % camarinha finlandesa, seca e moída inteira',
      'Nenhum, sem conservantes',
    ],
    specLabels: [undefined, undefined, 'Aditivos'],
  },
  // katalogin täydennys 2026-09-05
  // katalogin täydennys 2026-09-05
  'sk-poikain-parhaat-puolukka': {
    name: 'Lingonberries liofilizadas Poikain Parhaat 15 g',
    description:
      'Lingonberries finlandesas inteiras, liofilizadas e nada mais, 15 gramas. A liofilização preserva a cor, a textura, as vitaminas e as fibras, e o saquinho não pesa nada na mala. Sem lactose, sem glúten, veganas, sem açúcar adicionado nem conservantes.',
    specs: [
      '15 g',
      '100 % lingonberry finlandesa liofilizada',
      'Sem lactose, sem glúten, vegano, sem açúcar adicionado, sem conservantes',
    ],
    specLabels: [undefined, undefined, 'Dieta'],
  },
  // Talvi- ja joulutuotteet 6.11.2026
  'iittala-glass-baubles-red': {
    name: 'Bolas de Natal de vidro Iittala 80 mm, vermelhas, 5 peças',
    description:
      'Conjunto de 5 bolas de Natal vermelhas da Iittala em vidro soprado à boca, cada uma com 80 mm de diâmetro e pendurada por uma fita de seda. Como cada bola é soprada à boca, o formato e o tom de vermelho variam um pouco de uma para outra. Pendure na árvore, em um galho dentro de um vaso ou use em um arranjo de mesa.',
    specs: [
      '5 bolas de Natal',
      'Diâmetro 8 cm',
      'Vidro soprado à boca',
      'Vermelho',
      '0,706 kg bruto',
      '32741-01, EAN 6411923679978',
    ],
    specLabels: [undefined, undefined, undefined, undefined, undefined, 'Código do artigo e EAN'],
  },
  'iittala-toikka-annual-bird-2026': {
    name: 'Pássaro do ano Iittala Birds by Toikka 2026, Lakla',
    description:
      'Lakla é o pássaro do ano de 2026 da série Birds by Toikka da Iittala, um pássaro laranja de vidro soprado à boca desenhado por Oiva Toikka. Todo ano a Iittala lança um novo pássaro do ano, com padrão e combinação de cores próprios, e esses pássaros se tornaram populares entre colecionadores. Cada pássaro é soprado por vidreiros na fábrica de vidro da Iittala, na Finlândia, por isso podem aparecer pequenas bolhas de ar e diferenças de espessura.',
    specs: [
      'Comprimento 22 cm, largura 10 cm, altura 14 cm',
      'Vidro soprado à boca',
      'Laranja',
      'Fabricado na fábrica de vidro da Iittala, na Finlândia',
      'Limpar com um pano úmido',
      '657373-01, EAN 6411923689199',
    ],
    specLabels: [undefined, undefined, undefined, undefined, undefined, 'Código do artigo e EAN'],
  },
  'marimekko-siirtolapuutarha-baubles': {
    name: 'Bolas de Natal Marimekko Siirtolapuutarha 2025, 2 peças',
    description:
      'As bolas de Natal Siirtolapuutarha 2025 da Marimekko são um par de bolas de Natal de grês com a estampa de Maija Louekari em branco, preto e verde. Siirtolapuutarha quer dizer horta comunitária em finlandês. Cada bola tem 7 cm de largura e 7 cm de altura, e a Marimekko sugere pendurá-las também na janela, não só na árvore.',
    specs: [
      '2 bolas de Natal',
      'Largura 7 cm, altura 7 cm',
      'Grês',
      'Branco, preto e verde',
      'Maija Louekari',
      '650181-01, EAN 6411255039983',
    ],
    specLabels: [undefined, undefined, undefined, undefined, 'Designer', 'Código do artigo e EAN'],
  },
  'arabia-moomin-love-baubles': {
    name: 'Bolas de Natal Moomin Arabia Love, douradas, 5 cm, 2 peças',
    description:
      'Duas bolas de Natal Moomin de 5 cm em vitroporcelana da Arabia, com o motivo Love de Tove Jansson, que mostra o Moomintroll e a Senhorita Snork. O motivo passou a representar o amor e as relações próximas. Pendure na árvore ou em um galho decorativo, ou use na decoração da mesa de festa.',
    specs: [
      '2 bolas de Natal',
      'Largura 5 cm, altura 5 cm',
      'Vitroporcelana',
      'Dourado',
      'Tove Jansson',
      '699561-01, EAN 6411801029079',
    ],
    specLabels: [undefined, undefined, undefined, undefined, 'Ilustração', 'Código do artigo e EAN'],
  },
  'sk-muurla-moomin-bauble-pyjamas': {
    name: 'Bola de Natal de vidro Moomin Muurla 9 cm, Pijamas',
    description:
      'Bola de Natal de vidro feita à mão da linha Moomin da Muurla, com 9 cm de diâmetro e o motivo Pijamas. A Muurla descreve a cena como um momento de descanso de pijama à luz de velas, e a embalagem traz uma fita de cetim para pendurar.',
    specs: [
      'Diâmetro 9 cm',
      'Vidro, feito à mão',
      'Fita de cetim incluída',
    ],
    specLabels: [undefined, undefined, 'Para pendurar'],
  },
  'sk-muurla-moomin-baubles-snow': {
    name: 'Bolas de Natal Moomin Muurla 5 cm, Lumipyry, 4 peças',
    description:
      'Embalagem com 4 bolas de Natal Moomin da Muurla, cada uma com 5 cm de diâmetro, com o motivo Lumipyry (nevasca) e fitas de cetim para pendurar. A Muurla situa a cena logo depois de uma nevasca, com montes altos de neve, a paisagem adormecida e lanternas de neve esperando para ser construídas.',
    specs: [
      'Diâmetro 5 cm',
      '4 bolas de Natal, fitas de cetim incluídas',
    ],
  },
  'sk-muurla-moomin-led-ball': {
    name: 'Bola de vidro com LED Moomin Muurla 11 cm, Tähtihetki',
    description:
      'Bola decorativa de vidro da linha Moomin Tähtihetki da Muurla, com 11 cm de diâmetro e um fio de 10 LEDs por dentro. Tem botão liga/desliga, funciona com baterias de lítio tipo moeda CR2032, que não acompanham o produto, e é apenas para uso interno. A linha Tähtihetki tem detalhes dourados, e a embalagem traz uma fita de cetim para pendurar.',
    specs: [
      'Diâmetro 11 cm',
      'Vidro, fio de luz LED com 10 LEDs',
      'Baterias de lítio tipo moeda CR2032, não incluídas. Botão liga/desliga',
      'Apenas para uso interno. Certificação CE',
      'Desenhado na Finlândia',
    ],
    specLabels: [undefined, undefined, 'Alimentação', 'Uso', 'Design'],
  },
  'sk-muurla-moomin-led-candle-tree': {
    name: 'Vela de LED Moomin Muurla 12,5 cm, Sob o abeto',
    description:
      'Vela de LED a pilha da linha Moomin Originals da Muurla, com 12,5 cm de altura e ilustração de Tove Jansson. A imagem vem do livro Farlig midsommar (Moominsummer Madness). É de cera de parafina e tem o formato de uma vela de estearina de verdade, e a luz em tom quente destaca a ilustração. Tem as funções ligar, desligar e temporizador de 6 horas, usa 2 pilhas AA, que não acompanham o produto, e é apenas para uso interno.',
    specs: [
      'Diâmetro 10 cm, altura 12,5 cm',
      'Cera de parafina',
      '2 pilhas AA, não incluídas',
      'Ligar, desligar e temporizador de 6 horas',
      'Apenas para uso interno',
      'Tove Jansson, do livro Farlig midsommar (Moominsummer Madness)',
    ],
    specLabels: [undefined, undefined, 'Alimentação', 'Funções', 'Uso', 'Ilustração'],
  },
  'arabia-moomin-friends-forever-mug-plate': {
    name: 'Caneca e prato Moomin Arabia Friends Forever, 2 peças',
    description:
      'Caneca e prato Moomin da Moomin Arabia em vitroporcelana, os dois com ilustrações de Tove Jansson sobre o tema da amizade. Juntos formam um jogo de café da manhã para uma pessoa, ou um presente para um amigo.',
    specs: [
      '1 caneca e 1 prato',
      'Vitroporcelana',
      'Multicolorido',
      '0,83 kg bruto',
      'Tove Jansson',
      '700063-01, EAN 6411801028676',
    ],
    specLabels: [undefined, undefined, undefined, undefined, 'Ilustração', 'Código do artigo e EAN'],
  },
  'arabia-moomin-plates-winter-fire': {
    name: 'Pratos Moomin Arabia 19 cm, Fogueira de Inverno & Velejando',
    description:
      'Dois pratos Moomin de 19 cm da Arabia em vitroporcelana, um com a imagem Fogueira de Inverno e outro com Velejando, desenhos de Tove Jansson. O par coloca uma cena de inverno ao lado de uma cena de barco a vela e foi pensado tanto para as refeições do dia a dia quanto para as de festa.',
    specs: [
      '2 pratos, Fogueira de Inverno e Velejando',
      'Vitroporcelana',
      'Multicolorido',
      '0,886 kg bruto',
      'Tove Jansson',
      '629239-01, EAN 6411801015065',
    ],
    specLabels: [undefined, undefined, undefined, undefined, 'Ilustração', 'Código do artigo e EAN'],
  },
  'sk-muurla-moomin-snowfall-mug': {
    name: 'Caneca esmaltada Moomin Muurla 2,5 dl, Queda de neve',
    description:
      'Caneca esmaltada Moomin de 2,5 dl da Muurla com o motivo Queda de neve, a primeira neve no Vale dos Moomins e a hora das brincadeiras na neve. A Muurla faz suas peças esmaltadas com núcleo de aço carbono e duas camadas de esmalte, então a caneca serve para trilhas, para a cabana ou para o barco, além da mesa. Aceita bebidas quentes e frias e pode ir à lava-louças, mas não ao micro-ondas.',
    specs: [
      '2,5 dl',
      'Aço carbono, esmalte duplo',
      'Pode ir à lava-louças. Não usar no micro-ondas',
    ],
  },
  'sk-muurla-moomin-gifts-mug': {
    name: 'Caneca esmaltada Moomin Muurla 3,7 dl, Presentes',
    description:
      'Caneca esmaltada Moomin de 3,7 dl da Muurla com o motivo Presentes, uma imagem de Natal sobre dar presentes às pessoas próximas. Sob o esmalte há um núcleo de aço carbono com camada dupla, o que deixa a caneca resistente o bastante para uso ao ar livre, além da mesa. Aceita bebidas quentes e frias e vai à lava-louças, mas não ao micro-ondas.',
    specs: [
      '3,7 dl',
      'Aço carbono, esmalte duplo',
      'Pode ir à lava-louças. Não usar no micro-ondas',
    ],
  },
  'rj-pesonen-beeswax-candle': {
    name: 'Vela de mesa Pesosen Mehiläistarhat, cera de abelha, grande',
    description:
      'A Pesosen Mehiläistarhat faz esta vela de mesa grande à mão com cera de abelha, que também lhe dá a cor e o aroma. Esa, do apiário, cria abelhas há 29 anos, 13 deles profissionalmente, e as colmeias ficam entre campos, florestas e pequenos cursos d\'água na região de Sastamala e Hämeenkyrö. O apiário faz as velas com o que as próprias colmeias produzem, e elas queimam por muito tempo com uma chama clara e estável.',
    specs: [
      'Cera de abelha',
      'Grande',
      'Feita à mão',
      'Sastamala e Hämeenkyrö',
    ],
    specLabels: [undefined, undefined, 'Fabricação', 'Apiários'],
  },
  'rj-pesonen-honeycomb-candle': {
    name: 'Vela de favo Pesosen Mehiläistarhat, cera de abelha, grande',
    description:
      'Vela de favo grande feita à mão com cera de abelha pela Pesosen Mehiläistarhat, com 30 horas de queima. A cor e o aroma vêm da cera, e o apiário faz as velas com o que as próprias colmeias produzem na região de Sastamala e Hämeenkyrö. Esa, do apiário, cria abelhas há 29 anos e cuida delas profissionalmente há 13.',
    specs: [
      'Cera de abelha',
      'Grande',
      '30 h',
      'Feita à mão',
      'Sastamala e Hämeenkyrö',
    ],
    specLabels: [undefined, undefined, 'Tempo de queima', 'Fabricação', 'Apiários'],
  },
  'sk-moomin-mistletoe-candle': {
    name: 'Vela de mesa Moomin Havi 7 x 12 cm, Visco, bege',
    description:
      'Vela de mesa Moomin bege da Havi com a estampa Visco, de 7 x 12 cm e 55 horas de queima. A estampa é aplicada na vela por serigrafia.',
    specs: [
      '7 x 12 cm',
      'Bege',
      '55 h',
      'Serigrafia',
      'Havi Oy, Riihimäki',
    ],
    specLabels: [undefined, undefined, 'Tempo de queima', 'Decoração', 'Comercializado por'],
  },
  'iittala-kastehelmi-tealight': {
    name: 'Porta-vela rechaud Iittala Kastehelmi 64 mm, transparente',
    description:
      'Porta-velas Kastehelmi de vidro transparente para vela rechaud, com 64 mm, da série que Oiva Toikka desenhou para a Iittala em 1964. Kastehelmi quer dizer gota de orvalho em finlandês, e a Iittala relançou a série em 2010. O porta-velas também é feito em outras cores, e a Iittala sugere usá-lo sozinho ou em grupo, com cores diferentes.',
    specs: [
      'Diâmetro 6,4 cm',
      'Vidro',
      'Transparente',
      'Lavar somente à mão',
      'Oiva Toikka, Iittala Kastehelmi',
      '13167-01, EAN 6411920059766',
    ],
    specLabels: [undefined, undefined, undefined, undefined, 'Designer e coleção', 'Código do artigo e EAN'],
  },
  'sk-fazer-christmas-box': {
    name: 'Caixa de Natal Fazer 2026',
    description:
      'A caixa de Natal da Fazer para 2026 traz 6 embalagens de chocolates, doces e biscoitos de gengibre da época. Ela contém bombons Karl Fazer, uma barra de chocolate Karl Fazer com biscoito de gengibre, Remix Xmas + Choco, os toffees Dumle Winter Mix, as balas de goma de pera Vihreät kuulat e os biscoitos de gengibre com chocolate de menta Marianne.',
    specs: [
      'Bombons Karl Fazer 250 g, barra de chocolate Karl Fazer com biscoito de gengibre 200 g, mix de doces Remix Xmas + Choco 300 g, mix de toffees Dumle Winter Mix 180 g, balas de goma de pera Vihreät kuulat 260 g, biscoitos de gengibre com chocolate de menta Marianne 175 g',
      'Chocolate ao leite com pelo menos 30 % de cacau',
      'Contém trigo (glúten), soja e leite (lactose). Pode conter centeio, cevada, aveia, ovo, castanhas e amêndoas',
      'Energia 1845 kJ / 441 kcal, gorduras 17 g das quais saturadas 9,4 g, carboidratos 67 g dos quais açúcares 53 g, proteínas 4,6 g, sal 0,36 g',
    ],
    specLabels: [undefined, 'Informações do rótulo', 'Alergênicos', 'Informação nutricional por 100 g'],
  },
  'sk-karl-fazer-collection-chocolates': {
    name: 'Caixa de bombons Karl Fazer Collection 160 g',
    description:
      'Uma caixinha de bombons Karl Fazer Collection: 18 bombons em nove sabores, entre favoritos da Fazer, recheios mais novos e clássicos que remontam a 1908. O chocolate meio amargo tem pelo menos 47 por cento de cacau, e o chocolate ao leite, pelo menos 30 por cento. A caixa é pequena o bastante para ir na mala ou num pacote de Natal.',
    specs: [
      '160 g',
      '18 bombons em 9 sabores',
      'Chocolate meio amargo com pelo menos 47 % de cacau, chocolate ao leite com pelo menos 30 % de cacau',
      'Contém leite, avelãs, amêndoas, trigo (glúten) e soja. Pode conter outras castanhas, centeio e aveia',
      'Energia 2178 kJ / 520 kcal, gorduras 30 g das quais saturadas 17 g, carboidratos 55 g dos quais açúcares 50 g, proteínas 5,7 g, sal 0,25 g',
    ],
    specLabels: [undefined, undefined, 'Teor de cacau', 'Alergênicos', 'Informação nutricional por 100 g'],
  },
  'sk-fazer-christmas-chocolates': {
    name: 'Bombons de Natal Fazer Joulusuklaa 295 g',
    description:
      'Bombons Fazer Joulusuklaa, 295 g, com cobertura de chocolate ao leite suave e recheio de trufa com farelo de biscoito de gengibre de verdade. A Fazer sugere os bombons para encontros de Natal, por exemplo com glögi, a bebida quente e condimentada dos países nórdicos.',
    specs: [
      '295 g',
      'Cobertura de chocolate ao leite, recheio de trufa com farelo de biscoito de gengibre',
      'Chocolate ao leite com pelo menos 30 % de cacau',
      'Contém leite, trigo, cevada (glúten) e soja. Pode conter castanhas, amêndoas, centeio e aveia',
      'Energia 2274 kJ / 545 kcal, gorduras 33 g das quais saturadas 19 g, carboidratos 53 g dos quais açúcares 51 g, proteínas 8,2 g, sal 0,24 g',
    ],
    specLabels: [undefined, undefined, 'Informações do rótulo', 'Alergênicos', 'Informação nutricional por 100 g'],
  },
  'sk-karl-fazer-gingerbread-bar': {
    name: 'Karl Fazer Winter Edition com biscoito de gengibre 200 g',
    description:
      'Barra de 200 g Karl Fazer Winter Edition que combina chocolate ao leite macio com biscoito de gengibre crocante. A Fazer produz o chocolate ao leite Karl Fazer desde 1922, e esta barra com biscoito de gengibre é a sua edição de Natal.',
    specs: [
      '200 g',
      'Chocolate ao leite com biscoito de gengibre crocante',
      'Chocolate ao leite com pelo menos 30 % de cacau',
      'Contém leite, trigo (glúten) e soja. Pode conter castanhas, amêndoas, centeio e aveia',
      'Energia 2205 kJ / 527 kcal, gorduras 30 g das quais saturadas 18 g, carboidratos 55 g dos quais açúcares 48 g, proteínas 8,5 g, sal 0,22 g',
    ],
    specLabels: [undefined, undefined, 'Informações do rótulo', 'Alergênicos', 'Informação nutricional por 100 g'],
  },
  'sk-fazer-glogg-balls': {
    name: 'Balas de goma Fazer Glögikuulat 260 g',
    description:
      'Caixa de 260 g de Fazer Glögikuulat, bolinhas de goma macias e doces que levam o nome do glögi, a bebida quente e condimentada dos países nórdicos. Não contêm glúten, gelatina nem lactose e são veganas. A caixa traz uma receita para transformá-las em uma bebida quente.',
    specs: [
      '260 g',
      'Sem glúten, sem gelatina, sem lactose, veganas',
      'Energia 1353 kJ / 322 kcal, gorduras 0 g das quais saturadas 0 g, carboidratos 79 g dos quais açúcares 64 g, proteínas 0 g, sal 0,28 g',
    ],
    specLabels: [undefined, 'Dieta', 'Informação nutricional por 100 g'],
  },
  'sk-halva-christmas-liquorice': {
    name: 'Mix de alcaçuz de Natal Halva 250 g',
    description:
      'O mix de alcaçuz de Natal da Halva traz 250 g de alcaçuz em 3 sabores natalinos, em uma caixa cor de ouro rosé. Há flores de alcaçuz com sabor de torta de maçã, alcaçuz recheado de glögi e alcaçuz recheado de biscoito de gengibre. A Halva produz o mix em Pitäjänmäki, em Helsinque.',
    specs: [
      '250 g',
      'Flores de alcaçuz com sabor de torta de maçã, alcaçuz recheado de glögi, alcaçuz recheado de biscoito de gengibre',
      'Fabricado em Pitäjänmäki, Helsinque',
      'Contém trigo (glúten)',
      'Energia 1419 kJ / 334 kcal, gorduras 0,7 g das quais saturadas 0,3 g, carboidratos 79 g dos quais açúcares 53 g, proteínas 2,9 g, sal 0,15 g',
    ],
    specLabels: [undefined, undefined, undefined, 'Alergênicos', 'Informação nutricional por 100 g'],
  },
  'sk-halva-vanhat-autot-advent-calendar': {
    name: 'Calendário do Advento Halva Vanhat Autot 200 g',
    description:
      'Calendário do Advento da fabricante finlandesa de doces Halva, com 200 g de balas de salmiakki e de frutas atrás das portinhas. O tema são as balas Vanhat Autot (Carros Antigos) da marca.',
    specs: [
      '200 g',
      'Balas de salmiakki e de frutas',
      'Energia 1370 kJ / 322 kcal, gorduras 0,5 g das quais saturadas 0,2 g, carboidratos 77 g dos quais açúcares 57 g, proteínas 3 g, sal 0,37 g',
    ],
    specLabels: [undefined, undefined, 'Informação nutricional por 100 g'],
  },
  'kuivalihakundi-jerky-box': {
    name: 'Caixa de carne seca Lihalaatikko da Kuivalihakundi, 8 saquinhos',
    description:
      'Toda a linha regular da Kuivalihakundi numa caixa só: oito saquinhos que fecham de novo, com cinco carnes secas bovinas, duas de frango e uma de porco. Os sabores vão do Original e do Smoked ao Mild Habanero e ao Hot Naga, então a caixa agrada tanto a quem gosta de carne seca suave quanto a quem a quer picante. A carne seca dura cerca de 11 meses e não precisa de geladeira, mesmo depois de aberta.',
    specs: [
      '8 saquinhos: carne seca bovina Original, Mild Habanero, Hot Naga, Garlic e Smoked (40 g cada); carne seca de frango Lemongrass e Sriracha (40 g cada); Greasy Pork Smoky BBQ (50 g)',
      'Se algum sabor estiver em falta, a loja o substitui por Beef Jerky Teriyaki 40 g, Butter Chicken 40 g ou Greasy Pork Smokey Apple 50 g',
      'Cerca de 11 meses a partir da compra; não precisa de geladeira, mesmo depois de aberta',
      'Saquinhos que fecham de novo, numa caixa só',
    ],
    specLabels: [undefined, 'Substituições', undefined, 'Embalagem'],
  },
  'halti-crostie-merino-beanie': {
    name: 'Gorro de merino Halti Crostie',
    description:
      'Gorro justo da Halti para esqui cross-country, corridas no inverno e outros exercícios no frio, desenhado e fabricado na Finlândia. Metade dele tem forro de Stormwall®, uma camada corta-vento e respirável que protege a testa e as orelhas do vento. A malha em si é uma mescla macia de lã merino que aquece e ao mesmo tempo respira.',
    specs: [
      'Malha de mescla de lã merino e acrílico, 50 % lã merino, 50 % acrílico. Metade forrada com Stormwall®',
      'S, M, L',
      '0,2 kg',
      'Várias cores: Crocus Petal, Black, White, Fudge Maroon Red, Veiled Pink',
      'Lavar com cores semelhantes, secar na horizontal',
      'Desenhado e fabricado na Finlândia, produto com o selo Avainlippu (Key Flag)',
    ],
  },
  'halti-vuolle-mohair-beanie': {
    name: 'Gorro de mohair Halti Vuolle',
    description:
      'Gorro felpudo da Halti em mescla de mohair, lã merino e poliamida, com construção em camada dupla para mais calor e dobra alta. A mescla o deixa leve, mas quente, e não há forro separado. Tamanho único, em Snow White ou Black.',
    specs: [
      'Mescla de mohair, 50 % mohair, 32 % poliamida, 18 % lã merino. Sem forro separado',
      'Tamanho único',
      'Snow White ou Black',
      'Lavar com cores semelhantes, secar na horizontal',
      'Construção em camada dupla, dobra alta',
    ],
    specLabels: [undefined, undefined, undefined, undefined, 'Características'],
  },
  'halti-tiilo-mittens': {
    name: 'Luva mitene Halti Tiilo II',
    description:
      'Luvas mitene da Halti com isolamento para atividades ao ar livre no inverno, em tecido DrymaxX® impermeável e corta-vento. Por dentro vai um enchimento Microtherm® de 60 g, a palma é de couro sintético com boa aderência, e há punho interno em malha canelada e ajuste regulável no pulso. Pretas, tamanhos 7 a 12.',
    specs: [
      'Poliéster DrymaxX® com membrana, 100 % poliéster. Punho em malha canelada, 100 % poliéster. Palma de couro sintético, 100 % poliuretano',
      'Enchimento Microtherm® de 60 g',
      '7, 8, 9, 10, 11, 12',
      'Preto',
      'Lavar separadamente',
    ],
    specLabels: [undefined, 'Isolamento', undefined, undefined, undefined],
  },
  'halti-warm-merino-socks': {
    name: 'Meias quentes de lã merino Halti',
    description:
      'Meias de lã merino da Halti em malha atoalhada grossa, fabricadas na Finlândia e sem costura. Por isso ficam bem ajustadas em botas de esqui, calçados de inverno e botas de snowboard. O atoalhado retém ar e aquece, e o cano canelado não escorrega. Use sozinhas ou por cima de um par de meias finas.',
    specs: [
      'Mescla de lã merino, 62 % lã merino, 36 % poliamida, 2 % elastano',
      '34-36, 37-39, 40-42, 43-45, 46-48',
      'Dark Sea Green ou Asphalt',
      '0,1 kg',
      'Fabricadas na Finlândia, produto com o selo Avainlippu (Key Flag)',
      'Malha atoalhada grossa, sem costura, cano canelado que não escorrega',
    ],
    specLabels: [undefined, undefined, undefined, undefined, undefined, 'Características'],
  },
  'north-outdoor-kaisla-beanie': {
    name: 'Gorro de merino North Outdoor Kaisla, café',
    description:
      'Gorro grosso em ponto brioche de 100 % lã merino livre de mulesing, tricotado na própria malharia da North Outdoor em Oulu. A North Outdoor recomenda o gorro do outono ao fim do inverno, tanto em passeios pela cidade quanto em trilhas na natureza. Tamanho único, na cor café.',
    specs: [
      '100 % lã merino, livre de mulesing, ponto brioche',
      'Tamanho único',
      'Café',
      'Fabricado na própria malharia da North Outdoor em Oulu, Finlândia',
    ],
  },
  'north-outdoor-polku-neck-tube': {
    name: 'Gola tubular de merino North Outdoor Polku, amêndoa',
    description:
      'Gola tubular grossa de 100 % lã merino livre de mulesing, em malha canelada 1x1 bem fechada. É alta o bastante para usar como cachecol, puxar como capuz ou cobrir o rosto. Tamanho único, na cor amêndoa.',
    specs: [
      '100 % lã merino, livre de mulesing, malha canelada 1x1',
      'Tamanho único',
      'Amêndoa',
      'Cachecol, capuz ou proteção para o rosto',
    ],
    specLabels: [undefined, undefined, undefined, 'Uso'],
  },
  'north-outdoor-hirsi-socks': {
    name: 'Meias de lã merino North Outdoor Hirsi, amêndoa',
    description:
      'Meias leves de lã merino feitas na própria malharia da North Outdoor em Oulu. Têm 80 % de merino livre de mulesing e 20 % de poliamida, que aumenta a durabilidade. Funcionam melhor dentro de casa, sozinhas ou por cima de outro par de meias. Aceitam lavagem delicada na máquina, embora raramente precisem.',
    specs: [
      '80 % lã merino, livre de mulesing, 20 % poliamida',
      '35-38, 39-42, 43-46',
      'Amêndoa',
      'Fabricadas na própria malharia da North Outdoor em Oulu, Finlândia',
      'Lavagem delicada na máquina',
    ],
  },
  'north-outdoor-avery-mittens': {
    name: 'Luva mitene de fleece de lã North Outdoor Avery, latte',
    description:
      'Luvas mitene em uma mescla leve de fleece de lã italiano com 63 % de lã reciclada, forradas por dentro com 100 % lã merino. O forro de merino afasta a umidade e retém o calor, e o caimento justo, mas flexível, preserva a sensibilidade na hora de segurar as coisas. Tamanhos S e M, na cor latte.',
    specs: [
      'Mescla de fleece de lã italiano, 63 % lã reciclada. Forro 100 % lã merino',
      'S, M',
      'Latte',
      'Ao ar livre e na cidade',
    ],
    specLabels: [undefined, undefined, undefined, 'Uso'],
  },
  'makia-alvar-beanie': {
    name: 'Gorro de merino Makia Alvar',
    description:
      'Gorro da Makia em 100 % lã merino, fabricado na Finlândia. A lã é livre de mulesing, e o gorro vem em tamanho único.',
    specs: [
      '100 % lã merino, livre de mulesing',
      'Tamanho único',
      'Fabricado na Finlândia',
    ],
  },
  'makia-stellar-scarf': {
    name: 'Cachecol de merino Makia Stellar',
    description:
      'Cachecol da Makia feito de 100 % lã merino. Vem em tamanho único.',
    specs: [
      '100 % lã merino',
      'Tamanho único',
    ],
  },
  'makia-freja-mittens': {
    name: 'Luva mitene acolchoada Makia Freja',
    description:
      'Luvas mitene acolchoadas da Makia com enchimento de pluma sintética Sorona®, um isolamento em parte de origem vegetal que respira e retém o calor. Uma coluna d\'água de 3000 mm ajuda a manter as mãos secas em chuva fraca. Tamanhos S e M.',
    specs: [
      'Pluma sintética Sorona®, em parte de origem vegetal',
      '3000 mm',
      'S, M',
    ],
    specLabels: ['Isolamento', 'Coluna d\'água', undefined],
  },
  'makia-sibelius-beanie': {
    name: 'Gorro de merino Makia Sibelius',
    description:
      'O gorro Sibelius da Makia, feito de 100 % lã merino. Vem em tamanho único.',
    specs: [
      '100 % lã merino',
      'Tamanho único',
    ],
  },
  'nb-moomin-christmas-sockbox': {
    name: 'Caixa de Natal Moomin com meias, EU 36-42',
    description:
      'Caixa de presente de Natal Moomin já montada, com dois pares de meias em tamanho único, do EU 36 ao 42. As meias são principalmente de algodão, com poliéster, náilon e um pouco de elastano, e este é um produto Moomin oficial.',
    specs: [
      '60 % algodão, 33 % poliéster, 4 % náilon, 2 % elastano, 1 % elastodieno',
      'Tamanho único, EU 36-42',
      '2 pares de meias em caixa de presente',
      'Produto Moomin oficial',
    ],
    specLabels: [undefined, undefined, undefined, 'Licença'],
  },
  'nb-moomin-christmas-box-men': {
    name: 'Caixa de Natal Moomin com meias masculinas, EU 40-45',
    description:
      'Caixa de presente de Natal Moomin já montada, com dois pares de meias masculinas no tamanho EU 40 a 45. A Nordicbuddies diz, por experiência, que elas também servem em pés maiores. As meias são principalmente de algodão, com poliéster, náilon e um pouco de elastano, e este é um produto Moomin oficial.',
    specs: [
      '60 % algodão, 33 % poliéster, 4 % náilon, 2 % elastano, 1 % elastodieno',
      'Tamanho único, EU 40-45',
      '2 pares de meias em caixa de presente',
      'Produto Moomin oficial',
    ],
    specLabels: [undefined, undefined, undefined, 'Licença'],
  },
  'nb-moomintroll-fleece-mittens': {
    name: 'Luva mitene de fleece Moomintroll',
    description:
      'Luvas mitene Moomintroll em fleece de poliéster 100 % reciclado, com forro de acrílico. Elas esticam, então o tamanho único serve na maioria das pessoas, e são um produto Moomin oficial.',
    specs: [
      '100 % poliéster reciclado',
      '100 % acrílico',
      'Tamanho único, elástico, serve na maioria das pessoas',
      'Produto Moomin oficial',
    ],
    specLabels: [undefined, 'Forro', undefined, 'Licença'],
  },
  'nb-moomintroll-chunky-beanie': {
    name: 'Gorro grosso e felpudo Moomintroll, rosa',
    description:
      'Gorro Moomintroll felpudo e grosso, rosa, em tamanho único adulto. O material mistura poliéster, náilon, acrílico, lã e elastano, e é um produto Moomin oficial.',
    specs: [
      'Poliéster, náilon, acrílico, lã e elastano',
      'Adulto, tamanho único',
      'Rosa',
      'Produto Moomin oficial',
    ],
    specLabels: [undefined, undefined, undefined, 'Licença'],
  },
  'sk-nordqvist-tea-calendar': {
    name: 'Calendário de Natal de chás Nordqvist, 27 sachês',
    description:
      'Calendário de Natal de chás da Nordqvist em formato de cubo, com 25 portas e 27 sachês, porque a última porta guarda três. Os sachês incluem chás preto, verde e rooibos e misturas de hibisco, com sabores de Natal como biscoito de gengibre, glögg e canela.',
    specs: [
      '25 portas, 27 sachês de chá. A última porta guarda 3 sachês',
      'Chá preto, verde e rooibos, misturas de hibisco',
      'Nordqvist Oy, Nurmijärvi',
      '6413440000433',
    ],
    specLabels: [undefined, 'Chás', 'Comercializado por', 'EAN'],
  },
  'sk-nordqvist-moomin-tea-calendar': {
    name: 'Calendário de chás Moomin Nordqvist, 24 sachês, lilás',
    description:
      'Calendário de Natal de chás Moomin da Nordqvist, na cor lilás, com 24 sachês em pirâmide em 12 sabores, dois de cada. Chás preto e verde dividem espaço com rooibos sem cafeína, e cada sabor tem nome próprio, de Olet Ihana (Você é um amor) a Muumimamman Voimajuoma (a bebida revigorante da Mamãe Moomin). A tampa abre de um jeito que mantém o calendário em pé, e ele tem certificação Rainforest Alliance.',
    specs: [
      '24 sachês de chá em pirâmide, 12 sabores, 2 de cada',
      '41,5 g',
      'Lilás',
      'Rainforest Alliance',
      'Nordqvist Oy, Nurmijärvi',
      '6413440000679',
    ],
    specLabels: [undefined, undefined, undefined, 'Certificação', 'Comercializado por', 'EAN'],
  },
  'sk-nordic-glogg-concentrate': {
    name: 'Concentrado de glögg Nordic Poikain Parhaat 0,5 l',
    description:
      'Concentrado de glögg sem álcool (0 %), feito à mão com suco de groselha-preta e groselha-vermelha finlandesas e especiarias de verdade. Dilui-se na proporção 1+3, e a Poikain Parhaat o descreve como rico em frutas vermelhas e com tempero quente, um glögg de sabor tradicional.',
    specs: [
      '0,5 l',
      '1+3',
      '0 %',
      'Suco de groselha-preta e groselha-vermelha da Finlândia',
      'Energia 47,7 kcal / 199,58 kJ, gorduras 0,2 g das quais saturadas 0,2 g, carboidratos 11 g dos quais açúcares 11 g, proteínas 0,3 g, sal 0,2 g',
      'Poikain Parhaat Oy Ltd, Tampere',
    ],
    specLabels: [undefined, 'Proporção de diluição', 'Álcool', undefined, 'Informação nutricional por 100 ml', 'Comercializado por'],
  },
  'rj-christmas-coffee': {
    name: 'Café de Natal Gran Palomar 200 g',
    description:
      'Café de Natal Gran Palomar da Cafetoria Roastery, um café orgânico de comércio justo temperado com canela e cardamomo orgânicos. Vem em embalagem de 200 g.',
    specs: [
      '200 g',
      'Canela e cardamomo orgânicos',
      'Comércio justo, orgânico',
      'Cafetoria Roastery Oy',
    ],
    specLabels: [undefined, 'Especiarias', 'Certificação', 'Torrefação'],
  },
  'sk-emendo-santa-sauna-scent': {
    name: 'Aroma de sauna oficial do Papai Noel Emendo 500 ml',
    description:
      'O aroma de sauna oficial do Papai Noel, da Emendo, traz 500 ml com 100 % de óleos essenciais genuínos e nenhuma fragrância sintética. Misture cerca de ½ dl em um balde com cerca de 3 l de água e use como a água comum da sauna.',
    specs: [
      '500 ml',
      'Contém 100 % de óleos essenciais, sem fragrância sintética (parfum)',
      'Cerca de ½ dl em um balde com cerca de 3 l de água',
      '©Santa Claus Foundation™',
      '6417892057458',
    ],
    specLabels: [undefined, 'Composição', 'Uso', 'Licença', 'EAN'],
  },
  'sk-emendo-christmas-sauna-set': {
    name: 'Kit de presente para sauna Emendo Jouluhetki',
    description:
      'Jouluhetki, que em finlandês quer dizer momento de Natal, é um kit de presente para sauna da Emendo. Traz um sabonete com corda, um aroma de sauna e uma esponja de banho, e já vem embalado para presente.',
    specs: [
      'Sabonete com corda, aroma de sauna, esponja de banho',
      '6417892041280',
    ],
    specLabels: [undefined, 'EAN'],
  },
  'sk-emendo-gingerbread-glogg-scent': {
    name: 'Aromas de sauna Emendo, pão de gengibre e glögg, 2 x 10 ml',
    description:
      'Dois aromas de sauna da Emendo, pão de gengibre e glögg, com 10 ml cada, feitos de óleos essenciais 100 % genuínos. Pingue de 2 a 6 gotas em uma concha de água e jogue sobre as pedras.',
    specs: [
      '2 x 10 ml',
      'Pão de gengibre, glögg',
      'Feito de 100 % de óleos essenciais',
      'De 2 a 6 gotas em uma concha de água',
      '6417892021060',
    ],
    specLabels: [undefined, 'Aromas', 'Composição', 'Uso', 'EAN'],
  },
  'sk-aromageddon-gingerbread-scent': {
    name: 'Aroma para sauna Aromageddon Piparipyörre 15 ml',
    description:
      'O Piparipyörre da Aromageddon (redemoinho de biscoito de gengibre) leva para a sauna um aroma quente e condimentado de canela. Ele tem uma nota de biscoito de gengibre. Pingue de 2 a 4 gotas em uma concha de água e use sempre diluído, nunca despejado direto sobre o aquecedor da sauna.',
    specs: [
      '15 ml',
      'Canela com nota de biscoito de gengibre',
      'De 2 a 4 gotas em uma concha de água, sempre diluído',
      'Aromageddon Oy, Espoo',
    ],
    specLabels: [undefined, 'Aroma', 'Uso', 'Comercializado por'],
  },
  // Vaatevalikoiman laajennus 7.11.2026
  'makia-glacier-parka': {
    name: 'Parka Makia Glacier',
    description:
      'Uma parka de inverno mais longa da Makia, com caimento regular e forro 100 por cento de poliéster reciclado. O tecido externo tem 73 por cento de algodão e 27 por cento de náilon reciclado, e a coluna d\'água de 5000 mm ajuda a barrar uma chuva ocasional. Um cordão interno na cintura permite ajustar o caimento.',
    specs: [
      'Tecido externo 73 % algodão, 27 % náilon reciclado. Forro 100 % poliéster reciclado',
      '5000 mm',
      'Preto',
      'S a XXL',
    ],
    specLabels: [undefined, 'Coluna d\'água', undefined, undefined],
  },
  'makia-maren-parka': {
    name: 'Parka puffer Makia Maren',
    description:
      'Uma parka puffer de comprimento médio e caimento solto da Makia, com enchimento de pluma sintética Sorona® feita 100 por cento de poliéster reciclado. O Sorona® tem origem parcialmente vegetal, é respirável e retém o calor. Um cinto na cintura permite ajustar o caimento quando necessário.',
    specs: [
      'Enchimento 100 % pluma sintética Sorona® de poliéster reciclado',
      'Solto, comprimento médio, cinto na cintura',
      'Vinho escuro',
      'XS a XXL',
    ],
    specLabels: [undefined, 'Caimento', undefined, undefined],
  },
  'makia-helsinki-parka': {
    name: 'Parka Makia Helsinki',
    description:
      'Uma parka de inverno clássica da Makia, com caimento regular, bolsos espaçosos e capuz com pelo sintético removível. Ela é baseada na clássica Raglan Parka da Makia, e o enchimento é de pluma sintética Sorona® feita 100 por cento de poliéster reciclado. O Sorona® tem origem parcialmente vegetal, é respirável e retém o calor.',
    specs: [
      'Enchimento 100 % pluma sintética Sorona® de poliéster reciclado',
      'Pelo sintético removível',
      'Verde-escuro',
      'S a XXL',
    ],
    specLabels: [undefined, 'Capuz', undefined, undefined],
  },
  'makia-else-parka': {
    name: 'Parka Makia Else',
    description:
      'Uma parka de inverno de comprimento médio da Makia, com caimento regular e capuz forrado com pelo sintético removível. O enchimento é de pluma sintética Sorona® feita 100 por cento de poliéster reciclado, e um regulador oculto na cintura permite ajustar o caimento.',
    specs: [
      'Enchimento 100 % pluma sintética Sorona® de poliéster reciclado',
      'Forro de pelo sintético removível',
      'Off-white',
      'XS a XXL',
    ],
    specLabels: [undefined, 'Capuz', undefined, undefined],
  },
  'makia-frost-knit': {
    name: 'Suéter de tricô Makia Frost',
    description:
      'Um suéter de tricô de caimento regular da Makia, em mescla de poliéster, com acabamento em degradê. Tamanhos S a XXL.',
    specs: [
      'Mescla de poliéster',
      'Degradê',
      'S a XXL',
    ],
    specLabels: [undefined, 'Cores', undefined],
  },
  'makia-salla-knit': {
    name: 'Suéter gola alta de merino Makia Salla',
    description:
      'Um suéter de gola alta e caimento regular da Makia, tricotado em lã merino 100 por cento. Detalhes em tricô ajour (vazado) percorrem o corpo e as mangas. Tamanhos XS a XXL.',
    specs: [
      '100 % lã merino',
      'Detalhes em tricô ajour no corpo e nas mangas',
      'XS a XXL',
    ],
    specLabels: [undefined, 'Detalhes', undefined],
  },
  'makia-saarni-knit': {
    name: 'Suéter de merino Makia Saarni',
    description:
      'Um suéter de caimento regular da Makia, tricotado em lã merino 100 por cento. Tamanhos S a XXL.',
    specs: [
      '100 % lã merino',
      'S a XXL',
    ],
  },
  'makia-siina-knit': {
    name: 'Suéter em mescla de lã Makia Siina',
    description:
      'Um suéter de mangas largas e caimento regular da Makia, tricotado em mescla de lã. A mescla de lã deixa o tricô com um toque mais encorpado. Tamanhos XS a XXL.',
    specs: [
      'Mescla de lã',
      'Largas',
      'XS a XXL',
    ],
    specLabels: [undefined, 'Mangas', undefined],
  },
  'halti-ascloud-ski-jacket-women': {
    name: 'Jaqueta puffer de esqui Halti Ascloud, feminina',
    description:
      'Uma jaqueta puffer de esqui feminina da Halti, com isolamento Microtherm®, saia de neve fixa e bolso com zíper para o passe de esqui. O tecido externo tem impermeabilidade de 10000 mm e respirabilidade de 10000 g/m²/24 h. O capuz e a barra são ajustáveis, as mangas têm punhos internos de Lycra, e a Halti a projetou tanto para a cidade quanto para as pistas.',
    specs: [
      'Matt Memory, 65 % poliéster reciclado, 35 % poliéster',
      '10000 mm',
      '10000 g/m²/24 h',
      '1,0 kg',
      '34, 36, 38, 40, 42, 44, 46',
      'Várias cores: Crocus Petal, Seedpearl White, Dark Sea Green, Black',
    ],
    specLabels: [undefined, 'Impermeabilidade', 'Respirabilidade', undefined, undefined, undefined],
  },
  'halti-ascale-ii-ski-jacket-men': {
    name: 'Jaqueta puffer de esqui Halti Ascale II, masculina',
    description:
      'Uma jaqueta puffer de esqui masculina da Halti, com isolamento Microtherm® Arcty de 160 g, saia de neve fixa e bolso com zíper para o passe de esqui. O tecido externo fosco tem tratamento hidrorrepelente Rudolf BIONIC-FINISH®, impermeabilidade de 10000 mm e respirabilidade de 10000 g/m²/24 h. Ela tem punhos internos de Lycra e aba interna de proteção em todo o comprimento, e a Halti a projetou para ser usada com calça de esqui ou com jeans.',
    specs: [
      'Waterproof Taslan, 50 % poliéster reciclado, 50 % poliéster',
      '10000 mm',
      '10000 g/m²/24 h',
      '1,0 kg',
      'S, M, L, XL, XXL, XXXL',
      'Dark Sea Green, Black',
    ],
    specLabels: [undefined, 'Impermeabilidade', 'Respirabilidade', undefined, undefined, undefined],
  },
  'halti-carvey-ii-ski-pants-women': {
    name: 'Calça de esqui Halti Carvey II DX, feminina',
    description:
      'Calça de esqui feminina impermeável da Halti em tecido DrymaxX® elástico em 4 direções, com todas as costuras seladas e suspensórios removíveis. O tecido DrymaxX® tem impermeabilidade de 15000 mm e respirabilidade de 15000 g/m²/24 h, e o corte reto fica entre o justo e o solto. A cintura é ajustável, as barras são reforçadas, e há polainas para neve, bolsos laterais com zíper e um bolso na coxa com zíper hidrorrepelente.',
    specs: [
      'DrymaxX® NN com elasticidade em 4 direções, 50 % poliéster reciclado, 50 % poliéster. Stretch Cordura, 96 % poliéster, 4 % elastano. Sem forro separado',
      '15000 mm',
      '15000 g/m²/24 h',
      '0,8 kg',
      '34, 36, 38, 40, 42, 44, 46, 48',
      'Várias cores: Dark Sea Green, Black, Seedpearl White, Vivid Purple, Lemon Pepper Beige',
    ],
    specLabels: [undefined, 'Impermeabilidade', 'Respirabilidade', undefined, undefined, undefined],
  },
  'halti-carvey-ii-ski-pants-men': {
    name: 'Calça de esqui Halti Carvey II DX, masculina',
    description:
      'Calça de esqui masculina impermeável da Halti em tecido DrymaxX® elástico em 4 direções, com todas as costuras seladas e suspensórios removíveis. Ela tem acabamento hidrorrepelente DWR, e o tecido DrymaxX® tem impermeabilidade de 15000 mm e respirabilidade de 15000 g/m²/24 h. A modelagem de esqui tem corte reto entre o justo e o solto, com cintura ajustável, barras reforçadas, polainas para neve, bolsos laterais com zíper e um bolso na coxa com zíper hidrorrepelente.',
    specs: [
      'DrymaxX® NN com elasticidade em 4 direções, 50 % poliéster reciclado, 50 % poliéster. Stretch Cordura, 96 % poliéster, 4 % elastano',
      '15000 mm',
      '15000 g/m²/24 h',
      '0,9 kg',
      'XS, S, M, L, XL, XXL, XXXL, 4XL',
      'Várias cores: Dress Blues, Black, Dark Sea Green, Tea Green, Halti Red, Electric Blue Lemonade',
    ],
    specLabels: [undefined, 'Impermeabilidade', 'Respirabilidade', undefined, undefined, undefined],
  },
  'halti-kevo-2-winter-boots-men': {
    name: 'Bota de inverno Halti Kevo 2 DX, masculina',
    description:
      'Bota de inverno masculina de cadarço da Halti, com meia de membrana DrymaxX® impermeável e respirável e forro têxtil quente. O cabedal é de couro sintético fácil de limpar, feito com PU à base d\'água, sobre uma entressola Phylon leve e amortecedora e um solado de borracha com boa aderência. A Halti a projetou para longos passeios ao ar livre no inverno, e a palmilha de formato anatômico é removível.',
    specs: [
      'Couro sintético, 80 % poliuretano, 20 % poliéster reciclado. Tecido de malha densa, 100 % poliéster reciclado. Membrana DrymaxX®',
      'Entressola Phylon, solado de borracha, palmilha anatômica de EVA removível',
      '1,1 kg',
      '38, 39, 40, 41, 42, 43, 44, 45, 46',
      'Otter Brown',
      'Limpar com esponja úmida e sabão neutro. Secar em temperatura ambiente ou a no máximo 40 °C, nunca sobre o aquecedor nem em sauna quente',
    ],
    specLabels: [undefined, 'Solado', undefined, undefined, undefined, undefined],
  },
  'halti-metso-mid-winter-boots-men': {
    name: 'Bota de inverno Halti Metso Mid DX, masculina',
    description:
      'Bota de inverno masculina de cadarço da Halti, com isolamento Thinsulate™ e forro quente de pelúcia têxtil. Por dentro há uma meia de membrana DrymaxX® impermeável, e o cabedal combina camurça, couro PU e tecido macio. A palmilha Comfort+ removível e amortecedora tem formato anatômico. A Halti indica o lazer como uso principal, e o solado de borracha TPR tem aderência em diferentes superfícies.',
    specs: [
      'Camurça, 100 % couro. Couro PU, 50 % poliéster, 50 % poliuretano. Tecido macio, 100 % poliéster',
      'Solado TPR, palmilha anatômica Comfort+ removível',
      '1,1 kg',
      '40, 41, 42, 43, 44, 45, 46, 47',
      'Apple Cinnamon Brown',
      'Limpar com esponja úmida e sabão neutro. Secar em temperatura ambiente ou a no máximo 40 °C, nunca sobre o aquecedor nem em sauna quente. Guardar em local seco e ventilado',
    ],
    specLabels: [undefined, 'Solado', undefined, undefined, undefined, undefined],
  },
  'halti-skene-winter-boots-women': {
    name: 'Bota de inverno Halti Skene DX, feminina',
    description:
      'Bota de inverno feminina da Halti, com zíper na parte interna para calçar com facilidade e cadarço para regular o ajuste. A meia de membrana DrymaxX® e o forro quente de pelúcia têxtil mantêm os pés secos e aquecidos com o tempo instável, e a palmilha térmica bloqueia o frio que vem de baixo. A entressola Phylon leve aumenta o conforto, e o solado de borracha tem aderência em superfícies de inverno.',
    specs: [
      'Poly pongee, 100 % poliéster. Camurça, 100 % couro. Membrana DrymaxX®',
      'Entressola Phylon, solado de borracha, palmilha térmica de EVA',
      '0,8 kg',
      '36, 37, 38, 39, 40, 41, 42',
      'Fog Beige, Glacier Grey',
      'Limpar com esponja úmida e sabão neutro. Secar em temperatura ambiente ou a no máximo 40 °C, nunca sobre o aquecedor nem em sauna quente',
    ],
    specLabels: [undefined, 'Solado', undefined, undefined, undefined, undefined],
  },
  'halti-sletta-zip-winter-boots-women': {
    name: 'Bota de inverno Halti Sletta Zip DX, feminina',
    description:
      'Bota de inverno feminina da Halti, macia e de cano médio, com zíper, forro de fleece, enchimento Thinsulate™ e membrana DrymaxX® impermeável. O solado de borracha Halti GripmaxX Arctic foi projetado para neve e neve derretida e fica sob uma entressola Phylon leve e amortecedora. A estrutura tipo meia ajuda no ajuste, e a palmilha Thermo é removível.',
    specs: [
      'Tecido liso tipo tafetá com cabedal macio matelassê e reforços de camurça, 100 % poliéster. Camurça, 100 % couro',
      'Solado de borracha Halti GripmaxX Arctic, entressola Phylon, palmilha Thermo removível',
      '0,7 kg',
      '36, 37, 38, 39, 40, 41, 42',
      'Apple Cinnamon Brown, Black/White',
      'Limpar com esponja úmida e sabão neutro. Secar em temperatura ambiente ou a no máximo 40 °C, nunca sobre o aquecedor nem em sauna quente',
    ],
    specLabels: [undefined, 'Solado', undefined, undefined, undefined, undefined],
  },
  'sk-suomi-foam-finger': {
    name: 'Mão de espuma de torcedor Suomi, 23 x 45 cm',
    description:
      'Mão de espuma para torcedor, com 23 x 45 cm, da linha Suomi da Happy Orange. Ela foi feita para jogos, eventos e outras ocasiões em que você quer se destacar na multidão. A mão azul traz a palavra FINLAND e a bandeira da Finlândia.',
    specs: [
      '23 x 45 cm',
      'FINLAND e a bandeira da Finlândia sobre fundo azul',
      '6430080071500',
    ],
    specLabels: [undefined, 'Estampa', 'EAN'],
  },
  'sk-suomi-drawstring-bag': {
    name: 'Mochila saco Suomi, bandeira da Finlândia',
    description:
      'Uma mochila saco da Tammer com a bandeira da Finlândia. Ela é prática para ir aos jogos e acompanhar a torcida, e também serve como suvenir, lembrança ou presente.',
    specs: [
      'Bandeira da Finlândia',
      '6410413343443',
    ],
    specLabels: ['Estampa', 'EAN'],
  },
  'sk-suomi-braces': {
    name: 'Suspensório Suomi, azul',
    description:
      'Suspensório azul com costas em H, de 3,5 cm de largura, com SUOMI, FINLAND e a bandeira da Finlândia ao longo da alça. Atrás, ele prende com dois clipes inteiramente de metal que seguram firme. O design é da Suomikauppa.fi e a fabricação, da Helsingin Olkain, e ele leva o selo Avainlippu (Bandeira-Chave).',
    specs: [
      '3,5 cm de largura',
      'Azul com SUOMI, FINLAND e a bandeira da Finlândia',
      'Costas em H, dois clipes inteiramente de metal atrás',
      'Design da Suomikauppa.fi, fabricação da Helsingin Olkain',
      'Avainlippu (Bandeira-Chave)',
    ],
    specLabels: [undefined, undefined, 'Fixação', 'Design e fabricação', 'Selo'],
  },
  'sk-suomi-spiky-wig': {
    name: 'Peruca espetada de torcedor Suomi',
    description:
      'Uma peruca espetada de torcedor da linha Suomi da Happy Orange, feita para jogos, eventos e outras ocasiões em que você quer se destacar. Pontas espetadas azuis e brancas saem de uma faixa azul com a bandeira da Finlândia.',
    specs: [
      'Azul e branco',
      'Bandeira da Finlândia na faixa',
      '6430080071456',
    ],
    specLabels: [undefined, 'Estampa', 'EAN'],
  },
  // ── Varusteet Lappiin (gear), 29.11.2026 ──
  'salomon-sentry-pro-otg-goggles': {
    name: 'Óculos de esqui Salomon Sentry Pro OTG',
    description:
      'Cabem por cima de óculos de grau, então na pista você pode continuar usando os seus por baixo. A lente Sigma Green é de categoria 2, a que a loja indica para dias parcialmente nublados.',
    specs: [
      '135 g',
      'Lente Sigma Green',
      '2, tempo parcialmente nublado',
      'Sim (OTG)',
    ],
    specLabels: [undefined, undefined, 'Categoria da lente', 'Por cima de óculos de grau'],
  },
  'smith-blazer-ski-goggles': {
    name: 'Óculos de esqui Smith Blazer',
    description:
      'Uma lente fotocromática que varia entre a categoria 1 e a categoria 2, então o mesmo par serve para uma tarde de pouca luz e para um momento mais claro na mesma descida.',
    specs: [
      'Preto',
      '1 a 2, fotocromática',
    ],
    specLabels: [undefined, 'Categoria da lente'],
  },
  'salomon-pioneer-3-ski-helmet': {
    name: 'Capacete de esqui Salomon Pioneer 3',
    description:
      'Um capacete de esqui Salomon com botão giratório para o ajuste fino, de 430 gramas. Dá para alugar capacete na estação de esqui também, mas o seu já está ajustado à sua cabeça.',
    specs: [
      '430 g',
    ],
  },
  'smith-rodeo-mips-ski-helmet': {
    name: 'Capacete de esqui Smith Rodeo MIPS',
    description:
      'Um capacete adulto com camada MIPS, que reduz as forças de rotação em um impacto oblíquo. Na pista não há ventilação para regular, e segundo a loja ele não fica com cara de gasto depois de uma única temporada.',
    specs: [
      'MIPS contra forças de rotação',
    ],
    specLabels: ['Proteção'],
  },
  'devold-expedition-zip-neck-men': {
    name: 'Blusa com zíper Devold Expedition Merino 235, masculina',
    description:
      'Uma camada grossa de merino de 235 g/m² para o frio de verdade: merino fino de 18,7 mícrons por dentro e merino com 10 % de poliamida por fora. É a camada que vai junto à pele, aquela que as empresas de passeios não emprestam.',
    specs: [
      'Parte interna 100 % lã merino, 18,7 mícrons. Parte externa 90 % lã merino, 20,5 mícrons, e 10 % poliamida',
      'Tecido de 235 g/m²',
    ],
  },
  'devold-expedition-zip-neck-women': {
    name: 'Blusa com zíper Devold Expedition Merino 235, feminina',
    description:
      'O corte feminino da grossa blusa com zíper Expedition da Devold: merino de 235 g/m² com fibra fina de 18,7 mícrons em contato com a pele. Use por baixo do macacão que uma fazenda de huskies empresta, não no lugar dele.',
    specs: [
      'Parte interna 100 % lã merino, 18,7 mícrons. Parte externa 90 % lã merino, 20,5 mícrons, e 10 % poliamida',
      'Tecido de 235 g/m²',
    ],
  },
  'stanley-classic-bottle-094': {
    name: 'Garrafa térmica Stanley Legendary Classic 0,94 l',
    description:
      'Uma garrafa térmica de aço inoxidável que comporta 9,4 dl, bebida quente suficiente para uma longa espera pela aurora boreal ou para um dia de esqui. Pesa 693 gramas e foi feita para aguentar pancadas.',
    specs: [
      '9,4 dl',
      '30,8 x 9,2 cm',
      '693 g',
      'Aço inoxidável',
    ],
  },
  'petzl-tikka-core-headlamp': {
    name: 'Lanterna de cabeça Petzl Tikka Core 450 lm',
    description:
      '450 lúmens, três níveis de intensidade e uma luz vermelha que preserva a visão noturna enquanto você olha o céu. É recarregável e também funciona com pilhas AAA se a bateria enfraquecer no frio.',
    specs: [
      '84 g',
      'Até 450 lm',
      'Até 75 m',
      'Bateria recarregável ou pilhas AAA',
    ],
    specLabels: [undefined, 'Potência luminosa', 'Alcance', 'Alimentação'],
  },
  'black-diamond-storm-headlamp': {
    name: 'Lanterna de cabeça Black Diamond Storm',
    description:
      '550 lúmens e um facho que alcança 137 metros, com quatro cores de luz. Recarregável e com 102 gramas, para a caminhada da cabana até a sauna na noite polar.',
    specs: [
      '102 g',
      'Até 550 lm',
      'Até 137 m',
      '4 a 70 h conforme o modo',
    ],
    specLabels: [undefined, 'Potência luminosa', 'Alcance', 'Autonomia'],
  },
  'thaw-rc-handwarmer-10k': {
    name: 'Aquecedor de mãos recarregável e lanterna Thaw, 10 000 mAh',
    description:
      'Aquece dos dois lados a 45, 50 ou 60 °C, então dá para segurá-lo entre as palmas das mãos. Também funciona como lanterna, e a bateria de 10 000 mAh serve de carregador portátil para o celular.',
    specs: [
      '45, 50 e 60 °C',
      '10000 mAh, também carregador portátil',
    ],
    specLabels: ['Níveis de calor', 'Bateria'],
  },
  'kaps-alu-super-insoles': {
    name: 'Palmilhas térmicas Kaps Alu Super',
    description:
      'Palmilhas de inverno com espuma isolante de polietileno sob o tecido superior e, na base, uma camada de alumínio que reflete o calor de volta para o pé. Têm espessura normal, então as botas não ficam mais apertadas.',
    specs: [
      'Tecido superior que retém o calor, espuma isolante de polietileno, camada de alumínio que reflete o calor',
    ],
  },
  'fjallraven-nordic-heater-hat': {
    name: 'Gorro aviador Fjällräven Nordic Heater',
    description:
      'Um gorro aviador para o frio de verdade: pele sintética na aba frontal, nos protetores de orelha e na borda interna, e abas grandes que se fecham sob o queixo quando o vento aperta. Pequenas aberturas na altura das orelhas deixam você ouvir o guia.',
    specs: [
      'Tecido externo corta-vento e impermeável, forrado com pele sintética Arctic Fur 100 % acrílica',
      'Preto',
    ],
  },
  'halti-kenai-mid-2-spike-women': {
    name: 'Calçado de inverno com cravos Halti Kenai Mid 2 DX Spike, feminino',
    description:
      'Calçado de inverno impermeável, de cano até o tornozelo, com cravos de aço para as estradas geladas dos vilarejos e a neve compactada. Membrana DrymaxX®, forro têxtil quente e amortecimento pensado para caminhadas longas.',
    specs: [
      'Cabedal de softshell reciclado com membrana impermeável DrymaxX®, forro têxtil quente',
      'GripmaxX Spike com cravos de aço',
      'Larga',
    ],
    specLabels: [undefined, 'Solado', 'Forma'],
  },
  'icebug-moen-bugrip': {
    name: 'Calçado de inverno com cravos Icebug Moen BUGrip',
    description:
      'Calçado de inverno quente, com forro de fleece e cravos de aço BUGrip com ponta de carbeto, que em piso duro se recolhem em parte para dentro da sola. O cabedal de ripstop reciclado repele a água, mas não tem membrana impermeável.',
    specs: [
      'Cabedal 100 % poliéster ripstop reciclado, repelente à água, sem membrana impermeável. Forro de fleece',
      'BUGrip, cravos de aço com ponta de carbeto que se adaptam ao piso',
    ],
    specLabels: [undefined, 'Cravos'],
  },
  'devisys-studded-ice-grips': {
    name: 'Antiderrapantes para gelo com cravos Devisys',
    description:
      'Antiderrapantes com cravos que se prendem com uma tira no calcanhar do calçado que você já usa: aderência na rua congelada sem precisar comprar calçado novo.',
    specs: [
      'Tira em volta do calcanhar',
    ],
    specLabels: ['Fixação'],
  },
  'clr-sports-reflective-bands': {
    name: 'Faixas refletivas CLR Sports, 2 unidades',
    description:
      'Duas faixas elásticas com superfície 3M Scotchlite original, para o braço ou o tornozelo. Os vilarejos têm menos iluminação pública do que as cidades, e o motorista enxerga o material refletivo de longe.',
    specs: [
      '2 faixas',
      '35 x 5 cm aberta',
      'Superfície refletiva 3M Scotchlite, fecho de velcro',
    ],
  },
  'savotta-kahakka-15': {
    name: 'Mochila de passeio Savotta Kahakka 15',
    description:
      'Uma mochila de 15 litros para passeios de um dia, da Savotta, em Cordura 1000D resistente e com fechamento enrolável no topo. Tem tamanho de bagagem de mão, então viaja com você na cabine do avião e depois leva a garrafa térmica no passeio.',
    specs: [
      '15 l',
      '42,5 x 25 x 15 cm',
      '1000 g',
      'Cordura 1000D e 500D',
    ],
  },
  'fjallraven-kanken-16': {
    name: 'Mochila Fjällräven Kånken 16 l',
    description:
      'O clássico sueco fabricado desde 1978: 16 litros, 300 gramas e tamanho de bagagem de mão. Tem espaço para uma camada extra, as mitenes e um lanche num dia na neve.',
    specs: [
      '16 l',
      '38 x 27 x 13 cm',
      '300 g',
    ],
  },
  'gv-nyflex-expedition-snowshoes': {
    name: 'Raquetes de neve GV Nyflex Expedition Spin',
    description:
      'Raquetes de neve para adultos do fabricante canadense GV, o primeiro modelo da marca projetado para o mercado europeu. Têm estrutura de compósito, servem para calçados do 37 ao 46 (numeração europeia) e suportam de 27 a 105 kg em neve firme.',
    specs: [
      '71 x 20 cm',
      '1,93 kg',
      'Estrutura de compósito',
      '37 a 46 (numeração europeia)',
      '27 a 105 kg em neve firme, 27 a 68 kg em neve profunda',
    ],
    specLabels: [undefined, undefined, undefined, 'Numeração do calçado', 'Carga'],
  },
  'julbo-shield-m-sunglasses': {
    name: 'Óculos de sol Julbo Shield M, categoria 3',
    description:
      'Óculos de categoria 3 para o sol forte do fim do inverno, quando a luz de março e abril reflete na neve. Armação em tamanho menor, 42 gramas.',
    specs: [
      '42 g',
      'Armação cinza, lente rosa Spectron 3CF',
      '3, tempo ensolarado',
    ],
    specLabels: [undefined, undefined, 'Categoria da lente'],
  },
  'marttiini-fire-steel': {
    name: 'Pederneira Marttiini',
    description:
      'Uma pederneira da Marttiini, de Rovaniemi: segure firme o bastão e o raspador e solte uma chuva de faíscas sobre casca de bétula ou isca para fogo na fogueira do abrigo laavu.',
    specs: [
      'Bastão de pederneira e raspador',
    ],
  },
  'thermos-king-food-jar-710': {
    name: 'Pote térmico Thermos Stainless King 710 ml',
    description:
      'Um pote térmico de aço inoxidável para sopa ou mingau quente no passeio do dia: 7,1 dl e 470 gramas. No abrigo laavu, o almoço ainda está quente.',
    specs: [
      '7,1 dl',
      '188 x 96 mm',
      '470 g',
      'Aço inoxidável',
    ],
  },
  'reima-stavanger-overall': {
    name: 'Macacão de inverno Reima Stavanger, infantil',
    description:
      'Um macacão de inverno acolchoado da marca finlandesa Reima, com tecido externo laminado de poliamida parcialmente reciclada e enchimento de poliéster reciclado. Como é de uma peça só, a neve não acha brecha para entrar durante um dia inteiro ao ar livre.',
    specs: [
      'Tecido externo 59 % poliamida reciclada, 41 % poliamida, laminado de poliuretano. Forro 55 % poliéster reciclado, 45 % poliéster. Enchimento 90 % poliéster reciclado Repreve, 10 % poliéster reciclado',
    ],
  },
  'reima-kumpula-winter-jacket': {
    name: 'Jaqueta de inverno Reima Kumpula, infantil',
    description:
      'Uma jaqueta de inverno comprida e bem quente para crianças, com tecido externo laminado de poliéster 100 % reciclado. Com uma calça de inverno, serve para a criança maior que já não usa macacão.',
    specs: [
      'Tecido externo 100 % poliéster reciclado com laminado de poliuretano. Forro de poliéster',
    ],
  },
  'halti-tornio-jr-dx-boots': {
    name: 'Bota de inverno Halti Tornio Jr DX, infantil',
    description:
      'Bota de inverno infantil com isolamento Thinsulate™ e membrana impermeável DrymaxX®, para brincar, resolver coisas na rua e fazer trilhas. Ao contrário de muitos solados de trekking, este não fica duro e escorregadio no frio.',
    specs: [
      'Isolamento Thinsulate™, membrana impermeável DrymaxX®',
      'Larga',
    ],
    specLabels: [undefined, 'Forma'],
  },
  'atomic-four-jr-ski-helmet': {
    name: 'Capacete de esqui Atomic Four Jr, infantil',
    description:
      'Segundo a loja, a construção Holo Core da Atomic absorve impactos cerca de 30 % melhor do que exigem as normas para capacetes de esqui. O forro removível deixa o capacete caber por cima de um gorro e pode ir à máquina de lavar.',
    specs: [
      'In-Mold, Holo Core',
      'Forro removível, lavável na máquina',
    ],
    specLabels: ['Construção', undefined],
  },
  'reima-lapanen-wool-mittens': {
    name: 'Luvas mitene de lã Reima Lapanen, infantis',
    description:
      'Mitenes infantis com 70 % de lã e forro de fleece de poliéster reciclado. A lã continua aquecendo mesmo úmida, e sempre acaba entrando neve nas mitenes.',
    specs: [
      'Tecido externo 70 % lã, 30 % poliamida. Forro de fleece de poliéster reciclado',
    ],
  },
  'reima-starrie-balaclava': {
    name: 'Balaclava Reima Starrie, para crianças pequenas',
    description:
      'Uma balaclava de lã merino para crianças pequenas, com forro de algodão e protetores corta-vento nas orelhas. Mantém as bochechas e o pescoço cobertos sob o capuz do macacão quando venta.',
    specs: [
      'Lã merino, forro de algodão, protetores de orelha corta-vento',
    ],
  },
  'north-outdoor-sensitive-jr-overall': {
    name: 'Macacão segunda pele de merino North Outdoor Sensitive 225, infantil',
    description:
      'Uma segunda pele inteiriça da North Outdoor, de Oulu: merino quente por fora e viscose de bambu macia em contato com a pele, então não pinica. As costuras planas e o protetor de zíper sob o queixo a deixam confortável sob outras camadas o dia todo.',
    specs: [
      'Lã merino, viscose e poliamida; viscose de bambu em contato com a pele',
      'Preto',
    ],
  },
  'north-outdoor-all-day-socks-jr': {
    name: 'Meias de merino listradas North Outdoor All Day, infantis',
    description:
      'Meias infantis listradas de merino livre de mulesing, que ficam no lugar dentro da bota. Vale ter dois pares: um no pé e outro secando.',
    specs: [
      'Lã merino livre de mulesing, poliamida, poliéster',
      'Preto e off-white',
    ],
  },
}
