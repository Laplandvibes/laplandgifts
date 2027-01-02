/** Oman tuotteen kuva (public/omat). Julisteet ovat 1280 px, valmistajan mallikuvat 640 px ja hahmomukit 426 px. */
export default function OmaKuva({ nimi, alt, koko, heti = false }: { nimi: string; alt: string; koko: string; heti?: boolean }) {
  const pieni = !nimi.startsWith('hahmo-') && !nimi.startsWith('verkkarit-')
  const suuri = /^juliste-[a-z]+$/.test(nimi)
  return (
    <img
      src={`/omat/${nimi}.webp`}
      srcSet={pieni ? `/omat/${nimi}-320.webp 320w, /omat/${nimi}${suuri ? '-640' : ''}.webp 640w${suuri ? `, /omat/${nimi}.webp 1280w` : ''}` : undefined}
      sizes={pieni ? koko : undefined}
      alt={alt}
      width={640}
      height={640}
      loading={heti ? 'eager' : 'lazy'}
      decoding="async"
    />
  )
}
