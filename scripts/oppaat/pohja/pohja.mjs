// LaplandVibes-verkoston oppaiden yhteinen pohja: fontit, logot, kansi, sisällys, luvun alku, ylä- ja alarivi, viimeinen sivu.
// Alkuperäinen: Shared\oppaat-pdf-20261224\pohja. Sivustolla on tästä kopio (scripts/guide/pohja), jota ei muokata siellä.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

export const POHJA = path.dirname(fileURLToPath(import.meta.url));
export const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Kiinteät leikkaukset: muuttuva fontti päätyisi PDF:ään Type3-piirto-ohjeina. */
const ALUE = {
  latin: 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD',
  'latin-ext': 'U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF',
};
export const fonttiCss = () => Object.entries(ALUE).flatMap(([s, r]) => [450, 600, 700, 780].map((w) => {
  const f = path.join(POHJA, 'fontit', `SchibstedGrotesk-${s}-${w}.woff2`);
  if (!fs.existsSync(f)) throw new Error(`Fonttileikkaus puuttuu: ${f}`);
  return `@font-face { font-family: 'Schibsted Grotesk'; font-weight: ${w}; src: url(${pathToFileURL(f).href}) format('woff2'); unicode-range: ${r}; }`;
})).join('\n');
export const opasCss = () => fs.readFileSync(path.join(POHJA, 'opas.css'), 'utf8');

/** Virallinen logo sellaisenaan (brandi-kansio). `etu` pitää saman sivun logojen tunnisteet erillään. */
export const logo = (nimi, etu = nimi) => {
  let s = fs.readFileSync(path.join(POHJA, 'logot', `${nimi}.svg`), 'utf8').replace(/<\?xml[^>]*>/, '');
  for (const id of new Set([...s.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]))) {
    s = s.replaceAll(`id="${id}"`, `id="${etu}-${id}"`).replaceAll(`url(#${id})`, `url(#${etu}-${id})`).replaceAll(`href="#${id}"`, `href="#${etu}-${id}"`);
  }
  return s;
};

export const viittaus = (avain) => `<span class="p" data-pageref="${esc(avain)}">0</span>`;
/** Ylärivi: sivuston logo (kuvana, jotta se on tiedostossa vain kerran) ja luvun nimi. */
export const ylarivi = (o, luku) => `<div class="run-head"><span class="wm"><img src="${o.logoSrc}" alt="${esc(o.sivusto)}"></span><span class="ch">${esc(luku)}</span></div>`;
export const alarivi = () => '<div class="run-foot"><span class="fl"></span><span class="pn"></span></div>';

/** Kansi. kuva: { src, width, height, avain }. Kuva on reunasta reunaan sivun alaosassa, rajaamatta ja ilman tekstiä päällä. */
export const kansi = ({ otsikko, johdanto, painos, tarkistettu, kuva }) => {
  const h = (210 * kuva.height) / kuva.width;
  return `<section class="page cover" data-chapter="cover">
    <div class="cv-top">
      <div class="cv-logo">${logo('laplandvibes-iso-vaalealle', 'kansi')}</div>
      <h1>${esc(otsikko[0])}${otsikko[1] ? `<br><em>${esc(otsikko[1])}</em>` : ''}</h1>
      <p class="cv-lead">${esc(johdanto)}</p>
    </div>
    <div class="cv-foot" style="bottom:${(h + 6).toFixed(1)}mm"><span class="ed">${esc(painos)}</span><span>${esc(tarkistettu)}</span></div>
    <img class="cv-photo" src="${kuva.src}" width="${kuva.width}" height="${kuva.height}" alt="" data-credit="${esc(kuva.avain)}">
  </section>`;
};

/** Sisällys. palstat: [[{ nimi, avain, rivit: [{ nimi, avain, linkki }] }]], alle vapaa sisältö. */
export const sisallys = (o, { otsikko, palstat, alle = '' }) => `<section class="page" data-chapter="toc">${ylarivi(o, otsikko)}<div class="inner">
    <h1 class="h-page">${esc(otsikko)}</h1>
    <div class="toc">${palstat.map((p) => `<div>${p.map((g) => `<div class="grp"><a class="gh" href="#${esc(g.linkki)}"><span>${esc(g.nimi)}</span>${viittaus(g.avain)}</a>${(g.rivit ?? []).map((r) => `<a class="row" href="#${esc(r.linkki)}"><span>${esc(r.nimi)}</span>${viittaus(r.avain)}</a>`).join('')}</div>`).join('')}</div>`).join('')}</div>
    ${alle}
  </div>${alarivi()}</section>`;

export const luku = (nimi, johdanto, id = '') => `<div class="ch-band"${id ? ` id="${esc(id)}"` : ''}><h1>${esc(nimi)}</h1>${johdanto ? `<p>${esc(johdanto)}</p>` : ''}</div>`;
export const vinkit = (otsikko, rivit) => (rivit.length ? `<div class="part"><div class="tipbox"><h3>${esc(otsikko)}</h3><ul class="dots">${rivit.map((r) => `<li>${r}</li>`).join('')}</ul></div></div>` : '');

/** Viimeinen sivu: logo, sovellus ja QR-koodi, sivuston linkit, kuvien tekijät ja julkaisija. */
export const takakansi = ({ id = 'tail', sovellus, linkitOtsikko, linkit, tekijatOtsikko, tekijat, julkaisija }) => `<section class="page back" id="${id}" data-chapter="credits"><div class="inner" style="top:14mm;bottom:12mm">
    <div class="bk-logo">${logo('laplandvibes-iso-vaalealle', 'taka')}</div>
    <div class="bk-app"><div><h2>${esc(sovellus.otsikko)}</h2><p>${esc(sovellus.teksti)}</p><p style="margin-top:1.4mm"><a href="https://app.laplandvibes.com/?utm_source=opas">app.laplandvibes.com</a></p></div>${fs.readFileSync(path.join(POHJA, 'logot', 'qr-app.svg'), 'utf8')}</div>
    <div class="part" style="margin-top:6mm"><h3>${esc(linkitOtsikko)}</h3><div class="sitelinks">${linkit.map(([n, u]) => `<a href="${esc(u)}">${esc(n)}</a>`).join('')}</div></div>
    <div class="part" style="margin-top:6mm"><h3>${esc(tekijatOtsikko)}</h3><div class="credits">${tekijat}</div></div>
    <div class="imprint">${julkaisija.map((l) => `<p>${l}</p>`).join('')}</div>
  </div></section>`;
