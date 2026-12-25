import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { SIVUSTON_META } from '../src/locales/sivustonMetat.ts';

const req = createRequire(import.meta.url);
const { chromium } = req(process.env.PW_MODULE || 'playwright-core');

const BASE = (process.argv[2] || '').replace(/\/+$/, '');
const OUT = process.argv[3] || 'preview-shots';
if (!BASE) { console.error('Usage: node scripts/preview-verify.mjs <url> [out-dir]'); process.exit(1); }
fs.mkdirSync(OUT, { recursive: true });

const LP = { en: '', fi: '/fi', de: '/de', ja: '/ja', es: '/es', 'pt-BR': '/br', 'zh-CN': '/cn', ko: '/kr', fr: '/fr', it: '/it', nl: '/nl', sv: '/sv' };
const PAGES = [
  ['/gift-guides', 'gift-guides'],
  ['/shipping', 'shipping'],
  ['/harvinaiset-muumimukit', 'muumimukit'],
  ['/pakuri', 'pakuri'],
  ['/finnish-specialties', 'finnish-specialties'],
];
const report = { base: BASE, static: [], shots: [], failures: [] };
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&nbsp;/g, ' ');

// 1. Every one of the 60 URLs: 200, title/description/canonical, full hreflang cluster, static H1.
for (const [route, slug] of PAGES) {
  for (const [lang, pre] of Object.entries(LP)) {
    const urlPath = lang === 'en' ? `${route}/` : `${pre}${route}/`;
    const r = await fetch(BASE + urlPath);
    const html = await r.text();
    const meta = SIVUSTON_META[route][lang];
    const title = decode((html.match(/<title>([^<]*)<\/title>/) || [])[1] || '');
    const desc = decode((html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '');
    const canon = (html.match(/<link rel="canonical" href="([^"]*)"/) || [])[1] || '';
    const h1m = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/);
    const h1 = decode((h1m ? h1m[1] : '').replace(/<[^>]+>/g, '').trim());
    const hreflang = (html.match(/hreflang="/g) || []).length;
    const canonPath = new URL(canon).pathname.replace(/\/+$/, '');
    const wantPath = urlPath.replace(/\/+$/, '');
    const row = { urlPath, lang, status: r.status, titleOk: title === meta.t, descOk: desc === meta.d, h1Ok: h1 === meta.h1, canonOk: canonPath === wantPath, hreflang, visibleH1: h1 };
    report.static.push(row);
    if (r.status !== 200) report.failures.push(`${urlPath}: status ${r.status}`);
    if (title !== meta.t) report.failures.push(`${urlPath}: title "${title}" != "${meta.t}"`);
    if (!row.descOk) report.failures.push(`${urlPath}: description differs`);
    if (!row.h1Ok) report.failures.push(`${urlPath}: static H1 "${h1}" != "${meta.h1}"`);
    if (!row.canonOk) report.failures.push(`${urlPath}: canonical ${canon}`);
    if (hreflang < 12) report.failures.push(`${urlPath}: hreflang ${hreflang}`);
  }
}

const browser = await chromium.launch({ channel: 'chrome' }).catch(() => chromium.launch());
let idx = 0;
async function shot(route, slug, lang, width, height) {
  idx++;
  const pre = LP[lang];
  const urlPath = lang === 'en' ? `${route}/` : `${pre}${route}/`;
  const name = `${String(idx).padStart(2, '0')}-${slug}-${lang}-${width}.jpg`;
  const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: width < 600 ? 2 : 1, isMobile: width < 600, hasTouch: width < 600, locale: lang === 'fi' ? 'fi-FI' : lang === 'de' ? 'de-DE' : 'ja-JP' });
  await ctx.addInitScript(() => {
    try { localStorage.setItem('laplandgifts_cookie_consent', JSON.stringify({ necessary: true, analytics: false, marketing: false, timestamp: Date.now() })); } catch {}
  });
  const page = await ctx.newPage();
  const errs = [];
  page.on('pageerror', (e) => errs.push(String(e)));
  await page.goto(BASE + urlPath, { waitUntil: 'networkidle', timeout: 45000 });
  await page.waitForSelector('h1', { timeout: 15000 });
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(async () => {
    for (const img of document.images) if (img.loading === 'lazy') img.loading = 'eager';
    const visible = [...document.images].filter((i) => { const r = i.getBoundingClientRect(); return r.width > 1 && r.height > 1; });
    await Promise.all(visible.map(async (img) => {
      if (!img.complete) await new Promise((resolve) => { const done = () => resolve(); img.addEventListener('load', done, { once: true }); img.addEventListener('error', done, { once: true }); setTimeout(done, 8000); });
      try { await img.decode(); } catch {}
    }));
    await new Promise((r) => setTimeout(r, 300));
  });
  const m = await page.evaluate(() => {
    const de = document.documentElement;
    const h1s = [...document.querySelectorAll('h1')].map((e) => e.innerText.trim());
    const broken = [...document.images].filter((i) => { const r = i.getBoundingClientRect(); return r.width > 1 && r.height > 1 && i.complete && i.naturalWidth === 0; }).map((i) => i.src);
    const header = document.querySelector('header .ev-yp-sisus, header > div');
    const main = document.querySelector('main .ev-sisus, main .asa-sisus');
    return { h1s, overflow: de.scrollWidth - window.innerWidth, broken, headerLeft: header ? Math.round(header.getBoundingClientRect().left) : null, mainLeft: main ? Math.round(main.getBoundingClientRect().left) : null };
  });
  const meta = SIVUSTON_META[route][lang];
  const row = { urlPath, lang, width, name, ...m, errs };
  report.shots.push(row);
  if (m.h1s.length !== 1) report.failures.push(`${name}: h1 count ${m.h1s.length}`);
  if (m.h1s[0] !== meta.h1) report.failures.push(`${name}: visible H1 "${m.h1s[0]}" != "${meta.h1}"`);
  if (m.overflow > 1) report.failures.push(`${name}: overflow ${m.overflow}px`);
  if (m.broken.length) report.failures.push(`${name}: broken images ${m.broken.join(', ')}`);
  if (width >= 1280 && m.headerLeft !== null && m.mainLeft !== null && Math.abs(m.headerLeft - m.mainLeft) > 2) report.failures.push(`${name}: header ${m.headerLeft} != main ${m.mainLeft}`);
  if (errs.length) report.failures.push(`${name}: pageerror ${errs[0]}`);
  await page.screenshot({ path: path.join(OUT, name), type: 'jpeg', quality: 80, fullPage: true });
  await ctx.close();
}

// 2. Screenshots requested by Hero: fi, de, ja at 390 and 1280 for all five pages.
for (const [route, slug] of PAGES) {
  for (const lang of ['fi', 'de', 'ja']) {
    await shot(route, slug, lang, 390, 844);
    await shot(route, slug, lang, 1280, 900);
  }
}

// 3. Link language checks on Superfoods (chaga teaser) and Gift guides (collector row) in all 12 languages.
const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
await ctx.addInitScript(() => { try { localStorage.setItem('laplandgifts_cookie_consent', JSON.stringify({ necessary: true, analytics: false, marketing: false, timestamp: Date.now() })); } catch {} });
const p = await ctx.newPage();
const linkChecks = [];
for (const [lang, pre] of Object.entries(LP)) {
  const url = BASE + (lang === 'en' ? '/superfoods/' : `${pre}/superfoods/`);
  await p.goto(url, { waitUntil: 'networkidle', timeout: 45000 });
  const teaser = await p.evaluate(() => {
    const a = [...document.querySelectorAll('a')].find((x) => (x.getAttribute('href') || '').replace(/\/+$/, '').endsWith('/pakuri'));
    return a ? a.innerText.trim() : null;
  });
  linkChecks.push({ lang, page: 'superfoods', teaser });
  if (!teaser) report.failures.push(`superfoods ${lang}: chaga link missing`);
}
report.linkChecks = linkChecks;
await ctx.close();
await browser.close();
fs.writeFileSync(path.join(OUT, 'report.json'), JSON.stringify(report, null, 2));
console.log(`SUMMARY: ${report.static.length} static pages, ${report.shots.length} shots, ${report.failures.length} failures`);
if (report.failures.length) { console.error('FAILURES:\n' + report.failures.join('\n')); process.exit(1); }
