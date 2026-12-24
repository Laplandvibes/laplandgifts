import { chromium as KONE } from 'playwright-core';
const chromium = { launch: (o = {}) => KONE.launch({ channel: 'chrome', ...o }) };
const base = 'https://uusi-ilme.laplandgifts.pages.dev';
const cases = [
  ['ja', '/ja/', 768], ['it', '/it/', 768], ['fi', '/fi/', 768],
  ['nl', '/nl/', 1280], ['de', '/de/', 1280], ['fi', '/fi/', 1280], ['nl', '/nl/', 390],
];
const browser = await chromium.launch();
for (const [lang, route, W] of cases) {
  const ctx = await browser.newContext({ viewport: { width: W, height: W < 600 ? 844 : 900 }, locale: lang === 'ja' ? 'ja-JP' : lang === 'de' ? 'de-DE' : lang === 'it' ? 'it-IT' : lang === 'nl' ? 'nl-NL' : 'fi-FI' });
  const p = await ctx.newPage();
  await p.goto(base + route, { waitUntil: 'load', timeout: 45000 }).catch(e => console.log('goto error', e.message));
  await p.evaluate(() => document.fonts.ready).catch(() => {});
  await p.waitForTimeout(900);
  const b = p.locator('.lvl-kyltti [data-t="vain"], [data-lv-cookie-prompt] button[data-t="vain"], [data-lv-cookie-prompt] button').first();
  if (await b.count()) await b.click({ timeout: 1000 }).catch(() => {});
  await p.waitForTimeout(200);
  const res = await p.evaluate(() => {
    const vw = document.documentElement.clientWidth;
    const over = [];
    for (const el of document.querySelectorAll('body *')) {
      if (!(el instanceof HTMLElement)) continue;
      const cs = getComputedStyle(el);
      if (cs.display === 'none' || cs.visibility === 'hidden' || cs.position === 'fixed') continue;
      const r = el.getBoundingClientRect();
      if (r.width > 0 && (r.right > vw + 0.5 || r.left < -0.5)) {
        if (['SCRIPT','STYLE','LINK','META'].includes(el.tagName)) continue;
        over.push({ tag: el.tagName, cls: String(el.className).slice(0, 90), id: el.id, left: Math.round(r.left), right: Math.round(r.right), w: Math.round(r.width), text: (el.innerText || '').trim().slice(0, 70) });
      }
    }
    // dedupe keep innermost? just take first 25 deepest? Print all limited
    const orphans = [];
    for (const el of document.querySelectorAll('main h1, main h2, main h3, main a, main button')) {
      if (!el.offsetParent) continue;
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      let n;
      while ((n = walker.nextNode())) {
        for (const m of n.data.matchAll(/[\p{L}]{5,}/gu)) {
          const g = document.createRange(); g.setStart(n, m.index); g.setEnd(n, m.index + m[0].length);
          const rects = [...g.getClientRects()].filter(r => r.width > 0.5);
          if (rects.length > 1) {
            const maxBottom = Math.max(...rects.map(r => r.bottom));
            const last = rects.filter(r => Math.abs(r.bottom - maxBottom) < 2);
            const lastW = last.reduce((s, r) => s + r.width, 0);
            const lastChars = [...m[0]];
            // measure last glyph width
            const lr = document.createRange(); lr.setStart(n, m.index + m[0].length - 1); lr.setEnd(n, m.index + m[0].length);
            const lastChar = lr.getBoundingClientRect();
            if (lastW <= lastChar.width * 2.2) orphans.push({ word: m[0], lastW: Math.round(lastW), chW: Math.round(lastChar.width), lineTops: [...new Set(rects.map(r => Math.round(r.top)))] });
          }
        }
      }
    }
    const occ = [...document.querySelectorAll('.lg-tilaisuus h3')].map(h => {
      const r = document.createRange(); r.selectNodeContents(h);
      const lines = [...new Set([...r.getClientRects()].filter(x => x.width > 1).map(x => Math.round(x.top)))];
      return { text: h.innerText, w: Math.round(h.getBoundingClientRect().width), h: Math.round(h.getBoundingClientRect().height), lines: lines.length };
    });
    return { vw, sw: document.documentElement.scrollWidth, over: over.slice(0, 40), orphans, occ };
  });
  console.log('====', lang, route, W, 'vw', res.vw, 'sw', res.sw);
  for (const o of res.over) console.log(' OVER', JSON.stringify(o));
  for (const o of res.orphans) console.log(' ORPHAN', JSON.stringify(o));
  for (const o of res.occ) if (/Firmen|Relatie|geschenk/i.test(o.text)) console.log(' OCC', JSON.stringify(o));
  await ctx.close();
}
await browser.close();
