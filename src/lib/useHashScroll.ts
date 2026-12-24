import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Hyllyankkuri (#layers, #slopes …) vierittää hyllyyn myös silloin, kun kävijä tulee toiselta sivustolta.
 *
 * 29.11.2026, mitattu livestä: /de/gear/#slopes ja /fi/gear/#kids jäivät sivun alkuun (scrollY 0 vielä 5 s
 * jälkeen). Esirenderöidyssä HTML:ssä ei ole hyllyjä, joten selaimen oma ankkurivieritys ei löydä kohdetta,
 * ja hyllyt syntyvät vasta, kun sivun ohjelma on käynnistynyt. Hubin pukeutumisoppaan napit ja sisarsivustojen
 * napit vievät juuri näihin ankkureihin.
 *
 * Vieritetään renderöinnin jälkeen ja tarkistetaan vielä muutaman kerran, koska kuvien ja fonttien lataus voi
 * siirtää hyllyä. Kun kävijä itse vierittää, koskettaa tai painaa näppäintä, tarkistukset lopetetaan.
 * Kiinteän yläpalkin vara tulee hyllyn omasta `scroll-margin-top`-arvosta (`scroll-mt-*`).
 *
 * @param key vaihtuu, kun sivu vaihtuu (polku), jotta sama ankkuri toimii myös sivulta toiselle siirryttäessä.
 */
export function useHashScroll(key: string) {
  const { hash } = useLocation()
  useEffect(() => {
    let id = ''
    try {
      id = decodeURIComponent(hash.replace(/^#/, ''))
    } catch {
      return
    }
    if (!id) return
    let stopped = false
    const stop = () => {
      stopped = true
    }
    const events = ['wheel', 'touchstart', 'keydown', 'mousedown'] as const
    events.forEach((e) => window.addEventListener(e, stop, { passive: true }))
    const go = () => {
      if (stopped) return
      const el = document.getElementById(id)
      if (!el) return
      const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0
      if (Math.abs(el.getBoundingClientRect().top - margin) > 4) {
        el.scrollIntoView({ block: 'start', behavior: 'instant' as ScrollBehavior })
      }
    }
    const timers = [0, 250, 700, 1500, 3000].map((ms) => window.setTimeout(go, ms))
    return () => {
      timers.forEach((t) => window.clearTimeout(t))
      events.forEach((e) => window.removeEventListener(e, stop))
    }
  }, [hash, key])
}
