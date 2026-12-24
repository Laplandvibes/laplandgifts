import fs from 'node:fs';
import path from 'node:path';
import { chromium as KONE } from 'playwright-core';
const chromium = { launch: (o = {}) => KONE.launch({ channel: 'chrome', ...o }) };
const [baseUrl, outDir] = process.argv.slice(2);
const SEURANTA = /googletagmanager|google-analytics|doubleclick|facebook\.(?:com|net)|hotjar|clarity\.ms|plausible|posthog|umami/i;
fs.mkdirSync(outDir, { recursive: true });
const browser = await chromium.launch();
const report = [];
for (const W of [390, 1280]) {
  const ctx = await browser.newContext({ viewport: { width: W, height: W < 600 ? 844 : 900 }, deviceScaleFactor: W < 600 ? 2 : 1, locale: 'fi-FI' });
  const p = await ctx.newPage();
  await p.route('**/*', (r) => (SEURANTA.test(r.request().url()) ? r.abort() : r.continue()));
  const prepare = async (url) => {
    await p.goto(url, { waitUntil: 'load', timeout: 45000 });
    await p.evaluate(() => document.fonts.ready).catch(() => {});
    await p.waitForTimeout(700);
    const btn = p.locator('.lvl-kyltti [data-t="vain"], [data-lv-cookie-prompt] button[data-t="vain"], [data-lv-cookie-prompt] button').first();
    if (await btn.count()) await btn.click({ timeout: 1500 }).catch(() => {});
    await p.waitForTimeout(200);
    await p.evaluate(async () => {
      document.querySelectorAll('img').forEach((i) => { if (i.loading === 'lazy') i.loading = 'eager'; });
      for (let y = 0; y < document.body.scrollHeight; y += 700) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 70)); }
      window.scrollTo(0, 0);
      await Promise.all([...document.images].map((i) => (i.complete && i.naturalWidth ? 0 : new Promise((r) => { i.addEventListener('load', r, { once: true }); i.addEventListener('error', r, { once: true }); setTimeout(r, 4000); }))));
    });
    await p.locator('.lvk-kiinni, .lvn-kiinni').first().click({ timeout: 1000 }).catch(() => {});
    await p.waitForTimeout(250);
    await p.addStyleTag({ content: '*{animation:none!important;transition:none!important}header.yp{position:relative!important;top:auto!important;z-index:50!important}.lvl,.lvk,.lvn{display:none!important}.lux-rise{opacity:1!important;transform:none!important}.lux-scene{opacity:0!important}.lux-scene:first-of-type{opacity:1!important}.lux-caption{opacity:0!important}.lux-caption:first-of-type{opacity:1!important}' });
    await p.waitForTimeout(150);
  };
  // Etusivun käsityökortti
  await prepare(`${baseUrl.replace(/\/$/, '')}/fi/`);
  const card = p.locator('#categories a[href*="/fi/handicrafts"]').first();
  await card.waitFor({ state: 'visible', timeout: 10000 });
  await card.scrollIntoViewIfNeeded();
  await p.waitForTimeout(200);
  await card.screenshot({ path: path.join(outDir, `etusivu-kasityokortti-fi-${W}.jpg`), type: 'jpeg', quality: 90 });
  // /handicrafts/ yläosa
  await prepare(`${baseUrl.replace(/\/$/, '')}/fi/handicrafts/`);
  await p.evaluate(() => window.scrollTo(0, 0));
  await p.waitForTimeout(250);
  await p.screenshot({ path: path.join(outDir, `handicrafts-yla-fi-${W}.jpg`), type: 'jpeg', quality: 90 });
  // Tarkista että logon sininen pohja näkyy kuvassa (pikselinäyte)
  const headerInfo = await p.evaluate(() => {
    const el = document.querySelector('.lv-navvasen');
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return { x: Math.round(r.left + 8), y: Math.round(r.top + r.height / 2), bg: getComputedStyle(el, '::before').backgroundColor };
  });
  report.push({ W, headerInfo });
  if (W === 390) {
    // Tarkistuskuvat (eivät mene Herolle): puhelimen valikko ja putiikin merkki.
    await prepare(`${baseUrl.replace(/\/$/, '')}/fi/`);
    const menuBtn = p.locator('[aria-controls="shop-menu"]').first();
    if (await menuBtn.isVisible().catch(() => false)) { await menuBtn.click().catch(() => {}); await p.waitForTimeout(300); }
    await p.locator('header.yp').first().screenshot({ path: path.join(outDir, 'tarkistus-valikko-fi-390.jpg'), type: 'jpeg', quality: 86 }).catch(() => {});
    await prepare(`${baseUrl.replace(/\/$/, '')}/fi/boutiques/`);
    await p.locator('.asa-valilehdet').first().scrollIntoViewIfNeeded().catch(() => {});
    await p.evaluate(() => window.scrollTo(0, Math.max(0, window.scrollY - 80)));
    await p.waitForTimeout(200);
    await p.screenshot({ path: path.join(outDir, 'tarkistus-putiikit-fi-390.jpg'), type: 'jpeg', quality: 86 }).catch(() => {});
  }
  if (W === 1280) {
    // Tarkistuskuva (ei mene Herolle): japanin tuotekortin tavutus.
    const ctx2 = await browser.newContext({ viewport: { width: 1280, height: 900 }, locale: 'ja-JP' });
    const p2 = await ctx2.newPage();
    await p2.route('**/*', (r) => (SEURANTA.test(r.request().url()) ? r.abort() : r.continue()));
    await p2.goto(`${baseUrl.replace(/\/$/, '')}/ja/clothing/`, { waitUntil: 'load', timeout: 45000 });
    await p2.evaluate(() => document.fonts.ready).catch(() => {});
    await p2.waitForTimeout(900);
    const cb = p2.locator('.lvl-kyltti [data-t="vain"], [data-lv-cookie-prompt] button[data-t="vain"], [data-lv-cookie-prompt] button').first();
    if (await cb.count()) await cb.click({ timeout: 1000 }).catch(() => {});
    await p2.locator('.lvk-kiinni, .lvn-kiinni').first().click({ timeout: 1000 }).catch(() => {});
    await p2.addStyleTag({ content: '.lvl,.lvk,.lvn{display:none!important}' });
    await p2.waitForTimeout(200);
    const links = await p2.locator('a[href*="/product/sk-suomi-propeller-cap"]').all();
    for (const a of links) {
      const href = (await a.getAttribute('href')) || '';
      if (href.replace(/\/$/, '').endsWith('/product/sk-suomi-propeller-cap')) {
        await a.scrollIntoViewIfNeeded().catch(() => {});
        await p2.waitForTimeout(200);
        await a.screenshot({ path: path.join(outDir, 'tarkistus-kortti-ja-1280.jpg'), type: 'jpeg', quality: 86 }).catch(() => {});
        break;
      }
    }
    await ctx2.close();
  }
  await ctx.close();
}
await browser.close();
fs.writeFileSync(path.join(outDir, '_raportti.json'), JSON.stringify(report, null, 2));
console.log('valmis', JSON.stringify(report));
