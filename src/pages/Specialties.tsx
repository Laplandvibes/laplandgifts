import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { productBySlug } from '../data/products'
import ShopNav from '../components/ShopNav'
// components/Footer on tämän sivuston kääre jaetun SharedFooterin ympärillä.
// Se kantaa myös verkoston affiliate-disclosuren jokaiselle kielelle, joten
// tämä sivu täyttää disclosure-vaatimuksen renderöimällä sen (sama tapa kuin
// Category.tsx ja GiftGuides.tsx).
import Footer from '../components/Footer'
import AlasivunAlku from '../components/AlasivunAlku'
import { PARTNERS, partnerHref, AFFILIATE_REL } from '../data/partners'
import { useLang, useLocalePath } from '../i18n/useLang'
import { trackAffiliateClick } from '../lib/analytics'
import { SPECIALTIES_OTHER } from './specialtiesCopy'

/**
 * Opassivu: "Finnische Spezialitäten — was lohnt sich wirklich?"
 *
 * Ostoa EDELTÄVÄ sisäänmeno /de/treats-sivulle: GSC näyttää kahdeksan
 * saksalaista "kaufen"-hakua sijoilla 27–54 ja 0 klikkiä (auditti 13.8.2026).
 * Kohdeterm "finnische spezialitäten" (480/kk). Sisältö on kirjoitettu
 * saksaksi ja englanniksi; muut kymmenen kieltä saavat englannin, samoin kuin
 * /gift-guides ja /shipping tekivät ennen käännöstään.
 *
 * 🔴 Jokainen ostolinkki kulkee data/partners.ts:n partnerHrefin kautta
 * (go.laplandvibes.com/go/suomikauppa + dest), ja jokainen dest-URL on
 * verifioitu 14.8.2026: 200 + oikea tuotenimi + varastossa. Loppuunmyytyjä
 * ei linkitetä. 19.11.2026: tyrnihillo ja Tervaleijona loppuivat kaupasta;
 * leipäjuusto-osio linkittää nyt lakkahillon (varastossa) ja terva-osio
 * tervasaippuan (varastossa), molemmat katalogissa.
 *
 * 🔴 Ei täsmähintoja tekstissä: opas ei ole katalogisivu eikä sillä ole
 * priceCheckedAt-vahtia. Hinta jää kaupan kerrottavaksi (sama periaate kuin
 * tuoteriveillä: ProductRail näyttää hinnan vain tarkistuspäivän kanssa).
 */

const SK = PARTNERS.suomikauppa

interface Item {
  id: string
  /** Suomikauppa-linkki. Puuttuu tuoretuotteilta ja alkoholilta, joita ei voi
   *  postittaa — silloin osio kertoo missä tuote oikeasti hankitaan. */
  buy?: { sid: string; dest: string }
  /** Sisäinen tuotesivu, jos sama tuote on katalogissa. */
  productSlug?: string
}

/** Linkkidata kielineutraalisti; tekstit tulevat COPYsta samalla id:llä. */
const ITEMS: Item[] = [
  {
    id: 'salmiakki',
    buy: {
      sid: 'de_spezialitaeten_salmiakki',
      dest: 'https://suomikauppa.fi/products/finnish-flavours-palalaku-salmiakki',
    },
    productSlug: 'finnish-flavours-palalaku-salmiakki',
  },
  {
    id: 'fazer',
    buy: {
      sid: 'de_spezialitaeten_fazer_blau',
      dest: 'https://suomikauppa.fi/products/karl-fazer-maitosuklaa-suklaalevy-180g',
    },
  },
  {
    id: 'ruisleipa',
    buy: {
      sid: 'de_spezialitaeten_ruisleipa',
      dest: 'https://suomikauppa.fi/products/oululainen-alkuperainen-jalkiuunipala-480g',
    },
  },
  {
    id: 'leipajuusto',
    // Juusto on tuoretuote: ei postilinkkiä. Lakkahillo postitetaan, ja sama
    // purkki on katalogissa (tyrnihillo loppui kaupasta 11/2026).
    buy: {
      sid: 'de_spezialitaeten_lakkahillo',
      dest: 'https://suomikauppa.fi/products/finnish-flavours-suomalainen-premium-lakkahillo-250g',
    },
    productSlug: 'sk-finnish-flavours-cloudberry-jam',
  },
  { id: 'korvapuusti' },
  {
    id: 'kuivaliha',
    buy: {
      sid: 'de_spezialitaeten_kuivaliha',
      dest: 'https://suomikauppa.fi/products/finnish-flavours-poron-kuivaliha-20g',
    },
    productSlug: 'kuivalihakundi-poro-jerky',
  },
  { id: 'lonkero' },
  { id: 'salmiakkikossu' },
  {
    id: 'terva',
    buy: {
      sid: 'de_spezialitaeten_terva_saippua',
      dest: 'https://suomikauppa.fi/products/rento-terva-saunasaippua-150-g',
    },
    productSlug: 'rento-tar-sauna-soap',
  },
]

interface ItemCopy {
  name: string
  kicker: string
  body: string[]
  /** Postitus-/matkakelpoisuus yhdellä rivillä. */
  travel: string
  buyLabel?: string
  productLabel?: string
}

export interface PageCopy {
  h1: string
  lead: string
  intro: string[]
  itemsH2: string
  items: Record<string, ItemCopy>
  touristH2: string
  tourist: string[]
  shippingH2: string
  shipping: string[]
  shippingLink: string
  moreH2: string
  moreTreats: string
  moreGuides: string
  moreSuperfoods: string
  adLabel: string
}

const en: PageCopy = {
  h1: 'Finnish specialities: what is actually worth buying?',
  lead:
    'Nine classics, honestly rated: what Finns actually eat, what only exists on the souvenir shelf, and what survives the post.',
  intro: [
    'Anyone wanting to bring something home from Finland, or order it later, faces a shelf where everyday groceries and tourist goods sit side by side. This guide sorts the best-known Finnish specialities by whether Finns actually buy them, and whether they survive a journey or a parcel.',
    'Every verdict is an opinion from everyday life, not advertising: salmiakki polarises people here too, and the guide says so. Order links go to Suomikauppa, a Finnish mail-order grocer that ships abroad.',
  ],
  itemsH2: 'The classics, one by one',
  items: {
    salmiakki: {
      name: 'Salmiakki',
      kicker: 'The honest warning first',
      body: [
        'Liquorice salted with ammonium chloride is the Finnish sweet, and it splits every group into two camps, usually on the first piece. Salty, sharp, a genuine shock if you are new to it. Finns still eat it by the bag, from kiosk to cinema.',
        'As a gift that is exactly the point: salmiakki is cheap, light, keeps forever and is guaranteed to start a conversation. Soft palalaku pieces are the gentlest introduction; the committed go straight to Fazer Super Salmiakki.',
      ],
      travel: 'Survives anything: light, unbreakable, keeps for months.',
      buyLabel: 'Palalaku salmiakki at Suomikauppa',
      productLabel: 'See product details in the shop',
    },
    fazer: {
      name: 'Fazer: the blue bar',
      kicker: 'Genuine everyday, not a souvenir',
      body: [
        'The milk chocolate in the blue wrapper (Karl Fazer Maitosuklaa) sits at every Finnish supermarket checkout and in most kitchen drawers. It is the opposite of tourist goods: Finns give it to each other, for name days, as a thank-you, on hospital visits.',
        'It tastes creamier and milder than most central European bars. If you bring home only one Finnish grocery, the blue bar is the safe answer.',
      ],
      travel: 'Travels well, melts in a midsummer parcel like any chocolate.',
      buyLabel: 'Karl Fazer milk chocolate at Suomikauppa',
    },
    ruisleipa: {
      name: 'Ruisleipä: rye bread',
      kicker: 'The number one homesickness food',
      body: [
        'Finnish rye bread is darker, sourer and denser than most rye elsewhere. It is the food Finns abroad miss most and have posted to them in parcels.',
        'Fresh loaves do not survive the trip. The shippable form is jälkiuunileipä: rye bread dried hard in a slow oven, which keeps for weeks. Oululainen Jälkiuuni is the classic of the type.',
      ],
      travel: 'Fresh: no. Jälkiuunileipä and crispbread: no problem.',
      buyLabel: 'Oululainen Jälkiuuni at Suomikauppa',
    },
    leipajuusto: {
      name: 'Leipäjuusto + cloudberry jam',
      kicker: 'Eat it in Finland, do not post it',
      body: [
        'Leipäjuusto is a flat, baked fresh cheese that squeaks when you chew, hence the nickname "squeaky cheese". It is served warm with cloudberry jam (lakkahillo), and that combination is the single best reason to walk into a Lapland café.',
        'The cheese is a fresh product and does not travel. The cloudberry jam can be posted, although even the Finnish export grocer sells out of it from time to time: the berry grows wild in bogs and is picked by hand.',
      ],
      travel: 'Cheese: only in Finland. Cloudberry jam: by post, sometimes sold out.',
      buyLabel: 'Finnish Flavours cloudberry jam at Suomikauppa',
      productLabel: 'See product details in the shop',
    },
    korvapuusti: {
      name: 'Korvapuusti: cinnamon bun',
      kicker: 'Fresh or not at all',
      body: [
        'The Finnish cinnamon bun differs from most others through cardamom in the dough and pearl sugar on top. It belongs to afternoon coffee the way cake does elsewhere.',
        'A day-old bun is already not the same thing, and a posted one even less so. Korvapuusti is a reason to find a café in Finland, or to bake at home. Cardamom is in every spice aisle.',
      ],
      travel: 'Does not survive shipping. Eat it there or bake it yourself.',
    },
    kuivaliha: {
      name: 'Poron kuivaliha: dried reindeer',
      kicker: 'The most Lapland item on this list',
      body: [
        'Air-dried reindeer meat is provisions in Lapland, not a gimmick: light, long-keeping, intense. It costs clearly more than beef jerky, reindeer meat is treated as a delicacy in Finland itself.',
        'Within the EU it may be posted without trouble; the small bags make a good gift for people who already have everything.',
      ],
      travel: 'Ships fine within the EU; outside the EU not allowed (animal product).',
      buyLabel: 'Dried reindeer at Suomikauppa',
      productLabel: 'See reindeer jerky in the shop',
    },
    lonkero: {
      name: 'Lonkero: the long drink',
      kicker: 'Gin and grapefruit, since 1952',
      body: [
        'The ready-mixed long drink of gin and grapefruit soda was invented for the 1952 Helsinki Olympics so bars could keep up with the crowds, and never left. It sits in the supermarket fridge as naturally as shandy does elsewhere.',
        'You cannot order it: Finnish shops may not post alcohol abroad. Try a can from the supermarket while visiting, the original is Hartwall’s, plainly named Original Long Drink.',
      ],
      travel: 'No shipping (alcohol). Supermarket on site, or cans in the suitcase.',
    },
    salmiakkikossu: {
      name: 'Salmiakkikossu',
      kicker: 'The party classic',
      body: [
        'Salmiakki liqueur on a vodka base, usually Koskenkorva, hence the name. It tastes like dissolved salty liquorice, goes down far more easily than it sounds, and has a fixed place at Finnish parties.',
        'The same rule applies: no postal shipping for alcohol. The bottle is sold at Alko (the state alcohol shop) and at airport duty-free.',
      ],
      travel: 'No shipping (alcohol). Alko or airport duty-free.',
    },
    terva: {
      name: 'Terva: pine tar',
      kicker: 'Sounds wrong, is genuine',
      body: [
        'Wood tar from pine is an old Finnish material, and a flavour: smoky, resinous, somewhere between campfire and sauna. It goes into sweets, syrup, ice cream and soap, and like salmiakki it reliably splits visitors into two camps.',
        'Tervaleijona pastilles are the classic pocket-sized introduction. Tar soap smells of a Finnish sauna and is that rare souvenir that gets used daily instead of gathering dust.',
      ],
      travel: 'Pastilles and soap travel and ship without any trouble.',
      buyLabel: 'Rento tar soap at Suomikauppa',
      productLabel: 'See tar soap in the shop',
    },
  },
  touristH2: 'So what is tourist bait?',
  tourist: [
    'The simplest rule of thumb: if it only exists in souvenir shops, Finns do not eat it. Plush reindeer, "Lapland" mugs and berry liqueurs in snowman bottles are made for visitors, which is fine, as long as you know it and do not mistake them for the national cuisine.',
    'With food, read the label: a Finnish producer with a Finnish address usually means the same product that sits in the supermarket: just pricier in the souvenir shop. Everything on this page is sold in any ordinary Finnish grocery store.',
  ],
  shippingH2: 'What survives the post',
  shipping: [
    'In short: dry and packaged goods travel well (salmiakki, chocolate, jälkiuunileipä, dried meat, tar pastilles), fresh things do not (leipäjuusto, korvapuusti), and alcohol may not be posted at all (lonkero, salmiakkikossu). Meat products such as reindeer jerky may be shipped within the EU but not outside it.',
  ],
  shippingLink: 'All partner shop delivery areas in detail',
  moreH2: 'Keep browsing',
  moreTreats: 'All Finnish treats in the shop',
  moreGuides: 'Gift guides by occasion',
  moreSuperfoods: 'Arctic superfoods from Lapland',
  adLabel: 'Ad',
}

export default function Specialties() {
  const lang = useLang()
  const to = useLocalePath()
  const t = lang === 'en' ? en : SPECIALTIES_OTHER[lang]

  return (
    <>
      <ShopNav />
      <main className="alasivu" id="main-content" tabIndex={-1}>
        <AlasivunAlku
          title={t.h1}
          description={<p>{t.lead}</p>}
        />

        <div className="ev-sisus asa-osio space-y-12">
          <section className="max-w-[78ch] space-y-4 text-[17px] leading-relaxed text-[#0F172A]">
            {t.intro.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </section>

          <section>
            <h2 className="asa-h2 mb-6">{t.itemsH2}</h2>
            <div className="grid gap-6 lg:grid-cols-2">
              {ITEMS.map((item) => {
                const c = t.items[item.id]
                const buyHref = item.buy ? partnerHref(SK, item.buy.dest, item.buy.sid) : null
                return (
                  <article key={item.id} className="asa-kortti flex flex-col p-6 md:p-7">
                    <p className="text-[14.5px] font-bold text-[#BE185D]">{c.kicker}</p>
                    <h3 className="asa-h3 mt-1">{c.name}</h3>
                    <div className="mt-3 space-y-3 text-[16px] leading-relaxed text-[#0F172A]">
                      {c.body.map((p) => (
                        <p key={p.slice(0, 24)}>{p}</p>
                      ))}
                    </div>
                    <p className="mt-4 rounded-xl border border-[#DCE7F5] bg-[#F4F8FD] px-4 py-3 text-[15px] text-[#334155]">
                      {c.travel}
                    </p>
                    {(buyHref || item.productSlug) && (
                      <div className="mt-auto flex flex-wrap items-center gap-3 pt-5">
                        {buyHref && item.buy && c.buyLabel && (
                          <a
                            href={buyHref}
                            target="_blank"
                            rel={AFFILIATE_REL}
                            onClick={() =>
                              trackAffiliateClick('suomikauppa', `guide:${item.buy!.sid}`, buyHref)
                            }
                            className="ev-nappi ev-nappi--teko"
                          >
                            {c.buyLabel}
                            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                          </a>
                        )}
                        {item.productSlug && productBySlug(item.productSlug) && c.productLabel && (
                          <Link
                            to={to(`/product/${item.productSlug}`)}
                            className="ev-nappi ev-nappi--toinen"
                          >
                            {c.productLabel}
                            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                          </Link>
                        )}
                      </div>
                    )}
                  </article>
                )
              })}
            </div>
          </section>

          <section className="max-w-[78ch]">
            <h2 className="asa-h2 mb-4">{t.touristH2}</h2>
            <div className="space-y-4 text-[16.5px] leading-relaxed text-[#0F172A]">
              {t.tourist.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          </section>

          <section className="max-w-[78ch]">
            <h2 className="asa-h2 mb-4">{t.shippingH2}</h2>
            <div className="space-y-4 text-[16.5px] leading-relaxed text-[#0F172A]">
              {t.shipping.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
            <div className="mt-5">
              <Link to={to('/shipping')} className="ev-nappi ev-nappi--toinen">
                {t.shippingLink}
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </section>

          <section className="asa-kortti p-6 md:p-8">
            <h2 className="asa-h3 mb-4">{t.moreH2}</h2>
            <ul className="asa-pallo-lista">
              <li>
                <Link
                  to={to('/treats')}
                  className="inline-flex min-h-11 items-center gap-1.5 font-bold text-[#002F6C] underline decoration-[#9DB4D2] underline-offset-4 hover:text-[#DB2777] hover:decoration-[#DB2777]"
                >
                  {t.moreTreats}
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
              </li>
              <li>
                <Link
                  to={to('/gift-guides')}
                  className="inline-flex min-h-11 items-center gap-1.5 font-bold text-[#002F6C] underline decoration-[#9DB4D2] underline-offset-4 hover:text-[#DB2777] hover:decoration-[#DB2777]"
                >
                  {t.moreGuides}
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
              </li>
              <li>
                <Link
                  to={to('/superfoods')}
                  className="inline-flex min-h-11 items-center gap-1.5 font-bold text-[#002F6C] underline decoration-[#9DB4D2] underline-offset-4 hover:text-[#DB2777] hover:decoration-[#DB2777]"
                >
                  {t.moreSuperfoods}
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </section>
        </div>
      </main>
      <Footer />
    </>
  )
}
