// Esikatselun kuvat ja tarkistus GitHubin koneella (ei mainiin). Kuvat myös elävästä sivusta vertailuksi, siellä ei täytetä lomakkeita.
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)(process.env.PW_MODULE || 'playwright-core');
const [UUSI, VANHA, OUT = 'preview-shots'] = process.argv.slice(2);
const browser = await chromium.launch({ channel: 'chrome' }).catch(() => chromium.launch());
const report = { shots: [], errors: [], toiminnot: {} };
const KOOT = [[390, 844], [1280, 800], [1920, 1000], [2560, 1270]];
const KATEGORIAT = ['clothing', 'design', 'handicrafts', 'superfoods', 'treats', 'gear', 'experiences', 'merch'];

async function sivu(base, polku, w, h) {
  const m = w < 700;
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: m ? 2 : 1, isMobile: m, hasTouch: m, locale: 'fi-FI', timezoneId: 'Europe/Helsinki' });
  const page = await ctx.newPage();
  const virheet = [];
  page.on('pageerror', (e) => virheet.push(String(e)));
  await page.goto(base + polku, { waitUntil: 'networkidle', timeout: 45000 });
  await page.waitForSelector('main h1, h1', { timeout: 20000 });
  await page.getByRole('button', { name: /^(Hylkää|Vain välttämättömät|Reject|Ablehnen|拒否)/ }).first().click({ timeout: 1500 }).catch(() => {});
  await page.evaluate(async () => {
    for (const i of document.images) i.loading = 'eager';
    await document.fonts.ready;
    for (let y = 0; y < document.body.scrollHeight; y += innerHeight * 0.7) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 120)); }
    window.scrollTo(0, 0);
    await Promise.all([...document.images].map((i) => i.complete || new Promise((r) => { i.onload = i.onerror = r; setTimeout(r, 6000); })));
  });
  await page.waitForTimeout(400);
  return { ctx, page, virheet };
}

async function kuvaa(nimi, base, polku, w, h, koko) {
  const { ctx, page, virheet } = await sivu(base, polku, w, h);
  const x = await page.evaluate(() => {
    const nakyva = (e) => { const r = e.getBoundingClientRect(); return r.width > 1 && r.height > 1; };
    const yla = [...document.querySelectorAll('.lg-hero-kuva img, .asa-kuva img')].filter(nakyva)[0];
    const kuvat = [...document.querySelectorAll('main img')].filter((i) => nakyva(i) && i.getBoundingClientRect().width > 200).map((i) => (i.currentSrc || i.src).split('/').pop().replace(/(-\d+)?\.(avif|webp|jpg|png).*$/, ''));
    return {
      vuoto: document.documentElement.scrollWidth - innerWidth,
      rikki: [...document.images].filter((i) => nakyva(i) && i.complete && !i.naturalWidth).map((i) => i.src),
      yla: yla ? { src: (yla.currentSrc || yla.src).split('/').pop(), oma: yla.naturalWidth, nakyy: Math.round(yla.getBoundingClientRect().width) } : null,
      vasen: [document.querySelector('header .ev-yp-sisus, header > div'), document.querySelector('main .ev-sisus, main .asa-sisus'), document.querySelector('footer .ev-sisus, footer .asa-sisus')].map((e) => (e ? Math.round(e.getBoundingClientRect().left + parseFloat(getComputedStyle(e).paddingLeft)) : null)),
      toistuvat: [...new Set(kuvat.filter((k, i) => kuvat.indexOf(k) !== i))],
    };
  });
  await page.screenshot({ path: path.join(OUT, `${nimi}.jpg`), type: 'jpeg', quality: 82, fullPage: !!koko });
  report.shots.push({ nimi, ...x, virheet });
  if (base === UUSI) {
    if (x.vuoto > 1) report.errors.push(`${nimi}: sivuttaisvuoto ${x.vuoto}`);
    if (x.rikki.length) report.errors.push(`${nimi}: rikki ${x.rikki}`);
    if (virheet.length) report.errors.push(`${nimi}: ${virheet[0]}`);
    // Kuva ei saa venyä: tiedoston leveys vähintään näkyvä leveys, enintään 2560 px:n lähteestä.
    if (x.yla && x.yla.oma < Math.min(x.yla.nakyy, 1920) * 0.98) report.errors.push(`${nimi}: yläkuva venyy ${JSON.stringify(x.yla)}`);
  }
  await ctx.close();
}

const jono = [];
for (const [w, h] of KOOT) {
  jono.push([`nyt-etusivu-${w}`, UUSI, '/fi/', w, h, true], [`nyt-ylaosa-${w}`, UUSI, '/fi/', w, h], [`nyt-vaatteet-${w}`, UUSI, '/fi/clothing/', w, h]);
  if (w !== 1920) jono.push([`ennen-etusivu-${w}`, VANHA, '/fi/', w, h, true], [`ennen-ylaosa-${w}`, VANHA, '/fi/', w, h], [`ennen-vaatteet-${w}`, VANHA, '/fi/clothing/', w, h]);
}
for (const k of KATEGORIAT.slice(1)) for (const [w, h] of [[390, 844], [1920, 1000]]) jono.push([`nyt-${k}-${w}`, UUSI, `/fi/${k}/`, w, h]);
jono.push(['nyt-etusivu-de-1280', UUSI, '/de/', 1280, 800, true], ['nyt-etusivu-ja-390', UUSI, '/ja/', 390, 844, true]);
await Promise.all(Array.from({ length: 4 }, async () => {
  for (let j = jono.shift(); j; j = jono.shift()) { try { await kuvaa(...j); } catch (e) { report.errors.push(`${j[0]}: ${String(e).split('\n')[0]}`); } }
}));

// Toiminnot: yksi rasti hakukentässä, oppaan nimi, sovellusmainoksen fontti ja uutiskirjeen virheteksti (pyyntö pysäytetään, viestiä ei lähde).
{
  const { ctx, page } = await sivu(UUSI, '/fi/', 1280, 800);
  const haku = page.locator('header input[type="search"]').first();
  await haku.fill('muumi');
  await page.waitForTimeout(400);
  await page.screenshot({ path: path.join(OUT, 'nyt-haku-1280.jpg'), type: 'jpeg', quality: 85, clip: { x: 0, y: 0, width: 1280, height: 420 } });
  const t = report.toiminnot;
  t.selaimenRasti = await haku.evaluate((e) => getComputedStyle(e, '::-webkit-search-cancel-button').display);
  await haku.fill('');
  await page.keyboard.press('Escape');
  t.opas = await page.evaluate(() => [...new Set((document.body.innerText.match(/7 päivä[^\n.,]{0,24}/g) || []))]);
  t.bebas = await page.evaluate(() => [...document.querySelectorAll('main *')].filter((e) => e.childNodes.length && [...e.childNodes].some((n) => n.nodeType === 3 && n.data.trim()) && /^"?Bebas/.test(getComputedStyle(e).fontFamily)).map((e) => e.innerText.slice(0, 40)));
  await page.route('**/functions/v1/send-welcome-email', (r) => r.fulfill({ status: 500, contentType: 'application/json', body: '{"error":"Internal server error"}' }));
  const kirje = page.locator('.lvuk').first();
  await kirje.locator('input[type="email"]').fill('testi@example.com');
  await kirje.locator('input[type="checkbox"]').check();
  await kirje.locator('button[type="submit"]').click();
  await page.waitForTimeout(700);
  t.virheteksti = await kirje.locator('[role="alert"]').innerText().catch(() => '');
  await kirje.screenshot({ path: path.join(OUT, 'nyt-uutiskirje-virhe-1280.jpg'), type: 'jpeg', quality: 85 });
  if (t.opas.some((o) => !o.startsWith('7 päivää Lapin taikaa'))) report.errors.push(`oppaan nimi: ${t.opas}`);
  if (t.bebas.length) report.errors.push(`vanha fontti: ${t.bebas}`);
  if (!t.virheteksti || /internal|fetch/i.test(t.virheteksti)) report.errors.push(`virheteksti: ${t.virheteksti}`);
  await ctx.close();
}
await browser.close();
fs.writeFileSync(path.join(OUT, 'report.json'), JSON.stringify(report, null, 1));
console.log(JSON.stringify(report.toiminnot), '\nVIAT', report.errors);
if (report.errors.length) process.exit(1);
