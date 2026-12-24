import { useLang } from '../i18n/useLang'
import { Nuoli, OsionOtsikko, taustat } from './evOsat'
import { COPY } from '../locales/copy'

/**
 * Ilmaiset PDF-oppaat, jotka saa uutiskirjeen tilaajana.
 *
 * 🔴 Kirjoitettu uusiksi 2.8.2026 (Vesa: "oppaat osio on todella poor ja tehty
 * kiireessä"). Mikä siinä oli vialla:
 *
 *   1. EI KUVIA. Kortissa oli ikonilaatikko ja tekstiä. Opas on painotuotteen
 *      kaltainen esine, ja sellaista myydään kannella — ilman kantta kortti on
 *      pelkkä laatikko jossa lukee "9 sivua · PDF".
 *   2. KORTTI EI OLLUT KLIKATTAVA. Osion ainoa toiminto oli alareunan
 *      pomppiva nuoli, jonka teksti kehotti rullaamaan alaspäin. Lukija joka
 *      halusi oppaan luettuaan kortin joutui etsimään toiminnon muualta.
 *   3. LUPAUS JA TOIMINTO OLIVAT ERI PAIKOISSA. Ingressissä luki "lataa heti",
 *      mutta latausta ei ollut näkyvissä.
 *
 * Nyt kummallakin kortilla on oma kansi ja oma nappi, joka vie
 * uutiskirjelomakkeeseen ja siirtää kohdistuksen sähköpostikenttään. Kohdistus
 * on olennainen: pelkkä ankkurihyppy jättää lukijan lomakkeen viereen ilman
 * että mikään kertoo mitä seuraavaksi pitäisi tehdä.
 *
 * Kannet ovat AI-generoituja (Picsart, gpt-image-2) eivätkä oppaiden oikeita
 * sivuja: PDF:n ensimmäistä sivua ei saa kuvaksi ilman erillistä
 * renderöintityökalua, jota tässä ympäristössä ei ole. Kuvat esittävät
 * oppaiden aihetta eivätkä väitä olevansa kansikuvia.
 */
const COVERS = ['guide-craft', 'guide-itinerary']

function Guides() {
  const lang = useLang()
  const t = COPY[lang].guides
  /**
   * Napin teksti tulee uutiskirjeen omasta lähetysnapista ("Hae molemmat
   * oppaat", "Get Both Guides"), ei `guides.cta`:sta. Syy: `guides.cta` on
   * kirjoitettu rullausvihjeeksi ja on 41–82 merkkiä pitkä kielestä riippuen
   * (japaniksi 82), jolloin se rivittyisi napissa kolmelle riville. Sama
   * merkkijono on jo käännetty kaikille kielille ja tarkoittaa täsmälleen
   * sitä mihin nappi vie, joten uutta kääntämätöntä avainta ei tarvita.
   */
  const buttonLabel = COPY[lang].newsletter.submit

  /**
   * Vie lomakkeeseen ja kohdistaa sähköpostikenttään. Ankkuri `href`issä on
   * silti tallella, joten linkki toimii myös ilman JavaScriptiä ja näkyy
   * selaimen tilarivillä.
   */
  const toNewsletter = (e: React.MouseEvent) => {
    const form = document.getElementById('newsletter')
    if (!form) return
    e.preventDefault()
    form.scrollIntoView({ behavior: 'smooth', block: 'start' })
    const field = form.querySelector<HTMLInputElement>('input[type="email"]')
    // Kohdistus vasta rullauksen jälkeen: heti kutsuttuna selain hyppää
    // kenttään ja tekee rullausanimaatiosta turhan.
    if (field) window.setTimeout(() => field.focus({ preventScroll: true }), 500)
  }

  return (
    <section id="guides" className="ev-osio scroll-mt-20" style={taustat('lumi', 'jaa')} aria-labelledby="lg-oppaat">
      <div className="ev-sisus">
        <OsionOtsikko id="lg-oppaat" otsikko={t.h2} johdanto={t.sub} />
        <div className="lg-kaksi">
          {t.guides.map((guide, i) => (
            <article key={guide.title} className="ev-kortti">
              <div className="ev-kortti-kuva">
                <picture>
                  <source type="image/avif" srcSet={`/images/${COVERS[i]}.avif`} />
                  <img src={`/images/${COVERS[i]}.webp`} alt="" loading="lazy" decoding="async" width={800} height={500} />
                </picture>
              </div>
              <div className="ev-kortti-teksti">
                <h3>{guide.title}</h3>
                <p className="ev-fakta">{t.pagesPdf(guide.pages)}</p>
                <p>{guide.description}</p>
                <a href="#newsletter" onClick={toNewsletter} className="ev-nappi">{buttonLabel} <Nuoli /></a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Guides
