import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const req = createRequire(import.meta.url);
const { chromium } = req(process.env.PW_MODULE || 'playwright-core');

const BASE = (process.argv[2] || '').replace(/\/+$/, '');
const OUT = process.argv[3] || 'preview-shots';
if (!BASE) { console.error('Usage: node scripts/preview-verify.mjs <url> [out-dir]'); process.exit(1); }
fs.mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch({ channel: 'chrome' }).catch(() => chromium.launch());
const report = { base: BASE, checks: [], errors: [] };

async function acceptConsent(page) {
  await page.addInitScript(() => {
    try { localStorage.setItem('laplandgifts_cookie_consent', JSON.stringify({ necessary: true, analytics: false, marketing: false, timestamp: Date.now() })); } catch {}
  });
}

async function openShot(urlPath, width, height, fileName, fn) {
  const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  await acceptConsent(page);
  const consoleErrs = [];
  page.on('pageerror', (e) => consoleErrs.push(String(e)));
  await page.goto(`${BASE}${urlPath}`, { waitUntil: 'networkidle', timeout: 45000 });
  await page.waitForTimeout(500);
  const metrics = await page.evaluate(() => {
    const imgs = [...document.querySelectorAll('img')];
    const broken = imgs.filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.getAttribute('src'));
    const overflow = document.documentElement.scrollWidth - window.innerWidth;
    const heroImg = document.querySelector('.lg-hero-kuva picture.lg-paalla img, .asa-kuva img');
    const heroInfo = heroImg ? {
      src: heroImg.currentSrc || heroImg.src,
      naturalWidth: heroImg.naturalWidth,
      renderedWidth: Math.round(heroImg.getBoundingClientRect().width),
      sizes: heroImg.getAttribute('sizes'),
    } : null;
    const hdr = document.querySelector('header .ev-yp-sisus, header > div');
    const mainEl = document.querySelector('.ev-sisus, .asa-sisus');
    const align = hdr && mainEl ? {
      headerLeft: Math.round(hdr.getBoundingClientRect().left),
      contentLeft: Math.round(mainEl.getBoundingClientRect().left),
    } : null;
    return { broken, overflow, heroInfo, align };
  });
  if (fn) await fn(page, metrics);
  if (fileName) await page.screenshot({ path: path.join(OUT, fileName), fullPage: false });
  report.checks.push({ urlPath, width, fileName, ...metrics, consoleErrs });
  if (metrics.broken.length) report.errors.push(`Broken images on ${urlPath} @${width}: ${metrics.broken.join(', ')}`);
  if (metrics.overflow > 2) report.errors.push(`Overflow ${metrics.overflow}px on ${urlPath} @${width}`);
  if (consoleErrs.length) report.errors.push(`Page error on ${urlPath}: ${consoleErrs.join('; ')}`);
  await ctx.close();
}

// 1. Homepage hero at 390, 1280, 1920, 2560 px (proves sharp high-res image & 1920px alignment)
await openShot('/fi/', 390, 844, '01-etusivu-fi-390.png');
await openShot('/fi/', 1280, 800, '01-etusivu-fi-1280.png');
await openShot('/fi/', 1920, 1080, '01-etusivu-fi-1920.png');
await openShot('/fi/', 2560, 1440, '01-etusivu-fi-2560.png');

// 2. Homepage hero with Clothing selected (proves mirrored sweaters visible next to card!)
await openShot('/fi/', 1280, 800, '02-etusivu-vaatteet-hero-1280.png', async (page) => {
  await page.locator('.lg-hero select').first().selectOption('clothing');
  await page.waitForTimeout(700);
});

// 3. Category Clothing page at 390, 1280, 1920, 2560 px
await openShot('/fi/clothing/', 390, 844, '03-vaatteet-fi-390.png');
await openShot('/fi/clothing/', 1280, 800, '03-vaatteet-fi-1280.png');
await openShot('/fi/clothing/', 1920, 1080, '03-vaatteet-fi-1920.png');
await openShot('/fi/clothing/', 2560, 1440, '03-vaatteet-fi-2560.png');

// 4. Homepage sections: Categories, Guides, RelatedSites, AppPromo, Newsletter (proves unique craft photos + guide name + AppPromo)
await openShot('/fi/', 1280, 900, null, async (page) => {
  await page.locator('#categories').scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  await page.screenshot({ path: path.join(OUT, '04-kategoriat-fi-1280.png') });

  await page.locator('#guides').scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  await page.screenshot({ path: path.join(OUT, '05-oppaat-fi-1280.png') });

  await page.locator('#related').scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  await page.screenshot({ path: path.join(OUT, '06-verkosto-fi-1280.png') });

  await page.locator('#newsletter').scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  await page.screenshot({ path: path.join(OUT, '07-uutiskirje-ja-app-fi-1280.png') });
});

// 5. Search field with typed query (proves only ONE X clear icon!)
await openShot('/fi/', 1280, 800, null, async (page) => {
  const inp = page.locator('header input[type="search"]').first();
  await inp.click();
  await inp.fill('muumi');
  await page.waitForTimeout(400);
  await page.screenshot({ path: path.join(OUT, '08-hakukentta-rasti-1280.png'), clip: { x: 0, y: 0, width: 1280, height: 420 } });
});

// 6. Intercepted newsletter submission error check (localized Finnish text, no server English leak)
await openShot('/fi/', 1280, 800, null, async (page) => {
  await page.route('**/functions/v1/send-welcome-email', (route) =>
    route.fulfill({ status: 500, contentType: 'application/json', body: JSON.stringify({ error: 'Internal server error' }) })
  );
  await page.locator('#newsletter').scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);
  const section = page.locator('#newsletter');
  await section.locator('input[type="email"]').fill('testi@example.com');
  await section.locator('input[type="checkbox"]').check();
  await section.locator('button[type="submit"]').click();
  await page.waitForTimeout(700);
  const errText = await section.locator('[role="alert"]').textContent().catch(() => '');
  report.newsletterErrorText = errText?.trim() || '';
  if (/internal server error/i.test(report.newsletterErrorText)) {
    report.errors.push(`Server error leaked to UI: ${report.newsletterErrorText}`);
  }
  await page.screenshot({ path: path.join(OUT, '09-uutiskirje-virhe-fi-1280.png') });
});

// 7. Mobile check of guides + related + search + en/de/ja
await openShot('/fi/', 390, 844, null, async (page) => {
  await page.locator('#guides').scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  await page.screenshot({ path: path.join(OUT, '05-oppaat-fi-390.png') });
  await page.locator('#related').scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  await page.screenshot({ path: path.join(OUT, '06-verkosto-fi-390.png') });
});
await openShot('/', 1280, 800, '10-etusivu-en-1280.png');
await openShot('/de/', 1280, 800, '11-etusivu-de-1280.png');
await openShot('/ja/', 1280, 800, '12-etusivu-ja-1280.png');

fs.writeFileSync(path.join(OUT, 'report.json'), JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));
await browser.close();
if (report.errors.length) {
  console.error('PREVIEW VERIFY FAILED:', report.errors);
  process.exit(1);
}
