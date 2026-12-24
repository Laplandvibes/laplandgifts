// Yksi jakokortti tuotetta, brändiä ja putiikkia kohti, sama kaikille 12 kielelle (Hero 24.12.2026).
// Tuote: tuotekuva ja merkin nimi. Brändi: enintään kolme tuotetta ja nimi. Putiikki: ryhmän valokuva ja nimi.
// Piirto ja säännöt tulevat lv-opsin yhteisestä pohjasta (scripts/og/card.mjs).
//   node tuotekortit.mjs <lv-ops> <sivusto> [osa/osia]
import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL } from 'node:url'; import { createRequire } from 'node:module';
const [OPS, REPO, OSA = '0/1'] = process.argv.slice(2).map((x, i) => (i < 2 ? path.resolve(x) : x));
const tuo = (p) => import(pathToFileURL(p).href);
const { renderOne, pakkaa, rikkeet } = await tuo(path.join(OPS, 'scripts/og/card.mjs'));
const { SITES, ROOT } = await tuo(path.join(OPS, 'scripts/og/config.mjs'));
const { rinnan } = await tuo(path.join(OPS, 'scripts/og/rinnan.mjs'));
const { PRODUCTS } = await tuo(path.join(REPO, 'src/data/products.ts'));
const { BRANDS } = await tuo(path.join(REPO, 'src/data/brands.ts'));
const { BOUTIQUES } = await tuo(path.join(REPO, 'src/data/boutiques.ts'));
const { CATEGORIES } = await tuo(path.join(REPO, 'src/data/categories.ts'));
const rq = createRequire(`${ROOT}/package.json`); const sharp = rq('sharp'); const { chromium } = rq('playwright');
const site = SITES.find((s) => s.dir === 'laplandgifts');
const kuva = (n) => path.join(REPO, 'public/images', `${n}.webp`);
const W = 2288, H = 804;
const uri = (b) => `data:image/jpeg;base64,${b.toString('base64')}`;
/** Tasainen vaalea tausta (esim. Haltin harmaa) jatkuu koko kortin levyisenä, ettei tuote jää laatikkoon. */
async function pohjavari(n) {
  const { data, info } = await sharp(kuva(n)).flatten({ background: '#fff' }).raw().toBuffer({ resolveWithObject: true });
  const p = (x, y) => [0, 1, 2].map((i) => data[(y * info.width + x) * info.channels + i]);
  const c = [p(3, 3), p(info.width - 4, 3), p(3, info.height - 4), p(info.width - 4, info.height - 4)];
  const tasainen = [0, 1, 2].every((i) => Math.max(...c.map((v) => v[i])) - Math.min(...c.map((v) => v[i])) < 14);
  return tasainen && Math.min(...c.flat()) < 250 ? { r: Math.round((c[0][0] + c[1][0]) / 2), g: Math.round((c[0][1] + c[1][1]) / 2), b: Math.round((c[0][2] + c[1][2]) / 2) } : '#fff';
}
async function irrota(n, w, h) {
  const valk = await sharp(kuva(n)).flatten({ background: '#fff' }).png().toBuffer();
  const raj = await sharp(valk).trim({ background: '#fff', threshold: 12 }).png().toBuffer().catch(() => valk);
  return sharp(raj).resize({ width: w, height: h, fit: 'inside', withoutEnlargement: false, kernel: 'lanczos3' }).png().toBuffer({ resolveWithObject: true });
}
async function asetelma(nimet) {
  const s = Math.floor((W - 240) / nimet.length), pohja = nimet.length === 1 ? await pohjavari(nimet[0]) : '#fff';
  const osat = await Promise.all(nimet.map(async (n, i) => { const { data, info } = await irrota(n, s - 80, H - 90); return { input: data, left: 120 + i * s + Math.round((s - info.width) / 2), top: Math.round((H - info.height) / 2) }; }));
  return sharp({ create: { width: W, height: H, channels: 3, background: pohja } }).composite(osat).jpeg({ quality: 92 }).toBuffer();
}
const tyot = [];
for (const p of PRODUCTS) tyot.push({ nimi: `product-${p.slug}`, rivi: p.brand, tee: () => asetelma([p.image]) });
for (const b of BRANDS) {
  const omat = PRODUCTS.filter((p) => p.brand === b.name && !p.outOfStockSince), kaikki = omat.length ? omat : PRODUCTS.filter((p) => p.brand === b.name);
  if (!kaikki.length) { console.log(`ei tuotteita: ${b.id}`); continue; }
  const e = [...new Set(kaikki.map((p) => p.image))]; tyot.push({ nimi: `brand-${b.id}`, rivi: b.name, tee: () => asetelma(e.length >= 3 ? [e[0], e[Math.floor(e.length / 2)], e.at(-1)] : e) });
}
for (const b of BOUTIQUES) {
  const c = CATEGORIES.find((x) => x.id === b.giftsCategory);
  if (!c) { console.log(`ei ryhmää: ${b.slug}`); continue; }
  const kuvanimi = b.slug === 'siida-shop' ? 'hero-shop' : c.image;
  tyot.push({ nimi: `boutique-${b.slug}`, rivi: b.name, tee: () => sharp(kuva(kuvanimi)).resize(W, H, { fit: 'cover', position: 'centre' }).jpeg({ quality: 92 }).toBuffer() });
}
const [n, m] = OSA.split('/').map(Number); const vain = process.env.VAIN ? new Set(process.env.VAIN.split(',')) : null;
const omat = tyot.filter((t) => !vain || vain.has(t.nimi)).filter((_, i) => i % m === n);
const ulos = path.join(REPO, 'ulos-kortit'); fs.mkdirSync(ulos, { recursive: true });
const browser = await chromium.launch(); const viat = []; let tavut = 0;
await rinnan(omat, async (t) => {
  try {
    const { m: mitat, png } = await renderOne(browser, { ...site, tagline: t.rivi, kieli: 'en' }, uri(await t.tee()));
    const out = await pakkaa(png); const e = rikkeet(mitat, out.length); tavut += out.length;
    fs.writeFileSync(path.join(ulos, `${t.nimi}.jpg`), out); if (e.length) viat.push(`${t.nimi}: ${e.join('; ')}`);
  } catch (x) { viat.push(`${t.nimi}: ${x.message.slice(0, 160)}`); }
});
await browser.close();
console.log(`${omat.length}/${tyot.length} korttia, ${(tavut / 1048576).toFixed(1)} Mt, vikoja ${viat.length}`); viat.forEach((v) => console.log('  ' + v));
if (viat.length) process.exit(1);
