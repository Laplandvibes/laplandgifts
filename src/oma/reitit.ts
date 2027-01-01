import { ASETUKSET, kauppaNakyy, type Asetukset } from './asetukset.ts'
import { EHDOT, KIITOS, OMA, PERUUTUS, TESTIKASSA, TILAUS, VERKKARIT } from './polut.ts'
import { OMAT, omaPolku } from './tuotteet.ts'

/** Hakutuloksiin kuuluvat sivut. Reititys, esirenderöinti ja sivukartta lukevat saman listan. */
export const omatSivut = (a: Pick<Asetukset, 'myynti'> = ASETUKSET): string[] => (kauppaNakyy(a) ? [OMA, ...OMAT.map(omaPolku), VERKKARIT, EHDOT] : [VERKKARIT])

/** Tilauksen vaiheet: 200-vastaus, mutta ei hakutuloksiin eikä sivukarttaan. Testikassa on vain esikatselussa. */
export const omatVaiheet = (a: Pick<Asetukset, 'myynti'> = ASETUKSET): string[] =>
  kauppaNakyy(a) ? [TILAUS, KIITOS, PERUUTUS, ...(a.myynti === 'esikatselu' ? [TESTIKASSA] : [])] : []
