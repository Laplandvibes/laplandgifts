import { ASETUKSET, hyllyNakyy, kauppaToimii, type Asetukset } from './asetukset.ts'
import { EHDOT, KIITOS, OMA, PERUUTUS, TESTIKASSA, TILAUS, VERKKARIT } from './polut.ts'
import { hyllynTuotteet, omaPolku } from './tuotteet.ts'

/** Hakutuloksiin kuuluvat sivut. Reititys, esirenderöinti ja sivukartta lukevat saman listan. */
export const omatSivut = (a: Pick<Asetukset, 'myynti'> = ASETUKSET): string[] =>
  hyllyNakyy(a) ? [OMA, ...hyllynTuotteet(a).map(omaPolku), VERKKARIT, ...(kauppaToimii(a) ? [EHDOT] : [])] : [VERKKARIT]

/** Tilauksen vaiheet: 200-vastaus, mutta ei hakutuloksiin eikä sivukarttaan. Testikassa on vain esikatselussa. */
export const omatVaiheet = (a: Pick<Asetukset, 'myynti'> = ASETUKSET): string[] =>
  kauppaToimii(a) ? [TILAUS, KIITOS, PERUUTUS, ...(a.myynti === 'esikatselu' ? [TESTIKASSA] : [])] : []
