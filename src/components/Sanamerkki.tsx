/**
 * Sivuston sanamerkki yhdestä paikasta (uusi logo, Vesa 20.12.2026 "logo kyllä"). Tiedosto on virallinen kopio kansiosta
 * Shared/brandi/sivustot: public/lv-gifts-tummalle.svg (siniselle) ja lv-gifts-vaalealle.svg. Ei piirretä eikä kirjoiteta fontilla.
 */
// Leveys em-yksikköinä: yläpalkissa 40 px = noin 230 px leveä.
// eslint-disable-next-line react-refresh/only-export-components
export const SANAMERKKI_SUHDE = 5.8

export default function Sanamerkki({ pohja = 'tumma' }: { pohja?: 'tumma' | 'vaalea' }) {
  return (
    <>
      <img src={pohja === 'tumma' ? '/lv-gifts-tummalle.svg' : '/lv-gifts-vaalealle.svg'} alt="" width={1099} height={142} style={{ width: `${SANAMERKKI_SUHDE}em`, maxWidth: 'none', height: 'auto', display: 'inline-block', verticalAlign: 'middle' }} />
      <span className="sr-only">#LAPLANDGIFTS</span>
    </>
  )
}
