// Kiinteäsivuisen oppaan teko: yksi aihe sivulla (päivä, luku, resepti). Kansi, sisällys, luvut ja viimeinen sivu tulevat pohja.mjs:stä.
// Käyttö: katso laplandchristmas scripts/build-recipe-book.mjs ja laplandgifts scripts/build-guide-pdfs.mjs.
//   LV_PLAYWRIGHT  …/node_modules/playwright      LV_CHROMIUM  headless shell      LV_SHARP  …/node_modules/sharp (jos sivustolla ei ole omaa)
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
import { esc, logo, kansi, sisallys, takakansi, ylarivi, alarivi, viittaus, vinkit, fonttiCss, opasCss, POHJA } from './pohja.mjs';

const require = createRequire(import.meta.url);
const lataa = (nimi, muuttuja) => { try { return require(process.env[muuttuja] || nimi); } catch (e) { throw new Error(`${nimi} puuttuu. Anna kansio muuttujassa ${muuttuja}. (${e.message.split('\n')[0]})`); } };
const NB = '\u00A0';

/** Luku ja yksikkö pysyvät samalla rivillä. */
export const nb = (s) => String(s)
  .replace(/(\d|½|¼|¾) (€|km|kg|min|h|cm|mm|m|g|l|dl|tl|rkl|tsp|tbsp|litre|°C|%|km\/h|m\/s|km²)(?![\p{L}\d])/gu, `$1${NB}$2`)
  .replace(/(?<![\w"=/-])([\d½¼,.]*[\d½¼]–\d[\d½¼,.]*(?:\u00A0[^\s<,.)]+)?)/g, '<span class="num">$1</span>') // 4–5 kg ei katkea riviltä
  .replace(/(\d) (\d{3})(?!\d)/g, `$1${NB}$2`)
  .replace(/(^|[\s(])(klo|kello|s\.|p\.|Day|page|sivulla|sivun) (\d)/g, `$1$2${NB}$3`);

// ── Osat ───────────────────────────────────────────────────────────────────
export const osa = (otsikko, sisalto) => `<div class="part">${otsikko ? `<h3>${nb(otsikko)}</h3>` : ''}${/^\s*</.test(sisalto) ? sisalto : `<p>${nb(sisalto)}</p>`}</div>`;
export const p = (...t) => t.map((x) => `<p>${nb(x)}</p>`).join('');
export const lista = (rivit, luokka = 'dots') => `<ul class="${luokka}">${rivit.map((r) => `<li>${nb(r)}</li>`).join('')}</ul>`;
export const vaiheet = (rivit) => `<ol class="vaiheet">${rivit.map((r) => (Array.isArray(r) ? `<li><b class="n">${nb(r[0])}</b>${nb(r[1])}</li>` : `<li>${nb(r)}</li>`)).join('')}</ol>`;
/** kortit([{ nimi, tieto, teksti, lista }], 'kolme') */
export const kortit = (k, luokka = '') => `<div class="cards ${luokka}">${k.map((c) => `<div class="card">${c.ylla ? `<div class="m0">${nb(c.ylla)}</div>` : ''}<div class="c"><span>${nb(c.nimi)}</span>${c.tieto ? `<span class="m">${nb(c.tieto)}</span>` : ''}</div>${c.teksti ? `<p>${nb(c.teksti)}</p>` : ''}${c.lista ? lista(c.lista, c.ruudut ? 'ruudut' : 'dots') : ''}</div>`).join('')}</div>`;
/** taulukko({ otsikot, leveydet, rivit, oikealle: [1,2], summa: true }) */
export const taulukko = ({ otsikot, leveydet, rivit, oikealle = [], summa = false }) => `<table>${leveydet ? `<colgroup>${leveydet.map((w) => `<col style="width:${w}">`).join('')}</colgroup>` : ''}<thead><tr>${otsikot.map((o, i) => `<th${oikealle.includes(i) ? ' class="r"' : ''}>${nb(o)}</th>`).join('')}</tr></thead><tbody>${rivit.map((r, n) => `<tr${summa && n === rivit.length - 1 ? ' class="summa"' : ''}>${r.map((s, i) => `<td class="${i === 0 ? 'k' : ''}${oikealle.includes(i) ? ' r num' : ''}">${nb(s)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
export const tieto = (rivit) => `<dl class="kv">${rivit.map(([a, b]) => `<dt>${nb(a)}</dt><dd>${nb(b)}</dd>`).join('')}</dl>`;
export const vinkki = (otsikko, teksti) => (Array.isArray(teksti) ? vinkit(otsikko, teksti.map(nb)) : `<div class="part"><div class="tipbox"><h3>${esc(otsikko)}</h3><p>${nb(teksti)}</p></div></div>`);
export const linkki = (osoite, teksti) => `<a class="l" href="${esc(osoite)}">${esc(teksti)}</a>`;
export const lisaa = (teksti, osoite, nakyva) => `<div class="part"><div class="more">${esc(teksti)} <a href="${esc(osoite)}">${esc(nakyva)}</a></div></div>`;
export const sivulle = (id) => `<a class="l" href="#${esc(id)}"><span data-pageref="${esc(id)}">0</span></a>`;
/** Paikka kuvalle, joka tehdään rakennuksen aikana: kuvarivi('a', 'b') sivun keskelle tai loppuun. */
export const kuvarivi = (...avaimet) => `<div class="kuvarivi">{{PARI:${avaimet.join('|')}}}</div>`;

const YLEISET = {
  fi: { sisallys: 'Sisällys', taka: 'Linkit ja kuvien tekijät', rajattu: 'rajattu', lueLisaa: (d) => `Lue lisää sivustolta ${d}`, tekijat: 'Kuvien tekijät sivuittain', oma: 'LaplandVibes, oma kuva',
    sovellus: { otsikko: 'Koko Lappi puhelimessasi', teksti: 'Sää, taksit, hätänumerot ja paikat lähelläsi. Ilmainen käyttää.' },
    paiva: (d) => `${d.getDate()}.${d.getMonth() + 1}.${d.getFullYear()}`, tarkistettu: (p) => `Tarkistettu ${p}`,
    julkaisija: (v) => ['Julkaisija LaPeso Oy (Y-tunnus 3309136-7), Suomi, info@laplandvibes.com. Uusin versio on aina ladattavissa sivustolta.', `© ${v} LaPeso Oy. Valokuvien tekijänoikeudet kuuluvat kuvaajille, ja kuvia käytetään yllä mainituin lisenssein.`] },
  en: { sisallys: 'Contents', taka: 'Links and photo credits', rajattu: 'cropped', lueLisaa: (d) => `Read more on ${d}`, tekijat: 'Photo credits by page', oma: 'LaplandVibes, own photo',
    sovellus: { otsikko: 'All of Lapland on your phone', teksti: 'Weather, taxis, emergency numbers and places nearby. Free to use.' },
    paiva: (d) => `${d.getDate()} ${['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][d.getMonth()]} ${d.getFullYear()}`, tarkistettu: (p) => `Checked on ${p}`,
    julkaisija: (v) => ['Published by LaPeso Oy (business ID 3309136-7), Finland, info@laplandvibes.com. The latest version is always on the site.', `© ${v} LaPeso Oy. Photographs remain the copyright of their photographers and are used under the licences listed above.`] },
};
export const yleiset = (lang) => YLEISET[lang];

let selain;
export const sulje = async () => { await selain?.close(); selain = null; };

/** Tekee yhden oppaan. Lyhyessä esitteessä kansi, sisallys ja taka voivat puuttua: kuvien tekijät ja julkaisija tulevat silloin viimeisen arkin loppuun.
    Arkin `ylaLogo: 'teksti'` vaihtaa ylärivin isoon logoon ja tekstiin. Palauttaa { sivuja, mt }. Heittää virheen, jos sisältö ei mahdu, kuva tai tekijä puuttuu tai sivumäärä ei täsmää. */
export async function teeOpas(o) {
  const sharp = lataa('sharp', 'LV_SHARP');
  const { chromium } = lataa('playwright', 'LV_PLAYWRIGHT');
  const y = { ...YLEISET[o.lang], ...(o.sanat || {}) };
  const paiva = y.paiva(o.paiva);
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'lv-opas-'));
  const valmiit = {};
  const kuvaKoko = async (avain, leveys, nimi) => {
    const k = o.kuvat[avain]; if (!k) throw new Error(`Kuvaa ei ole luettelossa: ${avain}`);
    if (!fs.existsSync(k.tiedosto)) throw new Error(`Kuvatiedosto puuttuu: ${k.tiedosto}`);
    if (!k.oma && !k.tekija) throw new Error(`Kuvan tekijä puuttuu: ${avain}`);
    const ulos = path.join(tmp, `${avain}-${nimi}.jpg`);
    const i = await sharp(k.tiedosto).resize({ width: leveys, withoutEnlargement: true }).flatten({ background: '#ffffff' }).jpeg({ quality: 80, mozjpeg: true }).toFile(ulos);
    return { src: pathToFileURL(ulos).href, width: i.width, height: i.height };
  };
  const pariAvaimet = (s) => [...s.matchAll(/\{\{PARI:([^}]+)\}\}/g)].flatMap((m) => m[1].split('|'));
  const tarvitaan = new Set([o.kansi?.kuva, o.taka?.kuva, ...o.arkit.flatMap((a) => [a.kuva, ...(a.kuvat || []), ...pariAvaimet((a.osat || []).join(''))]), ...pariAvaimet(o.sisallys?.alle || '')].filter(Boolean));
  for (const a of tarvitaan) valmiit[a] = await kuvaKoko(a, 1100, 'koe');

  const img = (a, lisa = '') => `<img src="${valmiit[a].src}" width="${valmiit[a].width}" height="${valmiit[a].height}" alt="${esc(o.kuvat[a].alt || '')}" data-credit="${esc(a)}" data-rajaa="${/SA/.test(o.kuvat[a].lisenssi || '') || o.kuvat[a].eiRajata ? 0 : 1}"${lisa}>`;
  const kuvio = (a, teksti, tyyli = '') => `<figure${tyyli ? ` style="${tyyli}"` : ''}>${img(a)}${teksti ? `<figcaption>${nb(teksti)}</figcaption>` : ''}</figure>`;
  // Kuvat samalla korkeudella vierekkäin, kumpikin kokonaisena.
  const pari = (avaimet, tekstit = []) => `<div class="pari">${avaimet.map((a, i) => kuvio(a, tekstit[i], `flex:${(valmiit[a].width / valmiit[a].height).toFixed(4)} 1 0`)).join('')}</div>`;
  const parit = (s) => s.replace(/\{\{PARI:([^}]+)\}\}/g, (_, m) => pari(m.split('|')));

  const logoPng = path.join(tmp, 'logo.png');
  await sharp(path.join(POHJA, 'logot', `${o.logo}.svg`), { density: 300 }).resize({ width: 760 }).png({ palette: true, quality: 95 }).toFile(logoPng);
  const yla = { logoSrc: pathToFileURL(logoPng).href, sivusto: o.sivusto };

  const arkki = (a) => {
    const n = a.rinnalla || 0;
    const osat = (a.osat || []).map(parit);
    const johdanto = (Array.isArray(a.johdanto) ? a.johdanto : [a.johdanto]).filter(Boolean).map((t) => `<p class="sh-intro">${nb(t)}</p>`).join('');
    return `<section class="page" id="${esc(a.id)}">${a.ylaLogo ? `<div class="iso-yla">${logo('laplandvibes-iso-vaalealle', a.id)}<span>${nb(a.ylaLogo)}</span></div>` : ylarivi(yla, a.luku)}<div class="inner"><article class="ark"${a.pakko ? ` data-pakko="${a.pakko}"` : ''}${a.levein ? ` data-levein="${a.levein}"` : ''}${a.leipa ? ` style="--leipa:${a.leipa}pt;font-size:${a.leipa}pt"` : ''}>
      <div class="sh-head"><h2 class="sh-title">${nb(a.otsikko)}</h2>${a.meta ? `<span class="sh-meta">${nb(a.meta)}</span>` : ''}</div>${a.ala ? `<div class="ala"><span>${nb(a.ala)}</span>${a.alaTieto ? `<span class="t">${nb(a.alaTieto)}</span>` : ''}</div>` : ''}
      ${a.kuvat ? pari(a.kuvat, a.kuvatekstit) : ''}
      <div class="lede">${a.kuva ? kuvio(a.kuva, a.kuvateksti) : ''}<div class="side">${johdanto}${osat.slice(0, n).join('')}</div></div>
      ${osat.slice(n).join('')}${!o.taka && a === o.arkit.at(-1) ? '{{LOPPU}}' : ''}</article></div>${alarivi()}</section>`;
  };

  if (o.kansi) valmiit[o.kansi.kuva] = await kuvaKoko(o.kansi.kuva, 1760, 'kansi');
  const kansiHtml = !o.kansi ? '' : kansi({ otsikko: o.kansi.otsikko, johdanto: o.kansi.johdanto, painos: o.painos, tarkistettu: y.tarkistettu(paiva), kuva: { ...valmiit[o.kansi.kuva], avain: o.kansi.kuva } });
  const rivi = (r) => ({ nimi: r.nimi, avain: r.id, linkki: r.id });
  const palstat = !o.sisallys ? [] : (o.sisallys.palstat || [[{ nimi: o.sisallys.ryhma, id: o.arkit[0].id, rivit: o.arkit.map((a) => ({ nimi: a.otsikko, id: a.id })) }]])
    .map((ps) => ps.map((g) => ({ ...rivi(g), rivit: (g.rivit || []).map(rivi) })));
  const toc = !o.sisallys ? '' : sisallys(yla, { otsikko: o.sisallys.otsikko || y.sisallys, palstat, alle: parit(o.sisallys.alle || '') }).replace('<section class="page"', '<section class="page" id="sisallys"').replace('<div class="toc">', `${o.sisallys.johdanto ? `<p class="sh-intro" style="margin:-1mm 0 5mm">${nb(o.sisallys.johdanto)}</p>` : ''}<div class="toc">`);
  const tekijat = [...tarvitaan].map((a) => {
    const k = o.kuvat[a];
    if (k.oma) return `<div class="c" data-img="${esc(a)}"><span class="pg"></span><span>${esc(k.tekija || y.oma)}<span class="raj"></span></span></div>`;
    const lis = k.lisenssi ? `, ${k.lisenssiUrl ? `<a href="${esc(k.lisenssiUrl)}">${esc(k.lisenssi)}</a>` : esc(k.lisenssi)}` : '';
    return `<div class="c" data-img="${esc(a)}"><span class="pg"></span><span>${k.nimi ? `${esc(k.nimi)}, ` : ''}${esc(k.tekija)}${lis}${k.url ? `, <a href="${esc(k.url)}">${esc(k.lahde || new URL(k.url).hostname.replace(/^www\./, ''))}</a>` : ''}<span class="raj">${k.rajattu ? `, ${esc(y.rajattu)}` : ''}</span></span></div>`;
  }).join('');
  const taka = !o.taka ? '' : takakansi({ sovellus: y.sovellus, linkitOtsikko: o.taka.otsikko || y.lueLisaa(o.domain), linkit: o.taka.linkit, tekijatOtsikko: y.tekijat, tekijat, julkaisija: [...(o.taka.huomautus ? [o.taka.huomautus] : []), ...y.julkaisija(o.paiva.getFullYear())] });

  const takaKuva = o.taka?.kuva ? taka.replace(/<\/section>\s*$/, `${img(o.taka.kuva).replace('<img ', '<img class="tk-photo" ')}</section>`) : taka;
  const html = `<!doctype html><html lang="${o.lang}"><head><meta charset="utf-8"><title>${esc(o.nimi)}</title>
<style>${fonttiCss()}\n${opasCss()}\n${fs.readFileSync(path.join(POHJA, 'koonti.css'), 'utf8')}\n:root{--leipa:${o.leipa || 10.5}pt}\n${o.css || ''}</style></head>
<body><main id="book">${kansiHtml}${toc}${o.arkit.map(arkki).join('').replace('{{LOPPU}}', () => `<div class="loppu"><div class="credits">${tekijat}</div><div class="imprint">${y.julkaisija(o.paiva.getFullYear()).map((l) => `<p>${l}</p>`).join('')}</div></div>`)}${takaKuva}</main>
<script>window.__OPAS__=${JSON.stringify({ alarivi: o.alarivi || `${o.domain}. ${y.tarkistettu(paiva)}.`, rajattu: y.rajattu, vali: o.vali }).replace(/</g, '\\u003c')}</script></body></html>`;
  // Kieliasu ennen taittoa: ei kaksoispistettä virkkeessä, puolipistettä, ajatusviivaa eikä välipistettä.
  const teksti = html.replace(/<style>[\s\S]*?<\/style>|<script>[\s\S]*?<\/script>|<svg[\s\S]*?<\/svg>|<title>[\s\S]*?<\/title>/g, ' ').replace(/<div class="credits">[\s\S]*?<div class="imprint">/, ' ').replace(/<\/(p|li|td|th|div|h\d|dt|dd|span|a)>/g, '\n').replace(/<[^>]+>/g, '').replace(/&(quot|lt|gt|amp|#39);/g, '');
  const huono = teksti.split('\n').map((r) => r.trim()).filter((r) => /[;·—]|\s–\s|\S:(\s|$)/.test(r));
  if (huono.length) throw new Error(`Kieliasu:\n   ${huono.join('\n   ')}`);

  if (process.env.LV_VAIN_TEKSTI) { fs.rmSync(tmp, { recursive: true, force: true }); console.log(`  teksti kunnossa: ${o.nimi}`); return null; } // tarkistus ilman selainta
  const tiedosto = path.join(tmp, 'opas.html'); fs.writeFileSync(tiedosto, html);
  selain ??= await chromium.launch(process.env.LV_CHROMIUM ? { executablePath: process.env.LV_CHROMIUM } : {});
  const s = await selain.newPage({ viewport: { width: 1000, height: 1200 } });
  try {
    const virheet = []; s.on('pageerror', (e) => virheet.push(String(e)));
    await s.goto(pathToFileURL(tiedosto).href);
    await s.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.images].map((i) => i.decode().catch(() => {}))); });
    if (!(await s.evaluate(() => ['450', '700', '780'].every((w) => [...document.fonts].some((f) => f.status === 'loaded' && f.weight === w))))) throw new Error('Fontit eivät latautuneet');
    const rikki = await s.evaluate(() => [...document.images].filter((i) => !i.naturalWidth).map((i) => i.src)); if (rikki.length) throw new Error(`Kuva ei latautunut: ${rikki.join(', ')}`);
    await s.addScriptTag({ content: fs.readFileSync(path.join(POHJA, 'koonti-sivut.js'), 'utf8') });
    if (virheet.length) throw new Error(`Sivutus kaatui: ${virheet.join(' | ')}`);
    const r = await s.evaluate(() => window.__RAPORTTI__);
    for (const x of r.sivut) console.log(`  s. ${String(x.n).padStart(2)}  ${String(x.taytto).padStart(3)} %  kuva ${x.kuva || '-'}  väli ${x.vali || '-'}`);
    if (r.poistettu) console.log(`  kuvarivi ei mahtunut, pois sivulta ${r.poistettu.join(', ')}`);
    const kuvat = {};
    for (const [a, w] of Object.entries(r.kuvat)) kuvat[a] = (await kuvaKoko(a, Math.round((w / 96) * 210), 'valmis')).src;
    await s.evaluate(async (k) => { for (const i of document.querySelectorAll('#book img[data-credit]')) i.src = k[i.dataset.credit]; await Promise.all([...document.images].map((i) => i.decode().catch(() => {}))); }, kuvat);
    if (o.sivuja && r.sivuja !== o.sivuja) r.viat.push(`sivuja ${r.sivuja}, luvattu ${o.sivuja}`);
    for (const x of r.sivut) if (x.taytto < 80 && x.n !== r.sivuja) r.viat.push(`s. ${x.n} vajaa ${x.taytto} %`);
    if (r.viat.length) { console.error(`  ✗ ${r.viat.join('\n  ✗ ')}`); if (!o.pakota) throw new Error(`${o.nimi} ei ole kunnossa`); }
    fs.mkdirSync(path.dirname(o.ulos), { recursive: true });
    await s.pdf({ path: o.ulos, width: '210mm', height: '297mm', printBackground: true, preferCSSPageSize: true, tagged: true, outline: true, margin: { top: '0', right: '0', bottom: '0', left: '0' } });
    const mt = fs.statSync(o.ulos).size / 1048576;
    console.log(`  ✓ ${o.ulos}  ${r.sivuja} sivua  ${mt.toFixed(2)} Mt`);
    return { sivuja: r.sivuja, mt };
  } finally { await s.close(); fs.rmSync(tmp, { recursive: true, force: true }); }
}
