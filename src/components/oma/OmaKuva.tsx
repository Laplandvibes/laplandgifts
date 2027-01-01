/** Oman tuotteen kuva (public/omat). Pienempi versio on vain yli 430 px:n kuvista. */
export default function OmaKuva({ nimi, alt, koko, heti = false }: { nimi: string; alt: string; koko: string; heti?: boolean }) {
  const pieni = !nimi.startsWith('hahmo-') && !nimi.startsWith('verkkarit-')
  return (
    <img
      src={`/omat/${nimi}.webp`}
      srcSet={pieni ? `/omat/${nimi}-320.webp 320w, /omat/${nimi}.webp 640w` : undefined}
      sizes={pieni ? koko : undefined}
      alt={alt}
      width={640}
      height={640}
      loading={heti ? 'eager' : 'lazy'}
      decoding="async"
    />
  )
}
