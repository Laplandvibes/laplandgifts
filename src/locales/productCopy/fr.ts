import type { ProductCopyMap } from './index'

/**
 * Tuotteiden ranskankieliset tekstit. Rakenne ja säännöt: ks. de.ts.
 *
 * `specs` on positionaalinen: indeksi vastaa `product.details.specs`-taulukon
 * järjestystä lähdedatassa. `specLabels` samoin, ja siinä on arvo vain niillä
 * riveillä joilla on oma otsikko (`key: 'other'`).
 *
 * Lukuja, mittayksiköitä, tuotekoodeja ja EAN-numeroita ei käännetä eikä
 * muunneta. Numerofragmentit kopioidaan lähteestä sellaisinaan, myös
 * välilyöntien osalta; vain desimaalierotin vaihtuu pilkuksi ranskalaisen
 * tavan mukaan.
 */
export const PRODUCT_COPY_FR: ProductCopyMap = {
  'iittala-aalto-vase-160': {
    name: 'Vase Iittala Alvar Aalto 160 mm, transparent',
    description:
      'Alvar Aalto a dessiné cette vague en 1936 et Iittala la souffle toujours à la bouche, si bien que le contour diffère un peu d’une pièce à l’autre. La taille 160 mm est celle que l’on a en tête quand le nom est prononcé.',
    specs: [
      'Hauteur 16 cm, largeur 20,5 cm',
      'Verre',
      'Transparent',
      '1,44 kg brut',
      'Lavage à la main uniquement',
      'Verre soufflé à la bouche, forme asymétrique',
      'Alvar Aalto, Iittala Alvar Aalto Collection',
      '999-01, EAN 6411920004445',
    ],
    specLabels: [
      undefined,
      undefined,
      undefined,
      undefined,
      undefined,
      'Fabrication',
      'Designer et collection',
      'Référence et EAN',
    ],
  },
  'iittala-kivi-candleholder': {
    name: 'Photophore Iittala Kivi 60 mm, gris',
    description:
      'Un photophore en verre pressé de Heikki Orvola, 6 cm de haut, qui transforme une bougie chauffe-plat en bloc de couleur. C’est la façon la moins chère de posséder une pièce Iittala et il survit au bagage à main.',
    specs: [
      '6,5 x 6,5 cm, hauteur 6 cm',
      'Verre',
      'Gris',
      '0,338 kg brut',
      'Lavage à la main uniquement',
      'Heikki Orvola, Iittala Kivi',
      '1003-03, EAN 6411920039676',
    ],
    specLabels: [undefined, undefined, undefined, undefined, undefined, 'Designer et collection', 'Référence et EAN'],
  },
  'marimekko-unikko-mug': {
    name: 'Mug Marimekko Unikko 25 cl',
    description:
      'Maija Isola a dessiné le coquelicot Unikko en 1964, après que Marimekko eut interdit les imprimés floraux, et le motif a survécu à l’interdiction. Ce mug en grès contient 25 cl et met l’imprimé sur la table du petit-déjeuner plutôt qu’au mur.',
    specs: [
      '25 cl',
      'Diamètre 8 cm, hauteur 9,5 cm',
      'Grès',
      'Blanc, vert foncé, beige et sable clair',
      '0,276 kg brut',
      'Motif de Maija Isola, mug de Sami Ruotsalainen',
      '666236-01, EAN 6411255152033',
    ],
    specLabels: [
      undefined,
      undefined,
      undefined,
      undefined,
      undefined,
      'Designers',
      'Référence et EAN',
    ],
  },
  'halti-tokoi-dx-jacket': {
    name: 'Veste coquille Halti Tokoi DX, homme',
    description:
      'Une coquille résistante aux intempéries, toutes coutures étanchées, avec une doublure légère et une capuche réglable, coupée assez large pour porter un pull en laine dessous. Halti livre uniquement en Finlande continentale.',
    specs: [
      'DrymaxX Sleek Twill, un tissu 2 couches imperméable et coupe-vent avec membrane DrymaxX. Composition 50 % polyester recyclé et 50 % polyester',
      'Doublure polyester douce, 100 % polyester recyclé',
      '10000 mm',
      '10000 g/m²/24 h',
      '0,9 kg',
      'S, M, L, XL, XXL, XXXL',
      'Fossil Beige, Four Leaf Clover Green, Black',
      'Toutes coutures étanchées, capuche fixe réglable, col montant haut, fermeture à glissière frontale 2 sens, aération en mesh, poches zippées, poche intérieure à bouton pression, bas de manches réglables, rabat anti-vent, détails réfléchissants',
      'Laver sur l’envers avec des couleurs similaires et fermer d’abord les fermetures. Maximum 30 °C, procédé doux. Ne pas blanchir, ne pas sécher en machine, ne pas repasser, ne pas nettoyer à sec',
    ],
    specLabels: [
      undefined,
      'Doublure',
      'Imperméabilité',
      'Respirabilité',
      undefined,
      undefined,
      undefined,
      'Caractéristiques',
      undefined,
    ],
  },
  'makia-merino-beanie': {
    name: 'Bonnet Makia Merino',
    description:
      'Un bonnet nordique sobre en laine mérinos, qui équilibre température et humidité quand on passe d’un café chauffé au froid de la rue. Pas de logo grand comme un poing sur le devant.',
    specs: [
      '100 % laine mérinos, côtes anglaises jauge 8, sans mulesing',
      'Taille unique',
      'Dark Brown',
      'Fabriqué en Finlande, matière fabriquée en Italie',
      'Laver avec des couleurs similaires en cycle délicat, sécher à plat et remettre en forme. Aérer suffit souvent au lieu de laver. Des bouloches peuvent apparaître à l’usage',
    ],
  },
  'makia-aurora-hoodie': {
    name: 'Sweat à capuche Makia Aurora',
    description:
      'Un sweat à capuche coupe droite en 100 pour cent coton biologique de la marque helsinkienne Makia. Assez épais pour servir de couche extérieure à l’intérieur et lors des soirées douces d’automne.',
    specs: [
      '100 % coton biologique, molleton french terry 370 g',
      'S, M, L, XL, XXL',
      'Carbon Black',
      'Coupe droite, cordons à la capuche, poche kangourou, bord-côte à la base et aux poignets, étiquettes tissées en polyester recyclé',
      'Fabriqué en Turquie, matière fabriquée en Turquie',
      'Laver sur l’envers avec des couleurs similaires. Ne pas repasser sur l’imprimé. Rétrécissement maximal 5 %. Remettre en forme encore humide',
    ],
    specLabels: [undefined, undefined, undefined, 'Coupe et détails', undefined, undefined],
  },
  'halti-kroka-mitten': {
    name: 'Moufle Halti Kroka II',
    description:
      'Une moufle coupe-vent avec 60 g d’isolation et une paume à grip silicone, coupée unisexe. La moufle bat le gant quand le vent se lève, parce que les doigts se réchauffent entre eux.',
    specs: [
      'Softshell Stormwall, 50 % polyester et 50 % polyester recyclé. Polaire douce 100 % polyester. Poignets en maille lycra',
      'Microtherm Dynamic 60 g, doublure Active Dry soft touch, 100 % polyester recyclé',
      '0,1 kg',
      '06, 07, 08, 09, 10, 11, 12',
      'Noir',
      'Laver séparément à 30 °C en cycle doux. Ne pas blanchir, ne pas sécher en machine, ne pas repasser, ne pas nettoyer à sec',
      '084-0757',
    ],
    specLabels: [
      undefined,
      'Isolation et doublure',
      undefined,
      undefined,
      undefined,
      undefined,
      'Référence',
    ],
  },
  'halti-tunturit-ski-socks': {
    name: 'Chaussettes de ski Halti Tunturit',
    description:
      'Chaussettes hautes en mélange mérinos avec rembourrage au tibia et à la cheville, là où la chaussure de ski appuie. Halti indique qu’elles sont fabriquées en Europe.',
    specs: [
      'Mélange laine mérinos : 36 % polyamide, 23 % acrylique, 23 % laine mérinos, 16 % polypropylène, 2 % élasthanne',
      '0,1 kg',
      '34-36, 37-39, 40-42, 43-45, 46-48',
      'Sargasso Sea Blue, Lemon Pepper Beige',
      'Fabriquées en Europe',
      'Rembourrage au tibia et à la cheville, hauteur genou, talon et pointe renforcés, zones de ventilation au tibia et sur le dessus du pied',
      'Maximum 40 °C, procédé normal. Ne pas repasser, ne pas blanchir, ne pas nettoyer à sec, ne pas sécher en machine',
      '087-0471',
    ],
    specLabels: [
      undefined,
      undefined,
      undefined,
      undefined,
      undefined,
      'Caractéristiques',
      undefined,
      'Référence',
    ],
  },
  'north-outdoor-huuru-beanie': {
    name: 'Bonnet mérinos North Outdoor Huuru',
    description:
      'North Outdoor tricote ce bonnet côtelé dans sa propre usine à Oulu, en 100 pour cent mérinos sans mulesing, 18,5 microns. Tricoté en forme plutôt que découpé, donc il reste peu de chutes.',
    specs: [
      '100 % laine mérinos, sans mulesing, 18,5 microns, tricot 270 g/m²',
      'Taille unique',
      'Bleu indigo',
      'Fabriqué à Oulu, Finlande',
      'Aérez-le régulièrement et ne le lavez qu’au besoin. Lessive laine, cycle délicat à 30 °C avec l’essorage le plus faible, sur l’envers',
      'OEKO-TEX, Woolmark',
    ],
    specLabels: [undefined, undefined, undefined, undefined, undefined, 'Certificats'],
  },
  'north-outdoor-pyry-scarf': {
    name: 'Écharpe mérinos North Outdoor Pyry',
    description:
      'Une écharpe large et longue en côtes anglaises, 100 pour cent mérinos, tricotée à Oulu. Assez longue pour s’enrouler de plusieurs façons, ce qui compte quand le vent change de direction sur un fjäll dégagé.',
    specs: [
      '100 % laine mérinos, 18,5 microns, tricot côtes 1/1',
      'Taille unique',
      'Gris porridge',
      'Fabriquée à Oulu, Finlande',
      'Aérez-la régulièrement et ne la lavez qu’au besoin. Lessive laine, cycle délicat à 30 °C avec l’essorage le plus faible, sur l’envers',
      'OEKO-TEX, Woolmark',
    ],
    specLabels: [undefined, undefined, undefined, undefined, undefined, 'Certificats'],
  },
  'north-outdoor-honka-jumper': {
    name: 'Pull mérinos North Outdoor Honka, homme',
    description:
      'Un pull épais en côtes anglaises, 100 pour cent mérinos, coupe décontractée et ligne d’épaule tombante. Lourd à regarder, léger à porter, et tricoté dans l’usine d’Oulu.',
    specs: [
      '100 % laine mérinos, sans mulesing, 18,5 microns, tricot côtelé variable',
      'S, M, L, XL, 2XL, 3XL',
      'Bleu indigo',
      'Fabriqué à Oulu, Finlande',
      'Aérez-le régulièrement et ne le lavez qu’au besoin. Lessive laine, cycle délicat à 30 °C avec l’essorage le plus faible, sur l’envers',
      'OEKO-TEX, Woolmark',
    ],
    specLabels: [undefined, undefined, undefined, undefined, undefined, 'Certificats'],
  },
  'marttiini-lapinleuku-255': {
    name: 'Couteau traditionnel de Laponie Marttiini 255',
    description:
      'Le couteau traditionnel de Laponie, 27 cm au total, avec une lame inoxydable, un manche en bouleau madré verni et un étui en cuir. Marttiini fabrique ses couteaux à Rovaniemi, et cette version du modèle possède une garde.',
    specs: [
      '16 cm',
      'Longueur totale 27 cm',
      'Lame en acier inoxydable, manche en bouleau madré verni, étui en cuir',
      'Couteau et étui en cuir à fermeture pression',
      '255010',
    ],
    specLabels: ['Longueur de lame', undefined, undefined, undefined, 'Référence'],
  },
  'marttiini-napapiirin-puukko': {
    name: 'Couteau Marttiini Cercle polaire',
    description:
      'Un petit couteau du quotidien, 20 cm au total, avec une lame en acier carbone, un manche en bouleau ciré et un étui en cuir brun. L’acier carbone prend un fil plus vif que l’inoxydable mais demande à être huilé, ce que Marttiini rappelle aussi sur sa fiche produit.',
    specs: [
      '9 cm',
      'Longueur totale 20 cm',
      'Lame en acier carbone, manche en bouleau ciré, étui en cuir brun',
      'Séchez toujours soigneusement la lame après usage et huilez-la régulièrement avec une huile non salée',
      '121019',
    ],
    specLabels: ['Longueur de lame', undefined, undefined, undefined, 'Référence'],
  },
  'marttiini-ilves-131': {
    name: 'Marttiini Lynx 131',
    description:
      'Un couteau de 22 cm avec une lame inoxydable, un manche en bouleau madré verni et un étui en cuir brun. Marttiini indique que le modèle Lynx a été dessiné par son fondateur Janne Marttiini dans les années 1930.',
    specs: [
      '11 cm',
      'Longueur totale 22 cm',
      'Lame en acier inoxydable, manche en bouleau madré verni, étui en cuir brun',
      '131010',
    ],
    specLabels: ['Longueur de lame', undefined, undefined, 'Référence'],
  },
  'kupilka-classic-cup-21': {
    name: 'Tasse de camp Kupilka 21, 2,1 dl',
    description:
      'La forme du kuksa dans une matière qui passe au lave-vaisselle : moitié fibre de cellulose de pin, moitié thermoplastique, moulée en Finlande. Elle contient 2,1 dl, pèse 83 grammes et ne brûle pas les doigts autour d’un feu.',
    specs: [
      '2,1 dl',
      '83 g',
      '60 x 93 x 165 mm',
      'Composite de fibres naturelles Kareline, 50 % fibre de cellulose de pin et 50 % thermoplastique, fabriqué avec de l’énergie verte',
      'Finlande',
      'Rincez-la en randonnée comme un kuksa en bois, à la maison elle va au lave-vaisselle. Pas pour le micro-ondes',
      '3021011XX',
    ],
    specLabels: [undefined, undefined, undefined, undefined, undefined, undefined, 'Numéro de modèle'],
  },
  'kupilka-bowl-55': {
    name: 'Bol de camp Kupilka 55, 5,5 dl',
    description:
      'Un bol de 5,5 dl avec une anse assez solide pour le tenir d’une main pendant que l’autre garde la tasse. Même composite finlandais à base de fibre de pin que la tasse, 184 grammes, passe au lave-vaisselle.',
    specs: [
      '5,5 dl',
      '184 g',
      '54 x 154 x 223 mm',
      'Composite de fibres naturelles Kareline, 50 % fibre de cellulose de pin et 50 % thermoplastique, fabriqué avec de l’énergie verte',
      'Finlande',
      'Passe au lave-vaisselle. Pas pour le micro-ondes. Agréé pour le contact avec des aliments chauds et froids',
      '3055013X',
    ],
    specLabels: [undefined, undefined, undefined, undefined, undefined, undefined, 'Numéro de modèle'],
  },
  'kupilka-cutlery-set': {
    name: 'Ensemble de couverts Kupilka',
    description:
      'Cuillère, couteau et fourchette dans le même composite finlandais à base de fibre de bois, 56 grammes l’ensemble. La façon la moins chère de rapporter la matière Kupilka et la plus facile à glisser en bagage à main.',
    specs: [
      'Cuillère, couteau et fourchette',
      '56 g',
      'Composite de fibres naturelles Kareline, 50 % fibre de cellulose de pin et 50 % thermoplastique, fabriqué avec de l’énergie verte',
      'Finlande',
      'Rincez-les en randonnée comme des couverts en bois, à la maison ils vont au lave-vaisselle. Pas pour le micro-ondes',
      '3025025X',
    ],
    specLabels: [undefined, undefined, undefined, undefined, undefined, 'Numéro de modèle'],
  },
  'pentik-posio-mug': {
    name: 'Mug Pentik Posio 0,3 l',
    description:
      'Pentik cuit ce mug à Posio, que l’entreprise présente comme la fabrique de céramique la plus septentrionale du monde, et toute la gamme Posio est décorée de rennes. Lave-vaisselle, four, micro-ondes et congélateur.',
    specs: [
      '0,3 l',
      'Rouge',
      'Fabriqué à Posio, en Laponie, que Pentik présente comme la fabrique de céramique la plus septentrionale du monde',
      'Lave-vaisselle, four électrique, four de cuisson, micro-ondes et congélateur',
      'Posio. Chaque pièce de la gamme est décorée de rennes',
      '12JAO050P41',
    ],
    specLabels: [undefined, undefined, undefined, undefined, 'Collection', 'Code produit'],
  },
  'pentik-tunturiretki-studio-dish': {
    name: 'Plat triangulaire creux Pentik Tunturiretki Winter Studio 19 cm',
    description:
      'Anu Pentik a peint les rennes qui réapparaissent entre les arbres lors d’une marche sur le fjäll. Les pièces Studio sont peintes à la main à Posio, donc deux plats ne portent jamais exactement les mêmes traces de pinceau.',
    specs: [
      'Diamètre 19 cm',
      'Bleu',
      'Fait main à Posio, en Laponie, dessiné par Anu Pentik',
      'Lave-vaisselle, four électrique, four de cuisson, micro-ondes et congélateur',
      'Pentik Studio, la gamme peinte à la main',
      '12ST353TT61',
    ],
    specLabels: [undefined, undefined, undefined, undefined, 'Collection', 'Code produit'],
  },
  'kuivalihakundi-poro-jerky': {
    name: 'Viande de renne séchée Original 2 x 20 g',
    description:
      'Deux sachets de 20 grammes de viande de renne séchée, 100 pour cent renne finlandais, séchée au four et marinée à la sauce soja sans gluten, poivre noir, ail et sirop de sucre. La viande ne peut pas être postée hors de l’Union européenne, donc la livraison s’arrête à la frontière européenne.',
    specs: [
      '2 x 20 g',
      'Viande de Finlande',
      'Les dates courent environ un an à partir du jour où la viande a été séchée et emballée. Ne nécessite pas de conservation au froid, même après ouverture',
      'Fortement salé. Sans gluten',
      'Énergie 1514 kJ / 360 kcal, matières grasses 14,2 g dont acides gras saturés 6,2 g, glucides 7,9 g dont sucres 5,1 g, protéines 50,2 g, sel 9,5 g',
    ],
    specLabels: [undefined, undefined, undefined, 'Mentions de l’étiquette', 'Valeurs nutritionnelles pour 100 g'],
  },
  'finnish-flavours-palalaku-salmiakki': {
    name: 'Finnish Flavours Premium Palalaku salmiakki 150 g',
    description:
      'Un sachet de 150 grammes de réglisse salmiakki tendre, celle au chlorure d’ammonium qui range les visiteurs dans deux camps dès le premier morceau. Suomikauppa poste des produits alimentaires bien au-delà de la Finlande.',
    specs: [
      '150 g',
      'Énergie 1316 kJ / 311 kcal, matières grasses 0,5 g dont acides gras saturés 0 g, glucides 72 g dont sucres 50 g, protéines 4,1 g, sel 1,7 g',
      'Finnish Flavours, Kumitehtaankatu 5, 04260 Kerava',
    ],
    specLabels: [undefined, 'Valeurs nutritionnelles pour 100 g', 'Commercialisé par'],
  },
  'sk-poikain-parhaat-berry-jams': {
    name: 'Assortiment de confitures de baies finlandaises Poikain Parhaat, 4 × 45 g',
    description:
      'Quatre petits pots de confiture de baies finlandaises dans une même boîte : plaquebière, canneberge, cassis et myrtille. Les confitures sont préparées artisanalement, avec des baies cueillies à la main dans les forêts et les jardins finlandais. Les baies représentent 75 pour cent de chaque pot, et les confitures ne contiennent ni arômes ni colorants artificiels. Un pot de 45 g suffit pour goûter la confiture sur du pain, des crêpes ou du porridge.',
    specs: [
      '4 × 45 g',
      'Confitures de plaquebière, de canneberge, de cassis et de myrtille',
      '75 % de baies finlandaises cueillies à la main dans chaque confiture',
      'Sans lactose, sans gluten, véganes',
      'Énergie 512 kJ / 122 kcal, matières grasses 0,8 g dont acides gras saturés 0 g, glucides 24 g dont sucres 19 g, protéines 1,1 g, sel 0,1 g',
      'Poikain Parhaat Oy Ltd, Rasulankatu 3, 33730 Tampere',
    ],
    specLabels: [undefined, undefined, undefined, 'Régime', 'Valeurs nutritionnelles pour 100 g', 'Commercialisé par'],
  },
  'kuivalihakundi-poro-jerky-200g': {
    name: 'Viande de renne séchée Original 200 g',
    description:
      'Le format cadeau de la même viande de renne séchée, 200 grammes. Le producteur indique qu’un kilo de viande séchée demande trois kilos de viande fraîche, ce qui explique l’essentiel du prix d’un sachet.',
    specs: [
      '200 g',
      '100 % viande de renne, tranche grasse, séchée au four et marinée',
      '1 kg de viande séchée demande 3 kg de viande fraîche',
      'Les dates courent environ un an à partir du jour où la viande a été séchée et emballée. Ne nécessite pas de conservation au froid, même après ouverture',
    ],
    specLabels: [undefined, undefined, 'Viande utilisée', undefined],
  },
  'kuivalihakundi-beef-jerky-smoked': {
    name: 'Bœuf séché Smoked 40 g',
    description:
      'Du bœuf plutôt que du renne, réellement fumé plutôt qu’aromatisé, 57 grammes de protéines pour 100. Le moins cher de cette catégorie et celui qui survit à un sac à dos.',
    specs: [
      '40 g',
      'Bœuf élevé et abattu dans l’Union européenne',
      '1 kg de viande séchée demande 2,5 kg de bœuf frais',
      'Énergie 1261 kJ / 298 kcal, matières grasses 5,5 g dont acides gras saturés 2,4 g, glucides 5,2 g dont sucres 4,4 g, protéines 56,9 g, sel 5 g',
    ],
    specLabels: [undefined, undefined, 'Viande utilisée', 'Valeurs nutritionnelles pour 100 g'],
  },
  'fazer-geisha-chocolate-bar': {
    name: 'Barres chocolatées Fazer Geisha 37 g, lot de 5',
    description:
      'Cinq barres Geisha de 37 g, où le chocolat au lait Fazer enrobe une garniture croquante au nougat de noisette. Fazer indique que le chocolat est fabriqué sans huile de palme.',
    specs: [
      '5 x 37 g',
      'Chocolat au lait avec au moins 30 % de cacao, garniture au nougat de noisette contenant 11 % de noisettes',
      'Énergie 550 kcal / 2303 kJ, matières grasses 35 g, acides gras saturés 17 g, glucides 51 g, sucres 49 g, protéines 8 g, sel 0,19 g',
    ],
    specLabels: [undefined, undefined, 'Valeurs nutritionnelles pour 100 g'],
  },
  'nordqvist-moomin-forest-berry-tea': {
    name: 'Infusion Nordqvist Moomin hibiscus et baies des bois, 20 sachets',
    description:
      'Hibiscus biologique avec pomme et baies des bois, naturellement sans caféine, assemblé à l’usine Nordqvist de Nurmijärvi. Vingt sachets pèsent 35 grammes, ce qui en fait le cadeau le plus léger de cette boutique.',
    specs: [
      '20 x 1,75 g, 35 g',
      'Assemblée à l’usine Nordqvist de Nurmijärvi, Finlande',
      '95 °C pendant 2 à 4 minutes. À l’eau froide 5 à 10 minutes',
      'Certifiée biologique, végane, sans gluten, naturellement sans caféine',
    ],
    specLabels: [undefined, undefined, 'Infusion', 'Régime'],
  },
  'nordqvist-cranberry-toffee-tea': {
    name: 'Infusion Nordqvist à la canneberge et au caramel salé, 20 sachets',
    description:
      'Canneberge acidulée contre caramel salé sur une base d’hibiscus et de rooibos, donc sans caféine et pourtant encore savoureuse le soir. Nordqvist assemble du thé en Finlande depuis 1883.',
    specs: [
      '20 x 1,75 g, 35 g',
      '95 °C pendant 2 à 5 minutes',
      'Végane. L’hibiscus et le rooibos sont certifiés Rainforest Alliance',
    ],
    specLabels: [undefined, 'Infusion', 'Régime et certification'],
  },
  'kaapa-mushrooms-pakuri-powder': {
    name: 'Poudre d’extrait de chaga Kääpä Mushrooms 30 g',
    description:
      'Un pot de 30 grammes de poudre d’extrait de chaga de Kääpä Mushrooms, qui récolte des champignons fonctionnels dans les forêts nordiques, à mélanger dans les boissons chaudes. Ruohonjuuri ne livre que dans le territoire douanier et fiscal de l’Union européenne, et l’étiquette liste des interactions médicamenteuses qu’il vaut mieux lire d’abord.',
    specs: [
      '30 g',
      '100 % chaga, biologique. 100 mg de bêta-glucane par dose journalière',
      'Finlande',
      'Biologique avec la feuille bio européenne. Sans gluten, sans lactose, sans produits laitiers, sans soja, sans sucre, sans caféine, sans additifs, végane, sauvage',
      'Le chaga ne doit pas être pris en même temps que des antibiotiques, des anticoagulants, de la pénicilline ou du glucose intraveineux. Respectez la dose indiquée sur l’emballage et ne la dépassez pas',
      '6430071310212',
    ],
    specLabels: [undefined, undefined, undefined, 'Régime', 'Avertissement', 'EAN'],
  },
  'arctic-warriors-spruce-sprout-powder': {
    name: 'Poudre de pousses d’épicéa Arctic Warriors 40 g',
    description:
      'Pousses d’épicéa lyophilisées, cueillies à la main sur une fenêtre de deux semaines dans des forêts d’État biologiques, et seulement une année sur deux dans la même forêt. Agrumes et résine dans une cuillerée, 382 mg de vitamine C pour 100 g.',
    specs: [
      '40 g',
      'Pousses d\'épicéa lyophilisées',
      '382 mg pour 100 g',
    ],
    specLabels: [undefined, undefined, 'Vitamine C'],
  },
  'arctic-warriors-nettle-powder': {
    name: 'Poudre d’ortie Arctic Warriors 150 g',
    description:
      'Ortie cultivée dans des fermes biologiques de Laponie, lyophilisée en une poudre assez neutre pour être mêlée à une soupe ou à un pain sans se disputer avec le reste du plat.',
    specs: [
      '150 g, brut 0,162 kg',
      '4 x 16 x 23 cm',
      'Ortie lyophilisée',
      'Finlande, cultivée dans des fermes biologiques de Laponie',
      '1 à 5 cuillères à café par jour',
      'Énergie 1484 kJ / 354 kcal, protéines 23,6 g, glucides 56 g, matières grasses 3,44 g, sel moins de 5 mg. Vitamine A 1900 µg',
    ],
    specLabels: [undefined, undefined, undefined, undefined, 'Posologie', 'Valeurs nutritionnelles pour 100 g'],
  },
  'rj-arctic-warriors-angelica-elixir': {
    name: 'Élixir de racine d’angélique Arctic Warriors 100 ml',
    description:
      'Un élixir de racine d’angélique, väinönputki en finnois, de l’entreprise finlandaise Arctic Warriors. Selon le magasin Ruohonjuuri, il est fabriqué en Finlande, végan et sans gluten, et la posologie du fabricant est d’une cuillère à café par jour.',
    specs: [
      '100 ml',
      'Élixir de racine d’angélique (Angelica archangelica)',
      'Finlande, label Avainlippu (Key Flag)',
      'Une cuillère à café par jour',
    ],
    specLabels: [undefined, undefined, undefined, 'Posologie'],
  },
  'omega7-sea-buckthorn-olive-oil': {
    name: 'Omega7 SBA24 huile d’argousier et d’olive 150 ml',
    description:
      'Huile de baie et huile de pépin d’argousier associées à de l’huile d’olive, développées et fabriquées en Finlande. Le producteur standardise les teneurs en vitamines A et E au lieu de les laisser dépendre de la récolte.',
    specs: [
      '150 ml',
      'Huile de baie et huile de pépin d’argousier avec de l’huile d’olive, teneurs en vitamines A et E standardisées',
      'Développée et fabriquée en Finlande',
      'Respectez la dose indiquée sur l’emballage et ne la dépassez pas. Un complément alimentaire ne remplace pas une alimentation variée. Tenir hors de portée des enfants',
    ],
    specLabels: [undefined, undefined, undefined, 'Remarque'],
  },
  'kaino-spruce-sprout-sparkling': {
    name: 'Boisson pétillante aux pousses d’épicéa KAINO Drinks 0,2 l',
    description:
      'Une boisson pétillante sans alcool faite d’ingrédients biologiques finlandais, pour qu’un toast au chalet n’implique pas forcément de l’alcool. Servez-la froide, sinon l’arôme d’épicéa disparaît sous les bulles.',
    specs: [
      '0,2 l',
      'Faite à 100 % d’ingrédients biologiques finlandais. Sans alcool',
      'Finlande',
      'Énergie 122,65 kJ / 29,3 kcal, matières grasses moins de 0,1 g dont acides gras saturés moins de 0,1 g, glucides 6,9 g dont sucres 6,9 g, protéines moins de 0,1 g, sel moins de 0,1 g',
      'Végane. Feuille bio européenne',
    ],
    specLabels: [undefined, undefined, undefined, 'Valeurs nutritionnelles pour 100 ml', 'Régime et certification'],
  },
  'arabia-moomin-mug-snufkin': {
    name: 'Mug Arabia Moomin, Snufkin',
    description:
      'Arabia imprime les dessins de Tove Jansson sur ces mugs depuis 1990, et les collectionneurs suivent par année ceux qui sortent du catalogue. Snufkin est celui qui part à l’automne et revient au printemps.',
    specs: ['0,3 l', 'Tove Jansson'],
    specLabels: [undefined, 'Illustration'],
  },
  'arabia-moomin-mug-friendship': {
    name: 'Mug Arabia Moomin, Friendship',
    description:
      'Le mug montre Ninny, l’enfant invisible qui a peur du noir et redevient lentement visible dès que quelqu’un se montre gentil avec elle. Un choix plus discret que les personnages connus.',
    specs: ['0,3 l', 'Tove Jansson'],
    specLabels: [undefined, 'Illustration'],
  },
  'arabia-moomin-figurine-moomintroll': {
    name: 'Mini-figurine Arabia Moomin, Moomin',
    description:
      'Une figurine en céramique faite main, dessinée par Tuulikki Pietilä dans les années 1990 et vendue dans sa propre boîte. Assez petite pour rentrer à la maison dans une poche de manteau.',
    specs: ['Tuulikki Pietilä, années 1990', 'Céramique faite main, vendue dans sa propre boîte'],
    specLabels: ['Designer', 'Fabrication'],
  },
  'sk-fiskars-snorkmaiden-kids-scissors': {
    name: 'Ciseaux pour enfants Fiskars Snorkmaiden 13 cm',
    description:
      'Des ciseaux pour enfants de la gamme Moomin de Fiskars, longs de 13 cm, à bouts ronds. Snorkmaiden est intégrée dans la matière même du manche au lieu d’être imprimée en surface. Les lames en acier inoxydable sont tenues par une vis que l’on peut resserrer, et les ciseaux passent au lave-vaisselle.',
    specs: [
      '13 cm',
      'Acier inoxydable, dureté HRC 57',
      'Compatible lave-vaisselle',
      'Arrondies, conçues pour les enfants',
    ],
    specLabels: [undefined, undefined, undefined, 'Pointes'],
  },
  'rento-tar-sauna-soap': {
    name: 'Savon de sauna au goudron Rento 150 g',
    description:
      'Le goudron de pin est une odeur finlandaise avant d’être un goût finlandais, et sa place est au sauna plus qu’ailleurs. À base d’huile végétale, suspendu à une cordelette de jute pour sécher entre deux passages.',
    specs: ['150 g', 'Savon à base d’huile végétale'],
  },
  'rento-birch-sauna-honey': {
    name: 'Miel de sauna au bouleau Rento 150 ml',
    description:
      'À étaler sur une peau propre, à laisser agir dans la chaleur douce, à rincer à l’eau tiède. Le miel de sauna est la partie du rituel finlandais que les visiteurs ne pensent jamais à rapporter.',
    specs: ['150 ml'],
  },
  'rento-blueberry-sauna-honey': {
    name: 'Miel de sauna à la myrtille Rento 150 ml',
    description:
      'La version exfoliante, parfumée à la myrtille. Même usage que celle au bouleau : sur une peau propre, laissez la chaleur travailler, rincez à l’eau tiède.',
    specs: ['150 ml'],
  },
  'rento-sauna-pillow': {
    name: 'Coussin de sauna Rento Pino 50 x 22 cm',
    description:
      'Un coussin tissé jacquard pour la tête et la nuque sur le banc du sauna. Il garde sa forme, et c’est toute la différence entre un coussin de sauna et une serviette pliée.',
    specs: ['50 x 22 cm', 'Noir'],
  },
  'rento-linen-back-scrubber': {
    name: 'Gant de dos en éponge de lin Rento 14 x 70 cm',
    description:
      'Éponge de lin, assez longue pour atteindre son propre dos. La peau s’assouplit d’abord dans la chaleur et se lave ensuite, et c’est l’ordre que les Finlandais suivent sans y penser.',
    specs: ['14 x 70 cm', 'Éponge de lin'],
  },
  'rento-linen-wash-mitt': {
    name: 'Gant de toilette en éponge de lin Rento 14 x 24 cm',
    description:
      'La même éponge de lin que le gant de dos, en moufle avec la paume doublée. Le moins cher de cette section et celui qui sert vraiment chaque semaine.',
    specs: ['14 x 24 cm', 'Éponge de lin, paume doublée'],
  },
  'emendo-sauna-scents': {
    name: 'Parfums de sauna Emendo : salmiakki, résine de pin, sisu, 3 x 10 ml',
    description:
      'Trois parfums sur un support en bois, et l’un d’eux est le salmiakki. Difficile de faire plus finlandais que le salmiakki et le sauna, et ce coffret met les deux dans la même louche.',
    specs: ['3 x 10 ml sur un support en bois', 'Salmiakki, résine de pin, sisu'],
    specLabels: [undefined, 'Parfums'],
  },
  'aurora-mini-kuksa': {
    name: 'Mini-kuksa avec passant en cuir, 4 cm',
    description:
      'Un kuksa de 4 cm pensé pour un petit verre plutôt que pour du café, avec un passant en cuir pour la ceinture. La façon la plus petite et la moins chère de posséder cette forme.',
    specs: ['Diamètre 4 cm'],
  },
  'pahkataide-kuksa-bear': {
    name: 'Kuksa Pahkataide en bouleau madré avec un ours en os',
    description:
      'Une kuksa en bouleau madré, dont la poignée porte une incrustation en os à motif d’ours. Pahkataide traite ses tasses à l’huile d’œillette, qui protège le bois. On ne la lave jamais au liquide vaisselle : un rinçage suffit, et le café quotidien forme en surface un film qui la protège davantage.',
    specs: [
      'Bouleau madré, incrustation en os sur la poignée',
      'Rincer à l’eau, sans liquide vaisselle',
      'Fabriqué en Finlande',
    ],
    specLabels: [undefined, undefined, 'Origine'],
  },
  'pahkataide-curly-birch-kuksa': {
    name: 'Kuksa Pahkataide en bouleau madré',
    description:
      'Une kuksa sobre en bouleau madré, même bois et même finition à l’huile d’œillette que les tasses incrustées de Pahkataide, sans décor. Le veinage rend chaque pièce différente, et elle contient environ 1,5 dl.',
    specs: [
      'Bouleau madré',
      'Environ 1,5 dl, chaque pièce est unique',
      'Rincer à l’eau, sans liquide vaisselle',
      'Fabriqué en Finlande',
    ],
    specLabels: [undefined, undefined, undefined, 'Origine'],
  },
  'koivumaa-kuksa-reindeer-bone': {
    name: 'Kuksa E. Koivumaa en loupe de bouleau avec os de renne',
    description:
      'Une kuksa taillée dans une loupe de bouleau selon la tradition, avec deux trous pour les doigts dans la poignée et un ornement en os de renne. La loupe ne brûle pas les lèvres, c’est pourquoi elle est la tasse classique du café chaud au coin du feu. On la culotte au café noir, puis on se contente de la rincer.',
    specs: [
      'Loupe de bouleau, ornement en os de renne sur la poignée',
      'Environ 1,5 dl, deux trous dans la poignée',
      'Rincer à l’eau, sans liquide vaisselle ni lave-vaisselle',
    ],
  },
  'koivumaa-burl-kuksa': {
    name: 'Kuksa E. Koivumaa en loupe de bouleau, un trou',
    description:
      'La version sobre de la kuksa en loupe du même artisan : loupe de bouleau taillée selon la tradition, un trou pour les doigts dans la poignée, environ 1,5 dl. On la culotte au café noir, dont la matière grasse referme les pores ouverts du bois, et jamais au lave-vaisselle.',
    specs: [
      'Loupe de bouleau',
      'Environ 1,5 dl, un trou dans la poignée',
      'Rincer à l’eau, sans liquide vaisselle ni lave-vaisselle',
    ],
  },
  'fazer-super-salmiakki': {
    name: 'Pastilles Fazer Super Salmiakki 80 g',
    description:
      'La plus dure des classiques du salmiakki, vendue dans la même boîte en forme de bidon depuis les années 1970. Donnez-en une à un visiteur et vous saurez en dix secondes dans quel camp il se range.',
    specs: ['80 g'],
  },
  'fazer-pantteri-salmiakki': {
    name: 'Bonbons au salmiakki Fazer Pantteri 210 g',
    description:
      'Salmiakki tendre au menthol, fabriqué depuis plus de cinquante ans. Plus doux que les pastilles, donc c’est le sachet à offrir à qui n’a jamais goûté au salmiakki.',
    specs: ['210 g'],
  },
  'halva-salmiakkiruutu': {
    name: 'Halva Salmiakkiruutu 170 g',
    description:
      'Halva fabrique ce salmiakki en carrés depuis 1960 à Pitäjänmäki, à Helsinki. Plus élastique que les versions de Fazer et celui dont les Finlandais affirment qu’il est l’original.',
    specs: ['170 g', 'Fabriqué à Pitäjänmäki, Helsinki, depuis 1960'],
  },
  'sisu-xylitol-salmiakki': {
    name: 'Pastilles de salmiakki Sisu Xylitol 36 g',
    description:
      'Du salmiakki sucré au xylitol et portant le label de l’Association dentaire finlandaise. La boîte tient dans une poche de manteau, ce qui explique qu’on en trouve dans toutes les voitures finlandaises.',
    specs: ['36 g', 'Xylitol. Porte le label de l’Association dentaire finlandaise'],
    specLabels: [undefined, 'Édulcorant'],
  },
  'sk-sisu-kide-menthol-salmiakki': {
    name: 'Pastilles de salmiakki au menthol Sisu Kide 80 g',
    description:
      'Des pastilles Sisu dragéifiées au goût prononcé de salmiakki et de réglisse, avec une touche fraîche de menthol. Le salmiakki est une réglisse salée aromatisée au chlorure d’ammonium, très appréciée en Finlande. Kide est le mot finnois pour cristal, comme dans lumikide, cristal de neige.',
    specs: [
      '80 g',
      'Énergie 1269 kJ / 302 kcal, matières grasses 0 g dont acides gras saturés 0 g, glucides 60 g dont sucres 53 g, protéines 1,1 g, sel 0,4 g',
      'Cloetta Suomi Oy, PL 406, 20101 Turku',
    ],
    specLabels: [undefined, 'Valeurs nutritionnelles pour 100 g', 'Commercialisé par'],
  },
  'sk-karl-fazer-hazelnut-crunch-bar': {
    name: 'Karl Fazer chocolat au lait et éclats de noisettes 180 g',
    description:
      'Le chocolat au lait Fazer Blue, fabriqué depuis 1922, avec des éclats de noisettes dans toute la tablette. Le chocolat au lait contient au moins 30 pour cent de cacao, et Fazer s’approvisionne en cacao dans le cadre de son programme Fazer Cocoa Vision.',
    specs: [
      '180 g',
      'Énergie 2387 kJ / 566 kcal, matières grasses 38 g dont acides gras saturés 19 g, glucides 46 g dont sucres 45 g, protéines 10 g, sel 0,28 g',
    ],
    specLabels: [undefined, 'Valeurs nutritionnelles pour 100 g'],
  },
  'sk-karl-fazer-milk-chocolate-bar': {
    name: 'Karl Fazer chocolat au lait 180 g, Fazer Blue',
    description:
      'La tablette que les Finlandais appellent Fazerin Sininen, le Fazer Blue : un chocolat au lait fait avec du vrai lait depuis 1922, dans l’emballage bleu marqué de la signature dorée de Karl Fazer. Fazer s’approvisionne en cacao dans le cadre de son programme Fazer Cocoa Vision.',
    specs: [
      '180 g',
      'Énergie 2260 kJ / 550 kcal, matières grasses 33 g dont acides gras saturés 21 g, glucides 49 g dont sucres 48 g, protéines 11 g, sel 0,35 g',
    ],
    specLabels: [undefined, 'Valeurs nutritionnelles pour 100 g'],
  },
  'fazer-fazerina': {
    name: 'Tablette de truffe à l’orange Fazer Fazerina 99 g',
    description:
      'Truffe à l’orange à l’intérieur du chocolat au lait, fabriquée depuis 1953. Plus fine que la tablette bleue et celle qui survit à un sac à dos sans fondre en un bloc.',
    specs: ['99 g'],
  },
  'fazer-jaffa-orange': {
    name: 'Gâteaux à l’orange Fazer Jaffa 300 g',
    description:
      'Base génoise, marmelade d’orange et chocolat noir par-dessus. Ni biscuit ni gâteau, ce qui est exactement le débat que les Finlandais rouvrent chaque fois.',
    specs: ['300 g'],
  },
  'north-outdoor-arctic-250-balaclava': {
    name: 'Cagoule mérinos North Outdoor Arctic 250',
    description:
      'Le tricot le plus chaud que fabrique North Outdoor, taillé pour se porter sous un casque. En motoneige ou en traîneau à rennes, le froid entre d’abord par le cou et les joues, et c’est cette ouverture que cette couche ferme.',
    specs: [
      'Tricot en laine mérinos, grammage Arctic 250',
      'Taille unique',
      'Noir',
      'North Outdoor, Oulu, Finlande',
    ],
  },
  'north-outdoor-kevo-gloves': {
    name: 'Gants mérinos North Outdoor Kevo',
    description:
      'Tricotés en mérinos sans mulesing dans la propre usine de North Outdoor à Oulu. Assez fins pour rester sous une moufle les jours les plus froids et pour être gardés quand vous prenez une photo.',
    specs: ['100 % laine mérinos, sans mulesing', 'M, L, XL', 'Bleu indigo', 'Tricotés à Oulu, Finlande'],
  },
  'north-outdoor-heavyweight-gaiter': {
    name: 'Tour de cou mérinos North Outdoor Heavyweight',
    description:
      'Polaire mérinos, assez épaisse pour être remontée sur le nez pendant que vous attendez l’apparition des aurores. La laine continue d’isoler quand votre souffle s’y condense, ce qui est tout le problème de rester immobile dans le froid.',
    specs: ['Polaire mérinos', 'Taille unique', 'Noir', 'North Outdoor, Oulu, Finlande'],
  },
  'north-outdoor-sointu-cardigan': {
    name: 'Cardigan mérinos North Outdoor Sointu',
    description:
      'Un cardigan mérinos à la coupe carrée qui se lit comme un vêtement d’intérieur mais fonctionne comme couche intermédiaire. La seule pièce de cet ensemble que vous porteriez au dîner après le safari.',
    specs: ['100 % laine mérinos', 'XS–2XL', 'Latte', 'North Outdoor, Oulu, Finlande'],
  },
  'north-outdoor-arctic-260-zip-neck': {
    name: 'Haut zippé mérinos North Outdoor Arctic 260',
    description:
      'Un haut à col montant zippé en 100 pour cent mérinos, assez épais pour être porté seul à l’intérieur et servir de couche intermédiaire dehors. Le zip est l’essentiel : vous l’ouvrez en marchant et le fermez quand vous vous arrêtez.',
    specs: [
      '100 % laine mérinos',
      'S–3XL',
      'Gris granit et noir',
      'North Outdoor, Oulu, Finlande',
      'Col haut protecteur, zip couvert, bas de dos rallongé',
    ],
    specLabels: [undefined, undefined, undefined, undefined, 'Détails'],
  },
  'halti-hossa-baselayer-men': {
    name: 'Ensemble de sous-vêtements mérinos Halti Hossa II, homme',
    description:
      'Haut et caleçon long dans la même boîte, mérinos 190 g en 20,5 microns. La couche la plus proche de la peau décide si le reste de la tenue fonctionne, et c’est celle avec laquelle la plupart des visiteurs arrivent sans.',
    specs: [
      '100 % laine mérinos, 190 g/m², 20,5 microns, côtes 1x1',
      'Haut à manches longues et caleçon long',
      'Laver sur l’envers',
    ],
    specLabels: [undefined, 'Contenu de l’ensemble', undefined],
  },
  'halti-hossa-baselayer-women': {
    name: 'Ensemble sous-vêtement mérinos Halti Hossa II, femme',
    description:
      'Le même ensemble mérinos 190 g coupé pour les femmes. La laine garde sa chaleur quand vous transpirez en marchant puis restez immobile à regarder, et c’est exactement à quoi ressemble une journée en Laponie.',
    specs: [
      '100 % laine mérinos, 190 g/m², 20,5 microns, côtes 1x1',
      'Haut à manches longues et caleçon long',
      'Laver sur l’envers',
    ],
    specLabels: [undefined, 'Contenu de l’ensemble', undefined],
  },
  'halti-heatgrid-midlayer': {
    name: 'Veste de couche intermédiaire Halti HeatGrid, femme',
    description:
      'Une couche intermédiaire Halti légère et technique, en tricot gaufré doux qui respire et évacue l’humidité de la peau. Elle est dotée d’un zip intégral sur le devant, d’un col montant, de poches zippées, ainsi que de poignets et d’un bas élastiqués.',
    specs: [
      'Tricot gaufré à l’envers 95 % polyester recyclé / 5 % élasthanne ; tricot jersey 92 % polyester recyclé / 8 % élasthanne',
      'Laver sur l’envers avec des couleurs similaires, fermer les fermetures à glissière avant le lavage',
    ],
  },
  'halti-taival-dx-jacket': {
    name: 'Veste coquille Halti Taival DX 3L, homme',
    description:
      'Une coquille trois couches classée 20 000 mm d’imperméabilité et 30 000 g de respirabilité. Ces deux chiffres comptent dans des directions différentes : le premier garde la neige fondue dehors, le second laisse la transpiration d’une montée s’échapper au lieu de geler à l’intérieur.',
    specs: [
      'Coquille tricotée DrymaxX Nano, 3 couches. 100 % polyester recyclé',
      '20 000 mm',
      '30 000 g/m²/24 h',
    ],
    specLabels: [undefined, 'Imperméabilité', 'Respirabilité'],
  },
  'halti-sykli-ski-gloves': {
    name: 'Gants de ski Halti Sykli',
    description:
      'Gant imperméable avec 120 g d’isolation, paume en cuir et poignet snowlock qui empêche la neige de s’accumuler au poignet quand vous tombez. Fait pour le ski sur pistes à Levi ou Ylläs plutôt que pour marcher en ville.',
    specs: [
      'DrymaxX, s’étire dans 4 directions, imperméable et coupe-vent. Paume en cuir',
      '120 g Microtherm Dynamic',
      '15 000 mm / 15 000 g/m²/24 h',
    ],
    specLabels: [undefined, 'Isolation', 'Imperméabilité et respirabilité'],
  },
  'halti-merino-socks-2pack': {
    name: 'Chaussettes en laine mérinos Halti, lot de 2',
    description:
      'Deux paires, parce que celle que vous avez portée aujourd’hui ne sera pas sèche demain matin. Mélange mérinos plutôt que laine pure, ce qui supporte mieux les lavages en machine répétés.',
    specs: [
      '40 % laine mérinos, 40 % acrylique, 19 % polyamide, 1 % élasthanne',
      '2 paires',
      'Fabriquées en Europe',
    ],
    specLabels: [undefined, 'Taille du lot', undefined],
  },
  'husky-farm-safari-rovaniemi': {
    name: 'Visite d’une ferme de huskies et safari pour deux, Rovaniemi',
    description:
      'Une carte cadeau pour une visite guidée d’une vraie ferme de huskies près de Rovaniemi, suivie d’une balade en traîneau derrière les chiens dans la forêt d’hiver. Achetée maintenant, livrée par e-mail, la date est choisie par la personne qui la reçoit.',
    specs: [
      'Visite guidée d’une ferme de huskies et safari en traîneau pour deux. Le guide peut venir vous chercher dans un rayon de 10 km autour de Rovaniemi',
      'Environ 3,5 h',
      '2 personnes',
      'Rovaniemi. Le lieu exact est confirmé à la réservation',
      'Mois d’hiver, de novembre à avril',
      'Anglais',
      'Valable 3 ans',
    ],
    specLabels: [undefined, 'Durée', 'Participants', 'Lieu', 'Saison', 'Langue du guide', 'Carte cadeau'],
  },
  'reindeer-safari-rovaniemi': {
    name: 'Safari en traîneau à rennes pour deux, Rovaniemi',
    description:
      'Un safari du soir dans une vraie ferme de rennes près de Rovaniemi : une boucle de 2,5 km derrière les rennes, une visite de la ferme et un petit en-cas. Par nuit claire, les aurores boréales peuvent se montrer, sans que personne ne puisse le promettre.',
    specs: [
      'Entrée dans une ferme de rennes et parcours de 2,5 km en traîneau tiré par des rennes pour deux, avec un petit en-cas. Prise en charge dans un rayon de 10 km autour de Rovaniemi',
      '2,5 à 3 heures',
      '2 personnes',
      'Rovaniemi. Le lieu exact est confirmé à la réservation',
      'Mois d’hiver, de décembre à mars. Le safari a lieu le soir',
      'Anglais',
      'Valable 3 ans',
    ],
    specLabels: [undefined, 'Durée', 'Participants', 'Lieu', 'Saison', 'Langue du guide', 'Carte cadeau'],
  },
  'aurora-tour-kilpisjarvi': {
    name: 'Aurores boréales en motoneige pour deux, Kilpisjärvi',
    description:
      'Kilpisjärvi est connu pour son ciel nocturne exceptionnellement pur. Un court trajet en motoneige vous emmène à deux vers un endroit où observer les aurores dans un calme total, avec des boissons chaudes contre le froid. Le soir de 20 h à 23 h, sous réserve météo.',
    specs: [
      'Sortie guidée aux aurores boréales pour deux, environ 15 km en motoneige, boissons chaudes comprises',
      '3 heures, de 20.00 à 23.00',
      '2 personnes',
      'Kilpisjärvi',
      '18 ans pour conduire, 8 ans dans le traîneau',
      'Valable 3 ans',
    ],
    specLabels: [undefined, 'Durée', 'Participants', 'Lieu', 'Limite d’âge', 'Carte cadeau'],
  },
  'glass-igloo-night-levi': {
    name: 'Nuit en igloo de verre pour deux, Levi',
    description:
      'Une nuit à deux dans un igloo de verre chauffé, haut sur le fjäll de Levi. Le verre chauffé électriquement reste limpide pendant que vous guettez les aurores depuis un lit double motorisé. Boisson de bienvenue, peignoirs et petit déjeuner compris, avec kitchenette, douche et WC.',
    specs: [
      'Une nuit pour deux dans un igloo de verre de classe Superior, boisson de bienvenue, peignoirs et chaussons, petit déjeuner. Transport non compris',
      '1 nuit, départ à 11.00',
      '2 personnes',
      'Levi, en haut du fjäll',
      '23 m², verre chauffé antibuée, kitchenette, douche et WC, lit double motorisé',
      'Valable pour des séjours du 27.08 au 10.11 et du 01.04 au 12.04',
    ],
    specLabels: [undefined, 'Durée', 'Participants', 'Lieu', 'Igloo', 'Carte cadeau'],
  },
  'gold-panning-day-inari': {
    name: 'Journée d’orpaillage pour quatre, Inari',
    description:
      'Une journée sur une concession aurifère en activité à Inari pour un groupe de quatre : d’abord l’histoire, puis le lavage à la main et un aperçu de l’extraction mécanique. Repas et transport depuis le centre de Saariselkä compris, et l’or trouvé repart avec le groupe.',
    specs: [
      'Une journée d’orpaillage de 5 heures sur une concession en activité pour quatre, avec initiation au lavage à la main et découverte de l’extraction mécanique. Repas de la journée, matériel et transport du centre de Saariselkä à la concession et retour compris',
      '5 heures',
      '4 personnes',
      'Inari',
      'Saisons de printemps et d’été',
      'Valable 3 ans',
    ],
    specLabels: [undefined, 'Durée', 'Participants', 'Lieu', 'Saison', 'Carte cadeau'],
  },
  'korouoma-waterfalls-rovaniemi': {
    name: 'Cascades gelées de Korouoma pour deux, depuis Rovaniemi',
    description:
      'En hiver, les ruisseaux qui dévalent les parois du canyon de Korouoma gèlent en cascades de glace bleue. Cette excursion guidée d’une journée part de Rovaniemi pour le canyon, à Posio, à environ 110 km. La marche est facile, en raquettes si la neige l’exige, et un déjeuner léger est servi en route.',
    specs: [
      'Excursion guidée aux cascades gelées de Korouoma pour deux, avec transport, déjeuner léger et collation. Prise en charge dans un rayon de 10 km autour du centre de Rovaniemi',
      'Environ 7 heures, transport compris',
      '2 personnes',
      'Canyon de Korouoma, Posio. Départ de Rovaniemi',
      'Mois d’hiver, de novembre à avril',
      'Anglais',
      'Valable 3 ans',
    ],
    specLabels: [undefined, 'Durée', 'Participants', 'Lieu', 'Saison', 'Langue du guide', 'Carte cadeau'],
  },
  'amethyst-mine-snowshoe-luosto': {
    name: 'Raquettes jusqu’à la mine d’améthyste de Luosto pour deux',
    description:
      'Une journée guidée au départ de Rovaniemi jusqu’à la mine d’améthyste au sommet du Lampivaara, dans le parc national de Pyhä-Luosto. On traverse d’abord le parc en raquettes, puis un train des neiges monte jusqu’à la mine. À la mine, chacun peut creuser lui-même, et l’améthyste que vous trouvez est à vous.',
    specs: [
      'Randonnée guidée en raquettes et visite de la mine d’améthyste pour deux, avec transport, collation à la halte et tout l’équipement. Vêtements chauds et chaussures disponibles en prêt',
      'Environ 7 heures',
      '2 personnes',
      'Lampivaara, Luosto. Départ de Rovaniemi',
      'Mois d’hiver, de décembre à avril',
      'Anglais',
      'Valable 3 ans',
    ],
    specLabels: [undefined, 'Durée', 'Participants', 'Lieu', 'Saison', 'Langue du guide', 'Carte cadeau'],
  },
  'midnight-sun-canoe-rovaniemi': {
    name: 'Canoë sous le soleil de minuit pour deux, Rovaniemi',
    description:
      'Une sortie guidée en canoë le soir près de Rovaniemi, dans la lumière du soleil de minuit, qui se termine par une collation autour d’un feu. Le guide explique les bases avant le départ, aucune expérience n’est donc nécessaire. Les sorties ont lieu l’été, de juin à août.',
    specs: [
      'Sortie guidée en canoë pour deux avec l’équipement, les consignes de pagayage et de sécurité, une collation au coin du feu et le transport dans un rayon de 10 km autour de Rovaniemi',
      'Environ 3 heures',
      '2 personnes',
      'Rovaniemi. Le lieu exact est confirmé à la réservation',
      'Mois d’été, de juin à août',
      'Anglais',
      'Valable 3 ans',
    ],
    specLabels: [undefined, 'Durée', 'Participants', 'Lieu', 'Saison', 'Langue du guide', 'Carte cadeau'],
  },
  'halti-snowmobile-kilpisjarvi': {
    name: 'Ascension du Halti en motoneige pour deux, Kilpisjärvi',
    description:
      'Le Halti est le point culminant de la Finlande, juste à la frontière norvégienne. Cette sortie guidée en motoneige au départ de Kilpisjärvi traverse la région sauvage de Käsivarsi jusqu’à la borne frontière 303B, environ 110 km au total, et au sommet vous pouvez signer le livre d’or du Halti. La sortie a lieu de 10 h à 16 h, et une expérience préalable de la conduite de motoneige est exigée.',
    specs: [
      'Sortie guidée en motoneige d’environ 110 km pour deux, tenue de motoneige (combinaison, bottes, casque), jus chaud et pâtisserie, permis d’accès aux pistes, TVA et assurances',
      'Environ 6 heures',
      '2 personnes',
      'Kilpisjärvi',
      'Du 1er mars au 10 mai, selon la météo',
      '18 ans pour conduire, 8 ans dans le traîneau. Expérience de conduite exigée',
      'Valable 3 ans',
    ],
    specLabels: [undefined, 'Durée', 'Participants', 'Lieu', 'Saison', 'Limite d’âge', 'Carte cadeau'],
  },
  'fell-ice-fishing-kilpisjarvi': {
    name: 'Pêche sur glace dans les fjells pour deux, Kilpisjärvi',
    description:
      'Un guide vous emmène en motoneige dans les fjells près de Kilpisjärvi, environ 15 km au total, où l’on pêche par un trou dans la glace, assis sur une peau de renne. Omble chevalier ou truite peuvent mordre, et le matériel de pêche est fourni. La sortie a lieu de 11 h 15 à 14 h 15.',
    specs: [
      'Sortie guidée d’environ 15 km pour deux, tenue de motoneige (combinaison, bottes, casque), matériel de pêche, jus chaud et pâtisserie, TVA et assurances',
      'Environ 3 heures',
      '2 personnes',
      'Kilpisjärvi',
      'Du 20 novembre au 10 mai, selon la météo',
      '18 ans pour conduire, 8 ans dans le traîneau',
      'Valable 3 ans',
    ],
    specLabels: [undefined, 'Durée', 'Participants', 'Lieu', 'Saison', 'Limite d’âge', 'Carte cadeau'],
  },
  'wilderness-cabin-ivalo': {
    name: 'Deux nuits en pension complète en cabane pour deux, Ivalo',
    description:
      'Deux nuits pour deux dans une cabane au bord de la rivière Ivalojoki, à côté de la région sauvage de Hammastunturi, avec son propre sauna au bord de l’eau. Tous les repas, du dîner le jour d’arrivée au déjeuner le jour du départ, sont compris, cuisinés avec des produits de Laponie comme le renne, le poisson et les baies, ainsi que le transfert aller-retour depuis Ivalo. En semaine, de la mi-juin à fin octobre.',
    specs: [
      '2 nuits pour deux dans une cabane en pleine nature, accès libre à un sauna séparé au bord de l’eau, pension complète avec café de l’après-midi au coin du feu et transfert depuis le centre ou l’aéroport d’Ivalo et retour',
      '2 nuits',
      '2 personnes',
      'Au bord de la rivière Ivalojoki. Le lieu exact est confirmé à la réservation',
      'Du lundi au vendredi, du 15 juin au 30 octobre',
      'Finnois et anglais',
      'Valable 3 ans',
    ],
    specLabels: [undefined, 'Durée', 'Participants', 'Lieu', 'Saison', 'Langue', 'Carte cadeau'],
  },
  'katka-snowmobile-levi': {
    name: 'Safari en motoneige dans la nature sauvage de Kätkä, Levi',
    description:
      'Un safari en motoneige d’environ 30 km au départ de Levi, dans la nature sauvage du Kätkätunturi. La pause se fait au Hanhipirtti, un café de pleine nature installé dans une vieille cabane remplie d’objets rétro, avant le retour à Levi. Aucune expérience de la motoneige n’est nécessaire, et la carte cadeau est valable pour une personne de 13 ans ou plus.',
    specs: [
      'Safari guidé en motoneige d’environ 30 km pour une personne, avec une pause au café Hanhipirtti. Vêtements d’hiver fournis',
      'Environ 2 à 3 heures',
      '1 personne de 13 ans ou plus',
      'Levi. Départ : Leviraitti 13, Sirkka',
      'Hiver, de décembre à mars',
      'Anglais et finnois',
      'Valable 3 ans',
    ],
    specLabels: [undefined, 'Durée', 'Participants', 'Lieu', 'Saison', 'Langue', 'Carte cadeau'],
  },
  'foodin-six-mushroom-blend': {
    name: 'Foodin mélange de six champignons 40 g',
    description:
      'Chaga, reishi, crinière de lion, cordyceps, shiitaké et maitaké dans un seul pot, moulus pour le café ou les smoothies. Un pot couvre tout le rayon des champignons fonctionnels.',
    specs: ['40 g', 'Chaga, reishi, crinière de lion, cordyceps, shiitaké, maitaké'],
  },
  'foodin-chaga-tincture': {
    name: 'Foodin teinture de chaga 50 ml',
    description:
      'Le chaga finlandais en gouttes plutôt qu\'en poudre : un flacon de 50 ml qui ne demande aucune infusion. Le format voyage de toute l\'idée du chaga.',
    specs: ['50 ml', 'Chaga finlandais'],
  },
  'kaavi-chaga-chunks': {
    name: 'Kaavi Porcini morceaux de chaga 100 g',
    description:
      'Des morceaux grossiers de chaga de bouleau finlandais à infuser lentement, comme on le buvait ici bien avant le mot superaliment. Un sachet donne de nombreuses théières.',
    specs: ['100 g', 'Laisser frémir comme un thé longuement infusé'],
    specLabels: [undefined, 'Utilisation'],
  },
  'rj-puhdistamo-chaga-extract': {
    name: 'Puhdistamo extrait de chaga 50 ml',
    description:
      'Un double extrait de chaga sauvage que les cueilleurs formés par Puhdistamo récoltent à la main, surtout en Laponie finlandaise. L’extraction se fait à la fois à l’eau et à l’éthanol, et l’extrait est concentré six fois. La posologie du fabricant est de 15 gouttes deux fois par jour, soit environ 65 prises par flacon. L’étiquette précise que le chaga ne doit pas être pris en même temps que des antibiotiques ou des anticoagulants.',
    specs: [
      '50 ml',
      'Chaga sauvage (Inonotus obliquus), cueilli à la main surtout en Laponie finlandaise',
      'Double extraction à l’eau et à l’éthanol, concentré 6 fois',
      '15 gouttes deux fois par jour, environ 65 prises par flacon',
      'Ne doit pas être utilisé en même temps que des antibiotiques, des anticoagulants, de la pénicilline ou du glucose par voie intraveineuse. Déconseillé aux personnes allergiques aux champignons',
    ],
    specLabels: [undefined, undefined, 'Extraction', 'Posologie', 'Avertissement'],
  },
  'rj-puhdistamo-conifer-drink': {
    name: 'Puhdistamo boisson à l’extrait de conifères 1 l',
    description:
      'Une boisson à base d’écorce et de liber de jeunes pins biologiques, d’eau souterraine et de sel marin non raffiné, préparée selon une ancienne recette de la tradition populaire finlandaise. Les pins sont récoltés dans les forêts d’Ostrobotnie, dans l’ouest de la Finlande, loin de toute industrie. La boisson ne contient ni additifs, ni conservateurs, ni colorants. Elle est vendue en bouteille de verre d’un litre et se conserve 7 à 10 jours après ouverture.',
    specs: [
      '1 l, bouteille en verre',
      'Écorce et liber de jeunes pins biologiques, eau souterraine, sel marin non raffiné',
      'Pins récoltés dans les forêts d’Ostrobotnie, Finlande',
      'Sans additifs, conservateurs ni colorants',
      'Se conserve 7 à 10 jours après ouverture',
    ],
    specLabels: [undefined, undefined, undefined, 'Additifs', undefined],
  },
  'nb-little-my-beanie': {
    name: 'Bonnet en grosse maille Petite Mu',
    description:
      'Bonnet épais en maille avec la Petite Mu sur le revers, dans un mélange de laine qui garde sa forme après une semaine à être enfilé et retiré. Une taille adulte, et le seul personnage des Moumines qui approuverait le temps qu\'il fait en Laponie.',
    specs: [
      'Acrylique, nylon et laine',
      'Adulte, taille unique',
      'Produit Moomin officiel',
    ],
    specLabels: [undefined, undefined, 'Licence'],
  },
  'nb-moomintroll-mittens': {
    name: 'Moufles Moumine',
    description:
      'Moufles tricotées doublées de polaire douce, 24 centimètres de haut pour que la manchette dépasse la manche du manteau. Taille adulte, et assez abordables pour survivre à en perdre une sur un traîneau à chiens.',
    specs: [
      '100 % acrylique, doublure polaire',
      'Adulte, hauteur 24 cm, largeur au-dessus du pouce 9,5 cm',
      'Produit Moomin officiel',
    ],
    specLabels: [undefined, undefined, 'Licence'],
  },
  'nb-moomintroll-love-socks': {
    name: 'Chaussettes rétro Moumine Love',
    description:
      'Chaussettes côtelées bleu clair avec Moumine brodé dans un cœur rose sur le tibia, brodé et non imprimé, ce qui lui permet de résister au lavage. Une taille couvre du EU 36 au 42.',
    specs: [
      '67 % coton, 25 % polyester, 4 % élastodiène, 3 % nylon, 1 % élasthanne',
      'Taille unique, EU 36-42',
      'Motif brodé',
    ],
    specLabels: [undefined, undefined, 'Détail'],
  },
  'nb-moomin-classics-tee': {
    name: 'T-shirt épais Moomin Classics',
    description:
      'Un t-shirt en coton de 260 grammes coloris lavande, coupe carrée, avec un petit Moumine brodé sur la poitrine plutôt qu\'un grand imprimé. Assez épais pour tomber droit au lieu de mouler.',
    specs: [
      '100 % coton, 260 g/m2',
      'Unisexe, coupe carrée, du XS au XXL',
      'Coupe carrée, la boutique conseille de prendre une taille en dessous',
    ],
    specLabels: [undefined, undefined, 'Conseil de taille'],
  },
  'nb-pippi-tee': {
    name: 'T-shirt Fifi Brindacier',
    description:
      'Fifi imprimée en Finlande sur un t-shirt en coton de 240 grammes, coupe droite unisexe avec un ourlet plus long que la moyenne. Astrid Lindgren voyage plus loin que les Moumines dans certains foyers.',
    specs: [
      '100 % coton, 240 g/m2',
      'Unisexe, coupe droite, du M au XXL',
      'Imprimé en Finlande',
    ],
  },
  'nb-moomintroll-hoodie': {
    name: 'Sweat à capuche Moumine',
    description:
      'Un sweat à capuche de 300 grammes en coton et polyester, imprimé en Finlande, coupe droite unisexe. Exactement la couche dans laquelle on vit le soir au chalet, une fois le sauna refroidi.',
    specs: [
      '65 % coton, 35 % polyester, 300 g/m2',
      'Unisexe, coupe droite, du XS au XXL',
      'Imprimé en Finlande',
    ],
  },
  'nb-kunnas-kalevala-tote': {
    name: 'Tote bag Mauri Kunnas Le Kalevala des chiens',
    description:
      'Un tote bag en coton imprimé des illustrations de Mauri Kunnas tirées du Kalevala des chiens, sa version canine de l\'épopée nationale finlandaise. L\'article le moins cher de cette boutique qui explique pourtant tout un pays.',
    specs: [
      '100 % coton',
      '38 x 42 cm',
      'Produit Mauri Kunnas officiel',
    ],
    specLabels: [undefined, undefined, 'Licence'],
  },
  'sk-marimekko-unikko-crossbody': {
    name: 'Sac bandoulière Marimekko Neat Crossbody Unikko',
    description:
      'Le coquelicot Unikko sur un sac bandoulière dimensionné pour un téléphone, un portefeuille et une paire de gants. Unikko a été dessiné en 1964 après qu\'Armi Ratia eut interdit les imprimés floraux, et il a survécu à cette interdiction de soixante ans.',
    specs: [
      'Neat Crossbody, taille M',
      'Unikko, bleu et bleu foncé',
    ],
    specLabels: ['Modèle', 'Motif'],
  },
  'sk-moomin-duvet-set': {
    name: 'Parure de lit Moomin 150 x 210 cm, Sydänkäpyset',
    description:
      'Parure de lit en coton certifiée GOTS, avec Moumine et Mademoiselle Snorque. Le nom finnois du motif, Sydänkäpyset, décrit exactement la relation que le motif représente.',
    specs: [
      'Housse de couette 150 x 210 cm',
      'GOTS, le Global Organic Textile Standard',
    ],
    specLabels: [undefined, 'Certification'],
  },
  'sk-novita-wonder-wool': {
    name: 'Laine Novita Wonder Wool DK 50 g',
    description:
      'Laine pure de grosseur DK signée Novita, la filature qui fournit les tricoteuses finlandaises depuis 1928. Une pelote de 50 grammes contient 112 mètres, et les aiguilles recommandées font 4 mm.',
    specs: [
      '100 % laine',
      'Pelote de 50 g, 112 m',
      '4 mm',
    ],
    specLabels: [undefined, undefined, 'Aiguilles recommandées'],
  },
  'sk-aromageddon-sauna-scent': {
    name: 'Parfum de sauna Aromageddon Hankihorppy 15 ml',
    description:
      'Menthe et cacao en parfum de sauna, ce qui semble incongru tant qu\'on n\'a pas traversé un hiver finlandais. Deux à quatre gouttes dans une louche d\'eau, pas sur les pierres.',
    specs: [
      '15 ml',
      '2 à 4 gouttes dans une louche d\'eau',
    ],
    specLabels: [undefined, 'Utilisation'],
  },
  'sk-muurla-moomin-bottle': {
    name: 'Bouteille en verre Moumine Muurla 1 l, Pommes',
    description:
      'Une bouteille en verre sodocalcique à bouchon mécanique, pour l’eau ou le jus sur la table plutôt qu’une brique. Passe au lave-vaisselle, un litre, et le motif Pommes est celui de l’été.',
    specs: [
      '1 l',
      'Verre sodocalcique, bouchon mécanique',
      'Passe au lave-vaisselle',
    ],
    specLabels: [undefined, undefined, 'Entretien'],
  },
  'nb-kunnas-kalevala-beanie': {
    name: 'Bonnet Kalevala des chiens',
    description:
      'Mauri Kunnas a transformé le Kalevala en épopée canine en 1992, et le bonnet porte ce dessin-là. Polyester recyclé, une taille adulte, assez léger pour finir dans une poche de manteau dès que le bus se réchauffe.',
    specs: [
      '100 % polyester recyclé',
      'Adulte, taille unique',
      'Mauri Kunnas, Le Kalevala des chiens',
    ],
    specLabels: [undefined, undefined, 'Illustration'],
  },
  'nb-little-my-mittens': {
    name: 'Moufles Petite Mu',
    description:
      'Moufles rouges en tricot avec le visage de la Petite Mu sur le dos de chaque main, doublées d’acrylique. Elles sont extensibles, si bien que la taille unique convient à la plupart des mains, et il s’agit d’un produit Moomin officiel.',
    specs: [
      '49 % viscose, 31 % polyester, 20 % nylon ; doublure 100 % acrylique',
      'Taille unique, extensibles',
      'Produit Moomin officiel',
    ],
    specLabels: [undefined, undefined, 'Licence'],
  },
  'nb-kunnas-santa-mug': {
    name: 'Mug de voyage Père Noël',
    description:
      'Kunnas a dessiné le Père Noël de Korvatunturi tel que les enfants finlandais se le représentent, et le voici sur un gobelet de 450 ml en PLA plutôt qu’en plastique fossile. C’est la manchette en silicone qu’on tient quand le café est trop chaud pour la main nue.',
    specs: [
      '450 ml',
      'Gobelet et couvercle en PLA, manchette en silicone alimentaire',
      'Mauri Kunnas',
    ],
    specLabels: [undefined, undefined, 'Illustration'],
  },
  'nb-little-my-thermal-bottle': {
    name: 'Bouteille isotherme Petite Mu 0,55 l',
    description:
      'Acier à double paroi, 550 millilitres, et le fabricant annonce six heures de maintien au chaud. Cela correspond à peu près à un safari en motoneige, c’est-à-dire au test pour lequel on achète cette bouteille.',
    specs: [
      '550 ml',
      'Acier inoxydable, couvercle PP, joint silicone',
      'Six heures selon le fabricant',
    ],
    specLabels: [undefined, undefined, 'Maintien au chaud'],
  },
  'nb-moomin-adventure-neckpillow': {
    name: 'Coussin de nuque Moomin Adventure',
    description:
      'Un coussin de nuque à housse ultra-douce bleu pétrole, imprimé des Moomins en camping au milieu de leurs tentes. Il convient au train de nuit pour Rovaniemi ou au vol du retour.',
    specs: [
      'Housse ultra-douce',
      'Pétrole et multicolore',
      'Produit Moomin officiel',
    ],
    specLabels: [undefined, undefined, 'Licence'],
  },
  'nb-moomintroll-love-cushion': {
    name: 'Coussin Moumine Love',
    description:
      'Un coussin découpé à la forme de Moumine plutôt qu’un carré imprimé, proposé en plusieurs tailles de 45 à 75 centimètres de haut. Le genre d’objet qui atterrit sur le canapé du chalet et n’en repart plus.',
    specs: [
      'Polyester',
      'Plusieurs tailles, hauteur 45–75 cm',
      'Produit Moomin officiel',
    ],
    specLabels: [undefined, undefined, 'Licence'],
  },
  'nb-little-my-party-poster': {
    name: 'Affiche Petite Mu en fête',
    description:
      'Une affiche de la Petite Mu qui fait la fête sous une guirlande de fanions, imprimée sur papier couché satiné de 200 g/m². C’est un produit Moomin officiel signé Nordicbuddies, conçu et fabriqué à Helsinki et proposé en deux formats, 30 × 40 cm et 50 × 70 cm. Le cadre n’est pas fourni.',
    specs: [
      'Papier couché satiné, 200 g/m²',
      '30 × 40 cm ou 50 × 70 cm',
      'Conçue et fabriquée à Helsinki',
      'Non fourni',
    ],
    specLabels: [undefined, undefined, undefined, 'Cadre'],
  },
  'nb-moomin-novels-poster': {
    name: 'Affiche des romans Moumine',
    description:
      'Les couvertures des romans Moumine de Tove Jansson sur une seule feuille, même impression helsinkienne et mêmes deux formats que les affiches de personnages. Pour la lectrice de la famille plutôt que pour le collectionneur de mugs.',
    specs: [
      'Papier couché satiné, 200 g',
      '30 × 40 cm ou 50 × 70 cm',
      'Conçue et imprimée à Helsinki',
    ],
    specLabels: [undefined, undefined, 'Fabrication'],
  },
  'sk-finland-beanie': {
    name: 'Bonnet Finlande, bleu et blanc',
    description:
      'Le bonnet à pompon bleu et blanc avec FINLAND sur le bord, porté en tribune puis tout le reste de l’hiver. Lavage en machine à 30 °C.',
    specs: [
      'FINLAND',
      'Lavage en machine 30 °C',
    ],
    specLabels: ['Inscription', 'Entretien'],
  },
  'sk-finland-tube-scarf': {
    name: 'Tour de cou Finlande',
    description:
      'Un tube sans couture au motif du drapeau finlandais, qu’on remonte sur le visage quand le vent descend du fjäll. Moins de sept euros, et c’est pour cela que les gens en prennent trois.',
    specs: [
      'Drapeau finlandais',
      'Lavage à la main',
    ],
    specLabels: ['Motif', 'Entretien'],
  },
  'sk-little-my-sauna-cushion': {
    name: 'Coussin de sauna Petite Mu, Emendo',
    description:
      'Un coussin d’assise pour le sauna d’après les dessins originaux de Tove Jansson, fabriqué sous licence par Emendo. Ce qui vous sépare d’une banquette à quatre-vingt-dix degrés.',
    specs: [
      'D’après les dessins originaux de Tove Jansson',
      'Produit sous licence officielle Moomin Characters',
    ],
    specLabels: ['Illustration', 'Licence'],
  },
  'sk-rento-sauna-hat': {
    name: 'Bonnet de sauna Rento en éponge de lin',
    description:
      'L’éponge de lin tient la chaleur à distance du cuir chevelu et des cheveux sur le banc du haut. Cela marche aussi dans l’autre sens : dans un bain nordique en février, il garde la tête au chaud. Lavage en machine à 60 °C.',
    specs: [
      'Éponge de lin',
      'Lavage en machine 60 °C',
    ],
    specLabels: [undefined, 'Entretien'],
  },
  'sk-rento-birch-whisk': {
    name: 'Balai de bouleau séché Rento',
    description:
      'Un balai de bouleau séché, trempé dans l’eau chaude avant le sauna pour que les feuilles et l’odeur reviennent. Se fouetter est la partie du sauna dont les visiteurs parlent toujours et qu’ils essaient rarement.',
    specs: [
      'Bouleau séché',
      'Faire tremper avant le sauna',
    ],
    specLabels: [undefined, 'Avant utilisation'],
  },
  'sk-suomi-hockey-jersey': {
    name: 'Maillot de supporter Finlande',
    description:
      'Le maillot bleu et blanc avec SUOMI sur la poitrine et l’écusson au lion, dans la coupe qu’on porte vraiment pour aller au match. Respirant, tailles M à XXL, et d’ici février chaque foyer finlandais semble en posséder un.',
    specs: [
      'M–XXL',
      'SUOMI et l’écusson au lion',
    ],
    specLabels: [undefined, 'Impression'],
  },
  'sk-marimekko-unikko-bath-towel': {
    name: 'Drap de bain Marimekko Unikko 70 × 150 cm',
    description:
      'Unikko sur coton éponge, beige et blanc, au format complet 70 sur 150. Le fil est composé à 65 % de coton biologique et à 35 % de coton recyclé, la part recyclée venant des chutes de coupe de Marimekko.',
    specs: [
      '70 × 150 cm',
      'Coton éponge, 65 % bio et 35 % recyclé',
      'Unikko, beige et blanc',
    ],
    specLabels: [undefined, undefined, 'Motif'],
  },
  'sk-marimekko-pieni-unikko-apron': {
    name: 'Tablier Marimekko Pieni Unikko',
    description:
      'Un tablier Marimekko en coton biologique au motif Pieni Unikko, dans les tons prune, canneberge, blanc cassé et rose. Il comporte une poche avant, des liens à nouer à la taille et une lanière de cou réglable par boutons-pression.',
    specs: [
      '100 % coton biologique',
      'Largeur 84 cm, longueur 85 cm',
      'Lavage en machine 60 °C',
      'Pieni Unikko, prune, canneberge, blanc cassé et rose',
    ],
    specLabels: [undefined, undefined, undefined, 'Motif'],
  },
  'fl-taistelevat-metsot': {
    name: 'Parure de couette en satin Taistelevat metsot, deux places',
    description:
      'Ferdinand von Wright a peint le combat des grands tétras en 1886, et le tableau est devenu l\'un de ceux que tous les Finlandais savent nommer. Finlayson l\'imprime sur du coton satiné, en numérique pour que les couleurs tiennent, avec un envers uni et le motif des deux côtés des taies d\'oreiller.',
    specs: [
      'Coton satiné',
      'Deux places',
      'Ferdinand von Wright, Le combat des grands tétras (1886)',
    ],
    specLabels: [undefined, undefined, 'Œuvre'],
  },
  'fl-lino-linen-duvet-set': {
    name: 'Parure de couette en lin Lino',
    description:
      'Lin lavé à bord brodé, en vert lichen ou brun goudron. Le lin est lourd et tombe plus raide que le coton, et il s\'assouplit à chaque lavage au lieu de s\'user.',
    specs: [
      'Lin',
      '240 × 210 + 50 × 60 cm ou 150 × 210 + 50 × 60 cm',
      'Vert lichen ou brun goudron',
    ],
    specLabels: [undefined, undefined, 'Coloris'],
  },
  'fl-elefantti-duvet-set': {
    name: 'Parure de couette Elefantti, vert foncé',
    description:
      'Laina Koskela a dessiné Elefantti en 1969 pour un concours de design organisé par Finlayson avec l\'Institut des arts industriels, et le motif est resté en production depuis. Percale de coton, 152 fils par pouce, d\'où une sensation fraîche plutôt que douce.',
    specs: [
      'Percale de coton, 152 TC',
      '240 × 210 + 50 × 60 cm',
      'Laina Koskela, 1969',
    ],
    specLabels: [undefined, undefined, 'Design'],
  },
  'fl-reino-bath-towel': {
    name: 'Drap de bain Reino 80 × 160 cm',
    description:
      'Coton biologique certifié GOTS, tissé dans un fil retors fin pour qu\'il sèche vite au lieu de rester humide sur le crochet. Format drap de bain complet, en brun ou rose.',
    specs: [
      '80 × 160 cm',
      '100 % coton biologique, certifié GOTS',
      'Brun ou rose',
    ],
    specLabels: [undefined, undefined, 'Coloris'],
  },
  // katalogin täydennys 2026-09-05
  'makia-kontio-hoodie': {
    name: 'Sweat à capuche Makia Kontio',
    description:
      'Sweat à capuche coupe classique en coton biologique à 100 pour cent, teint après confection. La teinture sur vêtement donne une couleur plus profonde et une main plus douce que la teinture sur fil, et la nuance garde son léger aspect délavé lavage après lavage.',
    specs: [
      '100 % coton biologique, teint sur vêtement',
      'S à XXL',
    ],
  },
  'makia-trademark-hoodie': {
    name: 'Sweat à capuche Makia Trademark',
    description:
      'Le sweat le plus sobre de Makia : coupe classique, coton biologique à 100 pour cent et la petite marque sur la poitrine. Celui à emporter pour une semaine en chalet, où le même sweat passe du feu du matin à la terrasse du sauna le soir.',
    specs: [
      '100 % coton biologique',
      'S à XXL',
    ],
  },
  'makia-moray-zip-knit': {
    name: 'Cardigan zippé en maille Makia Moray',
    description:
      'Cardigan zippé coupe classique tricoté en laine mérinos à 100 pour cent. Le mérinos tient chaud sans épaisseur et sèche de l\'intérieur, donc il sert de couche sous une veste imperméable en randonnée sur les fjells et se porte seul dans un café chauffé.',
    specs: [
      '100 % laine mérinos',
      'S à XXL',
    ],
  },
  'makia-form-jacket': {
    name: 'Veste d\'hiver Makia Form',
    description:
      'Longue veste d\'hiver de coupe classique avec isolation en polyester recyclé. Un bord-côte caché dans l\'ouverture de manche ferme le poignet contre le vent, ce qui compte plus dans une rue de Rovaniemi en janvier que n\'importe quelle liste de caractéristiques.',
    specs: [
      'Isolation en polyester recyclé, bords-côtes cachés aux poignets',
      'S à XXL',
    ],
  },
  'makia-martin-beanie': {
    name: 'Bonnet en mérinos Makia Martin',
    description:
      'Bonnet en laine mérinos à 100 pour cent avec un petit écusson, tricoté en Finlande. La porte d\'entrée la moins chère chez Makia et la pièce la plus susceptible d\'être portée tous les jours d\'octobre à avril.',
    specs: [
      '100 % laine mérinos',
      'Fabriqué en Finlande',
      'Taille unique',
    ],
  },
  'makia-mari-balaclava': {
    name: 'Cagoule tricotée Makia Mari',
    description:
      'Cagoule tricotée dans un mélange de laine, polyester, alpaga et élasthanne. Elle couvre les oreilles, le cou et les joues d\'un coup, ce qui fait la différence entre une sortie en motoneige et une sortie en motoneige dont on se souvient pour la mauvaise raison.',
    specs: [
      'Mélange de laine, polyester, alpaga et élasthanne',
      'Taille unique',
    ],
  },
  'halti-pehmee-merino-beanie': {
    name: 'Bonnet en mérinos Halti Pehmee',
    description:
      'Bonnet de ville en laine mérinos à 100 pour cent avec double revers côtelé, fabriqué en Finlande. Halti l\'appelle Pehmee, doux, et c\'est le bonnet des jours où un bonnet de ski donnerait l\'air de s\'être trompé de route.',
    specs: [
      '100 % laine mérinos',
      'Fabriqué en Finlande',
      'Séchage à plat',
      'Taille unique',
    ],
  },
  'halti-rockmoon-fleece-hoodie': {
    name: 'Veste polaire à capuche Halti Rockmoon, homme',
    description:
      'Veste polaire chaude à capuche en tissu stretch gratté des deux côtés, avec un microtissu coupe-vent sur la capuche et les épaules, là où le froid entre en premier. Sous une veste imperméable sur le fjell, seule autour du chalet.',
    specs: [
      'Polaire stretch grattée des deux côtés, microtissu coupe-vent sur la capuche et les épaules',
      'S à XXXL',
    ],
  },
  'halti-viiri-fleece-gloves': {
    name: 'Gants en polaire Halti Viiri',
    description:
      'Gants légers de 45 grammes en polaire coupe-vent Stormwall, avec impression antidérapante en silicone sur la paume et bouts tactiles au pouce et à l\'index, pour prendre la photo des aurores sans les mains nues.',
    specs: [
      'Polaire Stormwall 100 % polyester, paume 65 % polyester, 32 % polyamide, 3 % élasthanne',
      '45 g',
      'Pouce et index',
      'Lavage délicat à 30 °C maximum',
    ],
    specLabels: [undefined, undefined, 'Écran tactile', undefined],
  },
  'nb-moomin-classics-beanie': {
    name: 'Bonnet Moomin Classics',
    description:
      'Bonnet adulte de la collection Moomin Classics en polyester 100 pour cent recyclé, marron, taille unique. Un produit Moomin officiel, et c’est ce qui le distingue de la version des étals de marché.',
    specs: [
      '100 % polyester recyclé',
      'Adulte, taille unique',
      'Marron',
    ],
  },
  'nb-snufkin-mens-socks': {
    name: 'Chaussettes homme Snufkin',
    description:
      'Chaussettes homme avec Snufkin, EU 40 à 45, coton à 60 pour cent avec polyester, nylon et élasthanne pour l\'élasticité. Le cadeau Moomin le moins cher de ce site qui se porte au lieu de s\'exposer.',
    specs: [
      'EU 40-45',
      '60 % coton, 33 % polyester, 4 % nylon, 2 % élasthanne, 1 % élastodiène',
    ],
  },
  'nb-hattifatteners-celebration-socks': {
    name: 'Chaussettes de sport femme Hattifatteners Celebration',
    description:
      'Des chaussettes Moomin de Nordicbuddies où les Hattifatteners lèvent leur verre, EU 36 à 42. Elles sont faites pour bouger : compression pour un meilleur maintien, matière respirante, semelle plus épaisse et protection de la cheville.',
    specs: [
      'EU 36-42',
      '67 % coton, 25 % polyester, 4 % élastodiène, 3 % nylon, 1 % élasthanne',
      'Compression pour un meilleur maintien, matière respirante, semelle plus épaisse, protection de la cheville',
      'Produit Moomin officiel',
    ],
    specLabels: [undefined, undefined, 'Caractéristiques', 'Licence'],
  },
  'sk-suomi-propeller-cap': {
    name: 'Casquette à hélice de supporter Suomi',
    description:
      'Casquette à hélice bleue et blanche pour les tribunes, la fan zone et la finale de hockey sur glace au pub. Pas un couvre-chef sérieux, et c\'est exactement le but un soir où la Finlande joue.',
    specs: [
      'Bleu et blanc',
    ],
  },
  'sk-muurla-moomin-lantern-tahtihetki': {
    name: 'Lanterne Moomin Muurla Tähtihetki 18 cm',
    description:
      'Lanterne en verre sans plomb faite main de la série Tähtihetki de Muurla, avec détails dorés, 15,5 cm de diamètre et 18 cm de haut. Elle sert de photophore, de coupe pour les douceurs de saison ou de vase pour un petit bouquet.',
    specs: [
      'Ø 15,5 cm, hauteur 18 cm',
      'Verre sans plomb fait main',
      'Lavage à la main',
    ],
  },
  'sk-hukka-soapstone-candle': {
    name: 'Photophore en pierre Hukka Jätkänkynttilä',
    description:
      'Photophore en pierre en forme de jätkänkynttilä, la bûche fendue que les bûcherons allumaient sur la neige. 56 mm de diamètre, 100 mm de haut, 310 grammes, pour une bougie chauffe-plat de 40 mm. Du feu vivant sur de la pierre froide, à l\'intérieur.',
    specs: [
      'Ø 56 x 100 mm, pour une bougie chauffe-plat Ø 40 mm',
      '0,31 kg',
      '1 photophore',
    ],
  },
  'sk-muurla-moomin-enamel-mug-lumipyry': {
    name: 'Mug émaillé Moomin Muurla Lumipyry 3,7 dl',
    description:
      'Mug émaillé de 3,7 dl avec un cœur en acier au carbone et un double émaillage, imprimé de la scène de tempête de neige Lumipyry. Pour les boissons chaudes et froides, passe au lave-vaisselle et au feu de camp, pas au micro-ondes.',
    specs: [
      '3,7 dl',
      'Acier au carbone avec double émaillage',
      'Passe au lave-vaisselle, pas au micro-ondes',
    ],
  },
  'sk-arabia-moomin-pitcher-adventure-move': {
    name: 'Pichet Moomin Arabia 1,0 l, Adventure Move',
    description:
      'Un pichet Arabia d’un litre au motif Adventure Move. La comète grossit de jour en jour dans le ciel, et la famille Moomin décide de fuir avec les autres en n’emportant que l’essentiel. Un pichet pour le jus ou l’eau sur la table familiale.',
    specs: [
      '1,0 l',
    ],
  },
  'sk-moomin-duvet-set-merella': {
    name: 'Parure de lit Moomin 140 x 200 cm, Merellä',
    description:
      'Housse de couette et taie d\'oreiller en coton avec les Moomins en mer, housse 140 x 200 cm et taie 50 x 70 cm, fermeture zippée. À laver avant la première utilisation, comme tout linge de lit en coton imprimé.',
    specs: [
      'Housse de couette 140 x 200 cm, taie d\'oreiller 50 x 70 cm',
      '100 % coton',
      'Fermeture éclair',
    ],
    specLabels: [undefined, undefined, 'Fermeture'],
  },
  'sk-arabia-moomintroll-mini-figurine': {
    name: 'Mini figurine Moomin Arabia',
    description:
      'Moomin en céramique fait main d\'environ 6 cm de haut, dessiné par Tuulikki Pietilä dans les années 1990 et vendu dans son propre coffret cadeau. Les figurines se collectionnent par séries, ce qui fait d\'une un cadeau sûr et de deux une habitude.',
    specs: [
      'Hauteur environ 6 cm',
      'Céramique faite main',
      'Tuulikki Pietilä, années 1990',
    ],
    specLabels: [undefined, undefined, 'Design'],
  },
  'sk-arabia-snorkmaiden-mini-figurine': {
    name: 'Mini figurine Snorkmaiden Arabia',
    description:
      'Snorkmaiden en céramique faite main d\'environ 6 cm de haut, de la série des années 1990 de Tuulikki Pietilä, dans son propre coffret cadeau. Avec le Moomin, les deux se tiennent sur un rebord de fenêtre comme sur les couvertures des livres.',
    specs: [
      'Hauteur environ 6 cm',
      'Céramique faite main',
      'Tuulikki Pietilä, années 1990',
    ],
    specLabels: [undefined, undefined, 'Design'],
  },
  'sk-lapin-puukko-gift-box': {
    name: 'Puukko de Laponie avec protège-lame, coffret cadeau',
    description:
      'Puukko typique de Laponie avec protège-lame, livré dans un coffret cadeau. La boutique le présente comme le couteau des sorties en forêt et des tâches du quotidien, et comme le genre d\'objet qui se transmet au lieu de se remplacer.',
    specs: [
      'Protège-lame et coffret cadeau',
    ],
    specLabels: ['Inclus'],
  },
  'sk-loimu-sauna-thermometer': {
    name: 'Thermomètre de sauna Loimu, bouleau',
    description:
      'Thermomètre de sauna dans un cadre en bouleau avec un cadran lisible. Il répond à la seule question qu\'un invité pose avant la première louche d\'eau, et il a l\'air d\'appartenir à un mur en rondins plutôt qu\'à une chaufferie.',
    specs: [
      'Bouleau',
    ],
  },
  'sk-helsingin-villasukkatehdas-wool-socks': {
    name: 'Chaussettes en laine Helsingin Villasukkatehdas',
    description:
      'Chaussettes en laine cardée de la seule fabrique traditionnelle de chaussettes en laine de Finlande, tricotées à Helsinki sur des machines des années 1950. Laine à 70 pour cent sans mulesing, filée à Jämsä et teinte à Kyröskoski, en plusieurs tailles et quatre couleurs nommées d\'après l\'écorce, la mousse, le lichen et la nuit.',
    specs: [
      '70 % laine (sans mulesing), 30 % polyamide',
      'Tricotées à Helsinki, laine filée à Jämsä et teinte à Kyröskoski',
      'Plusieurs tailles, quatre couleurs',
    ],
  },
  'sk-halva-salmiakkikalat': {
    name: 'Poissons de réglisse salée Halva Salmiakkikalat 230 g',
    description:
      'Bonbons au salmiak en forme de poisson de Halva, 230 grammes, le sachet qui traîne dans toutes les boîtes à gants finlandaises. Mâche ferme, réglisse salée intense, et la première chose à tendre à un visiteur qui dit vouloir goûter la vraie Finlande.',
    specs: [
      '230 g',
    ],
  },
  'sk-kouvolan-lakritsi-500g': {
    name: 'Morceaux de réglisse Kouvolan Lakritsi 500 g',
    description:
      'Un demi-kilo de morceaux de réglisse tendre de Kouvola, faits selon une recette née en 1945 et affinée en 1960 par un spécialiste anglais de la réglisse. Voilà le goût de la réglisse nature quand rien n\'est ajouté pour masquer la racine.',
    specs: [
      '500 g',
      'De 1945, ajustée en 1960',
    ],
    specLabels: [undefined, 'Recette'],
  },
  'sk-fazer-omar-chocolate-bar': {
    name: 'Tablette de chocolat Fazer Omar 180 g',
    description:
      'Tablette limitée de 180 grammes créée pour les 60 ans d\'Omar : le caramel Omar doux et crémeux vendu depuis 1966, pris dans le chocolat au lait Fazer à au moins 30 pour cent de cacao. En vente pour une durée limitée seulement.',
    specs: [
      '180 g',
      'Chocolat au lait à au moins 30 % de cacao',
      'Édition limitée pour le 60e anniversaire',
    ],
    specLabels: [undefined, 'Cacao', 'Disponibilité'],
  },
  'sk-fazer-salty-suffeli-puffi': {
    name: 'Tablette de chocolat Karl Fazer Salty Suffeli Puffi 160 g',
    description:
      'Le chocolat au lait Fazer fait avec du lait frais, avec des soufflés de maïs Suffeli croquants, salés et sucrés. 160 grammes, au moins 30 pour cent de cacao, et la réponse pour qui n\'arrive pas à choisir entre salé et sucré.',
    specs: [
      '160 g',
      'Chocolat au lait à au moins 30 % de cacao',
    ],
    specLabels: [undefined, 'Cacao'],
  },
  'sk-tyrkisk-peber-chewy': {
    name: 'Pastilles de salmiak Fazer Tyrkisk Peber Chewy 38 g',
    description:
      'Le salmiak piquant de Tyrkisk Peber dans une nouvelle pastille tendre à mâcher au lieu de la coque dure. Un paquet de poche de 38 grammes, référencé par la boutique en août 2026, pour ceux qui veulent le salmiak et le piquant dans la même bouchée.',
    specs: [
      '38 g',
    ],
  },
  'sk-tyrkisk-peber-sour-foams': {
    name: 'Bonbons mousse Fazer Tyrkisk Peber Sour Foams 150 g',
    description:
      'Bonbons mousse tendres avec le léger piquant de Tyrkisk Peber et des saveurs acidulées kiwi-fraise et citron-citron vert, 150 grammes. Une entrée plus douce dans la famille de la réglisse au poivre, et le sachet à ouvrir en premier dans un groupe mélangé.',
    specs: [
      '150 g',
    ],
  },
  'sk-marianne-toffee-rae': {
    name: 'Dragées au chocolat Fazer Marianne Toffee 150 g',
    description:
      'La série des dragées Marianne en version caramel : une coque brillante et croquante autour d\'un cœur en chocolat au lait à au moins 28 pour cent de cacao, dans un sachet refermable de 150 grammes. Aussi prévues pour la pâtisserie, s\'il en reste jusque-là.',
    specs: [
      '150 g',
      'Chocolat au lait à au moins 28 % de cacao',
      'Sachet refermable',
    ],
    specLabels: [undefined, 'Cacao', 'Emballage'],
  },
  'sk-fasupala-lakritsi': {
    name: 'Gaufrettes Fazer Fasupala Lakritsi 199 g',
    description:
      'Gaufrettes format bouchée avec un fourrage goût réglisse sous un enrobage goût chocolat au lait, 199 grammes, sans huile de palme. La version réglisse d\'un biscuit que les Finlandais mangent déjà par boîtes, référencée par la boutique en août 2026.',
    specs: [
      '199 g',
      'Sans huile de palme',
    ],
    specLabels: [undefined, 'Matière grasse'],
  },
  'sk-finnish-flavours-cloudberry-jam': {
    name: 'Confiture de plaquebières premium Finnish Flavours 250 g',
    description:
      'Confiture de plaquebières avec 75 pour cent de plaquebières finlandaises et 20 pour cent de sucre, 250 grammes. Les plaquebières mûrissent sur les tourbières de Laponie fin juillet et ne se cultivent pas à grande échelle, ce qui explique qu\'un pot coûte le prix de deux sachets de chocolat.',
    specs: [
      '250 g',
      'Plaquebière finlandaise 75 %, sucre 20 %',
    ],
  },
  'sk-riipinen-reindeer-spread': {
    name: 'Tartinade de viande de renne Riipinen 125 g',
    description:
      'Une tartinade de viande de renne en tube, préparée avec 30 pour cent de renne finlandais. À presser sur du pain de seigle ou des crackers, à servir avec les tapas ou à incorporer à un pain de viande. Le reste de la viande est du porc finlandais et du lard, et la tartinade contient du lait et de l’œuf.',
    specs: [
      '125 g',
      'Viande de renne 30 % (Finlande), teneur totale en viande 44 %',
      'En tapas, sur du pain, dans un pain de viande',
      'Énergie 1070 kJ / 260 kcal, matières grasses 23 g dont acides gras saturés 5,5 g, glucides 1,9 g dont sucres 0,8 g, fibres alimentaires 0,1 g, protéines 11 g, sel 1,9 g',
      'Riipisen Riistaherkut Oy',
    ],
    specLabels: [undefined, undefined, 'Idées de dégustation', 'Valeurs nutritionnelles pour 100 g', 'Commercialisé par'],
  },
  'sk-vaasan-ruispalat-5pack': {
    name: 'Pain de seigle Vaasan Ruispalat 660 g, 12 pièces',
    description:
      'Le Vaasan Ruispalat est un pain de seigle complet au véritable levain, fait de céréales 100 pour cent finlandaises. Le sachet de 660 grammes compte 12 pièces. Vaasan le présente comme le pain le plus populaire de Finlande, et il contient 12 pour cent de fibres.',
    specs: [
      '660 g, 12 pièces',
      'Seigle complet 87 % des céréales, fibres 12 %',
    ],
  },
  'sk-poikain-parhaat-freeze-dried-blueberry': {
    name: 'Myrtilles lyophilisées Poikain Parhaat 15 g',
    description:
      'Des myrtilles sauvages finlandaises entières, lyophilisées et rien d\'autre : 15 grammes qui ne pèsent rien dans une valise et ont le goût d\'août sur une tourbière. Sans lactose, sans gluten, végétaliennes, sans sucre ajouté ni conservateurs.',
    specs: [
      '15 g',
      '100 % myrtille finlandaise lyophilisée',
      'Sans lactose, sans gluten, végétalien, sans sucre ajouté, sans conservateurs',
    ],
    specLabels: [undefined, undefined, 'Régime'],
  },
  'rj-arctic-warriors-blueberry-powder': {
    name: 'Poudre de myrtille Arctic Warriors 45 g',
    description:
      'Myrtilles finlandaises séchées entières avec leur jus puis moulues, sans rien d\'ajouté, 45 grammes. Une cuillère dans le porridge, le yaourt ou un smoothie ; la même baie est vendue ici via Ruohonjuuri, qui livre dans l\'UE.',
    specs: [
      '45 g',
      '100 % myrtille finlandaise, séchée entière avec le jus',
    ],
  },
  'rj-kaino-blackcurrant-leaf-sparkling-075': {
    name: 'Pétillant bio aux feuilles de cassis KAINO Drinks 0,75 l',
    description:
      'Une boisson pétillante sans alcool qui tire son goût de feuilles de cassis bio finlandaises, en bouteille de 0,75 litre pour trinquer. KAINO Drinks la fabrique à Vehmainen, Tampere, sans arômes ni colorants artificiels.',
    specs: [
      '0,75 l',
      'Fabriquée à Vehmainen, Tampere, en Finlande',
      'Bio (logo bio de l’UE), végan, sans alcool',
      'Le prix comprend une consigne de 0,10 €',
    ],
    specLabels: [undefined, undefined, 'Labels', 'Consigne'],
  },
  'rj-nordic-koivu-birch-sap': {
    name: 'Sève de bouleau Nordic Koivu 500 ml',
    description:
      'Sève de bouleau récoltée au printemps quand l\'arbre fait remonter l\'eau stockée dans ses racines, mise en bouteille directement de l\'arbre sans traitement thermique ni conservateurs, 500 ml. Un goût à peine sucré, surtout celui d\'une eau froide et pure.',
    specs: [
      '500 ml',
      'Non traitée thermiquement, sans conservateurs',
    ],
    specLabels: [undefined, 'Traitement'],
  },
  'rj-kaino-spruce-sprout-sparkling-075': {
    name: 'Pétillant bio aux pousses d\'épicéa KAINO Drinks 0,75 l',
    description:
      'Boisson pétillante bio sans alcool aromatisée aux pousses d\'épicéa, les jeunes pousses de mai de l\'épicéa finlandais, en bouteille de 0,75 litre. Fabriquée à Vehmainen, Tampere, pour le toast d\'une fête où tout le monde ne boit pas.',
    specs: [
      '0,75 l',
      'Sans alcool, bio',
      'Fabriquée à Vehmainen, Tampere',
    ],
    specLabels: [undefined, 'Alcool', undefined],
  },
  'rj-yrttipaja-chaga-powder': {
    name: 'Poudre de chaga Yrttipaja 35 g',
    description:
      'Chaga moulu, le champignon noir qui pousse sur les troncs de bouleau, à infuser comme un thé : une cuillère à soupe par litre d\'eau, à frémir au moins dix minutes puis filtrer. 35 grammes, la manière la moins chère d\'essayer le pakuri avant d\'acheter des morceaux.',
    specs: [
      '35 g',
      '1 cuillère à soupe par litre d\'eau, frémir au moins 10 minutes et filtrer',
    ],
    specLabels: [undefined, 'Utilisation'],
  },
  'rj-forestly-mushroom-chips-chili': {
    name: 'Chips de champignons Forestly Foods, piment 50 g',
    description:
      'Chips croustillantes de shiitakés cultivés en bio, cuits doucement et assaisonnés au piment, au sel et au poivre, 50 grammes. De l\'umami en sachet, pour le canapé ou émiettées sur une soupe.',
    specs: [
      '50 g',
      'Shiitaké cultivé en bio, piment, sel et poivre',
    ],
  },
  // katalogin täydennys 2026-09-05
  'sk-muurla-moomin-80v-tray': {
    name: 'Plateau Moomin 80 ans Muurla 27 x 20 cm',
    description:
      'Plateau de 27 x 20 cm de la série Moomin 80 ans de Muurla, lavable au lave-vaisselle. La taille qui porte deux mugs et une assiette de biscuits de la cuisine au canapé, et qui semble faire partie de la table une fois arrivée.',
    specs: [
      '27 x 20 cm',
      'Lavable au lave-vaisselle',
    ],
  },
  'sk-muurla-moomin-glass-box-yhdessa': {
    name: 'Boîte en verre Moomin Muurla Yhdessä 11,5 cm',
    description:
      'Boîte en verre en forme de cœur de la mini-série Yhdessä, ensemble, de Muurla, 11,5 x 10 x 5,5 cm, lavage à la main, livrée dans son emballage de vente. Faite pour les petits trésors : des bagues, un mot plié, une première dent.',
    specs: [
      '11,5 x 10 x 5,5 cm',
      'Lavage à la main',
      'Emballage de vente',
    ],
    specLabels: [undefined, undefined, 'Emballage'],
  },
  // katalogin täydennys 2026-09-05
  'sk-aurora-borealis-reindeer-tealight': {
    name: 'Photophore renne Aurora Borealis 10 cm',
    description:
      'Photophore en métal poli en forme de renne, 10 cm de haut. Le petit objet de Laponie pour le rebord de fenêtre en décembre, assez léger pour partir dans une enveloppe matelassée.',
    specs: [
      'Hauteur 10 cm',
      'Métal poli',
      'Bougie chauffe-plat',
    ],
    specLabels: [undefined, undefined, 'Pour'],
  },
  'sk-muurla-moomin-bottle-05l-marjat': {
    name: 'Bouteille en verre Moomin Muurla 0,5 l, Baies',
    description:
      'Bouteille d\'un demi-litre en verre sodique avec bouchon mécanique étanche et le motif Baies, lavable au lave-vaisselle. Muurla les fait pour le jus et la vinaigrette, et le demi-litre tient dans la porte du réfrigérateur.',
    specs: [
      '0,5 l',
      'Verre sodique, bouchon mécanique',
      'Lavable au lave-vaisselle',
    ],
  },
  'nb-hattifatteners-cushion': {
    name: 'Coussin Hattifatteners',
    description:
      'Coussin en polyester en forme de rangée de Hattifatteners, 45 à 75 x 30 à 50 x 10 cm, lavage à la main uniquement. Il arrive emballé sous vide et met un jour à reprendre sa forme, le seul moment où les Hattifatteners restent tranquilles.',
    specs: [
      'Polyester',
      '45–75 x 30–50 x 10 cm',
      'Lavage à la main uniquement',
      'Emballé sous vide, reprend sa forme après déballage',
    ],
    specLabels: [undefined, undefined, undefined, 'Emballage'],
  },
  'sk-emendo-moomin-sauna-seat-cover': {
    name: 'Serviette de banc de sauna Emendo Moomin Amour 150 x 50 cm, brun',
    description:
      'Serviette de banc de sauna en lin et coton, 150 x 50 cm, avec les dessins originaux de Tove Jansson, produit sous licence officielle. Le lin absorbe l\'humidité et supporte les lavages intensifs, alors elle va sur le banc ou se dresse derrière le dos.',
    specs: [
      '150 x 50 cm',
      'Lin 60 %, coton 40 %',
      'Produit officiel Moomin Characters',
    ],
    specLabels: [undefined, undefined, 'Licence'],
  },
  'sk-rento-pino-sauna-seat-cover': {
    name: 'Serviette de banc de sauna Rento Pino 50 x 150 cm, gris',
    description:
      'Serviette de banc de sauna en coton tissé jacquard, 50 x 150 cm, dessinée par Anna Säteri pour Rento. Le coton léger reste frais sur le banc brûlant, absorbe la transpiration, sèche vite, et le motif résiste au lavage.',
    specs: [
      '50 x 150 cm',
      'Coton tissé jacquard',
      'Anna Säteri',
    ],
    specLabels: [undefined, undefined, 'Design'],
  },
  'sk-karl-fazer-blueberry-truffle-chocolates': {
    name: 'Chocolats au lait Karl Fazer Blueberry Truffle 250 g',
    description:
      'Une boîte de 250 grammes de chocolats au lait Karl Fazer emballés individuellement, avec une garniture truffée fondante qui contient des morceaux de myrtilles séchées et un arôme myrtille. La boîte est prête à offrir telle quelle.',
    specs: [
      '250 g',
      'Chocolats au lait emballés individuellement, garniture truffée à la myrtille',
      'Énergie 2281 kJ / 547 kcal, matières grasses 33 g dont acides gras saturés 19 g, glucides 53 g dont sucres 52 g, protéines 8,2 g, sel 0,23 g',
    ],
    specLabels: [undefined, undefined, 'Valeurs nutritionnelles pour 100 g'],
  },
  'sk-paulig-cafe-new-york-beans': {
    name: 'Café en grains Paulig Café New York 450 g',
    description:
      'Café en grains à torréfaction mi-foncée, 450 grammes, arabica d\'Amérique latine avec des grains brésiliens pour la douceur et une note fruitée. Paulig torréfie du café en Finlande depuis 1876, et les Finlandais en boivent plus par habitant que quiconque.',
    specs: [
      '450 g',
      'Torréfaction mi-foncée, grains entiers',
      'Arabica d\'Amérique latine et grains brésiliens',
    ],
    specLabels: [undefined, 'Torréfaction', undefined],
  },
  // katalogin täydennys 2026-09-05
  'rj-korpihilla-spruce-sprout-sparkling-750': {
    name: 'Pétillant aux pousses d\'épicéa Korpihilla 750 ml',
    description:
      'Boisson pétillante sans alcool, faite à la main à partir de pousses d\'épicéa en Laponie finlandaise, 750 ml. Élue meilleure boisson de Finlande en 2005 par le magazine Viisi Tähteä, et toujours la bouteille qu\'on ouvre quand le toast doit avoir le goût de la forêt.',
    specs: [
      '750 ml',
      'Faite à la main en Laponie finlandaise',
      'Sans alcool',
      'Meilleure boisson de Finlande 2005, magazine Viisi Tähteä',
    ],
    specLabels: [undefined, undefined, 'Alcool', 'Distinction'],
  },
  // katalogin täydennys 2026-09-05
  'rj-raitaniemi-sea-buckthorn-powder': {
    name: 'Poudre d\'argousier Marjatila Raitaniemi 100 g',
    description:
      'Argousier séché et moulu entier, graines comprises, dans une ferme finlandaise de baies, 100 grammes. Une cuillère à café vaut un décilitre de baies fraîches, et la poudre est séchée à 3 à 5 pour cent d\'humidité, ce qui explique qu\'elle se garde des années.',
    specs: [
      '100 g',
      'Argousier, moulu entier avec les graines',
      '1 à 3 cuillères à café par jour dans le porridge ou le yaourt',
      '1 cuillère à café de poudre équivaut à 1 dl de baies fraîches',
    ],
    specLabels: [undefined, undefined, 'Dosage', 'Équivalence'],
  },
  'rj-raitaniemi-crowberry-powder': {
    name: 'Poudre de camarine Marjatila Raitaniemi 100 g',
    description:
      'Camarine finlandaise cueillie dans la nature, séchée entière et moulue, sans rien d\'ajouté, 100 grammes. La camarine est la baie noire qui tapisse les pentes des fjells de Laponie et arrive rarement en boutique, alors c\'est ce qui se rapproche le plus d\'en goûter une.',
    specs: [
      '100 g',
      '100 % camarine finlandaise, séchée et moulue entière',
      'Aucun, sans conservateurs',
    ],
    specLabels: [undefined, undefined, 'Additifs'],
  },
  // katalogin täydennys 2026-09-05
  // katalogin täydennys 2026-09-05
  'sk-poikain-parhaat-puolukka': {
    name: 'Airelles rouges lyophilisées Poikain Parhaat 15 g',
    description:
      'Des airelles rouges finlandaises entières, lyophilisées et rien d\'autre, 15 grammes. La lyophilisation garde la couleur, le croquant, les vitamines et les fibres, et le sachet ne pèse rien dans une valise. Sans lactose, sans gluten, végétaliennes, sans sucre ajouté ni conservateurs.',
    specs: [
      '15 g',
      '100 % airelle rouge finlandaise lyophilisée',
      'Sans lactose, sans gluten, végétalien, sans sucre ajouté, sans conservateurs',
    ],
    specLabels: [undefined, undefined, 'Régime'],
  },
  // Talvi- ja joulutuotteet 6.11.2026
  'iittala-glass-baubles-red': {
    name: 'Boules de Noël en verre Iittala 80 mm, rouge, 5 pièces',
    description:
      'Un ensemble de 5 boules de Noël rouges en verre soufflé à la bouche d’Iittala, de 80 mm de diamètre chacune et suspendues à un ruban de soie. Chaque boule est soufflée à la bouche, si bien que la forme et la nuance de rouge varient légèrement d’une boule à l’autre. Suspendez-les au sapin ou à une branche dans un vase, ou intégrez-les à une composition de table.',
    specs: [
      '5 boules',
      'Diamètre 8 cm',
      'Verre soufflé à la bouche',
      'Rouge',
      '0,706 kg brut',
      '32741-01, EAN 6411923679978',
    ],
    specLabels: [undefined, undefined, undefined, undefined, undefined, 'Référence et EAN'],
  },
  'iittala-toikka-annual-bird-2026': {
    name: 'Oiseau annuel 2026 Iittala Birds by Toikka, Lakla',
    description:
      'Lakla est l’oiseau annuel 2026 de la série Birds by Toikka d’Iittala, un oiseau orange en verre soufflé à la bouche dessiné par Oiva Toikka. Iittala sort chaque année un nouvel oiseau annuel avec son propre motif et sa propre combinaison de couleurs, et ces oiseaux sont devenus prisés des collectionneurs. Chaque oiseau est soufflé par les verriers de la verrerie Iittala en Finlande, si bien que de petites bulles d’air et des variations d’épaisseur peuvent apparaître.',
    specs: [
      'Longueur 22 cm, largeur 10 cm, hauteur 14 cm',
      'Verre soufflé à la bouche',
      'Orange',
      'Fabriqué à la verrerie Iittala en Finlande',
      'Nettoyer avec un chiffon humide',
      '657373-01, EAN 6411923689199',
    ],
    specLabels: [undefined, undefined, undefined, undefined, undefined, 'Référence et EAN'],
  },
  'marimekko-siirtolapuutarha-baubles': {
    name: 'Boules de Noël Marimekko Siirtolapuutarha 2025, 2 pièces',
    description:
      'Les boules Siirtolapuutarha 2025 de Marimekko forment une paire de boules de Noël en grès ornées du motif de Maija Louekari en blanc, noir et vert. Siirtolapuutarha signifie jardin ouvrier en finnois. Chaque boule mesure 7 cm de large et 7 cm de haut, et Marimekko suggère de les suspendre à une fenêtre aussi bien qu’au sapin.',
    specs: [
      '2 boules',
      'Largeur 7 cm, hauteur 7 cm',
      'Grès',
      'Blanc, noir et vert',
      'Maija Louekari',
      '650181-01, EAN 6411255039983',
    ],
    specLabels: [undefined, undefined, undefined, undefined, 'Designer', 'Référence et EAN'],
  },
  'arabia-moomin-love-baubles': {
    name: 'Boules de Noël Moomin Arabia Amour, or, 5 cm, 2 pièces',
    description:
      'Deux boules de Noël Moomin de 5 cm en vitro-porcelaine d’Arabia, décorées du motif Amour de Tove Jansson avec Moumine et Mademoiselle Snorque. Le motif en est venu à symboliser l’amour et les relations proches. Suspendez-les au sapin ou à une branche décorative, ou utilisez-les pour décorer une table de fête.',
    specs: [
      '2 boules',
      'Largeur 5 cm, hauteur 5 cm',
      'Vitro-porcelaine',
      'Or',
      'Tove Jansson',
      '699561-01, EAN 6411801029079',
    ],
    specLabels: [undefined, undefined, undefined, undefined, 'Illustration', 'Référence et EAN'],
  },
  'sk-muurla-moomin-bauble-pyjamas': {
    name: 'Boule de Noël en verre Moomin Muurla 9 cm, Pyjamas',
    description:
      'Une boule de Noël en verre faite main de la gamme Moomin de Muurla, de 9 cm de diamètre, avec le motif Pyjamas. Muurla décrit la scène comme un moment de détente en pyjama à la lueur des bougies, et un ruban de satin pour la suspendre est fourni dans l’emballage.',
    specs: [
      'Diamètre 9 cm',
      'Verre, fait main',
      'Ruban de satin inclus',
    ],
    specLabels: [undefined, undefined, 'Suspension'],
  },
  'sk-muurla-moomin-baubles-snow': {
    name: 'Boules de Noël Moomin Muurla 5 cm, Lumipyry, 4 pièces',
    description:
      'Un lot de 4 boules de Noël Moomin de Muurla de 5 cm de diamètre, au motif Lumipyry (tempête de neige), avec rubans de satin pour les suspendre. Muurla situe le motif juste après une tempête de neige, avec de hautes congères, un paysage endormi et des lanternes de neige qui attendent d’être construites.',
    specs: [
      'Diamètre 5 cm',
      '4 boules, rubans de satin inclus',
    ],
  },
  'sk-muurla-moomin-led-ball': {
    name: 'Boule LED en verre Moomin Muurla 11 cm, Tähtihetki',
    description:
      'Une boule décorative en verre de la gamme Moomin Tähtihetki de Muurla, de 11 cm de diamètre, avec une guirlande de 10 LED à l’intérieur. Elle dispose d’un interrupteur marche/arrêt, fonctionne avec des piles bouton au lithium CR2032 non fournies et s’utilise uniquement en intérieur. La gamme Tähtihetki a des détails dorés, et un ruban de satin pour la suspendre est fourni.',
    specs: [
      'Diamètre 11 cm',
      'Verre, guirlande lumineuse à 10 LED',
      'Piles bouton au lithium CR2032, non fournies. Interrupteur marche/arrêt',
      'Intérieur uniquement. Certifié CE',
      'Conçu en Finlande',
    ],
    specLabels: [undefined, undefined, 'Alimentation', 'Utilisation', 'Design'],
  },
  'sk-muurla-moomin-led-candle-tree': {
    name: 'Bougie LED Moomin Muurla 12,5 cm, Kuusen alla',
    description:
      'Une bougie LED à piles de la gamme Moomin Originals de Muurla, de 12,5 cm de haut, illustrée d’après le livre Farlig midsommar de Tove Jansson. Le nom du motif, Kuusen alla, signifie sous le sapin. La bougie est en cire de paraffine et façonnée pour ressembler à une vraie bougie en stéarine, et sa lumière aux tons chauds met l’illustration en valeur. Elle propose les modes marche, arrêt et minuterie de 6 heures, fonctionne avec 2 piles AA non fournies et s’utilise uniquement en intérieur.',
    specs: [
      'Diamètre 10 cm, hauteur 12,5 cm',
      'Cire de paraffine',
      '2 piles AA, non fournies',
      'Marche, arrêt et minuterie de 6 heures',
      'Intérieur uniquement',
      'Tove Jansson, d’après Farlig midsommar',
    ],
    specLabels: [undefined, undefined, 'Alimentation', 'Fonctions', 'Utilisation', 'Illustration'],
  },
  'arabia-moomin-friends-forever-mug-plate': {
    name: 'Mug et assiette Moomin Friends Forever Arabia, 2 pièces',
    description:
      'Un mug et une assiette de Moomin Arabia en vitro-porcelaine, ornés tous deux d’illustrations de Tove Jansson sur le thème de l’amitié. Ensemble, ils forment un service de petit-déjeuner pour une personne, ou un cadeau entre amis.',
    specs: [
      '1 mug et 1 assiette',
      'Vitro-porcelaine',
      'Multicolore',
      '0,83 kg brut',
      'Tove Jansson',
      '700063-01, EAN 6411801028676',
    ],
    specLabels: [undefined, undefined, undefined, undefined, 'Illustration', 'Référence et EAN'],
  },
  'arabia-moomin-plates-winter-fire': {
    name: '2 assiettes Moomin Arabia 19 cm, Talvinuotio & Purjehtien',
    description:
      'Deux assiettes Moomin de 19 cm d’Arabia en vitro-porcelaine, illustrées des images Talvinuotio et Purjehtien de Tove Jansson. Talvinuotio désigne un feu de camp d’hiver et Purjehtien une sortie à la voile, si bien que la paire place une scène d’hiver à côté d’une scène de navigation. Elles conviennent aux repas du quotidien comme aux repas de fête.',
    specs: [
      '2 assiettes, Talvinuotio et Purjehtien',
      'Vitro-porcelaine',
      'Multicolore',
      '0,886 kg brut',
      'Tove Jansson',
      '629239-01, EAN 6411801015065',
    ],
    specLabels: [undefined, undefined, undefined, undefined, 'Illustration', 'Référence et EAN'],
  },
  'sk-muurla-moomin-snowfall-mug': {
    name: 'Mug émaillé Moomin Muurla Lumisade 2,5 dl',
    description:
      'Un mug émaillé Moomin de 2,5 dl de Muurla au motif Lumisade (chute de neige), la première neige et les jeux de neige dans la vallée des Moumines. Muurla construit ses articles émaillés autour d’un cœur en acier au carbone recouvert d’un double émaillage, si bien que le mug convient à la randonnée, au chalet ou au bateau aussi bien qu’à la table. Il convient aux boissons chaudes et froides et passe au lave-vaisselle, mais pas au micro-ondes.',
    specs: [
      '2,5 dl',
      'Acier au carbone avec double émaillage',
      'Passe au lave-vaisselle, pas au micro-ondes',
    ],
  },
  'sk-muurla-moomin-gifts-mug': {
    name: 'Mug émaillé Moomin Muurla Cadeaux 3,7 dl',
    description:
      'Un mug émaillé Moomin de 3,7 dl de Muurla avec le motif Cadeaux, une image de Noël sur les cadeaux que l’on offre à ses proches. Sous l’émail se trouve un cœur en acier au carbone à double couche, ce qui rend le mug assez robuste pour l’extérieur comme pour la table. Il convient aux boissons chaudes et froides et passe au lave-vaisselle, mais pas au micro-ondes.',
    specs: [
      '3,7 dl',
      'Acier au carbone avec double émaillage',
      'Passe au lave-vaisselle, pas au micro-ondes',
    ],
  },
  'rj-pesonen-beeswax-candle': {
    name: 'Grande bougie en cire d’abeille Pesosen Mehiläistarhat',
    description:
      'Pesosen Mehiläistarhat fabrique cette grande bougie de table à la main en cire d’abeille, qui lui donne aussi sa couleur et son parfum. Esa, du rucher, élève des abeilles depuis 29 ans, dont 13 à titre professionnel, et les ruches se trouvent parmi les champs, les forêts et les petits cours d’eau autour de Sastamala et de Hämeenkyrö. Le rucher fabrique ses bougies avec ce que produisent ses propres ruches, et elles brûlent longtemps avec une flamme claire et régulière.',
    specs: [
      'Cire d’abeille',
      'Grande',
      'Fait main',
      'Sastamala et Hämeenkyrö',
    ],
    specLabels: [undefined, undefined, 'Fabrication', 'Ruchers'],
  },
  'rj-pesonen-honeycomb-candle': {
    name: 'Grande bougie nid d’abeille Pesosen Mehiläistarhat',
    description:
      'Une grande bougie nid d’abeille fabriquée à la main en cire d’abeille par Pesosen Mehiläistarhat, avec une durée de combustion de 30 heures. Sa couleur et son parfum viennent de la cire, et le rucher fabrique ses bougies avec ce que produisent ses propres ruches autour de Sastamala et de Hämeenkyrö. Esa, du rucher, élève des abeilles depuis 29 ans et s’en occupe à titre professionnel depuis 13 ans.',
    specs: [
      'Cire d’abeille',
      'Grande',
      '30 h',
      'Fait main',
      'Sastamala et Hämeenkyrö',
    ],
    specLabels: [undefined, undefined, 'Durée de combustion', 'Fabrication', 'Ruchers'],
  },
  'sk-moomin-mistletoe-candle': {
    name: 'Bougie de table Moomin Havi 7 x 12 cm, Gui, beige',
    description:
      'Une bougie de table Moomin beige de Havi au motif Gui, de 7 x 12 cm, avec une durée de combustion de 55 heures. Le motif est imprimé sur la bougie en sérigraphie.',
    specs: [
      '7 x 12 cm',
      'Beige',
      '55 h',
      'Imprimé en sérigraphie',
      'Havi Oy, Riihimäki',
    ],
    specLabels: [undefined, undefined, 'Durée de combustion', 'Décor', 'Commercialisé par'],
  },
  'iittala-kastehelmi-tealight': {
    name: 'Photophore Iittala Kastehelmi 64 mm, transparent',
    description:
      'Un photophore Kastehelmi d’Iittala en verre transparent, de 64 mm de diamètre, issu de la série qu’Oiva Toikka a dessinée pour Iittala en 1964. Kastehelmi signifie goutte de rosée en finnois, et Iittala a relancé la série en 2010. Le photophore existe aussi dans d’autres couleurs, et Iittala suggère de l’utiliser seul ou en groupe en mêlant les couleurs.',
    specs: [
      'Diamètre 6,4 cm',
      'Verre',
      'Transparent',
      'Lavage à la main uniquement',
      'Oiva Toikka, Iittala Kastehelmi',
      '13167-01, EAN 6411920059766',
    ],
    specLabels: [undefined, undefined, undefined, undefined, 'Designer et collection', 'Référence et EAN'],
  },
  'sk-fazer-christmas-box': {
    name: 'Coffret de Noël Fazer 2026',
    description:
      'Le coffret de Noël 2026 de Fazer réunit 6 paquets de chocolats, de bonbons et de pains d’épices de saison. Il contient des chocolats Karl Fazer, une tablette de chocolat Karl Fazer au pain d’épices, Remix Xmas + Choco, les caramels Dumle Winter Mix, les pâtes de fruits à la poire Vihreät kuulat et les biscuits Marianne au pain d’épices et au chocolat à la menthe.',
    specs: [
      'Chocolats Karl Fazer 250 g, tablette de chocolat Karl Fazer au pain d’épices 200 g, mélange de bonbons Remix Xmas + Choco 300 g, mélange de caramels Dumle Winter Mix 180 g, pâtes de fruits à la poire Vihreät kuulat 260 g, biscuits au pain d’épices et au chocolat à la menthe Marianne 175 g',
      'Chocolat au lait contenant au moins 30 % de cacao',
      'Contient du blé (gluten), du soja et du lait (lactose). Peut contenir du seigle, de l’orge, de l’avoine, de l’œuf, des fruits à coque et des amandes',
      'Énergie 1845 kJ / 441 kcal, matières grasses 17 g dont acides gras saturés 9,4 g, glucides 67 g dont sucres 53 g, protéines 4,6 g, sel 0,36 g',
    ],
    specLabels: [undefined, 'Mentions de l’étiquette', 'Allergènes', 'Valeurs nutritionnelles pour 100 g'],
  },
  'sk-karl-fazer-collection-chocolates': {
    name: 'Boîte de chocolats Karl Fazer Collection 160 g',
    description:
      'Une petite boîte de chocolats Karl Fazer Collection : 18 pièces en neuf saveurs, entre grands favoris de Fazer, garnitures plus récentes et classiques qui remontent à 1908. Le chocolat noir contient au moins 47 pour cent de cacao et le chocolat au lait au moins 30 pour cent. La boîte est assez petite pour tenir dans une valise ou un colis de Noël.',
    specs: [
      '160 g',
      '18 chocolats en 9 saveurs',
      'Chocolat noir au moins 47 % de cacao, chocolat au lait au moins 30 % de cacao',
      'Contient du lait, des noisettes, des amandes, du blé (gluten) et du soja. Peut contenir d’autres fruits à coque, du seigle et de l’avoine',
      'Énergie 2178 kJ / 520 kcal, matières grasses 30 g dont acides gras saturés 17 g, glucides 55 g dont sucres 50 g, protéines 5,7 g, sel 0,25 g',
    ],
    specLabels: [undefined, undefined, 'Teneur en cacao', 'Allergènes', 'Valeurs nutritionnelles pour 100 g'],
  },
  'sk-fazer-christmas-chocolates': {
    name: 'Chocolats de Noël Fazer Joulusuklaa 295 g',
    description:
      'Chocolats Fazer Joulusuklaa de 295 g, avec une coque de chocolat au lait doux autour d’un fourrage truffe aux vraies miettes de pain d’épices. Fazer les suggère pour les réunions de Noël, par exemple avec un glögi, la boisson chaude épicée des pays nordiques.',
    specs: [
      '295 g',
      'Coque de chocolat au lait, fourrage truffe aux miettes de pain d’épices',
      'Chocolat au lait contenant au moins 30 % de cacao',
      'Contient du lait, du blé, de l’orge (gluten) et du soja. Peut contenir des fruits à coque, des amandes, du seigle et de l’avoine',
      'Énergie 2274 kJ / 545 kcal, matières grasses 33 g dont acides gras saturés 19 g, glucides 53 g dont sucres 51 g, protéines 8,2 g, sel 0,24 g',
    ],
    specLabels: [undefined, undefined, 'Mentions de l’étiquette', 'Allergènes', 'Valeurs nutritionnelles pour 100 g'],
  },
  'sk-karl-fazer-gingerbread-bar': {
    name: 'Tablette Karl Fazer Winter Edition au pain d’épices 200 g',
    description:
      'Une tablette Karl Fazer Winter Edition de 200 g qui associe un chocolat au lait onctueux à du pain d’épices croustillant. Fazer fabrique le chocolat au lait Karl Fazer depuis 1922, et cette tablette au pain d’épices en est l’édition de Noël.',
    specs: [
      '200 g',
      'Chocolat au lait et pain d’épices croustillant',
      'Chocolat au lait contenant au moins 30 % de cacao',
      'Contient du lait, du blé (gluten) et du soja. Peut contenir des fruits à coque, des amandes, du seigle et de l’avoine',
      'Énergie 2205 kJ / 527 kcal, matières grasses 30 g dont acides gras saturés 18 g, glucides 55 g dont sucres 48 g, protéines 8,5 g, sel 0,22 g',
    ],
    specLabels: [undefined, undefined, 'Mentions de l’étiquette', 'Allergènes', 'Valeurs nutritionnelles pour 100 g'],
  },
  'sk-fazer-glogg-balls': {
    name: 'Bonbons gélifiés Fazer Glögikuulat 260 g',
    description:
      'Une boîte de 260 g de Fazer Glögikuulat, des billes gélifiées tendres et sucrées nommées d’après le glögi, la boisson chaude épicée nordique. Elles ne contiennent ni gluten, ni gélatine, ni lactose et conviennent aux végans. La boîte comprend une recette pour les transformer en boisson chaude.',
    specs: [
      '260 g',
      'Sans gluten, sans gélatine, sans lactose, végan',
      'Énergie 1353 kJ / 322 kcal, matières grasses 0 g dont acides gras saturés 0 g, glucides 79 g dont sucres 64 g, protéines 0 g, sel 0,28 g',
    ],
    specLabels: [undefined, 'Régime alimentaire', 'Valeurs nutritionnelles pour 100 g'],
  },
  'sk-halva-christmas-liquorice': {
    name: 'Assortiment de réglisse de Noël Halva 250 g',
    description:
      'L’assortiment de réglisse de Noël de Halva, 250 g de réglisse en 3 saveurs de Noël, dans une boîte couleur or rose. On y trouve des fleurs de réglisse au goût de tarte aux pommes, de la réglisse fourrée au glögi et de la réglisse fourrée au pain d’épices. Halva fabrique l’assortiment à Pitäjänmäki, à Helsinki.',
    specs: [
      '250 g',
      'Fleurs de réglisse au goût de tarte aux pommes, réglisse fourrée au glögi, réglisse fourrée au pain d’épices',
      'Fabriqué à Pitäjänmäki, Helsinki',
      'Contient du blé (gluten)',
      'Énergie 1419 kJ / 334 kcal, matières grasses 0,7 g dont acides gras saturés 0,3 g, glucides 79 g dont sucres 53 g, protéines 2,9 g, sel 0,15 g',
    ],
    specLabels: [undefined, undefined, undefined, 'Allergènes', 'Valeurs nutritionnelles pour 100 g'],
  },
  'sk-halva-vanhat-autot-advent-calendar': {
    name: 'Calendrier de l’Avent Vanhat Autot Halva 200 g',
    description:
      'Un calendrier de l’Avent du confiseur finlandais Halva, avec 200 g de bonbons au salmiakki et aux fruits derrière ses cases, sur le thème de ses bonbons Vanhat Autot (vieilles voitures).',
    specs: [
      '200 g',
      'Bonbons au salmiakki et aux fruits',
      'Énergie 1370 kJ / 322 kcal, matières grasses 0,5 g dont acides gras saturés 0,2 g, glucides 77 g dont sucres 57 g, protéines 3 g, sel 0,37 g',
    ],
    specLabels: [undefined, undefined, 'Valeurs nutritionnelles pour 100 g'],
  },
  'kuivalihakundi-jerky-box': {
    name: 'Coffret de viande séchée Kuivalihakundi Lihalaatikko, 8 sachets',
    description:
      'Toute la gamme permanente de Kuivalihakundi dans une seule boîte : cinq viandes séchées de bœuf, deux de poulet et une de porc, soit huit sachets refermables. Les saveurs vont d’Original et Smoked à Mild Habanero et Hot Naga : la boîte plaira autant aux amateurs de viande séchée douce qu’à ceux qui la veulent piquante. La viande se conserve environ 11 mois et n’a pas besoin d’être réfrigérée, même une fois le sachet ouvert.',
    specs: [
      '8 sachets : bœuf séché Original, Mild Habanero, Hot Naga, Garlic et Smoked (40 g chacun) ; poulet séché Lemongrass et Sriracha (40 g chacun) ; Greasy Pork Smoky BBQ (50 g)',
      'Si une saveur est en rupture de stock, la boutique la remplace par Beef Jerky Teriyaki 40 g, Butter Chicken 40 g ou Greasy Pork Smokey Apple 50 g',
      'Environ 11 mois à partir de l’achat, sans réfrigération même après ouverture',
      'Sachets refermables dans une même boîte',
    ],
    specLabels: [undefined, 'Saveurs de remplacement', undefined, 'Emballage'],
  },
  'halti-crostie-merino-beanie': {
    name: 'Bonnet en mérinos Halti Crostie',
    description:
      'Un bonnet Halti bien ajusté pour le ski de fond, la course à pied en hiver et les autres sports par temps froid, conçu et fabriqué en Finlande. La moitié du bonnet est doublée de Stormwall®, une couche coupe-vent et respirante qui protège le front et les oreilles du vent. Le tricot est un doux mélange de laine mérinos qui garde chaud tout en respirant.',
    specs: [
      'Tricot en mélange de laine mérinos et d’acrylique, 50 % laine mérinos, 50 % acrylique. Doublé pour moitié de Stormwall®',
      'S, M, L',
      '0,2 kg',
      'Plusieurs coloris : Crocus Petal, Black, White, Fudge Maroon Red, Veiled Pink',
      'Laver avec des couleurs similaires, sécher à plat',
      'Conçu et fabriqué en Finlande, produit labellisé Avainlippu (Key Flag)',
    ],
  },
  'halti-vuolle-mohair-beanie': {
    name: 'Bonnet en mohair Halti Vuolle',
    description:
      'Un bonnet Halti duveteux en mélange de mohair, de laine mérinos et de polyamide, avec une double épaisseur pour plus de chaleur et un revers haut. Le mélange le rend léger mais chaud, et il n’a pas de doublure séparée. Taille unique, en Snow White ou Black.',
    specs: [
      'Mélange de mohair, 50 % mohair, 32 % polyamide, 18 % laine mérinos. Sans doublure séparée',
      'Taille unique',
      'Snow White ou Black',
      'Laver avec des couleurs similaires, sécher à plat',
      'Double épaisseur, revers haut',
    ],
    specLabels: [undefined, undefined, undefined, undefined, 'Caractéristiques'],
  },
  'halti-tiilo-mittens': {
    name: 'Moufles Halti Tiilo II',
    description:
      'Des moufles Halti isolées pour le plein air en hiver, en tissu DrymaxX® imperméable et coupe-vent avec 60 g d’ouate Microtherm® à l’intérieur. La paume en cuir synthétique offre une bonne prise, et les moufles ont un poignet intérieur en maille côtelée et un serrage réglable au poignet. Noires, tailles 7 à 12.',
    specs: [
      'Polyester DrymaxX® avec membrane, 100 % polyester. Poignet en maille côtelée, 100 % polyester. Paume en cuir synthétique, 100 % polyuréthane',
      'Ouate Microtherm® 60 g',
      '7, 8, 9, 10, 11, 12',
      'Noir',
      'Laver séparément',
    ],
    specLabels: [undefined, 'Isolation', undefined, undefined, undefined],
  },
  'halti-warm-merino-socks': {
    name: 'Chaussettes chaudes en mérinos Halti',
    description:
      'Des chaussettes Halti en laine mérinos à maille éponge épaisse, fabriquées en Finlande. Sans couture, elles se portent bien dans les chaussures de ski, les chaussures d’hiver et les boots de snowboard. L’éponge retient l’air et tient chaud, et la tige en maille côtelée reste en place. Portez-les seules ou par-dessus une paire de chaussettes fines.',
    specs: [
      'Mélange de laine mérinos, 62 % laine mérinos, 36 % polyamide, 2 % élasthanne',
      '34-36, 37-39, 40-42, 43-45, 46-48',
      'Dark Sea Green ou Asphalt',
      '0,1 kg',
      'Fabriqué en Finlande, produit labellisé Avainlippu (Key Flag)',
      'Maille éponge épaisse, sans couture, tige en maille côtelée qui reste en place',
    ],
    specLabels: [undefined, undefined, undefined, undefined, undefined, 'Caractéristiques'],
  },
  'north-outdoor-kaisla-beanie': {
    name: 'Bonnet en mérinos North Outdoor Kaisla, café',
    description:
      'Un bonnet épais en côtes anglaises, en laine mérinos 100 % sans mulesing, tricoté dans la propre usine de tricotage de North Outdoor à Oulu. North Outdoor le recommande de l’automne à la fin de l’hiver, en balade en ville comme sur les sentiers nature. Taille unique, coloris café.',
    specs: [
      '100 % laine mérinos, sans mulesing, côtes anglaises',
      'Taille unique',
      'Café',
      'Fabriqué dans la propre usine de tricotage de North Outdoor à Oulu, en Finlande',
    ],
  },
  'north-outdoor-polku-neck-tube': {
    name: 'Tour de cou en mérinos North Outdoor Polku, amande',
    description:
      'Un tour de cou épais en laine mérinos 100 % sans mulesing, tricoté en côtes 1x1 serrées. Il est assez haut pour se porter comme une écharpe, se remonter en capuche ou couvrir le visage. Taille unique, coloris amande.',
    specs: [
      '100 % laine mérinos, sans mulesing, côtes 1x1',
      'Taille unique',
      'Amande',
      'Écharpe, capuche ou protection du visage',
    ],
    specLabels: [undefined, undefined, undefined, 'Utilisation'],
  },
  'north-outdoor-hirsi-socks': {
    name: 'Chaussettes en laine mérinos North Outdoor Hirsi, amande',
    description:
      'Des chaussettes légères en laine mérinos tricotées dans la propre usine de North Outdoor à Oulu. Elles contiennent 80 % de mérinos sans mulesing et 20 % de polyamide pour la résistance. Elles sont idéales à l’intérieur, seules ou par-dessus une autre paire de chaussettes. Elles supportent un lavage en machine délicat, même si elles en ont rarement besoin.',
    specs: [
      '80 % laine mérinos, sans mulesing, 20 % polyamide',
      '35-38, 39-42, 43-46',
      'Amande',
      'Fabriqué dans la propre usine de tricotage de North Outdoor à Oulu, en Finlande',
      'Lavage en machine délicat',
    ],
  },
  'north-outdoor-avery-mittens': {
    name: 'Moufles en polaire de laine North Outdoor Avery, latte',
    description:
      'Des moufles en mélange léger de polaire de laine italienne avec 63 % de laine recyclée, doublées à l’intérieur de laine mérinos 100 %. La doublure en mérinos évacue l’humidité et retient la chaleur, et la coupe ajustée mais souple préserve la sensation de prise. Tailles S et M, coloris latte.',
    specs: [
      'Mélange de polaire de laine italienne, 63 % laine recyclée. Doublure 100 % laine mérinos',
      'S, M',
      'Latte',
      'En plein air et en ville',
    ],
    specLabels: [undefined, undefined, undefined, 'Utilisation'],
  },
  'makia-alvar-beanie': {
    name: 'Bonnet en mérinos Makia Alvar',
    description:
      'Un bonnet Makia en laine mérinos 100 %, fabriqué en Finlande. La laine est sans mulesing, et le bonnet existe en taille unique.',
    specs: [
      '100 % laine mérinos, sans mulesing',
      'Taille unique',
      'Fabriqué en Finlande',
    ],
  },
  'makia-stellar-scarf': {
    name: 'Écharpe en mérinos Makia Stellar',
    description:
      'Une écharpe Makia en laine mérinos 100 %. Elle existe en taille unique.',
    specs: [
      '100 % laine mérinos',
      'Taille unique',
    ],
  },
  'makia-freja-mittens': {
    name: 'Moufles matelassées Makia Freja',
    description:
      'Des moufles Makia matelassées garnies de duvet synthétique Sorona®, une isolation en partie d’origine végétale qui respire et retient la chaleur. Une colonne d’eau de 3000 mm aide à garder les mains au sec sous une pluie légère. Tailles S et M.',
    specs: [
      'Duvet synthétique Sorona®, en partie d’origine végétale',
      '3000 mm',
      'S, M',
    ],
    specLabels: ['Garnissage', 'Colonne d’eau', undefined],
  },
  'makia-sibelius-beanie': {
    name: 'Bonnet en mérinos Makia Sibelius',
    description:
      'Le bonnet Sibelius de Makia, en laine mérinos 100 %. Il existe en taille unique.',
    specs: [
      '100 % laine mérinos',
      'Taille unique',
    ],
  },
  'nb-moomin-christmas-sockbox': {
    name: 'Chaussettes de Noël Moomin en coffret cadeau, EU 36-42',
    description:
      'Un coffret cadeau de Noël Moomin prêt à offrir avec deux paires de chaussettes, en taille unique, pour les pointures EU 36 à 42. Les chaussettes sont principalement en coton avec du polyester, du nylon et un peu d’élasthanne, et il s’agit d’un produit Moomin officiel.',
    specs: [
      '60 % coton, 33 % polyester, 4 % nylon, 2 % élasthanne, 1 % élastodiène',
      'Taille unique, EU 36-42',
      '2 paires de chaussettes en coffret cadeau',
      'Produit Moomin officiel',
    ],
    specLabels: [undefined, undefined, undefined, 'Licence'],
  },
  'nb-moomin-christmas-box-men': {
    name: 'Chaussettes de Noël Moomin homme en coffret, EU 40-45',
    description:
      'Un coffret cadeau de Noël Moomin prêt à offrir avec deux paires de chaussettes pour homme, pour les pointures EU 40 à 45. Nordicbuddies indique par expérience qu’elles conviennent aussi aux pieds plus grands. Les chaussettes sont principalement en coton avec du polyester, du nylon et un peu d’élasthanne, et il s’agit d’un produit Moomin officiel.',
    specs: [
      '60 % coton, 33 % polyester, 4 % nylon, 2 % élasthanne, 1 % élastodiène',
      'Taille unique, EU 40-45',
      '2 paires de chaussettes en coffret cadeau',
      'Produit Moomin officiel',
    ],
    specLabels: [undefined, undefined, undefined, 'Licence'],
  },
  'nb-moomintroll-fleece-mittens': {
    name: 'Moufles en polaire Moumine',
    description:
      'Des moufles Moumine en polaire de polyester 100 % recyclé, avec une doublure en acrylique. Elles sont extensibles, donc une taille unique convient à la plupart des mains, et il s’agit d’un produit Moomin officiel.',
    specs: [
      '100 % polyester recyclé',
      '100 % acrylique',
      'Taille unique, extensible, convient à la plupart des mains',
      'Produit Moomin officiel',
    ],
    specLabels: [undefined, 'Doublure', undefined, 'Licence'],
  },
  'nb-moomintroll-chunky-beanie': {
    name: 'Bonnet pelucheux en grosse maille Moumine, rose',
    description:
      'Un bonnet Moumine pelucheux en grosse maille, rose, en taille unique adulte qui convient à tous. La matière mélange polyester, nylon, acrylique, laine et élasthanne, et il s’agit d’un produit Moomin officiel.',
    specs: [
      'Polyester, nylon, acrylique, laine et élasthanne',
      'Adulte, taille unique',
      'Rose',
      'Produit Moomin officiel',
    ],
    specLabels: [undefined, undefined, undefined, 'Licence'],
  },
  'sk-nordqvist-tea-calendar': {
    name: 'Calendrier de l’Avent de thé Nordqvist, 27 sachets',
    description:
      'Un calendrier de l’Avent de thé Nordqvist en forme de cube, avec 25 cases et 27 sachets de thé, car la dernière case en contient trois. Les sachets réunissent thé noir, thé vert, rooibos et mélanges d’hibiscus, avec parmi eux des saveurs de Noël comme le pain d’épices, le glögi et la cannelle.',
    specs: [
      '25 cases, 27 sachets de thé. La dernière case contient 3 sachets',
      'Thé noir, thé vert et rooibos, mélanges d’hibiscus',
      'Nordqvist Oy, Nurmijärvi',
      '6413440000433',
    ],
    specLabels: [undefined, 'Thés', 'Commercialisé par', 'EAN'],
  },
  'sk-nordqvist-moomin-tea-calendar': {
    name: 'Calendrier de thé Moomin Nordqvist, 24 sachets, lilas',
    description:
      'Un calendrier de l’Avent de thé Moomin lilas de Nordqvist, avec 24 sachets pyramide en 12 saveurs, deux de chaque. Les thés noirs et verts côtoient un rooibos sans caféine, et chaque saveur porte son propre nom, d’Olet Ihana (Tu es adorable) à Muumimamman Voimajuoma (la boisson énergisante de Maman Moumine). Le couvercle s’ouvre de façon à garder le calendrier debout, et il est certifié Rainforest Alliance.',
    specs: [
      '24 sachets pyramide, 12 saveurs, 2 de chaque',
      '41,5 g',
      'Lilas',
      'Rainforest Alliance',
      'Nordqvist Oy, Nurmijärvi',
      '6413440000679',
    ],
    specLabels: [undefined, undefined, undefined, 'Certification', 'Commercialisé par', 'EAN'],
  },
  'sk-nordic-glogg-concentrate': {
    name: 'Concentré de glögi Poikain Parhaat Nordic 0,5 l',
    description:
      'Un concentré de glögi sans alcool (0 %), fait main avec du jus de cassis et de groseille finlandais et de vraies épices, à diluer 1+3. Poikain Parhaat le décrit comme riche en baies et chaleureusement épicé, un glögi au goût traditionnel.',
    specs: [
      '0,5 l',
      '1+3',
      '0 %',
      'Jus de cassis et de groseille de Finlande',
      'Énergie 47,7 kcal / 199,58 kJ, matières grasses 0,2 g dont acides gras saturés 0,2 g, glucides 11 g dont sucres 11 g, protéines 0,3 g, sel 0,2 g',
      'Poikain Parhaat Oy Ltd, Tampere',
    ],
    specLabels: [undefined, 'Dilution', 'Alcool', undefined, 'Valeurs nutritionnelles pour 100 ml', 'Commercialisé par'],
  },
  'rj-christmas-coffee': {
    name: 'Café de Noël Gran Palomar 200 g',
    description:
      'Le café de Noël Gran Palomar de Cafetoria Roastery, un café bio issu du commerce équitable, épicé à la cannelle et à la cardamome bio. Il est vendu en paquet de 200 g.',
    specs: [
      '200 g',
      'Cannelle et cardamome bio',
      'Commerce équitable, bio',
      'Cafetoria Roastery Oy',
    ],
    specLabels: [undefined, 'Épices', 'Certification', 'Torréfacteur'],
  },
  'sk-emendo-santa-sauna-scent': {
    name: 'Parfum de sauna officiel du Père Noël Emendo 500 ml',
    description:
      'Le parfum de sauna officiel du Père Noël d’Emendo, 500 ml contenant 100 % d’huiles essentielles authentiques et aucune fragrance de synthèse. Mélangez environ ½ dl dans un seau d’environ 3 l d’eau et utilisez-le comme une eau de sauna ordinaire.',
    specs: [
      '500 ml',
      'Contient 100 % d’huiles essentielles, sans fragrance de synthèse (parfum)',
      'Environ ½ dl dans un seau d’environ 3 l d’eau',
      '©Santa Claus Foundation™',
      '6417892057458',
    ],
    specLabels: [undefined, 'Composition', 'Utilisation', 'Licence', 'EAN'],
  },
  'sk-emendo-christmas-sauna-set': {
    name: 'Coffret cadeau sauna Emendo Jouluhetki',
    description:
      'Jouluhetki, moment de Noël en finnois, est un coffret cadeau sauna d’Emendo avec un savon sur corde, un parfum de sauna et une fleur de douche. Il est livré déjà emballé pour être offert.',
    specs: [
      'Savon sur corde, parfum de sauna, fleur de douche',
      '6417892041280',
    ],
    specLabels: [undefined, 'EAN'],
  },
  'sk-emendo-gingerbread-glogg-scent': {
    name: 'Parfums de sauna Emendo pain d’épices et glögi, 2 x 10 ml',
    description:
      'Deux parfums de sauna Emendo, pain d’épices et glögi, de 10 ml chacun et élaborés à partir de 100 % d’huiles essentielles authentiques. Ajoutez 2 à 6 gouttes dans une louche d’eau et versez-la sur les pierres.',
    specs: [
      '2 x 10 ml',
      'Pain d’épices, glögi',
      'Élaborés à partir de 100 % d’huiles essentielles',
      '2 à 6 gouttes dans une louche d’eau',
      '6417892021060',
    ],
    specLabels: [undefined, 'Parfums', 'Composition', 'Utilisation', 'EAN'],
  },
  'sk-aromageddon-gingerbread-scent': {
    name: 'Parfum de sauna Aromageddon Piparipyörre 15 ml',
    description:
      'Le Piparipyörre d’Aromageddon, ou tourbillon de pain d’épices, apporte au sauna un parfum chaud et épicé de cannelle avec une note de pain d’épices. Ajoutez 2 à 4 gouttes dans une louche d’eau et utilisez-le toujours dilué, sans jamais le verser directement sur le poêle.',
    specs: [
      '15 ml',
      'Cannelle avec une note de pain d’épices',
      '2 à 4 gouttes dans une louche d’eau, toujours dilué',
      'Aromageddon Oy, Espoo',
    ],
    specLabels: [undefined, 'Parfum', 'Utilisation', 'Commercialisé par'],
  },
  // Vaatevalikoiman laajennus 7.11.2026
  'makia-glacier-parka': {
    name: 'Parka Makia Glacier',
    description:
      'Une parka d’hiver longue de Makia, de coupe classique, avec une doublure 100 % polyester recyclé. Le tissu extérieur se compose de 73 % de coton et de 27 % de nylon recyclé, et sa colonne d’eau de 5000 mm aide à tenir à distance les averses occasionnelles. Un cordon de serrage intérieur à la taille permet de régler l’ajustement.',
    specs: [
      'Tissu extérieur 73 % coton, 27 % nylon recyclé. Doublure 100 % polyester recyclé',
      '5000 mm',
      'Noir',
      'S à XXL',
    ],
    specLabels: [undefined, 'Colonne d’eau', undefined, undefined],
  },
  'makia-maren-parka': {
    name: 'Parka matelassée Makia Maren',
    description:
      'Une parka matelassée mi-longue à la coupe décontractée, signée Makia, garnie de duvet synthétique Sorona® en polyester 100 % recyclé. Le Sorona® est en partie d’origine végétale, il respire et retient la chaleur. Une ceinture à la taille permet d’ajuster la coupe si besoin.',
    specs: [
      'Garnissage 100 % polyester recyclé, duvet synthétique Sorona®',
      'Décontractée, mi-longue, ceinture à la taille',
      'Bordeaux foncé',
      'XS à XXL',
    ],
    specLabels: [undefined, 'Coupe', undefined, undefined],
  },
  'makia-helsinki-parka': {
    name: 'Parka Makia Helsinki',
    description:
      'Une parka d’hiver traditionnelle de Makia, de coupe classique, avec des poches spacieuses et une capuche à fausse fourrure amovible. Elle reprend les éléments de la Raglan Parka, un classique de Makia, et son rembourrage est en duvet synthétique Sorona® 100 % polyester recyclé. Le Sorona® est en partie d’origine végétale, il respire et retient la chaleur.',
    specs: [
      'Rembourrage 100 % polyester recyclé, duvet synthétique Sorona®',
      'Fausse fourrure amovible',
      'Vert foncé',
      'S à XXL',
    ],
    specLabels: [undefined, 'Capuche', undefined, undefined],
  },
  'makia-else-parka': {
    name: 'Parka Makia Else',
    description:
      'Une parka d’hiver mi-longue de Makia, de coupe classique, avec une capuche doublée de fausse fourrure amovible. Le garnissage est en duvet synthétique Sorona® 100 % polyester recyclé, et un réglage dissimulé à la taille permet d’ajuster la coupe.',
    specs: [
      'Garnissage 100 % polyester recyclé, duvet synthétique Sorona®',
      'Doublure en fausse fourrure amovible',
      'Blanc cassé',
      'XS à XXL',
    ],
    specLabels: [undefined, 'Capuche', undefined, undefined],
  },
  'makia-frost-knit': {
    name: 'Pull en maille Makia Frost',
    description:
      'Un pull en maille Makia de coupe classique, en mélange de polyester, aux couleurs en dégradé. Tailles du S au XXL.',
    specs: [
      'Mélange de polyester',
      'Dégradé',
      'S à XXL',
    ],
    specLabels: [undefined, 'Coloris', undefined],
  },
  'makia-salla-knit': {
    name: 'Pull col roulé en mérinos Makia Salla',
    description:
      'Un pull col roulé Makia de coupe classique, tricoté en laine mérinos 100 %. Des détails en maille ajourée parcourent le corps et les manches. Tailles du XS au XXL.',
    specs: [
      '100 % laine mérinos',
      'Détails en maille ajourée sur le corps et les manches',
      'XS à XXL',
    ],
    specLabels: [undefined, 'Détails', undefined],
  },
  'makia-saarni-knit': {
    name: 'Pull en mérinos Makia Saarni',
    description:
      'Un pull Makia de coupe classique, tricoté en laine mérinos 100 %. Tailles du S au XXL.',
    specs: [
      '100 % laine mérinos',
      'S à XXL',
    ],
  },
  'makia-siina-knit': {
    name: 'Pull en laine mélangée Makia Siina',
    description:
      'Un pull Makia à manches larges et de coupe classique, tricoté dans un mélange de laine. Ce mélange donne à la maille un toucher plus épais. Tailles du XS au XXL.',
    specs: [
      'Laine mélangée',
      'Larges',
      'XS à XXL',
    ],
    specLabels: [undefined, 'Manches', undefined],
  },
  'halti-ascloud-ski-jacket-women': {
    name: 'Doudoune de ski Halti Ascloud, femme',
    description:
      'Une doudoune de ski Halti pour femme avec isolation Microtherm®, jupe pare-neige fixe et poche zippée pour le forfait. Le tissu extérieur offre une imperméabilité de 10000 mm et une respirabilité de 10000 g/m²/24 h. La capuche et le bas se règlent, les manches ont des poignets intérieurs en Lycra, et Halti l’a pensée pour la ville comme pour les pistes.',
    specs: [
      'Matt Memory, 65 % polyester recyclé, 35 % polyester',
      '10000 mm',
      '10000 g/m²/24 h',
      '1,0 kg',
      '34, 36, 38, 40, 42, 44, 46',
      'Plusieurs coloris : Crocus Petal, Seedpearl White, Dark Sea Green, Black',
    ],
    specLabels: [undefined, 'Imperméabilité', 'Respirabilité', undefined, undefined, undefined],
  },
  'halti-ascale-ii-ski-jacket-men': {
    name: 'Doudoune de ski Halti Ascale II, homme',
    description:
      'Une doudoune de ski Halti pour homme avec isolation Microtherm® Arcty de 160 g, jupe pare-neige fixe et poche zippée pour le forfait. Le tissu extérieur mat reçoit un traitement déperlant Rudolf BIONIC-FINISH® et offre une imperméabilité de 10000 mm et une respirabilité de 10000 g/m²/24 h. Elle dispose de poignets intérieurs en Lycra et un rabat anti-vent intérieur sur toute la longueur, et Halti l’a pensée pour se porter avec un pantalon de ski comme avec un jean.',
    specs: [
      'Waterproof Taslan, 50 % polyester recyclé, 50 % polyester',
      '10000 mm',
      '10000 g/m²/24 h',
      '1,0 kg',
      'S, M, L, XL, XXL, XXXL',
      'Dark Sea Green, Black',
    ],
    specLabels: [undefined, 'Imperméabilité', 'Respirabilité', undefined, undefined, undefined],
  },
  'halti-carvey-ii-ski-pants-women': {
    name: 'Pantalon de ski Halti Carvey II DX, femme',
    description:
      'Un pantalon de ski imperméable Halti pour femme en DrymaxX® stretch 4 directions, aux coutures entièrement étanchées et à bretelles amovibles. Le tissu DrymaxX® offre une imperméabilité de 15000 mm et une respirabilité de 15000 g/m²/24 h, et sa coupe droite se situe entre ajustée et ample. La taille est réglable, les bas de jambe sont renforcés, et il dispose de guêtres pare-neige, de poches latérales zippées et d’une poche cuisse à zip déperlant.',
    specs: [
      'DrymaxX® NN stretch 4 directions, 50 % polyester recyclé, 50 % polyester. Stretch Cordura, 96 % polyester, 4 % élasthanne. Sans doublure séparée',
      '15000 mm',
      '15000 g/m²/24 h',
      '0,8 kg',
      '34, 36, 38, 40, 42, 44, 46, 48',
      'Plusieurs coloris : Dark Sea Green, Black, Seedpearl White, Vivid Purple, Lemon Pepper Beige',
    ],
    specLabels: [undefined, 'Imperméabilité', 'Respirabilité', undefined, undefined, undefined],
  },
  'halti-carvey-ii-ski-pants-men': {
    name: 'Pantalon de ski Halti Carvey II DX, homme',
    description:
      'Un pantalon de ski imperméable Halti pour homme en DrymaxX® stretch 4 directions, aux coutures entièrement étanchées et à bretelles amovibles. Il reçoit un traitement déperlant DWR, et le tissu DrymaxX® offre une imperméabilité de 15000 mm et une respirabilité de 15000 g/m²/24 h. Sa coupe ski est droite, entre ajustée et ample, avec taille réglable, bas de jambe renforcés, guêtres pare-neige, poches latérales zippées et poche cuisse à zip déperlant.',
    specs: [
      'DrymaxX® NN stretch 4 directions, 50 % polyester recyclé, 50 % polyester. Stretch Cordura, 96 % polyester, 4 % élasthanne',
      '15000 mm',
      '15000 g/m²/24 h',
      '0,9 kg',
      'XS, S, M, L, XL, XXL, XXXL, 4XL',
      'Plusieurs coloris : Dress Blues, Black, Dark Sea Green, Tea Green, Halti Red, Electric Blue Lemonade',
    ],
    specLabels: [undefined, 'Imperméabilité', 'Respirabilité', undefined, undefined, undefined],
  },
  'halti-kevo-2-winter-boots-men': {
    name: 'Chaussures d’hiver Halti Kevo 2 DX, homme',
    description:
      'Des chaussures d’hiver Halti à lacets pour homme, avec un chausson imperméable et respirant à membrane DrymaxX® et une doublure textile chaude. La tige en cuir synthétique facile à nettoyer, fabriqué avec du PU à base d’eau, repose sur une semelle intermédiaire en Phylon légère et amortissante et sur une semelle extérieure en caoutchouc qui accroche bien. Halti les a conçues pour les longues sorties en hiver, et la semelle intérieure de forme anatomique est amovible.',
    specs: [
      'Cuir synthétique, 80 % polyuréthane, 20 % polyester recyclé. Textile mesh dense, 100 % polyester recyclé. Membrane DrymaxX®',
      'Semelle intermédiaire en Phylon, semelle extérieure en caoutchouc, semelle intérieure anatomique amovible en EVA',
      '1,1 kg',
      '38, 39, 40, 41, 42, 43, 44, 45, 46',
      'Otter Brown',
      'Nettoyer avec une éponge humide et un savon doux. Sécher à température ambiante ou à 40 °C maximum, jamais sur un radiateur ni dans un sauna chaud',
    ],
    specLabels: [undefined, 'Semelle', undefined, undefined, undefined, undefined],
  },
  'halti-metso-mid-winter-boots-men': {
    name: 'Chaussures d’hiver Halti Metso Mid DX, homme',
    description:
      'Des chaussures d’hiver Halti à lacets pour homme, avec isolation Thinsulate™, doublure chaude en fourrure synthétique et chausson DrymaxX® étanche. La tige associe daim, cuir PU et textile doux, et la semelle intérieure Comfort+, amovible et amortissante, est de forme anatomique. Halti les destine avant tout aux loisirs, et la semelle extérieure en caoutchouc TPR accroche sur différents types de sols.',
    specs: [
      'Daim, 100 % cuir. Cuir PU, 50 % polyester, 50 % polyuréthane. Textile doux, 100 % polyester',
      'Semelle extérieure en TPR, semelle intérieure anatomique amovible Comfort+',
      '1,1 kg',
      '40, 41, 42, 43, 44, 45, 46, 47',
      'Apple Cinnamon Brown',
      'Nettoyer avec une éponge humide et un savon doux. Sécher à température ambiante ou à 40 °C maximum, jamais sur un radiateur ni dans un sauna chaud. Ranger au sec dans un endroit aéré',
    ],
    specLabels: [undefined, 'Semelle', undefined, undefined, undefined, undefined],
  },
  'halti-skene-winter-boots-women': {
    name: 'Chaussures d’hiver Halti Skene DX, femme',
    description:
      'Des chaussures d’hiver Halti pour femme, avec un zip côté intérieur pour les enfiler facilement et des lacets pour ajuster le chaussant. Un chausson à membrane DrymaxX® et une doublure chaude en fourrure synthétique gardent les pieds au sec et au chaud par temps changeant, et la semelle intérieure thermique bloque le froid venant du sol. La semelle intermédiaire légère en Phylon ajoute du confort et la semelle extérieure en caoutchouc accroche sur les surfaces hivernales.',
    specs: [
      'Poly pongee, 100 % polyester. Daim, 100 % cuir. Membrane DrymaxX®',
      'Semelle intermédiaire en Phylon, semelle extérieure en caoutchouc, semelle intérieure thermique en EVA',
      '0,8 kg',
      '36, 37, 38, 39, 40, 41, 42',
      'Fog Beige, Glacier Grey',
      'Nettoyer avec une éponge humide et un savon doux. Sécher à température ambiante ou à 40 °C maximum, jamais sur un radiateur ni dans un sauna chaud',
    ],
    specLabels: [undefined, 'Semelle', undefined, undefined, undefined, undefined],
  },
  'halti-sletta-zip-winter-boots-women': {
    name: 'Bottes d’hiver Halti Sletta Zip DX, femme',
    description:
      'Des bottes d’hiver Halti pour femme, souples et mi-hautes, avec zip, doublure polaire, ouate Thinsulate™ et membrane DrymaxX® imperméable. La semelle extérieure en caoutchouc Halti GripmaxX Arctic est conçue pour la neige et la neige fondue, et repose sur une semelle intermédiaire en Phylon légère et amortissante. La construction façon chaussette améliore le chaussant, et la semelle intérieure Thermo est amovible.',
    specs: [
      'Textile lisse de type taffetas avec tige matelassée souple et renforts en daim, 100 % polyester. Daim, 100 % cuir',
      'Semelle extérieure en caoutchouc Halti GripmaxX Arctic, semelle intermédiaire en Phylon, semelle intérieure Thermo amovible',
      '0,7 kg',
      '36, 37, 38, 39, 40, 41, 42',
      'Apple Cinnamon Brown, Black/White',
      'Nettoyer avec une éponge humide et un savon doux. Sécher à température ambiante ou à 40 °C maximum, jamais sur un radiateur ni dans un sauna chaud',
    ],
    specLabels: [undefined, 'Semelle', undefined, undefined, undefined, undefined],
  },
  'sk-suomi-foam-finger': {
    name: 'Main en mousse de supporter Suomi 23 x 45 cm',
    description:
      'Une main en mousse de supporter de 23 x 45 cm, issue de la gamme Suomi de Happy Orange. Elle est faite pour les matchs, les événements et les autres occasions où vous voulez vous faire remarquer dans la foule. La main bleue porte l’inscription FINLAND et le drapeau finlandais.',
    specs: [
      '23 x 45 cm',
      'FINLAND et le drapeau finlandais sur fond bleu',
      '6430080071500',
    ],
    specLabels: [undefined, 'Motif', 'EAN'],
  },
  'sk-suomi-drawstring-bag': {
    name: 'Sac à dos à cordon Suomi, drapeau finlandais',
    description:
      'Un sac à dos à cordon de Tammer orné du drapeau finlandais. Il accompagne bien les déplacements au match et les groupes de supporters, et fait aussi un souvenir à rapporter, à garder ou à offrir.',
    specs: [
      'Drapeau finlandais',
      '6410413343443',
    ],
    specLabels: ['Motif', 'EAN'],
  },
  'sk-suomi-braces': {
    name: 'Bretelles Suomi, bleues',
    description:
      'Des bretelles bleues à dos en H, larges de 3,5 cm, avec SUOMI, FINLAND et le drapeau finlandais le long de la bande. Au dos, elles se fixent par deux pinces entièrement en métal qui tiennent bien. Elles ont été conçues par Suomikauppa.fi et fabriquées par Helsingin Olkain, et portent le label Avainlippu (Key Flag).',
    specs: [
      '3,5 cm de large',
      'Bleu avec SUOMI, FINLAND et le drapeau finlandais',
      'Dos en H, deux pinces entièrement métalliques à l’arrière',
      'Conception Suomikauppa.fi, fabrication Helsingin Olkain',
      'Avainlippu (Key Flag)',
    ],
    specLabels: [undefined, undefined, 'Fixation', 'Conception et fabrication', 'Label'],
  },
  'sk-suomi-spiky-wig': {
    name: 'Perruque hérissée de supporter Suomi',
    description:
      'Une perruque hérissée de la gamme Suomi de Happy Orange, pour les matchs, les événements et les autres occasions où vous voulez vous démarquer. Des pics bleus et blancs se dressent sur un bandeau bleu orné du drapeau finlandais.',
    specs: [
      'Bleu et blanc',
      'Drapeau finlandais sur le bandeau',
      '6430080071456',
    ],
    specLabels: [undefined, 'Motif', 'EAN'],
  },
  // ── Varusteet Lappiin (gear), 29.11.2026 ──
  'salomon-sentry-pro-otg-goggles': {
    name: 'Masque de ski Salomon Sentry Pro OTG',
    description:
      'Conçu pour se porter par-dessus des lunettes de vue : vous gardez les vôtres sur le nez, même sur les pistes. L’écran Sigma Green est de catégorie 2, une catégorie que la boutique recommande pour les journées partiellement nuageuses.',
    specs: [
      '135 g',
      'Écran Sigma Green',
      '2, temps partiellement nuageux',
      'Oui (OTG)',
    ],
    specLabels: [undefined, undefined, 'Catégorie de filtre', 'Compatible lunettes'],
  },
  'smith-blazer-ski-goggles': {
    name: 'Masque de ski Smith Blazer',
    description:
      'Un écran photochromique qui passe de la catégorie 1 à la catégorie 2 et inversement : le même masque convient à un après-midi sombre comme à une éclaircie, au cours de la même descente.',
    specs: [
      'Noir',
      '1 à 2, photochromique',
    ],
    specLabels: [undefined, 'Catégorie de filtre'],
  },
  'salomon-pioneer-3-ski-helmet': {
    name: 'Casque de ski Salomon Pioneer 3',
    description:
      'Un casque de ski Salomon de 430 grammes, avec une molette pour affiner l’ajustement. Vous pouvez aussi louer un casque à la station, mais le vôtre est déjà réglé à votre tête.',
    specs: [
      '430 g',
    ],
  },
  'smith-rodeo-mips-ski-helmet': {
    name: 'Casque de ski Smith Rodeo MIPS',
    description:
      'Un casque adulte doté d’une couche MIPS qui réduit les forces de rotation lors d’un choc oblique. Pas d’aérations à régler sur les pistes, et, selon la boutique, il ne paraît pas usé au bout d’une seule saison.',
    specs: [
      'MIPS contre les forces de rotation',
    ],
    specLabels: ['Protection'],
  },
  'devold-expedition-zip-neck-men': {
    name: 'Haut zippé Devold Expedition Merino 235, homme',
    description:
      'Une couche épaisse en mérinos 235 g/m² pour le vrai froid : du mérinos fin de 18,7 microns à l’intérieur, et du mérinos avec 10 % de polyamide à l’extérieur. C’est la couche portée à même la peau, celle que les prestataires de safaris ne prêtent pas.',
    specs: [
      'Intérieur 100 % laine mérinos, 18,7 microns. Extérieur 90 % laine mérinos, 20,5 microns, et 10 % polyamide',
      'Tissu 235 g/m²',
    ],
  },
  'devold-expedition-zip-neck-women': {
    name: 'Haut zippé Devold Expedition Merino 235, femme',
    description:
      'La coupe femme du haut zippé Expedition de Devold, un modèle épais : mérinos 235 g/m² avec une fibre fine de 18,7 microns contre la peau. Il se porte sous la combinaison que vous prête la ferme de huskies, pas à sa place.',
    specs: [
      'Intérieur 100 % laine mérinos, 18,7 microns. Extérieur 90 % laine mérinos, 20,5 microns, et 10 % polyamide',
      'Tissu 235 g/m²',
    ],
  },
  'stanley-classic-bottle-094': {
    name: 'Bouteille isotherme Stanley Legendary Classic 0,94 l',
    description:
      'Une bouteille isotherme en acier inoxydable de 9,4 dl : assez de boisson chaude pour une longue attente des aurores boréales ou une journée à ski. Elle pèse 693 grammes et encaisse les chocs.',
    specs: [
      '9,4 dl',
      '30,8 x 9,2 cm',
      '693 g',
      'Acier inoxydable',
    ],
  },
  'petzl-tikka-core-headlamp': {
    name: 'Lampe frontale Petzl Tikka Core 450 lm',
    description:
      '450 lumens, trois niveaux d’éclairage et une lumière rouge qui préserve votre vision nocturne pendant que vous observez le ciel. Rechargeable, elle fonctionne aussi avec des piles AAA si la batterie faiblit dans le froid.',
    specs: [
      '84 g',
      'Jusqu’à 450 lm',
      'Jusqu’à 75 m',
      'Batterie rechargeable ou piles AAA',
    ],
    specLabels: [undefined, 'Puissance lumineuse', 'Portée', 'Alimentation'],
  },
  'black-diamond-storm-headlamp': {
    name: 'Lampe frontale Black Diamond Storm',
    description:
      '550 lumens, un faisceau qui porte à 137 mètres et quatre couleurs de lumière. Rechargeable, elle pèse 102 grammes : de quoi faire à pied le trajet du chalet au sauna pendant la nuit polaire.',
    specs: [
      '102 g',
      'Jusqu’à 550 lm',
      'Jusqu’à 137 m',
      '4 à 70 h selon le mode',
    ],
    specLabels: [undefined, 'Puissance lumineuse', 'Portée', 'Autonomie'],
  },
  'thaw-rc-handwarmer-10k': {
    name: 'Chauffe-mains rechargeable Thaw avec lampe, 10 000 mAh',
    description:
      'Il chauffe sur ses deux faces à 45, 50 ou 60 °C : vous pouvez donc le tenir entre vos paumes. Il sert aussi de lampe de poche, et sa batterie de 10 000 mAh peut recharger votre téléphone.',
    specs: [
      '45, 50 et 60 °C',
      '10000 mAh, sert aussi de batterie externe',
    ],
    specLabels: ['Niveaux de chaleur', 'Batterie'],
  },
  'kaps-alu-super-insoles': {
    name: 'Semelles thermiques Kaps Alu Super',
    description:
      'Des semelles d’hiver avec une mousse isolante en polyéthylène sous le tissu de surface et, en dessous, une couche d’aluminium qui renvoie la chaleur vers le pied. D’épaisseur normale, elles ne rendent pas vos chaussures plus étroites.',
    specs: [
      'Tissu de surface qui retient la chaleur, mousse de polyéthylène isolante, couche d’aluminium qui réfléchit la chaleur',
    ],
  },
  'fjallraven-nordic-heater-hat': {
    name: 'Chapka Fjällräven Nordic Heater',
    description:
      'Une chapka pour le vrai grand froid : fourrure synthétique sur la visière, sur les oreillettes et à l’intérieur du bord, et de larges oreillettes qui s’attachent sous le menton quand le vent se lève. De petites ouvertures au niveau des oreilles vous permettent d’entendre le guide.',
    specs: [
      'Tissu extérieur coupe-vent et imperméable, doublé de fourrure synthétique Arctic Fur 100 % acrylique',
      'Noir',
    ],
  },
  'halti-kenai-mid-2-spike-women': {
    name: 'Chaussures d’hiver à crampons Halti Kenai Mid 2 DX Spike, femme',
    description:
      'Des chaussures d’hiver imperméables, montant jusqu’à la cheville, avec des crampons en acier pour les routes de village verglacées et la neige tassée. Membrane DrymaxX, doublure textile chaude et amorti pensé pour les longues marches.',
    specs: [
      'Tige en softshell recyclé avec membrane imperméable DrymaxX, doublure textile chaude',
      'GripmaxX Spike à crampons en acier',
      'Large',
    ],
    specLabels: [undefined, 'Semelle', 'Chaussant'],
  },
  'icebug-moen-bugrip': {
    name: 'Chaussures d’hiver à crampons Icebug Moen BUGrip',
    description:
      'Des chaussures d’hiver chaudes doublées de polaire, avec des crampons BUGrip en acier à pointe en carbure qui s’enfoncent en partie dans la semelle sur sol dur. La tige en ripstop recyclé déperle l’eau mais n’a pas de membrane imperméable.',
    specs: [
      'Tige 100 % polyester ripstop recyclé, déperlante, sans membrane imperméable. Doublure polaire',
      'BUGrip, crampons en acier à pointe en carbure qui s’adaptent au sol',
    ],
    specLabels: [undefined, 'Crampons'],
  },
  'devisys-studded-ice-grips': {
    name: 'Antidérapants à crampons Devisys',
    description:
      'Des antidérapants à crampons qui se fixent par une sangle au talon des chaussures que vous portez déjà : de l’adhérence sur une rue verglacée sans acheter de nouvelles chaussures.',
    specs: [
      'Sangle autour du talon',
    ],
    specLabels: ['Fixation'],
  },
  'clr-sports-reflective-bands': {
    name: 'Bandes réfléchissantes CLR Sports, lot de 2',
    description:
      'Deux bandes élastiques à surface 3M Scotchlite d’origine, pour le bras ou la cheville. Les villages ont moins d’éclairage public que les villes, et un automobiliste voit un réflecteur de loin.',
    specs: [
      '2 bandes',
      '35 x 5 cm à plat',
      'Surface réfléchissante 3M Scotchlite, fermeture auto-agrippante',
    ],
  },
  'savotta-kahakka-15': {
    name: 'Sac à dos de journée Savotta Kahakka 15',
    description:
      'Un sac à dos de journée Savotta de 15 litres, en Cordura 1000D résistant, avec une ouverture à enroulement. Au format bagage cabine, il voyage avec vous en avion, puis porte le thermos le jour de l’excursion.',
    specs: [
      '15 l',
      '42,5 x 25 x 15 cm',
      '1000 g',
      'Cordura 1000D et 500D',
    ],
  },
  'fjallraven-kanken-16': {
    name: 'Sac à dos Fjällräven Kånken 16 l',
    description:
      'Le classique suédois fabriqué depuis 1978 : 16 litres, 300 grammes et un format bagage cabine. De la place pour une couche de rechange, des moufles et un en-cas pour une journée dans la neige.',
    specs: [
      '16 l',
      '38 x 27 x 13 cm',
      '300 g',
    ],
  },
  'gv-nyflex-expedition-snowshoes': {
    name: 'Raquettes à neige GV Nyflex Expedition Spin',
    description:
      'Des raquettes à neige pour adulte du fabricant canadien GV, son premier modèle conçu pour le marché européen. Avec leur cadre en composite, elles conviennent aux pointures 37 à 46 et supportent de 27 à 105 kg sur neige dure.',
    specs: [
      '71 x 20 cm',
      '1,93 kg',
      'Cadre en composite',
      'EU 37 à 46',
      '27 à 105 kg sur neige dure, 27 à 68 kg en neige profonde',
    ],
    specLabels: [undefined, undefined, undefined, 'Pointure', 'Charge'],
  },
  'julbo-shield-m-sunglasses': {
    name: 'Lunettes de soleil Julbo Shield M, catégorie 3',
    description:
      'Des lunettes de catégorie 3 pour le soleil éclatant de la fin de l’hiver, quand la lumière de mars et d’avril se réverbère sur la neige. Une taille de monture plus petite, 42 grammes.',
    specs: [
      '42 g',
      'Monture grise, verres Spectron 3CF roses',
      '3, temps ensoleillé',
    ],
    specLabels: [undefined, undefined, 'Catégorie de filtre'],
  },
  'marttiini-fire-steel': {
    name: 'Pierre à feu Marttiini',
    description:
      'Une pierre à feu signée Marttiini, de Rovaniemi : prenez bien en main la tige et le grattoir, puis projetez une gerbe d’étincelles sur l’écorce de bouleau ou l’amadou, au foyer de l’abri ouvert.',
    specs: [
      'Tige de pierre à feu et grattoir',
    ],
  },
  'thermos-king-food-jar-710': {
    name: 'Porte-aliments isotherme Thermos Stainless King 710 ml',
    description:
      'Un porte-aliments isotherme en acier inoxydable pour une soupe ou un porridge chaud pendant l’excursion : 7,1 dl et 470 grammes. Au déjeuner, à l’abri ouvert, le repas est encore chaud.',
    specs: [
      '7,1 dl',
      '188 x 96 mm',
      '470 g',
      'Acier inoxydable',
    ],
  },
  'reima-stavanger-overall': {
    name: 'Combinaison d’hiver Reima Stavanger, enfant',
    description:
      'Une combinaison d’hiver rembourrée de la marque finlandaise Reima, avec un tissu extérieur laminé en polyamide en partie recyclé et un garnissage en polyester recyclé. Comme elle est d’une seule pièce, la neige ne trouve aucun passage pendant toute une journée dehors.',
    specs: [
      'Tissu extérieur 59 % polyamide recyclé, 41 % polyamide, laminage polyuréthane. Doublure 55 % polyester recyclé, 45 % polyester. Garnissage 90 % polyester recyclé Repreve, 10 % polyester recyclé',
    ],
  },
  'reima-kumpula-winter-jacket': {
    name: 'Veste d’hiver Reima Kumpula, enfant',
    description:
      'Une veste d’hiver longue et très chaude pour enfant, avec un tissu extérieur laminé en polyester 100 % recyclé. Avec un pantalon d’hiver, elle convient à un enfant plus grand qui ne porte plus de combinaison.',
    specs: [
      'Tissu extérieur 100 % polyester recyclé, laminage polyuréthane. Doublure polyester',
    ],
  },
  'halti-tornio-jr-dx-boots': {
    name: 'Chaussures d’hiver Halti Tornio Jr DX, enfant',
    description:
      'Des chaussures d’hiver pour enfant avec isolation Thinsulate et membrane imperméable DrymaxX, pour jouer, faire les courses et partir en randonnée. Contrairement à beaucoup de semelles de randonnée, celle-ci ne durcit pas et ne devient pas glissante dans le froid.',
    specs: [
      'Isolation Thinsulate, membrane imperméable DrymaxX',
      'Large',
    ],
    specLabels: [undefined, 'Chaussant'],
  },
  'atomic-four-jr-ski-helmet': {
    name: 'Casque de ski Atomic Four Jr, enfant',
    description:
      'D’après la boutique, la construction Holo Core d’Atomic absorbe les chocs environ 30 % mieux que ne l’exigent les normes des casques de ski. La doublure amovible permet de porter le casque par-dessus un bonnet et passe en machine.',
    specs: [
      'In-Mold, Holo Core',
      'Doublure amovible, lavable en machine',
    ],
    specLabels: ['Construction', undefined],
  },
  'reima-lapanen-wool-mittens': {
    name: 'Moufles en laine Reima Lapanen, enfant',
    description:
      'Des moufles pour enfant à 70 % de laine, avec une doublure polaire en polyester recyclé. La laine continue de tenir chaud même humide, et la neige finit toujours par entrer dans les moufles.',
    specs: [
      'Extérieur 70 % laine, 30 % polyamide. Doublure polaire en polyester recyclé',
    ],
  },
  'reima-starrie-balaclava': {
    name: 'Cagoule Reima Starrie, tout-petit',
    description:
      'Une cagoule en laine mérinos pour tout-petits, doublée de coton, avec des protège-oreilles coupe-vent. Elle garde les joues et le cou couverts sous la capuche de la combinaison quand il y a du vent.',
    specs: [
      'Laine mérinos, doublure en coton, protège-oreilles coupe-vent',
    ],
  },
  'north-outdoor-sensitive-jr-overall': {
    name: 'Sous-combinaison mérinos North Outdoor Sensitive 225, enfant',
    description:
      'Une première couche d’une seule pièce signée North Outdoor, à Oulu : du mérinos chaud à l’extérieur et de la viscose de bambou douce contre la peau, si bien qu’elle ne gratte pas. Les coutures plates et le protège-menton de la fermeture éclair la rendent confortable sous les autres couches toute la journée.',
    specs: [
      'Laine mérinos, viscose et polyamide, viscose de bambou contre la peau',
      'Noir',
    ],
  },
  'north-outdoor-all-day-socks-jr': {
    name: 'Chaussettes mérinos rayées North Outdoor All Day, enfant',
    description:
      'Des chaussettes rayées pour enfant en mérinos sans mulesing, qui restent en place dans la chaussure. Deux paires, c’est une bonne idée : l’une aux pieds, l’autre en train de sécher.',
    specs: [
      'Laine mérinos sans mulesing, polyamide, polyester',
      'Noir et blanc cassé',
    ],
  },
}
