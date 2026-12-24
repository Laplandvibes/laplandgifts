// GitHub Actions / paikallinen kuvaus- ja mittausskripti laplandgifts.com ennen- ja nyt-kuville (390, 1280, 2560 px)
import fs from 'node:fs';
import path from 'node:path';
import { chromium as KONE } from 'playwright-core';
const chromium = { launch: (o = {}) => KONE.launch({ channel: 'chrome', ...o }) };

const [baseUrl, outDir, mode = 'all'] = process.argv.slice(2);
if (!baseUrl || !outDir) {
  console.error('Usage: node kuvaa.mjs <baseUrl> <outDir> [all|locales]');
  process.exit(2);
}

const CONCURRENCY = Number(process.env.RINNAN || 4);
const SEURANTA = /googletagmanager|google-analytics|doubleclick|facebook\.(?:com|net)|hotjar|clarity\.ms|plausible|posthog|umami/i;

const SIVUPOHJAT = [
  ['etusivu', '/fi/'],
  ['kategoria', '/fi/design/'],
  ['elamykset', '/fi/experiences/'],
  ['teema', '/fi/theme/moomin/'],
  ['teema-arktinen', '/fi/theme/arctic/'],
  ['teema-sauna', '/fi/theme/sauna/'],
  ['teema-joulu', '/fi/theme/christmas/'],
  ['tuote', '/fi/product/iittala-aalto-vase-160/'],
  ['brandit', '/fi/brands/'],
  ['brandi', '/fi/brand/marttiini/'],
  ['luxus', '/fi/luxury/'],
  ['lahjaoppaat', '/fi/gift-guides/'],
  ['toimitus', '/fi/shipping/'],
  ['erikoisuudet', '/de/finnish-specialties/'],
  ['muumimukit', '/fi/harvinaiset-muumimukit/'],
  ['pakuri', '/fi/pakuri/'],
  ['putiikit', '/fi/boutiques/'],
  ['paikkakunta', '/fi/boutiques/rovaniemi/'],
  ['putiikki', '/fi/boutique/lauri-handicrafts/'],
  ['tietosuoja', '/fi/privacy/'],
  ['peruutus', '/fi/unsubscribe/'],
  ['404', '/fi/ei-ole-tallaista/'],
];

const KIELET_KUVAT = [
  ['etusivu-en', '/'],
  ['etusivu-de', '/de/'],
  ['etusivu-ja', '/ja/'],
  ['kategoria-en', '/design/'],
  ['kategoria-de', '/de/design/'],
  ['kategoria-ja', '/ja/design/'],
  ['tuote-en', '/product/iittala-aalto-vase-160/'],
  ['tuote-de', '/de/product/iittala-aalto-vase-160/'],
  ['tuote-ja', '/ja/product/iittala-aalto-vase-160/'],
];

const KAIKKI_12 = [
  ['en', '/'], ['fi', '/fi/'], ['de', '/de/'], ['ja', '/ja/'],
  ['es', '/es/'], ['br', '/br/'], ['cn', '/cn/'], ['kr', '/kr/'],
  ['fr', '/fr/'], ['it', '/it/'], ['nl', '/nl/'], ['sv', '/sv/'],
];

function localeFor(route) {
  if (route.startsWith('/fi')) return 'fi-FI';
  if (route.startsWith('/de')) return 'de-DE';
  if (route.startsWith('/ja')) return 'ja-JP';
  if (route.startsWith('/es')) return 'es-ES';
  if (route.startsWith('/fr')) return 'fr-FR';
  if (route.startsWith('/it')) return 'it-IT';
  if (route.startsWith('/nl')) return 'nl-NL';
  if (route.startsWith('/sv')) return 'sv-SE';
  if (route.startsWith('/br')) return 'pt-BR';
  if (route.startsWith('/cn')) return 'zh-CN';
  if (route.startsWith('/kr')) return 'ko-KR';
  return 'en-US';
}

async function captureJob(browser, base, name, route, W, dir, savePng) {
  const H = W < 600 ? 844 : W === 2560 ? 1270 : 800;
  const ctx = await browser.newContext({
    viewport: { width: W, height: H },
    deviceScaleFactor: W < 600 ? 2 : 1,
    locale: localeFor(route),
  });
  const p = await ctx.newPage();
  const errors = [];
  p.on('pageerror', (e) => errors.push(e.message));
  await p.route('**/*', (r) => (SEURANTA.test(r.request().url()) ? r.abort() : r.continue()));
  const url = base.replace(/\/$/, '') + route;
  await p.goto(url, { waitUntil: 'load', timeout: 45000 }).catch((e) => errors.push(`goto: ${e.message}`));
  await p.evaluate(() => document.fonts.ready).catch(() => {});
  await p.waitForTimeout(700);
  // Sulje evästekortti kuvakaappausta varten (brändiportti kuvaa evästeikkunan erikseen)
  const btn = p.locator('.lvl-kyltti [data-t="vain"], [data-lv-cookie-prompt] button[data-t="vain"], [data-lv-cookie-prompt] button').first();
  if (await btn.count()) await btn.click({ timeout: 1500 }).catch(() => {});
  await p.waitForTimeout(250);
  await p.evaluate(async () => {
    document.querySelectorAll('img').forEach((i) => { if (i.loading === 'lazy') i.loading = 'eager'; });
    for (let y = 0; y < document.body.scrollHeight; y += 600) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 80));
    }
    window.scrollTo(0, 0);
    await Promise.all([...document.images].map((i) => (i.complete && i.naturalWidth ? 0 : new Promise((r) => {
      i.addEventListener('load', r, { once: true });
      i.addEventListener('error', r, { once: true });
      setTimeout(r, 5000);
    }))));
  });
  await p.waitForTimeout(300);
  const pl = p.locator('.lvk-kiinni');
  if (await pl.count()) await pl.first().click({ timeout: 1200 }).catch(() => {});
  await p.waitForTimeout(200);
  await p.addStyleTag({ content: '*{animation:none!important;transition:none!important}.lvl,.lvk,.lvn{display:none!important}.lux-rise{opacity:1!important;transform:none!important}.lux-scene{opacity:0!important}.lux-scene:first-of-type{opacity:1!important}.lux-caption{opacity:0!important}.lux-caption:first-of-type{opacity:1!important}' });
  const metrics = await p.evaluate(() => {
    const overflow = document.documentElement.scrollWidth - document.documentElement.clientWidth;
    const h1 = document.querySelector('h1')?.innerText?.trim().slice(0, 70) || '';
    const brokenImgs = [...document.images]
      .filter((i) => i.complete && i.naturalWidth === 0 && i.getBoundingClientRect().width > 0)
      .map((i) => i.src);
    const leikkaus = [];
    document.querySelectorAll('.lg-kentta select').forEach((x) => {
      const c = document.createElement('canvas').getContext('2d'); const st = getComputedStyle(x);
      c.font = `${st.fontWeight} ${st.fontSize} ${st.fontFamily}`;
      const t = x.options[x.selectedIndex].text;
      if (c.measureText(t).width > x.clientWidth - parseFloat(st.paddingLeft) - parseFloat(st.paddingRight) + 0.5) leikkaus.push(`valikko "${t}"`);
    });
    document.querySelectorAll('.lg-osuma-nimi').forEach((n) => {
      if (!n.offsetParent) return;
      const b = n.getBoundingClientRect(); const g = document.createRange(); g.selectNodeContents(n); const r = g.getBoundingClientRect();
      if (r.right > b.right + 0.5 || r.bottom > b.bottom + 3) leikkaus.push(`nimi "${n.textContent}"`);
    });
    document.querySelectorAll('.asa-taulukko-kehys').forEach((x) => { if (x.scrollWidth > x.clientWidth + 1) leikkaus.push(`taulukko +${x.scrollWidth - x.clientWidth}`); });
    const vali = [...document.querySelectorAll('.asa-valilehdet button')];
    if (new Set(vali.map((x) => Math.round(x.getBoundingClientRect().top))).size > 1) leikkaus.push('valinnat eri riveillä');
    vali.forEach((x) => { if (x.scrollWidth > x.clientWidth + 1 || x.offsetHeight > 64) leikkaus.push(`valinta "${x.innerText}" ${x.offsetHeight}px`); });
    // Sana katkeaa kesken ilman viivaa tai tavuvihjettä ("Glasflasch|e").
    const kiinaJapani = /^(ja|zh|ko)/.test(document.documentElement.lang);
    if (!kiinaJapani) document.querySelectorAll('main h1, main h2, main h3, main button, main a, .lv-nimi').forEach((el) => {
      if (!el.offsetParent || el.closest('.lvl')) return;
      const kulku = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); let n;
      while ((n = kulku.nextNode())) for (const m of n.data.matchAll(/[\p{L}]{4,}/gu)) {
        const g = document.createRange(); g.setStart(n, m.index); g.setEnd(n, m.index + m[0].length);
        const rivit = new Set([...g.getClientRects()].filter((r) => r.width > 0.5).map((r) => Math.round(r.top / 6)));
        if (rivit.size > 1 && m[0].length < 10) leikkaus.push(`katkennut "${m[0]}"`);
        else if (rivit.size > 1) { const v = document.createRange(); v.setStart(n, m.index + m[0].length - 1); v.setEnd(n, m.index + m[0].length); const w = document.createRange(); w.setStart(n, m.index + m[0].length - 4); w.setEnd(n, m.index + m[0].length - 3); if (Math.abs(v.getBoundingClientRect().top - w.getBoundingClientRect().top) > 6) leikkaus.push(`viimeiset kirjaimet omalla rivillään "${m[0]}"`); }
      }
    });
    // Otsikon viivan ja seuraavan osan väli vähintään 16 px.
    document.querySelectorAll('main h2').forEach((h) => {
      const viiva = getComputedStyle(h, '::after'); if (viiva.content === 'none' || viiva.content === 'normal' || !h.offsetParent) return;
      const lohko = h.closest('.ev-ots') || h; const s = lohko.nextElementSibling; if (!s || !s.offsetParent) return;
      const vali = s.getBoundingClientRect().top - lohko.getBoundingClientRect().bottom, alle = h.getBoundingClientRect().bottom <= s.getBoundingClientRect().top + 1;
      if (alle && vali < 15.5) leikkaus.push(`otsikkoväli ${Math.round(vali)}px "${h.innerText.slice(0, 30)}"`);
    });
    if (location.pathname.match(/^\/((de|ja|es|br|cn|kr|fr|it|nl|sv)\/)?$/) && !location.pathname.startsWith('/fi')) {
      const vainSuomi = /Nur Finnland|Finland only|Endast Finland|Finlande uniquement|Solo Finlandia|Alleen Finland|Somente Finlândia|フィンランドのみ|핀란드만|仅芬兰/;
      document.querySelectorAll('#products li, #products a, #products article').forEach((x) => { if (vainSuomi.test(x.innerText)) leikkaus.push('vain Suomeen lähtevä tuote etusivulla'); });
    }
    return { overflow, h1, brokenImgs, leikkaus, height: document.body.scrollHeight };
  });
  if (savePng) {
    await p.screenshot({ path: path.join(dir, `${name}-${W}.jpg`), fullPage: true, type: 'jpeg', quality: 90 });
  }
  await ctx.close();
  const issues = [];
  if (metrics.overflow > 1) issues.push(`${name} ${W}px: overflow ${metrics.overflow}px`);
  if (metrics.brokenImgs.length) issues.push(`${name} ${W}px: broken imgs ${metrics.brokenImgs.join(', ')}`);
  if (metrics.leikkaus.length) issues.push(`${name} ${W}px: leikkautuu ${metrics.leikkaus.join(', ')}`);
  if (errors.length) issues.push(`${name} ${W}px: errors ${errors.join(' | ')}`);
  console.log(`  ok  ${name.padEnd(20)} ${String(W).padStart(4)}px h=${metrics.height} ov=${metrics.overflow} h1="${metrics.h1}"`);
  return issues;
}

fs.mkdirSync(outDir, { recursive: true });
const jobs = [];
if (mode === 'all') {
  for (const [name, route] of SIVUPOHJAT) {
    for (const W of (process.env.LEVEYDET || '390,1280,2560').split(',').map(Number)) jobs.push({ name, route, W, savePng: true });
  }
} else if (mode === 'locales') {
  for (const [name, route] of KIELET_KUVAT) {
    for (const W of [390, 1280]) jobs.push({ name, route, W, savePng: true });
  }
} else if (mode === 'sweep') {
  for (const [code, route] of KAIKKI_12) {
    for (const W of [360, 390, 1280]) { jobs.push({ name: `design-${code}`, route: `${route}design/`, W, savePng: false }); jobs.push({ name: `vaatteet-${code}`, route: `${route}clothing/`, W, savePng: false }); jobs.push({ name: `tuote-${code}`, route: `${route}product/muurla-moomin-glass-bottle/`, W, savePng: false }); }
    for (const W of [360, 390]) jobs.push({ name: `putiikit-${code}`, route: `${route}boutiques/`, W, savePng: code !== 'fi' && W === 390 });
  }
  for (const W of [360, 390, 768]) { jobs.push({ name: 'toimitus-en', route: '/shipping/', W, savePng: W === 390 }); jobs.push({ name: 'toimitus-fi', route: '/fi/shipping/', W, savePng: false }); }
  for (const [code, route] of KAIKKI_12) {
    for (const W of [360, 390, 768, 1280, 2560]) jobs.push({ name: `sweep-${code}`, route, W, savePng: false });
  }
}

const browser = await chromium.launch();
const allIssues = [];
try {
  let idx = 0;
  const workers = Array.from({ length: Math.min(CONCURRENCY, jobs.length) }, async () => {
    while (idx < jobs.length) {
      const job = jobs[idx++];
      const iss = await captureJob(browser, baseUrl, job.name, job.route, job.W, outDir, job.savePng);
      allIssues.push(...iss);
    }
  });
  await Promise.all(workers);
} finally {
  await browser.close();
}

console.log(`\nValmis (${mode}): ${jobs.length} ajoa, ${allIssues.length} havaintoa.`);
for (const i of allIssues) console.log(`  ! ${i}`);
fs.writeFileSync(path.join(outDir, `_raportti-${mode}${process.env.LEVEYDET ? '-' + process.env.LEVEYDET.replace(',', '-') : ''}.json`), JSON.stringify({ baseUrl, mode, jobs: jobs.length, issues: allIssues }, null, 2));
