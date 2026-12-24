import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// Verkoston uusi ilme (hubin malli): fontti ja etusivun järjestelmä yhteisistä osista, sivuston omat osiot lg.css:ssä.
import './shared/uusiIlme/fontti.css'
import './shared/uusiIlme/osat.css'
import './lg.css'
import './alasivut.css'
import App from './App.tsx'
import { adoptPrerenderedHead } from './shared/seo/adoptPrerenderedHead'

// Esirenderöity head-tagi väistyy, kun sivu kirjoittaa saman tagin samalla arvolla (ks. tiedoston otsake).
adoptPrerenderedHead()

// Uusi julkaisu poistaa vanhat tiedostot: jo auki ollut sivu jäisi tyhjäksi, kun se hakee vanhaa osaa (hubin sama suoja).
// Sivu ladataan kerran uudelleen, enintään kerran puolessa minuutissa, ettei rikkinäinen osa aiheuta kierrettä.
window.addEventListener('vite:preloadError', (e) => {
  const avain = 'lv_chunk_reloaded'
  try {
    if (Date.now() - Number(sessionStorage.getItem(avain) || 0) < 30000) return
    sessionStorage.setItem(avain, String(Date.now()))
  } catch { return }
  e.preventDefault()
  window.location.reload()
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
