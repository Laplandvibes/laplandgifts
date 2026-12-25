// Ladattavat oppaat (PDF): "7 Days of Lapland Magic" (13 s.) ja "The Secret Craft Guide" (9 s.), englanniksi.
//
//   node scripts/build-guide-pdfs.mjs [days craft] [--date 2026-12-24] [--out <kansio>]
//
// PDF:t commitoidaan kansioon public/guides. Sivumäärät 13 ja 9 on luvattu sivun teksteissä (src/locales/copy.*.ts guides.pages),
// ja ajo kaatuu, jos ne eivät täsmää. Ajetaan käsin, kun hinta tai tieto muuttuu. Vaatii Playwrightin ja sharpin:
//   LV_PLAYWRIGHT=…/node_modules/playwright  LV_CHROMIUM=…/headless_shell.exe  LV_SHARP=…/node_modules/sharp
// Ilme tulee kansiosta oppaat/pohja (kopio verkoston yhteisestä pohjasta, ei muokata täällä).
// Hintojen lähteet ovat tiedostossa oppaat/LAHTEET.md. Kun päivität hinnan, päivitä myös lähde ja aja --date-päivällä.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { teeOpas, sulje, osa, p, lista, vaiheet, kortit, taulukko, tieto, vinkki, linkki, kuvarivi } from './oppaat/pohja/koonti.mjs'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const args = process.argv.slice(2)
const lippu = (n) => { const i = args.indexOf(n); return i < 0 ? null : args.splice(i, 2)[1] }
const paiva = new Date(`${lippu('--date') || new Date().toISOString().slice(0, 10)}T12:00:00`)
const OUT = path.resolve(lippu('--out') || path.join(ROOT, 'public', 'guides'))
const mitka = args.length ? args : ['days', 'craft']

// ── Kuvat: tekijä, lisenssi ja lähde tiedostosta src/data/photoCredits.ts, samat kuin sivustolla ──
const lahde = fs.readFileSync(path.join(ROOT, 'src/data/photoCredits.ts'), 'utf8')
const kuva = (id, lisa = {}) => {
  const alku = lahde.indexOf(`\n  "${id}": {`)
  if (alku < 0) throw new Error(`Tekijätieto puuttuu: ${id}`)
  const lohko = lahde.slice(alku, lahde.indexOf('\n  },', alku))
  const f = (k) => (lohko.match(new RegExp(`\\b${k}: "((?:[^"\\\\]|\\\\.)*)"`)) || [])[1]?.replace(/\\"/g, '"') || ''
  return { tiedosto: path.join(ROOT, 'public/images', `${id}.webp`), tekija: f('author'), lisenssi: f('license'), lisenssiUrl: f('licenseUrl'), url: f('sourceUrl'), lahde: f('source'), alt: f('shows'), rajattu: /cropped: true/.test(lohko), ...lisa }
}
const tuote = (id, valmistaja, url, alt) => ({ tiedosto: path.join(ROOT, 'public/images', `${id}.webp`), tekija: `${valmistaja}, product photo`, url, alt, eiRajata: true })
const oma = (id, alt) => ({ tiedosto: path.join(ROOT, 'public/images', `${id}.webp`), oma: true, alt })

const yhteinen = { lang: 'en', paiva, sivusto: '#LaplandGifts', logo: 'laplandgifts', domain: 'laplandgifts.com', painos: 'Winter 2026–27' }
const utm = (sivu, opas) => `${sivu}${sivu.includes('?') ? '&' : '?'}utm_source=guide-pdf&utm_medium=pdf&utm_campaign=${opas}`

// ───────────────────────── 7 DAYS, 13 sivua ─────────────────────────
const D = '7-days'
const days = {
  ...yhteinen, sivuja: 13, leipa: 11,
  nimi: '7 Days of Lapland Magic', ulos: path.join(OUT, '7-Days-of-Lapland-Magic-2026a.pdf'),
  alarivi: '7 Days of Lapland Magic. Prices change, so check before you book.',
  kuvat: {
    ...Object.fromEntries(['guide-itinerary', 'exp-nature-snowshoe', 'exp-husky-selfdrive', 'exp-reindeer', 'exp-icebreaker', 'exp-sauna-icehole', 'exp-santavillage', 'exp-nature-park', 'exp-snowmobile-tundra', 'cat-artisan-crafts', 'exp-korouoma'].map((k) => [k, kuva(k)])),
    // CC BY-SA: kuvaa ei rajata.
    arktikum: { tiedosto: path.join(ROOT, 'scripts/oppaat/kuvat/arktikum-lasikaytava.webp'), tekija: 'Zouavman Le Zouave', lisenssi: 'CC BY-SA 3.0', lisenssiUrl: 'https://creativecommons.org/licenses/by-sa/3.0/', url: 'https://commons.wikimedia.org/wiki/File:Arktikum_museum.JPG', lahde: 'Wikimedia Commons', alt: 'The glass-roofed corridor of Arktikum', eiRajata: true },
    siida: { tiedosto: path.join(ROOT, 'scripts/oppaat/kuvat/siida-talvi.webp'), tekija: 'Kimberli Mäkäräinen', lisenssi: 'CC BY-SA 4.0', lisenssiUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', url: 'https://commons.wikimedia.org/wiki/File:SAM_2466_Siida_29JAN2012.jpg', lahde: 'Wikimedia Commons', alt: 'The Siida museum on a blue January evening', eiRajata: true },
    levi: { tiedosto: path.join(ROOT, 'scripts/oppaat/kuvat/levi-talvi.webp'), tekija: 'Jann Kuusisaari', lisenssi: 'CC BY 2.0', lisenssiUrl: 'https://creativecommons.org/licenses/by/2.0/', url: 'https://www.flickr.com/photos/33653865@N07/5619969461', lahde: 'Flickr', alt: 'Snow-laden spruces on Levi fell above the village' },
    'hero-teno': oma('hero-teno', 'Frosted ground, two pines and the Teno river valley in October sun'),
  },
  kansi: { otsikko: ['7 Days of', 'Lapland Magic'], johdanto: 'A day-by-day route from Rovaniemi to Inari and back. Northern lights, huskies, Sámi culture and the icebreaker, with real prices for all of it.', kuva: 'guide-itinerary' },
  sisallys: {
    palstat: [
      [{ nimi: 'The week, day by day', id: 'day-1', rivit: [['1. Arrival in Rovaniemi', 'day-1'], ['2. Levi and the northern lights', 'day-2'], ['3. Inari and Sámi culture', 'day-3'], ['4. Into the wilderness', 'day-4'], ['5. Huskies and reindeer', 'day-5'], ['6. Icebreaker or polar bears', 'day-6'], ['7. Santa, souvenirs and home', 'day-7']].map(([nimi, id]) => ({ nimi, id })) }],
      [{ nimi: 'Plan the trip', id: 'when', rivit: [['When to come', 'when'], ['What to pack', 'packing'], ['Budget planner', 'budget'], ['Links and photo credits', 'tail']].map(([nimi, id]) => ({ nimi, id })) }],
    ],
    alle: osa('Who are you travelling with?', kortit([
      { nimi: 'Family with children', teksti: 'Ranua Wildlife Park on Day 6 and Santa Claus Village on Day 7 are the highlights. Choose a cabin with a kitchen and a sauna, and leave the icebreaker for older children.' },
      { nimi: 'Couple', teksti: 'Put your money into the glass-roofed cabin on Day 4 and a guided northern lights evening on Day 2. Both sell out early in the winter.' },
      { nimi: 'Adventurer', teksti: 'Drive your own dog team on Day 5, float in the sea ice on Day 6 and add a longer snowshoe or ski day in the national park on Day 4.' },
      { nimi: 'Photographer', teksti: 'Night skies on Day 2, blue light in the forest on Day 4 and dogs in motion on Day 5. Bring a sturdy tripod and keep spare batteries in an inside pocket.' },
    ])) + osa('The route in short', taulukko({ otsikot: ['Leg', 'Distance', 'By car'], leveydet: ['auto', '32mm', '38mm'], oikealle: [1, 2], rivit: [
      ['Rovaniemi to Levi', '170 km', '2 h 20 min'], ['Levi to Inari', '175 km', '2 h 50 min'], ['Inari to Saariselkä', '70 km', '1 h 10 min'], ['Saariselkä to Rovaniemi', '260 km', '3 h 30 min'], ['Rovaniemi to Kemi', '120 km', '1 h 45 min'],
    ] })),
  },
  arkit: [
    {
      id: 'when', luku: 'Plan the trip', otsikko: 'When to come', kuvat: ['exp-nature-park', 'hero-teno'], kuvatekstit: ['Snow-laden spruces in the evening light, Riisitunturi', 'October sun in the Teno river valley, Utsjoki'],
      johdanto: 'This route is written for the snow season. The same towns make a good summer or autumn trip too, but the activities change.',
      osat: [
        osa('', kortit([
          { ylla: 'December to March', nimi: 'Winter', teksti: 'Snow, safaris and Christmas. Rovaniemi averages between −14 and −2 °C, with cold spells below −30 °C. Christmas week costs the most, so book it 6 to 12 months ahead.' },
          { ylla: 'April and May', nimi: 'Spring', teksti: 'Long bright days and deep snow in April. The big ski resorts stay open into early May, but most safaris end in early April. May is the thaw.' },
          { ylla: 'June to August', nimi: 'Summer', teksti: 'The sun stays up all night in Rovaniemi from about 7 June to 6 July. Good hiking and berry picking. Mosquitoes peak in July, so pack repellent.' },
          { ylla: 'September to November', nimi: 'Autumn', teksti: 'The fells turn red and gold in mid-September and the northern lights are back. The first snow usually falls in October.' },
        ])),
        osa('Best months for…', taulukko({ otsikot: ['What you want', 'When', 'Good to know'], leveydet: ['44mm', '46mm', 'auto'], rivit: [
          ['Northern lights', 'Late August to early April', 'You need a dark and clear sky. Best odds in autumn and in March.'],
          ['Husky and reindeer safaris', 'December to early April', 'The snow is deepest from February to April.'],
          ['Icebreaker cruise', '18 December to 3 April', 'Sampo sails from Kemi in winter 2026–27.'],
          ['Daylight for photos', 'February and March', 'About 7 hours in early February, 13 hours in late March.'],
        ] })),
      ],
    },
    {
      id: 'day-1', luku: 'Day 1', otsikko: 'Arrival in Rovaniemi', kuva: 'arktikum', kuvateksti: 'The glass-roofed corridor of Arktikum',
      johdanto: 'Fly in from Helsinki in about 1 h 20 min, or take the night train and wake up in Lapland. Keep the first day slow. You are here for a week.',
      osat: [
        osa('Afternoon at Arktikum', p('Arktikum is a science centre and museum by the river, and the best introduction to the nature, history and peoples of the north. Allow two to three hours. An adult ticket is €22.')),
        osa('Evening by the river', p('Walk along the frozen river as the city lights come on. For dinner, order <b>poronkäristys</b>, thin slices of sautéed reindeer with mashed potato and lingonberries. It is the dish every family in Lapland knows.')),
        vinkki('Local tip', 'Save Santa Claus Village for your last morning. It is close to the airport and quieter early in the day.'),
      ],
    },
    {
      id: 'day-2', luku: 'Day 2', otsikko: 'Levi and the northern lights', kuva: 'levi', kuvateksti: 'The village seen from Levi fell in February',
      johdanto: 'Levi is a lively ski resort 170 km north of Rovaniemi. The drive or bus takes a little over two hours.',
      osat: [
        osa('Daytime', p('Pick one thing and enjoy it. A two-hour snowmobile safari costs from €120 when two people share a machine, and warm overalls are included. Skiing, cross-country tracks and ice fishing are all close to the village too.')),
        osa('Evening under the sky', p('A guide knows where the clouds break. In Levi a northern lights walk on snowshoes takes 2.5 hours and costs from €101. By snowmobile it is three hours and from €182. Nobody can promise the lights, but you still have five nights left.')),
        vinkki('Local tip', 'This far north, even a low KP number can be enough. A clear, dark sky matters more, so check the cloud forecast first and keep your boots by the door.'),
      ],
    },
    {
      id: 'day-3', luku: 'Day 3', otsikko: 'Inari and Sámi culture', kuva: 'siida', kuvateksti: 'Siida on a January evening, Inari',
      johdanto: 'Inari is the centre of Sámi culture in Finland and the home of the Sámi Parliament. You are a guest in a living culture today, so come with time and questions.',
      osat: [
        osa('Morning on the road', p('The road from Levi is 175 km and takes about three hours. There are few services on the way, so fill the tank and take something to drink.')),
        osa('Siida', p('The Sámi museum and nature centre is the one stop you should not skip. Allow two to three hours. An adult ticket is €18, and the hours change by season, so check them before you drive.')),
        osa('Duodji Shop and the lake', p('In the Sajos cultural centre, Duodji Shop sells Sámi handicrafts, books and music. Walk down to frozen Lake Inari afterwards. For dinner, look for Arctic char or whitefish.')),
        vinkki('Local tip', 'Ask before you photograph people, homes or reindeer. If a farm visit is on your list, choose one where the herders themselves tell you about their work.'),
      ],
    },
    {
      id: 'day-4', luku: 'Day 4', otsikko: 'Into the wilderness', kuva: 'exp-nature-snowshoe', kuvateksti: 'Pines in the low sun, Saariselkä',
      johdanto: ['Saariselkä is 70 km south of Inari. Behind the village begins Urho Kekkonen National Park, one of the largest in Finland at 2,550 km².', 'There is no entrance fee, and marked winter trails start close to the hotels. Choose the level that suits you.'],
      rinnalla: 1,
      osat: [
        osa('', vaiheet([
          ['An easy start', 'A guided two-hour snowshoe walk costs from €89, snowshoes included. You need no experience, only warm clothes.'],
          ['A full day outside', 'Follow a marked trail to a day hut, make a fire and eat your own lunch. Tell your hotel where you are going and when you will be back.'],
          ['A night under glass', 'Northern Lights Village has cabins with a glass roof over the bed. We found one for two with half board at €609 for 26 February 2027.'],
        ])),
        osa('What to expect', p('Nights of −20 °C are normal here in midwinter. In December the sun stays below the horizon and you get a few hours of soft blue light. In March the day is long and the snow is at its deepest.')),
        osa('Before you go to bed', p('Look out once more. In Saariselkä you are away from the street lights after a few minutes’ walk, and a dark trail is a good place to wait for the northern lights. Ask the reception if the hotel has an alert that wakes you up.')),
        vinkki('Local tip', 'Open wilderness huts are free for everyone, but reaching them in winter takes skill, skis and the right kit. Go with a guide unless you have done it before.'),
      ],
    },
    {
      id: 'day-5', luku: 'Day 5', otsikko: 'Huskies and reindeer', kuvat: ['exp-husky-selfdrive', 'exp-reindeer'], kuvatekstit: ['The view from the sled', 'A reindeer ride at Santa Claus Village, Rovaniemi'],
      johdanto: 'Two animals, two very different speeds. Do one before you leave Saariselkä, then drive back south to Rovaniemi. The road is 260 km and takes about three and a half hours.',
      osat: [
        osa('Compare the two', taulukko({ otsikot: ['', 'Husky safari', 'Reindeer safari'], leveydet: ['34mm', 'auto', 'auto'], rivit: [
          ['Price', 'from €236, children 4–14 from €177', 'from €170, children 4–14 from €85'],
          ['How long', '3 hours, of which about 10 km on the sled', '2 hours'],
          ['What it is like', 'Loud, fast and all action. The dogs pull hard and you stand on the runners.', 'Quiet and slow. You hear the snow, the hooves and little else.'],
          ['Best for', 'Those who want to drive themselves', 'Small children, and anyone who wants to rest'],
        ] })),
        osa('How a husky ride works', lista(['Two people share a sled. One drives, the other sits, and you swap halfway.', 'You get overalls and boots before you start, and a hot drink afterwards.', 'The dogs bark until the moment they run. Then it goes silent.'])),
        vinkki('Local tip', 'Every reindeer has an owner, and the owner is marked in the animal’s ears. Ask the herder to show you their own mark.'),
      ],
    },
    {
      id: 'day-6', luku: 'Day 6', otsikko: 'Icebreaker or polar bears', kuvat: ['exp-icebreaker', 'exp-sauna-icehole'], kuvatekstit: ['On the deck of an icebreaker, Kemi', 'An ice hole waiting for sauna guests'],
      johdanto: 'Both are day trips from Rovaniemi, so you sleep in the same bed for two nights.',
      osat: [
        osa('', kortit([
          { nimi: 'Icebreaker Sampo, Kemi', tieto: 'from €392', teksti: 'A four-hour cruise through the sea ice with lunch, a guided tour and a float in the sea in a survival suit. You must be 140 cm tall to float. Sampo sails from 18 December 2026 to 3 April 2027. Kemi is 120 km from Rovaniemi.' },
          { nimi: 'Ranua Wildlife Park', tieto: '€26.50', teksti: 'Home to the only polar bears in Finland and about 50 other northern species. Open every day from 10 am. A child’s ticket is €22, and both are €2 cheaper online. Ranua is 80 km from Rovaniemi. Brown bears sleep through the winter.' },
        ])),
        osa('Evening in the sauna', p('Finish the day the Finnish way. Sit in the heat, cool off outside or in the ice hole, then go back in. Two or three rounds is plenty. Many lakeside cabins and some hotels keep an ice hole open all winter.')),
        osa('First time in the ice hole', lista(['Never go alone, and never after alcohol.', 'Walk in slowly and breathe out. Ten seconds is enough.', 'Skip it if you are pregnant or have a heart condition.'])),
        vinkki('Local tip', 'Two other icebreakers, Polar Explorer and Arctic Explorer, sail from the Swedish side. Their cruises start from €250 and shuttles run from Rovaniemi for an extra charge.'),
      ],
    },
    {
      id: 'day-7', luku: 'Day 7', otsikko: 'Santa, souvenirs and home', kuvat: ['exp-santavillage', 'cat-artisan-crafts'], kuvatekstit: ['The path to Santa Claus Village', 'A leather pouch, Sámi duodji'],
      johdanto: 'Spend the last morning at Santa Claus Village on the Arctic Circle. It is open every day of the year and free to enter. You pay only for activities and photos.',
      osat: [
        osa('Gifts that mean something', lista([
          'A <b>kuksa</b>, a wooden cup, for someone who loves coffee. Curly birch cups start at about €50.',
          'A <b>puukko</b> for the outdoors person. Marttiini makes knives in Rovaniemi, from €39.',
          'Cloudberry jam, the golden berry of the northern bogs. A 250 g jar is about €16.',
          'Duodji with the Sámi Duodji mark, which tells you that a Sámi artisan made it.',
        ])),
        osa('No room in the suitcase?', p(`Look at ${linkki(utm('https://laplandgifts.com/', D), 'laplandgifts.com')} when you get home. Every product links straight to the Finnish or Nordic shop that sells and ships it. Our other free guide, The Secret Craft, tells you how to recognise the real thing.`)),
        osa('Packing for the flight', lista(['Knives go in checked luggage, never in hand luggage.', 'Jam counts as a liquid. Wrap the jar in clothes and check it in.', 'Rovaniemi Airport is small but busy around Christmas, so arrive two hours early.'])),
        vinkki('Local tip', 'Post a card from Santa’s main post office. You can leave it in the box that is sent just before next Christmas.'),
      ],
    },
    {
      id: 'packing', luku: 'Plan the trip', otsikko: 'What to pack', kuva: 'exp-snowmobile-tundra', kuvateksti: 'Crossing a frozen lake, Ruka', pakko: 'M',
      johdanto: ['Three thin layers keep you warmer than one thick coat. Avoid cotton next to the skin, because it stays wet and makes you cold.', 'Do not buy a snowsuit for the trip. Safari companies lend you overalls, boots and gloves.'],
      osat: [
        osa('', kortit([
          { nimi: 'Next to the skin', ruudut: true, lista: ['Merino or synthetic long underwear, two sets', 'Wool socks, four pairs', 'Thin liner gloves'] },
          { nimi: 'Middle layer', ruudut: true, lista: ['Fleece or wool jumper', 'Light down jacket', 'Fleece-lined or softshell trousers'] },
          { nimi: 'Outer layer', ruudut: true, lista: ['Windproof and waterproof jacket', 'Waterproof winter trousers', 'Winter boots with room for thick socks'] },
          { nimi: 'Head and hands', ruudut: true, lista: ['Wool hat that covers the ears', 'Neck gaiter or balaclava', 'Warm mittens, warmer than gloves'] },
          { nimi: 'Small things that matter', ruudut: true, lista: ['Power bank, as the cold drains batteries', 'Headlamp and a reflector', 'Thermos flask', 'Lip balm and moisturiser'] },
          { nimi: 'Leave at home', lista: ['Jeans, which are cold and dry slowly', 'Trainers', 'New boots you have not worn in'] },
        ])),
        vinkki('Local tip', 'Hand and toe warmers are cheap in any supermarket in Lapland, so there is no need to pack them.'),
      ],
    },
    {
      id: 'budget', luku: 'Plan the trip', otsikko: 'Budget planner', meta: 'Prices per adult unless noted',
      johdanto: 'These are real prices, read from the sellers’ own pages on 24 and 25 December 2026. The nights are for Friday 26 February 2027.',
      osat: [
        osa('Six nights for two people', taulukko({ otsikot: ['Night', 'Where', 'Two adults'], leveydet: ['26mm', 'auto', '34mm'], oikealle: [2], summa: true, rivit: [
          ['1, 5 and 6', 'Santa’s Hotel Santa Claus, Rovaniemi, double room with breakfast, €346 a night', '€1,038'],
          ['2', 'Lapland Hotels Sirkantähti, Levi, room with sauna and breakfast', '€334'],
          ['3', 'Wilderness Hotel Inari, Aurora Cabin with half board', '€728'],
          ['4', 'Northern Lights Village Saariselkä, Aurora Cabin with half board', '€609'],
          ['Total', 'About €1,355 each', '€2,709'],
        ] })),
        osa('Activities on this route', taulukko({ otsikot: ['Day', 'What', 'One adult'], leveydet: ['26mm', 'auto', '34mm'], oikealle: [2], summa: true, rivit: [
          ['1 and 3', 'Arktikum €22 and Siida €18', '€40'],
          ['2', 'Northern lights walk on snowshoes, Levi', '€101'],
          ['4', 'Guided snowshoe walk, Saariselkä', '€89'],
          ['5', 'Husky safari 10 km, Saariselkä', '€236'],
          ['6', 'Icebreaker Sampo from Kemi', '€392'],
          ['Total', 'With Ranua Wildlife Park instead of Sampo, €492.50', '€858'],
        ] })),
        osa('', p('Beds and activities come to about €2,210 each. Add your flights or train, a hire car with fuel, and food. A private cabin on the night train from Helsinki starts at €59 for two.')),
        osa('Easy ways to spend less', lista(['Share a cabin with a kitchen between four people.', 'Avoid Christmas and the winter school holidays.', 'Choose two big activities and spend the other days on free trails.', 'Eat your main meal at lunch, when the buffet is cheapest.'])),
      ],
    },
  ],
  taka: {
    kuva: 'exp-korouoma', otsikko: 'Plan the next step',
    linkit: [['Gifts and souvenirs', 'https://laplandgifts.com/'], ['Cabins and hotels', 'https://laplandstays.com/'], ['Safaris and activities', 'https://laplandactivities.fi/'], ['Restaurants', 'https://laplanddining.com/'], ['Trains, buses and taxis', 'https://laplandtransport.com/'], ['Travel stories', 'https://lapland.blog/']].map(([n, u]) => [n, utm(u, D)]),
    huomautus: 'Prices were checked on 24 and 25 December 2026 from the sellers’ own pages. Safaris are by Lapland Safaris in winter 2027, the icebreaker by Visit Finland, icebreaking.com and icebreaker.fi, and hotels from their own booking pages. They change, so check the price before you book.',
  },
}

// ───────────────────────── THE SECRET CRAFT, 9 sivua ─────────────────────────
const C = 'secret-craft'
const craft = {
  ...yhteinen, sivuja: 9, leipa: 11,
  css: '.cover h1 { font-size: 88pt; } .cover .cv-lead { font-size: 16pt; margin-top: 9mm; }',
  nimi: 'The Secret Craft Guide', ulos: path.join(OUT, 'The-Secret-Craft-Guide-2026.pdf'),
  alarivi: 'The Secret Craft Guide, laplandgifts.com',
  kuvat: {
    ...Object.fromEntries(['guide-craft', 'cat-artisan-crafts', 'cat-superfoods', 'cat-treats', 'exp-santavillage', 'cat-gift-experiences', 'cat-gear', 'cat-clothing', 'exp-nature-park'].map((k) => [k, kuva(k)])),
    'cat-design': oma('cat-design', 'Pentik ceramics on white shelves at Pentikmäki in Posio'),
    'prod-marttiini-lapinleuku-255': tuote('prod-marttiini-lapinleuku-255', 'Marttiini', 'https://www.marttiini.fi/', 'A traditional Lapland knife with a curly birch handle and a leather sheath'),
    'prod-pahkataide-curly-birch-kuksa': tuote('prod-pahkataide-curly-birch-kuksa', 'Pahkataide', 'https://scandinavianoutdoor.fi/', 'A curly birch kuksa with a leather loop'),
  },
  kansi: { otsikko: ['The Secret', 'Craft'], johdanto: 'How to recognise a real puukko, a real kuksa and real Sámi duodji, when the wild berries ripen, and five rules that keep you from buying a fake.', kuva: 'guide-craft' },
  sisallys: {
    johdanto: 'Handmade things from Lapland are easy to love and easy to copy. This guide shows you what to look at before you pay, whether you are standing in a shop in Rovaniemi or shopping from your sofa.',
    palstat: [
      [{ nimi: 'Know the craft', id: 'puukko', rivit: [['Puukko, the everyday knife', 'puukko'], ['Kuksa, the wooden cup', 'kuksa'], ['Duodji, Sámi handicraft', 'duodji'], ['The taste of the north', 'berries']].map(([nimi, id]) => ({ nimi, id })) }],
      [{ nimi: 'Buy with confidence', id: 'rules', rivit: [['Five golden rules', 'rules'], ['Where to find the real thing', 'where'], ['Links and photo credits', 'tail']].map(([nimi, id]) => ({ nimi, id })) }],
    ],
    alle: osa('Four words worth knowing', kortit([
      { nimi: 'Puukko', teksti: 'A small Finnish belt knife with a straight blade. Used for wood, fish and food.' },
      { nimi: 'Kuksa', teksti: 'A drinking cup carved from birch. The Northern Sámi word is guksi.' },
      { nimi: 'Duodji', teksti: 'Sámi handicraft, made by Sámi. A tradition with its own rules and meanings.' },
      { nimi: 'Visakoivu', teksti: 'Curly birch. The grain swirls in dark flames, and no two pieces look the same.' },
    ])) + `<div class="part">${kuvarivi('cat-clothing', 'exp-nature-park')}</div>`,
  },
  arkit: [
    {
      id: 'puukko', luku: 'Know the craft', otsikko: 'Puukko, the everyday knife', kuva: 'prod-marttiini-lapinleuku-255', kuvateksti: 'Lapinleuku, the big Lapland knife, by Marttiini of Rovaniemi',
      johdanto: ['The puukko is the knife Finns have carried on their belts for centuries. It has built shelters, cleaned fish and carved spoons, and it is still an ordinary tool in many homes.', 'You will meet two kinds of good knife. One is forged by a smith and made in small numbers. The other comes from a respected factory such as Marttiini, which makes its knives in Rovaniemi. Both are honest gifts. The one to avoid is the souvenir knife with no maker at all.'],
      osat: [
        osa('Five things to look at', vaiheet([
          ['The blade', 'A forged blade often shows small marks from the hammer. Carbon steel darkens with use, stainless steel stays bright.'],
          ['The handle', 'Curly birch has a wavy, flame-like grain and every handle is different. Plastic that looks like wood is easy to spot when you hold it.'],
          ['The sheath', 'Thick leather, shaped to the knife so that it stays in with a click. Look at the seam. It should be even and tight.'],
          ['The maker’s mark', 'A smith or a factory puts a name on the blade. No name usually means nobody wanted to sign it.'],
          ['The price', 'Factory-made Marttiini knives start at €39, and the large lapinleuku in the picture costs €120. A smith’s knife costs more, because it takes days to make.'],
        ])),
        vinkki('Good to know', 'A knife always goes in checked luggage. In Finland you also need a good reason to carry one in a public place, so keep it packed until you are home.'),
      ],
    },
    {
      id: 'kuksa', luku: 'Know the craft', otsikko: 'Kuksa, the wooden cup', kuva: 'prod-pahkataide-curly-birch-kuksa', kuvateksti: 'Curly birch kuksa by Pahkataide, made in Finland', levein: 92,
      johdanto: ['A kuksa is carved from birch, and the finest ones from burl, the hard knot that grows on the side of the tree. The grain in a burl runs in every direction, which makes the cup strong and slow to crack.', 'People say a kuksa brings luck when you get it as a gift rather than buy it yourself. That makes it a good thing to bring home.'],
      osat: [
        osa('Real wood or a quick copy?', taulukko({ otsikot: ['Look at', 'Good kuksa', 'Quick copy'], leveydet: ['30mm', 'auto', 'auto'], rivit: [
          ['Grain', 'Swirls and dark flames', 'Straight, pale lines'],
          ['Shape', 'Small differences, thick in places', 'Every cup is identical'],
          ['Surface', 'Oiled, warm to touch', 'Shiny varnish'],
          ['Label', 'Names the maker and the wood', 'Only says souvenir or Lapland'],
          ['Price', 'From about €50 to €90', 'A few euros'],
        ] })),
        osa('How to look after it', lista([
          'Start with black coffee. Its oils help to seal the pores of the wood.',
          'Rinse with water only. No detergent and never the dishwasher.',
          'Dry it with a cloth and let it breathe. Do not leave it by the stove or in the sun.',
          'Rub in a little food-safe oil when the wood looks dry.',
        ])),
        vinkki('Good to know', 'Not every camping cup is wood. Some popular ones are moulded from a mix of wood fibre and plastic. They are practical outdoors, but they are not carved, so read the label.'),
      ],
    },
    {
      id: 'duodji', luku: 'Know the craft', otsikko: 'Duodji, Sámi handicraft', kuva: 'cat-artisan-crafts', kuvateksti: 'A leather pouch, Sámi duodji',
      johdanto: 'Duodji is the Northern Sámi word for handicraft made by the Sámi, the Indigenous people of the north. It covers clothes, bags, knives, cups and jewellery, and the skills pass from one generation to the next.',
      osat: [
        osa('Why the maker matters', p('Colours, patterns and cuts can tell which family or area a person comes from. Copies made without permission take income from Sámi artisans and turn a personal sign into decoration. That is why the question to ask is not only what it is, but who made it.')),
        osa('Look for these two marks', kortit([
          { nimi: 'Sámi Duodji', teksti: 'For traditional handicraft. It tells you that a Sámi artisan made the piece.' },
          { nimi: 'Sámi Made', teksti: 'For other products made by Sámi people, such as design, jewellery or books.' },
        ])),
        osa('', p('Both marks belong to the Sámi people and are managed by the Saami Council. A maker applies for the right to use them. Some skilled artisans sell without a mark, so if you do not see one, ask who made the piece and where.')),
        vinkki('Good to know', 'The bright Sámi dress, the gákti, is not a costume. Admire it, but leave wearing it to those it belongs to. A tin-thread bracelet or a leather pouch from a Sámi maker is a gift anyone can use.'),
      ],
    },
    {
      id: 'berries', luku: 'Know the craft', otsikko: 'The taste of the north', kuvat: ['cat-superfoods', 'cat-treats'], kuvatekstit: ['Bilberries and lingonberries', 'Jam in a glass jar'],
      johdanto: 'Everyone may pick wild berries in Finnish forests, and many families fill a freezer every autumn. For a visitor, a jar of jam or a bag of berry powder travels better.',
      osat: [
        osa('When the berries ripen', kortit([
          { ylla: 'Late July to August', nimi: 'Cloudberry, lakka or hilla', teksti: 'Golden and soft, with a honeyed taste. It grows on open bogs and is the most prized berry of the north.' },
          { ylla: 'Late July to September', nimi: 'Bilberry, mustikka', teksti: 'The wild blueberry. Smaller and darker than the farmed kind, and blue all the way through.' },
          { ylla: 'September to October', nimi: 'Lingonberry, puolukka', teksti: 'Red, tart and firm. Served with reindeer, porridge and liver.' },
          { ylla: 'Late September to October', nimi: 'Cranberry, karpalo', teksti: 'Sour and juicy, from the wettest bogs. Best after the first frosts.' },
        ])),
        osa('How to read the label', lista([
          '<b>Marjoja</b> followed by a percentage tells how much of the jar is fruit. Compare two jars and take the higher number.',
          '<b>Luonnonmarja</b> or <b>metsämarja</b> means the berries are wild.',
          '<b>Alkuperämaa</b> is the country of origin. A Finnish brand can use imported berries, so look for Suomi.',
        ])),
        vinkki('Good to know', 'Dried reindeer meat is a fine snack, but many countries outside the EU do not let you bring meat in. Check the rules at home before you buy.'),
      ],
    },
    {
      id: 'rules', luku: 'Buy with confidence', otsikko: 'Five golden rules', kuva: 'cat-design', kuvateksti: 'Pentik ceramics at Pentikmäki, Posio',
      johdanto: 'The earlier pages are about single products. These rules work for all of them.',
      osat: [
        osa('', vaiheet([
          ['Ask who made it', 'A good seller answers at once. If nobody knows, you have your answer.'],
          ['Look for a mark', 'Sámi Duodji and Sámi Made for Sámi products. The Key Flag, a blue and white flag with a key, for goods made in Finland with at least half of their value from Finland.'],
          ['Check the material', 'Birch, leather, wool, horn and tin feel and smell like themselves. A label that says nothing about the material is telling you something.'],
          ['Let the price speak', 'A thing that takes a day to make cannot cost ten euros. If it does, somebody else paid for it.'],
          ['Buy close to the maker', 'Workshops, village shops and museum shops know their makers. Online, choose a shop that names them.'],
        ])),
        vinkki('Good to know', 'The words Lapland, Nordic or Arctic on a label are only a style. Look for the words Made in Finland or Valmistettu Suomessa instead.'),
      ],
    },
    {
      id: 'where', luku: 'Buy with confidence', otsikko: 'Where to find the real thing', kuvat: ['exp-santavillage', 'cat-gift-experiences'], kuvatekstit: ['Santa Claus Village, Rovaniemi', 'A gift ready to go'],
      johdanto: 'Start with these. We checked each one on 24 December 2026. Opening hours change with the season, so look them up before you go.',
      osat: [
        osa('In Lapland', kortit([
          { ylla: 'Rovaniemi', nimi: 'LAURI', teksti: `Handicrafts made in Lapland since 1924. The shop is in an old log house at Pohjolankatu 25. ${linkki('https://www.laurihouse.com/', 'laurihouse.com')}` },
          { ylla: 'Inari', nimi: 'Duodji Shop', teksti: `Sámi handicrafts, craft materials, books and music, in the Sajos cultural centre. ${linkki('https://duodjishop.fi/', 'duodjishop.fi')}` },
          { ylla: 'Rovaniemi', nimi: 'Marttiini', teksti: `The knife factory’s own brand, known for the puukko and the lapinleuku. ${linkki('https://www.marttiini.fi/', 'marttiini.fi')}` },
          { ylla: 'Narkaus, near Rovaniemi', nimi: 'Arctic Warriors', teksti: `Powders and drinks from northern berries and herbs such as bilberry, nettle and angelica. ${linkki('https://arcticwarriors.fi/', 'arcticwarriors.fi')}` },
        ])),
        osa('From home', p(`${linkki(utm('https://laplandgifts.com/', C), 'laplandgifts.com')} is our own collection of Finnish design, handicrafts, food and winter gear. We do not sell or ship anything ourselves. Every product takes you to the Finnish or Nordic shop behind it, and you see the shop’s name before you click.`)),
        vinkki('Good to know', 'In a small workshop the maker may be the shopkeeper too. Send a message a day ahead, and you may get to see how the work is done.'),
      ],
    },
  ],
  taka: {
    kuva: 'cat-gear', otsikko: 'Keep exploring',
    linkit: [['Gifts and souvenirs', 'https://laplandgifts.com/'], ['Cabins and hotels', 'https://laplandstays.com/'], ['Safaris and activities', 'https://laplandactivities.fi/'], ['Restaurants', 'https://laplanddining.com/'], ['Trains, buses and taxis', 'https://laplandtransport.com/'], ['Travel stories', 'https://lapland.blog/']].map(([n, u]) => [n, utm(u, C)]),
    huomautus: 'Prices are from the sellers’ own pages, read on 24 December 2026. They change, so check the price before you buy.',
  },
}

const OPPAAT = { days, craft }
for (const m of mitka) { console.log(`[${m}]`); await teeOpas({ ...OPPAAT[m], pakota: process.env.LV_PAKOTA === '1' }) }
await sulje()
