// Kohdennetut kuvat Heron korjauslistan kohdista (390 ja 1280 px, fi/de/ja).
import fs from 'node:fs';
import path from 'node:path';
import { chromium as KONE } from 'playwright-core';
const chromium = { launch: (o = {}) => KONE.launch({ channel: 'chrome', ...o }) };

const [baseUrl, outDir, wArg] = process.argv.slice(2);
if (!baseUrl || !outDir || !wArg) {
  console.error('Usage: node kohdat.mjs <baseUrl> <outDir> <390|1280>');
  process.exit(2);
}
const W = Number(wArg);
const H = W < 600 ? 844 : 900;
const DPR = W < 600 ? 2 : 1;
const SEURANTA = /googletagmanager|google-analytics|doubleclick|facebook\.(?:com|net)|hotjar|clarity\.ms|plausible|posthog|umami/i;

const KIELET = [
  ['fi', '/fi', 'fi-FI'],
  ['de', '/de', 'de-DE'],
  ['ja', '/ja', 'ja-JP'],
];

fs.mkdirSync(outDir, { recursive: true });
const audit = [];
const issues = [];
const log = (...a) => console.log(...a);

async function newPage(browser, locale) {
  const ctx = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: DPR, locale });
  const p = await ctx.newPage();
  p.on('pageerror', (e) => issues.push(`pageerror ${locale}: ${e.message}`));
  await p.route('**/*', (r) => (SEURANTA.test(r.request().url()) ? r.abort() : r.continue()));
  return { ctx, p };
}

async function prepare(p, url) {
  await p.goto(url, { waitUntil: 'load', timeout: 45000 });
  await p.evaluate(() => document.fonts.ready).catch(() => {});
  await p.waitForTimeout(600);
  const btn = p.locator('.lvl-kyltti [data-t="vain"], [data-lv-cookie-prompt] button[data-t="vain"], [data-lv-cookie-prompt] button').first();
  if (await btn.count()) await btn.click({ timeout: 1500 }).catch(() => {});
  await p.waitForTimeout(200);
  await p.evaluate(async () => {
    document.querySelectorAll('img').forEach((i) => { if (i.loading === 'lazy') i.loading = 'eager'; });
    for (let y = 0; y < document.body.scrollHeight; y += 700) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 70));
    }
    window.scrollTo(0, 0);
    await Promise.all([...document.images].map((i) => (i.complete && i.naturalWidth ? 0 : new Promise((r) => {
      i.addEventListener('load', r, { once: true });
      i.addEventListener('error', r, { once: true });
      setTimeout(r, 4000);
    }))));
  });
  await p.waitForTimeout(250);
  const pl = p.locator('.lvk-kiinni, .lvn-kiinni').first();
  if (await pl.count()) await pl.click({ timeout: 1000 }).catch(() => {});
  await p.addStyleTag({ content: '*{animation:none!important;transition:none!important}header.yp{position:static!important;top:auto!important}header.yp::after{display:none!important}.lvl,.lvn{display:none!important}.lux-rise{opacity:1!important;transform:none!important}.lux-scene{opacity:0!important}.lux-scene:first-of-type{opacity:1!important}.lux-caption{opacity:0!important}.lux-caption:first-of-type{opacity:1!important}' });
  await p.waitForTimeout(150);
}

async function saveShot(p, name, { loc = null, scrollTop = null, waitSel = null } = {}) {
  const relOut = `${name}-${W}.jpg`;
  const out = path.join(outDir, relOut);
  try {
    if (waitSel) await p.locator(waitSel).first().waitFor({ state: 'visible', timeout: 8000 });
    if (loc) {
      const el = p.locator(loc).first();
      await el.waitFor({ state: 'visible', timeout: 8000 });
      await el.scrollIntoViewIfNeeded({ timeout: 5000 }).catch(() => {});
      await p.waitForTimeout(180);
      await el.screenshot({ path: out, type: 'jpeg', quality: 86, timeout: 20000 });
    } else if (typeof scrollTop === 'string') {
      const box = await p.locator(scrollTop).first().evaluate((el) => {
        const r = el.getBoundingClientRect();
        return { top: r.top + window.scrollY };
      }).catch(() => null);
      if (box === null) throw new Error(`elementti puuttuu: ${scrollTop}`);
      const navH = await p.evaluate(() => { const h = document.querySelector('header.yp'); return h ? h.getBoundingClientRect().height : 0; });
      await p.evaluate((y) => window.scrollTo(0, Math.max(0, y)), Math.max(0, box.top - Math.max(140, navH + 16)));
      await p.waitForTimeout(220);
      await p.screenshot({ path: out, type: 'jpeg', quality: 86, timeout: 20000 });
    } else {
      await p.evaluate(() => window.scrollTo(0, 0));
      await p.waitForTimeout(200);
      await p.screenshot({ path: out, type: 'jpeg', quality: 86, timeout: 20000 });
    }
    audit.push({ name, file: relOut, ok: true });
  } catch (e) {
    issues.push(`${name} ${W}: ${e.message}`);
    log(`  ! ${name}: ${e.message}`);
  }
}

const browser = await chromium.launch();
try {
  for (const [lang, prefix, locale] of KIELET) {
    const base = baseUrl.replace(/\/$/, '');
    const say = (s) => log(`[${lang} ${W}] ${s}`);

    // ── Etusivu ─────────────────────────────────────────────────────────────
    {
      const { ctx, p } = await newPage(browser, locale);
      try {
        await prepare(p, `${base}${prefix}/`);
        say('etusivu');
        await saveShot(p, `etusivu-hero-${lang}`, { loc: '.lg-hero' });
        if (lang === 'ja') {
          const css = await p.evaluate(() => ({ lang: document.documentElement.lang, lineBreak: getComputedStyle(document.documentElement).lineBreak, wordBreak: getComputedStyle(document.documentElement).wordBreak }));
          audit.push({ name: `ja-css-${W}`, css });
          say(`ja css: ${JSON.stringify(css)}`);
        }
        // Lahjahaku: käsityöt, enintään 25 €, Belgia (sama polku kuin Heron kokeessa).
        const sels = p.locator('.lg-haku select');
        if (await sels.count() >= 3) {
          await sels.nth(0).selectOption('handicrafts').catch(() => {});
          await sels.nth(1).selectOption('25').catch(() => {});
          await sels.nth(2).selectOption('BE').catch(() => {});
          await p.waitForTimeout(350);
        }
        await saveShot(p, `etusivu-haku-${lang}`, { loc: '.lg-levy' });
        await saveShot(p, `etusivu-nostot-${lang}`, { loc: '#products' });
        await saveShot(p, `etusivu-lahjaopas-${lang}`, { loc: '#gift-guide .lg-tilaisuudet' });
        await saveShot(p, `etusivu-fanit-${lang}`, { loc: '[aria-labelledby="finland-fans-h2"]' });
        await saveShot(p, `etusivu-mainokset-${lang}`, { loc: '.lg-mainokset' });
        await saveShot(p, `etusivu-osto-${lang}`, { loc: '.lg-osto' });
        await saveShot(p, `etusivu-alatunniste-${lang}`, { loc: '.lvf-pieni', waitSel: '.lvf-pieni' });
        // Valikko: 390 px avaa paneelin, 1280 px näkyy suoraan palkissa.
        if (W < 1280) {
          const menuBtn = p.locator('[aria-controls="shop-menu"]').first();
          if (await menuBtn.isVisible().catch(() => false)) {
            await menuBtn.click().catch(() => {});
            await p.waitForTimeout(300);
          }
        }
        await saveShot(p, `etusivu-valikko-${lang}`, { loc: 'header.yp' });
      } catch (e) {
        issues.push(`etusivu ${lang} ${W}: ${e.message}`);
        log(`  ! etusivu ${lang}: ${e.message}`);
      } finally { await ctx.close(); }
    }

    // ── Kategoria ───────────────────────────────────────────────────────────
    {
      const { ctx, p } = await newPage(browser, locale);
      try {
        await prepare(p, `${base}${prefix}/design/`);
        say('kategoria');
        await saveShot(p, `kategoria-yla-${lang}`, {});
        await saveShot(p, `kategoria-murupolku-${lang}`, { loc: '.lg-muru-nauha' });
        await saveShot(p, `kategoria-otsikot-${lang}`, { scrollTop: '.asa-osio .asa-h2, .asa-osio h2' });
        // Tuotekortit saksaksi: sananvaihto saksalaisissa nimissä.
        if (lang === 'de') {
          for (const slug of ['sk-muurla-moomin-bottle', 'sk-muurla-moomin-bottle-05l-marjat']) {
            const links = await p.locator(`main a[href*="/product/${slug}"]`).all();
            for (const a of links) {
              const href = (await a.getAttribute('href')) || '';
              if (href.replace(/\/$/, '').endsWith(`/product/${slug}`)) {
                await a.scrollIntoViewIfNeeded().catch(() => {});
                await p.waitForTimeout(150);
                await saveShot(p, `kortti-${slug}-${lang}`, { loc: `main a[href$="/product/${slug}"], main a[href$="/product/${slug}/"]` });
                break;
              }
            }
          }
        }
      } catch (e) {
        issues.push(`kategoria ${lang} ${W}: ${e.message}`);
        log(`  ! kategoria ${lang}: ${e.message}`);
      } finally { await ctx.close(); }
    }

    // ── Saksan vaatekortti (Fan-Propellerkappe) ──────────────────────────────
    if (lang === 'de') {
      const { ctx, p } = await newPage(browser, locale);
      try {
        await prepare(p, `${base}/de/clothing/`);
        say('vaatekortti');
        const links = await p.locator('main a[href*="/product/sk-suomi-propeller-cap"]').all();
        for (const a of links) {
          const href = (await a.getAttribute('href')) || '';
          if (href.replace(/\/$/, '').endsWith('/product/sk-suomi-propeller-cap')) {
            await a.scrollIntoViewIfNeeded().catch(() => {});
            await p.waitForTimeout(150);
            await saveShot(p, `kortti-sk-suomi-propeller-cap-de`, { loc: `main a[href$="/product/sk-suomi-propeller-cap"], main a[href$="/product/sk-suomi-propeller-cap/"]` });
            break;
          }
        }
      } catch (e) {
        issues.push(`vaatekortti de ${W}: ${e.message}`);
        log(`  ! vaatekortti de: ${e.message}`);
      } finally { await ctx.close(); }
    }

    // ── Putiikit, paikkakunta, putiikkisivu ─────────────────────────────────
    {
      const { ctx, p } = await newPage(browser, locale);
      try {
        await prepare(p, `${base}${prefix}/boutiques/`);
        say('putiikit');
        await saveShot(p, `putiikit-yla-${lang}`, {});
        await saveShot(p, `putiikit-suodatin-${lang}`, { scrollTop: '.asa-valilehdet' });
        await saveShot(p, `putiikit-paikkakunnat-${lang}`, { scrollTop: '.asa-osio .asa-h2' });
      } catch (e) {
        issues.push(`putiikit ${lang} ${W}: ${e.message}`);
        log(`  ! putiikit ${lang}: ${e.message}`);
      } finally { await ctx.close(); }
    }
    {
      const { ctx, p } = await newPage(browser, locale);
      try {
        await prepare(p, `${base}${prefix}/boutiques/rovaniemi/`);
        say('paikkakunta');
        await saveShot(p, `paikkakunta-yla-${lang}`, {});
        await saveShot(p, `paikkakunta-osio-${lang}`, { scrollTop: '.asa-osio .asa-h2, .asa-osio h2' });
      } catch (e) {
        issues.push(`paikkakunta ${lang} ${W}: ${e.message}`);
        log(`  ! paikkakunta ${lang}: ${e.message}`);
      } finally { await ctx.close(); }
    }
    {
      const { ctx, p } = await newPage(browser, locale);
      try {
        await prepare(p, `${base}${prefix}/boutique/lauri-handicrafts/`);
        say('putiikki');
        await saveShot(p, `putiikki-yla-${lang}`, {});
        await saveShot(p, `putiikki-laatikko-${lang}`, { scrollTop: '.asa-osio .asa-kortti:nth-of-type(2), .asa-osio > .asa-kortti:last-child' });
      } catch (e) {
        issues.push(`putiikki ${lang} ${W}: ${e.message}`);
        log(`  ! putiikki ${lang}: ${e.message}`);
      } finally { await ctx.close(); }
    }
    {
      const { ctx, p } = await newPage(browser, locale);
      try {
        await prepare(p, `${base}${prefix}/boutique/siida-shop/`);
        say('siida');
        await saveShot(p, `putiikki-siida-yla-${lang}`, {});
      } catch (e) {
        issues.push(`siida ${lang} ${W}: ${e.message}`);
        log(`  ! siida ${lang}: ${e.message}`);
      } finally { await ctx.close(); }
    }

    // ── Tuotesivu, "Lisää tästä kategoriasta" ───────────────────────────────
    {
      const { ctx, p } = await newPage(browser, locale);
      try {
        await prepare(p, `${base}${prefix}/product/arabia-moomin-mug-snufkin/`);
        say('tuote');
        await saveShot(p, `tuote-yla-${lang}`, {});
        await saveShot(p, `tuote-lisaa-kategoriasta-${lang}`, { scrollTop: 'main section.mt-14' });
      } catch (e) {
        issues.push(`tuote ${lang} ${W}: ${e.message}`);
        log(`  ! tuote ${lang}: ${e.message}`);
      } finally { await ctx.close(); }
    }

    // ── Saksan Moomin-otsikot ja pitkät tuotenimet ───────────────────────────
    if (lang === 'de') {
      for (const [name, route] of [
        ['brand-moomin', '/de/brand/moomin/'],
        ['theme-moomin', '/de/theme/moomin/'],
        ['tuote-glasflasche', '/de/product/sk-muurla-moomin-bottle/'],
        ['tuote-propellerkappe', '/de/product/sk-suomi-propeller-cap/'],
      ]) {
        const { ctx, p } = await newPage(browser, locale);
        try {
          await prepare(p, `${base}${route}`);
          say(name);
          await saveShot(p, `${name}-de`, {});
        } catch (e) {
          issues.push(`${name} de ${W}: ${e.message}`);
          log(`  ! ${name} de: ${e.message}`);
        } finally { await ctx.close(); }
      }
    }
  }
} finally {
  await browser.close();
}

fs.writeFileSync(path.join(outDir, `_raportti-kohdat-${W}.json`), JSON.stringify({ baseUrl, width: W, audit, issues }, null, 2));
log(`\nValmis kohdat ${W}: ${audit.filter((a) => a.ok).length} kuvaa, ${issues.length} havaintoa.`);
for (const i of issues) log(`  ! ${i}`);
