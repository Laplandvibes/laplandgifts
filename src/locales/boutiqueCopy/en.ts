export interface BoutiqueCopy {
  /** Yksi virke tai kaksi: mitä tekevät ja mistä tunnetaan. */
  description: string
  /** 1-3 tuoteryhmää kortin merkinnöiksi. */
  tags: string[]
}

const copy: Record<string, BoutiqueCopy> = {
  'lauri-handicrafts': {
    description: 'Handcrafted knives, jewellery and felt products since 1924. Reindeer bone, curly birch and Finnish steel.',
    tags: ['Knives', 'Crafts'],
  },
  'marttiini': {
    description: 'World-renowned knives since 1928. Factory outlet and Brand Store, free engraving.',
    tags: ['Knives', 'Gifts'],
  },
  'pentik': {
    description: 'The world\'s northernmost ceramic factory in Posio since 1971. Ceramics, home decor and design.',
    tags: ['Ceramics', 'Home decor'],
  },
  'duodji-shop': {
    description: 'Authentic Sámi crafts at the Sajos cultural centre in Inari.',
    tags: ['Sámi crafts', 'Duodji'],
  },
  'samekki': {
    description: 'Handcrafted Sámi silver jewellery such as rings and brooches, along with traditional duodji pieces.',
    tags: ['Silver', 'Sámi crafts'],
  },
  'piece-of-lapland': {
    description: 'Souvenirs, Sámi crafts, wood carvings and aurora-themed products.',
    tags: ['Souvenirs', 'Crafts'],
  },
  'rovaniemi-souvenirs-shop': {
    description: 'Handcrafted reindeer-antler products in their own workshop, free engraving. On the Arctic Circle.',
    tags: ['Reindeer antler', 'Crafts'],
  },
  'christmas-house-shop': {
    description: 'A souvenir shop in Santa Claus Village with Lapland products, jewellery, treats and certificates.',
    tags: ['Souvenirs', 'Treats'],
  },
  'korundi-shop': {
    description: 'Arctic art and design at the Korundi cultural centre. Unique gifts and high-end products.',
    tags: ['Art', 'Design'],
  },
  'siida-shop': {
    description: 'The shop at the Sámi Museum Siida sells duodji crafts, jewellery and gifts inspired by Lapland nature. The online shop delivers only within Finland.',
    tags: ['Duodji', 'Gifts'],
  },
  'tankavaaran-kultakyla': {
    description: 'Gold jewellery, real gold and minerals from the heart of Lapland\'s gold-panning tradition.',
    tags: ['Gold', 'Minerals'],
  },
  'mailan-putiikki': {
    description: 'A gift and souvenir shop at the Äkäslompolo crossroads, founded in 1970.',
    tags: ['Gifts', 'Souvenirs'],
  },
  'kuukkeli-shop': {
    description: 'Souvenirs, Lapland delicacies and textiles in the Saariselkä shopping centre. The shop makes its own berry jams, jellies, sauces and juices and also sells online.',
    tags: ['Delicacies', 'Souvenirs'],
  },
  'mariellen-vaatehuone': {
    description: 'A clothing shop in Enontekiö stocking Anar, Nanso, Rukka and Luhta, alongside jewellery and prints.',
    tags: ['Clothing', 'Jewellery'],
  },
  'lahjapuoti-tiinuska': {
    description: 'A Rovaniemi gift shop founded in 1987, with shops on Rovakatu and in the Sampokeskus shopping centre. Aarikka and Moomin products, jewellery, textiles and treats, also sold online.',
    tags: ['Design', 'Gifts'],
  },
  'lappi-shop-levi': {
    description: 'Lappituote’s shop in the centre of Levi: souvenirs, game and berry preserves, reindeer antler, puukko knives and kuksa cups.',
    tags: ['Crafts', 'Souvenirs'],
  },
  'utsjoki-handicraft': {
    description: 'Handmade by Juha Reinola from genuine northern materials: reindeer antler, curly birch, kelo pine, reindeer leather and birch bark.',
    tags: ['Crafts', 'Reindeer antler'],
  },
}

export default copy
