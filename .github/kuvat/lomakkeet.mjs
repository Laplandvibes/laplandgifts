// Sääntö 135 #1: jokainen lomake ja haku kävijänä alusta loppuun, 390 ja 1280 px (GitHub Actions / paikallinen).
import { chromium as KONE } from 'playwright-core';
const chromium = { launch: (o = {}) => KONE.launch({ channel: 'chrome', ...o }) };

const baseUrl = (process.argv[2] || '').replace(/\/$/, '');
if (!baseUrl) { console.error('Usage: node lomakkeet.mjs <baseUrl>'); process.exit(2); }

const SEURANTA = /googletagmanager|google-analytics|doubleclick|facebook\.(?:com|net)|hotjar|clarity\.ms|plausible|posthog|umami/i;
const results = [];
const ok = (name, detail = '') => { results.push({ ok: true, name, detail }); console.log(`  OK   ${name}${detail ? ` (${detail})` : ''}`); };
const fail = (name, detail) => { results.push({ ok: false, name, detail }); console.error(`  FAIL ${name}: ${detail}`); };

const browser = await chromium.launch();
try {
  for (const W of [390, 1280]) {
    console.log(`\n=== Leveys ${W} px ===`);
    const ctx = await browser.newContext({ viewport: { width: W, height: W < 600 ? 844 : 900 }, locale: 'fi-FI' });
    const p = await ctx.newPage();
    await p.route('**/*', (r) => (SEURANTA.test(r.request().url()) ? r.abort() : r.continue()));

    // 1. Etusivun lahjahaku: valinnat -> tulossivu (suodatus) -> takaisin-nappi
    await p.goto(`${baseUrl}/fi/`, { waitUntil: 'load', timeout: 45000 });
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(400);
    await p.locator('.lvl-kyltti [data-t="vain"], [data-lv-cookie-prompt] button[data-t="vain"], [data-lv-cookie-prompt] button').first().click({ timeout: 1500 }).catch(() => {});

    const selects = p.locator('.lg-haku select');
    await selects.nth(0).selectOption('clothing');
    await selects.nth(1).selectOption('50');
    await selects.nth(2).selectOption('DE');
    await p.waitForTimeout(200);
    const ctaHref = await p.locator('.lg-hakunappi').getAttribute('href');
    const ctaText = (await p.locator('.lg-hakunappi').innerText()).trim();
    if (ctaHref && ctaHref.includes('/fi/')) ok(`Hero-haku valinta ${W}px`, `${ctaText} -> ${ctaHref}`);
    else fail(`Hero-haku valinta ${W}px`, `unexpected href=${ctaHref}`);

    await p.locator('.lg-hakunappi').click();
    await p.waitForLoadState('load');
    await p.waitForTimeout(400);
    const landedUrl = p.url();
    const hasFilter = await p.locator('.lg-raja').count();
    if (landedUrl.includes('/fi/clothing') && landedUrl.includes('max=50') && hasFilter > 0) ok(`Hero-haku tulossivu + suodatus ${W}px`, landedUrl);
    else if (landedUrl.includes('/fi/product/')) ok(`Hero-haku tulossivu (1 tuote) ${W}px`, landedUrl);
    else fail(`Hero-haku tulossivu ${W}px`, `url=${landedUrl}, hasFilter=${hasFilter}`);

    await p.goBack({ waitUntil: 'load' });
    await p.waitForTimeout(400);
    const backCat = await p.locator('.lg-haku select').nth(0).inputValue();
    const backMax = await p.locator('.lg-haku select').nth(1).inputValue();
    const backCountry = await p.locator('.lg-haku select').nth(2).inputValue();
    if (backCat === 'clothing' && backMax === '50' && backCountry === 'DE') ok(`Hero-haku takaisin-nappi ${W}px`, `${backCat}/${backMax}/${backCountry}`);
    else fail(`Hero-haku takaisin-nappi ${W}px`, `got ${backCat}/${backMax}/${backCountry}`);

    // Nolla osumaa -> lähin tulos
    await p.locator('.lg-haku select').nth(0).selectOption('gear');
    await p.locator('.lg-haku select').nth(1).selectOption('25');
    await p.locator('.lg-haku select').nth(2).selectOption('US');
    await p.waitForTimeout(200);
    const emptyVisible = await p.locator('.lg-tyhja').count();
    const nearestHref = await p.locator('.lg-hakunappi').getAttribute('href');
    const nearestText = (await p.locator('.lg-hakunappi').innerText()).trim();
    if (nearestHref && nearestText) ok(`Hero-haku 0-osuma / lähin ${W}px`, `empty=${emptyVisible}, "${nearestText}" -> ${nearestHref}`);
    else fail(`Hero-haku 0-osuma / lähin ${W}px`, `href=${nearestHref}`);

    // 2. Tuotehaku (ShopNav ProductSearch): 0-osuma ohjaus + oikea osuma
    if (W < 1024) {
      await p.locator('header button[aria-controls="shop-menu"]').first().click();
      await p.waitForTimeout(200);
    }
    const searchInput = p.locator('input[type="search"]:visible').first();
    await searchInput.fill('zzzznotfound');
    await p.waitForTimeout(250);
    const zeroGuideBtns = await p.locator('header button:has-text("Suomalainen design"), header button:has-text("Suomalaiset vaatteet")').count();
    if (zeroGuideBtns >= 2) ok(`Tuotehaku 0-osuma ohjaus ${W}px`, `${zeroGuideBtns} kategoriaa`);
    else fail(`Tuotehaku 0-osuma ohjaus ${W}px`, `got ${zeroGuideBtns}`);

    await searchInput.fill('Muumi');
    await p.waitForTimeout(250);
    const hitCount = await p.locator('[role="listbox"] [role="option"]').count();
    if (hitCount > 0) {
      ok(`Tuotehaku osumat ${W}px`, `${hitCount} osumaa`);
      await p.locator('[role="listbox"] [role="option"] button').first().click();
      await p.waitForLoadState('load');
      await p.waitForTimeout(300);
      if (p.url().includes('/fi/product/')) ok(`Tuotehaku navigointi ${W}px`, p.url());
      else fail(`Tuotehaku navigointi ${W}px`, p.url());
    } else fail(`Tuotehaku osumat ${W}px`, '0 osumaa hakusanalle Muumi');

    // 3. Putiikit-suodatin
    await p.goto(`${baseUrl}/fi/boutiques/`, { waitUntil: 'load', timeout: 45000 });
    await p.waitForSelector('main ul li a[href*="/boutique/"]', { timeout: 10000 }).catch(() => {});
    await p.waitForTimeout(500);
    const allCount = await p.locator('main ul li a[href*="/boutique/"]').count();
    await p.locator('.asa-valilehdet button').nth(1).click();
    await p.waitForTimeout(500);
    const onlineCount = await p.locator('main ul li a[href*="/boutique/"]').count();
    if (allCount > 0 && onlineCount > 0 && onlineCount <= allCount) ok(`Putiikit-suodatin ${W}px`, `kaikki=${allCount}, verkko=${onlineCount}`);
    else fail(`Putiikit-suodatin ${W}px`, `kaikki=${allCount}, verkko=${onlineCount}`);

    // 4. Uutiskirjekortti: virhe + onnistuminen (siepattu pyyntö)
    await p.goto(`${baseUrl}/fi/`, { waitUntil: 'load', timeout: 45000 });
    await p.waitForTimeout(400);
    let mode = 'error';
    let intercepted = 0;
    await p.route('**/functions/v1/send-welcome-email', (r) => {
      intercepted++;
      if (mode === 'error') return r.fulfill({ status: 500, contentType: 'application/json', body: JSON.stringify({ error: 'test' }) });
      return r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ ok: true }) });
    });
    const nl = p.locator('section.lvuk');
    await nl.scrollIntoViewIfNeeded();
    await p.waitForTimeout(250);
    const popupClose = p.locator('.lvk-kiinni');
    if (await popupClose.count()) await popupClose.first().click({ timeout: 1500 }).catch(() => {});
    await p.waitForTimeout(200);
    await nl.locator('input[type="email"]').fill('testi@example.com');
    await nl.locator('input[type="checkbox"]').check();
    await nl.locator('button[type="submit"]').click();
    await p.waitForTimeout(400);
    const errText = await nl.innerText();
    if (intercepted === 1 && !errText.includes('The-Secret-Craft-Guide')) ok(`Uutiskirje virhenäkymä ${W}px`, '500 käsitelty');
    else fail(`Uutiskirje virhenäkymä ${W}px`, `intercepted=${intercepted}`);

    mode = 'ok';
    await nl.locator('button[type="submit"]').click();
    await p.waitForTimeout(400);
    const guideLinks = await nl.locator('a[href*="/guides/"]').count();
    const hasNote = (await nl.innerText()).includes('Oppaat ovat englanniksi.');
    if (guideLinks === 2 && hasNote) ok(`Uutiskirje kiitos + 2 opasta + kielirivi ${W}px`, `${guideLinks} opasta`);
    else fail(`Uutiskirje kiitos ${W}px`, `guides=${guideLinks}, hasNote=${hasNote}`);

    // 5. Peruutuslomake (siepattu pyyntö)
    await p.goto(`${baseUrl}/fi/unsubscribe/`, { waitUntil: 'load', timeout: 45000 });
    await p.waitForTimeout(300);
    let unsubMode = 'error';
    await p.route('**/functions/v1/unsubscribe-newsletter', (r) => {
      if (unsubMode === 'error') return r.fulfill({ status: 500, contentType: 'application/json', body: '{}' });
      return r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ ok: true }) });
    });
    await p.locator('main input[type="email"]').fill('testi@example.com');
    await p.locator('main button[type="submit"]').click();
    await p.waitForTimeout(300);
    const unsubErr = await p.locator('main svg.lucide-circle-alert, main .text-\\[\\#B91C1C\\]').count();
    if (unsubErr > 0) ok(`Peruutus virhenäkymä ${W}px`);
    else fail(`Peruutus virhenäkymä ${W}px`, 'virheilmoitus puuttui');

    unsubMode = 'ok';
    await p.locator('main button[type="submit"]').click();
    await p.waitForTimeout(300);
    const unsubOk = await p.locator('main a[href="/fi/"]').count();
    if (unsubOk > 0) ok(`Peruutus kiitosnäkymä ${W}px`);
    else fail(`Peruutus kiitosnäkymä ${W}px`, 'kiitosnäkymä puuttui');

    await ctx.close();
  }
} finally {
  await browser.close();
}

const failed = results.filter((r) => !r.ok);
console.log(`\nYhteensä: ${results.length - failed.length}/${results.length} OK`);
if (failed.length) process.exit(1);
