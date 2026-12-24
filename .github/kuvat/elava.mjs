// Elävän tuotantosivuston tarkistus: 390/1280/2560 px, fi/en/de/ja, 5 sivupohjaa.
import fs from 'node:fs';
import path from 'node:path';
import { chromium as KONE } from 'playwright-core';
const chromium = { launch: (o = {}) => KONE.launch({ channel: 'chrome', ...o }) };
const [baseUrl, outDir, wArg] = process.argv.slice(2);
const W = Number(wArg);
const H = W < 600 ? 844 : W === 2560 ? 1270 : 900;
const SEURANTA = /googletagmanager|google-analytics|doubleclick|facebook\.(?:com|net)|hotjar|clarity\.ms|plausible|posthog|umami/i;
const KIELET = [['fi','/fi','fi-FI'],['en','','en-US'],['de','/de','de-DE'],['ja','/ja','ja-JP']];
const SIVUT = [['etusivu','/'],['kategoria','/design/'],['tuote','/product/arabia-moomin-figurine-moomintroll/'],['putiikki','/boutique/siida-shop/'],['lahjaoppaat','/gift-guides/']];
fs.mkdirSync(outDir, { recursive: true });
const report = []; const issues = [];
const browser = await chromium.launch();
try {
  for (const [lang, prefix, locale] of KIELET) {
    for (const [name, route] of SIVUT) {
      const ctx = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: W < 600 ? 2 : 1, locale });
      const p = await ctx.newPage();
      const errs = [];
      p.on('pageerror', (e) => errs.push(e.message));
      await p.route('**/*', (r) => (SEURANTA.test(r.request().url()) ? r.abort() : r.continue()));
      let status = 0;
      try {
        const resp = await p.goto(`${baseUrl}${prefix}${route}`, { waitUntil: 'load', timeout: 45000 });
        status = resp ? resp.status() : 0;
        await p.evaluate(() => document.fonts.ready).catch(() => {});
        await p.waitForTimeout(700);
        const btn = p.locator('.lvl-kyltti [data-t="vain"], [data-lv-cookie-prompt] button[data-t="vain"], [data-lv-cookie-prompt] button').first();
        if (await btn.count()) await btn.click({ timeout: 1200 }).catch(() => {});
        await p.waitForTimeout(200);
        await p.evaluate(async () => {
          document.querySelectorAll('img').forEach((i) => { if (i.loading === 'lazy') i.loading = 'eager'; });
          for (let y = 0; y < document.body.scrollHeight; y += 700) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 55)); }
          window.scrollTo(0, 0);
          await Promise.all([...document.images].map((i) => (i.complete && i.naturalWidth ? 0 : new Promise((r) => { i.addEventListener('load', r, { once: true }); i.addEventListener('error', r, { once: true }); setTimeout(r, 4000); }))));
        });
        await p.locator('.lvk-kiinni, .lvn-kiinni').first().click({ timeout: 700 }).catch(() => {});
        await p.waitForTimeout(250);
        await p.addStyleTag({ content: '*{animation:none!important;transition:none!important}.lvl,.lvk,.lvn{display:none!important}.lux-rise{opacity:1!important;transform:none!important}.lux-scene{opacity:0!important}.lux-scene:first-of-type{opacity:1!important}.lux-caption{opacity:0!important}.lux-caption:first-of-type{opacity:1!important}' });
        const m = await p.evaluate(() => ({
          overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
          h1: (document.querySelector('h1')?.innerText || '').trim().slice(0, 70),
          broken: [...document.images].filter((i) => i.complete && i.naturalWidth === 0 && i.getBoundingClientRect().width > 0).map((i) => i.src),
          height: document.body.scrollHeight,
        }));
        const file = `elava-${lang}-${name}-${W}.jpg`;
        await p.screenshot({ path: path.join(outDir, file), fullPage: true, type: 'jpeg', quality: 82 });
        const row = { W, lang, name, route: `${prefix}${route}`, status, overflow: m.overflow, h1: m.h1, broken: m.broken.length, height: m.height, errors: errs.length, file };
        report.push(row);
        if (status !== 200) issues.push(`${lang} ${name} ${W}: HTTP ${status}`);
        if (m.overflow > 1) issues.push(`${lang} ${name} ${W}: overflow ${m.overflow}px`);
        if (m.broken.length) issues.push(`${lang} ${name} ${W}: broken ${m.broken.join(',')}`);
        if (errs.length) issues.push(`${lang} ${name} ${W}: errors ${errs.join(' | ')}`);
        console.log(`  ok ${lang} ${name.padEnd(11)} ${W}px HTTP ${status} ov=${m.overflow} h=${m.height} broken=${m.broken.length}`);
      } catch (e) {
        issues.push(`${lang} ${name} ${W}: ${e.message}`);
        console.log(`  ! ${lang} ${name} ${W}: ${e.message}`);
      } finally { await ctx.close(); }
    }
  }
} finally { await browser.close(); }
fs.writeFileSync(path.join(outDir, `_raportti-elava-${W}.json`), JSON.stringify({ baseUrl, width: W, report, issues }, null, 2));
console.log(`\nValmis ${W}: ${report.length} sivua, ${issues.length} havaintoa.`);
for (const i of issues) console.log(`  ! ${i}`);
if (issues.length) process.exit(1);
