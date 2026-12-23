// kuvat-ci.mjs <juuriosoite> <kansio>: sääntö 115 (loppunutta ei näy missään, 302 hyllyyn) ja 116 (merkki ja tuote samalla rivillä). Vain lukua.
import { chromium } from 'playwright'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
const [juuri, kansio] = process.argv.slice(2), UUSI = kansio !== 'ennen'
const O = `kuvat-ulos/${kansio}/`; mkdirSync(O, { recursive: true })
const lohkot = readFileSync('src/data/products.ts', 'utf8').replace(/\r/g, '').split(/\n {2}\{\n/).slice(1)
const loput = lohkot.filter((l) => /\n {4}outOfStockSince:/.test(l)).map((l) => l.match(/slug: '([^']+)'/)[1])
const L = ['', 'fi', 'de', 'ja', 'es', 'br', 'cn', 'kr', 'fr', 'it', 'nl', 'sv'], k = (l) => (l ? '/' + l : '')
const loki = []; let v = 0
// 1) ohjaukset ja sivukartta
if (UUSI) {
  const os = loput.flatMap((s) => L.flatMap((l) => [`${k(l)}/product/${s}/`, `${k(l)}/product/${s}`]))
  let ok = 0; const viat = []; const kohteet = new Set()
  await Promise.all([1, 2, 3, 4, 5, 6].map(async () => { while (os.length) { const p = os.shift(); const r = await fetch(juuri + p, { redirect: 'manual' }); const loc = r.headers.get('location') || ''; if (r.status === 302 && /\/(design|clothing|handicrafts|treats|superfoods|gear)\/#\w+$/.test(loc)) { ok++; kohteet.add(loc.replace(/^https?:\/\/[^/]+/, '')) } else viat.push(`${p} ${r.status} ${loc}`) } }))
  for (const p of kohteet) { const r = await fetch(juuri + p.replace(/#.*/, '')); if (r.status !== 200) viat.push(`kohde ${p} ${r.status}`) }
  const kartta = await (await fetch(juuri + '/sitemap.xml')).text(); const kart = loput.filter((s) => kartta.includes(`/product/${s}/`))
  if (viat.length || kart.length) v++
  loki.push(`${viat.length || kart.length ? 'KATSO' : 'OK'} ohjauksia ${ok}, viat ${JSON.stringify(viat.slice(0, 8))}, kohteita ${kohteet.size}, sivukartassa loppuneita ${JSON.stringify(kart)}, osoitteita ${(kartta.match(/<loc>/g) || []).length}`)
}
// 2) sivut
const T = [], P = 'kuivalihakundi-jerky-box', KUVAT = new Set()
const lisaa = (p, w, kuva, koko) => { T.push([p, w, kuva, koko]) }
for (const w of [390, 1280, 2560]) { for (const p of ['/fi/treats/', `/fi/product/${P}/`]) lisaa(p, w, true, true); for (const p of ['/fi/', '/fi/gift-guides/', '/fi/clothing/', '/fi/design/', '/fi/superfoods/']) lisaa(p, w, w !== 2560 || p === '/fi/', w === 1280) }
if (UUSI) {
  lisaa('/fi/treats/', 360, true, true)
  for (const w of [360, 390]) { for (const p of ['handicrafts', 'gear', 'theme/moomin', 'theme/christmas', 'brand/fazer', 'brand/makia', 'luxury', 'clothing', 'design', 'superfoods', 'harvinaiset-muumimukit']) lisaa(`/fi/${p}/`, w, false); for (const l of L) if (l !== 'fi') { lisaa(`${k(l)}/treats/`, w, w === 390 && ['', 'de', 'ja'].includes(l)); lisaa(`${k(l)}/product/${P}/`, w, w === 390 && ['', 'ja', 'fr'].includes(l)) } }
  for (const s of ['sk-poikain-parhaat-berry-jams', 'sk-karl-fazer-gingerbread-bar', 'sk-emendo-christmas-sauna-set', 'sk-karl-fazer-collection-chocolates']) for (const w of [360, 390, 1280]) lisaa(`/fi/product/${s}/`, w, w !== 360)
}
const b = await chromium.launch()
await Promise.all([1, 2, 3, 4].map(async () => { while (T.length) {
  const [p, w, kuva, koko] = T.shift()
  const c = await b.newContext({ viewport: { width: w, height: w < 700 ? 844 : w > 2000 ? 1270 : 900 }, isMobile: w < 700, hasTouch: w < 700, reducedMotion: 'reduce' })
  await c.route('**/*', (r) => (/umami|clarity|googletagmanager|google-analytics/.test(r.request().url()) || !['GET', 'HEAD', 'OPTIONS'].includes(r.request().method()) ? r.abort() : r.continue()))
  await c.addInitScript(() => { const g = Storage.prototype.getItem; Storage.prototype.getItem = function (x) { return /cookie_consent/.test(x) ? 'declined' : /nl_popup|newsletter|promo|nudge/i.test(x) ? String(Date.now()) : g.call(this, x) } })
  const s = await c.newPage(), e = []; s.on('pageerror', (x) => e.push(String(x).slice(0, 120)))
  try {
    const r = await s.goto(juuri + p, { waitUntil: 'load', timeout: 30000 }); await s.waitForTimeout(1200)
    const m = await s.evaluate((loput) => {
      const paa = document.querySelector('main') || document.body, html = document.documentElement.outerHTML
      const linkit = loput.filter((x) => new RegExp(`/product/${x}[/"?#]`).test(html))
      const teksti = /Loppu kaupasta|Loppu kumppanin|Katso vaihtoehdot|Tarkistamme saatavuuden|Out of stock|See alternatives|在庫切れ|품절/i.exec(paa.innerText)?.[0] || ''
      // vajaat rivit: ruudukon viimeisen rivin kortit vs. palstat
      const vajaat = [...paa.querySelectorAll('div.grid')].filter((g) => g.querySelector(':scope > a[href*="/product/"]')).map((g) => { const x = [...g.children].filter((n) => n.offsetParent); const rivi = (n) => Math.round(n.getBoundingClientRect().top); const eka = x.filter((n) => rivi(n) === rivi(x[0])).length, vika = x.filter((n) => rivi(n) === rivi(x[x.length - 1])).length; return vika < eka ? `${g.closest('section')?.id || '-'} ${x.length}: ${vika}/${eka}` : '' }).filter(Boolean)
      // rivien alut ja loput: viiva, tavuviiva tai sana poikki kirjaimen kohdalta
      const viiva = [], tavu = [], poikki = []
      for (const h of paa.querySelectorAll('h1, h3, a.font-body, main p, main dd, main li')) {
        if (!h.offsetParent || h.querySelector('p, li, h3') || h.closest('[data-ad], aside, [class*="rail"]') || (!h.querySelector('.lv-nimi, .hyphens-manual') && h.matches('h3, li')) ) continue
        const vasen = h.getBoundingClientRect().left, w = document.createTreeWalker(h, 4); let n, ed = null; const rg = document.createRange()
        while ((n = w.nextNode())) { const t = n.data; for (let i = 0; i < t.length; i++) { if (/[\u00ad\u2060\s]/.test(t[i])) { if (ed && t[i] === '\u00ad') ed.shy = true; else if (ed && /\s/.test(t[i])) ed.vali = true; continue }
          rg.setStart(n, i); rg.setEnd(n, i + 1); const qs = rg.getClientRects(), q = qs[qs.length - 1]; if (!q || !q.width) continue
          if (n.parentElement.className === 'lv-nimi-viiva') { const s = n.parentElement.closest('.lv-nimi'), alku = s.getBoundingClientRect().left + parseFloat(getComputedStyle(s.firstElementChild).paddingLeft); if (q.left < alku - 1) { ed = null; continue } }
          if (ed && q.top > ed.y + 6) { const pala = t.slice(Math.max(0, i - 12), i + 10); if (t[i] === '-' ) viiva.push('alku ' + pala); else if (ed.ch === '-' && !ed.vali) viiva.push('loppu ' + pala); else if (ed.shy) tavu.push(pala); else if (!ed.vali && /\p{Script=Latin}/u.test(ed.ch) && /\p{Script=Latin}/u.test(t[i]) && ed.n === n) poikki.push(pala) }
          ed = { ch: t[i], y: q.top, n } } }
      }
      const lev = [...paa.querySelectorAll('.lv-nimi, .lv-nimi > span')].filter((x) => x.scrollWidth > x.clientWidth + 1).length
      const u = (a) => [...new Set(a)]
      return { linkit, teksti, vajaat, viiva: u(viiva).slice(0, 10), tavu: u(tavu).slice(0, 10), poikki: u(poikki).slice(0, 10), lev, luettelo: document.querySelectorAll('main dd ul li').length, yli: document.documentElement.scrollWidth - innerWidth }
    }, loput)
    const huono = r.status() !== 200 || m.yli > 0 || e.length || m.linkit.length || m.teksti || m.viiva.length || m.poikki.length || m.lev
    if (huono) v++
    if (kuva) { const n = O + (p.replace(/\W+/g, '_') || '_') + w; await s.screenshot({ path: n + '.jpg', type: 'jpeg', quality: 82 }); if (koko || p.includes('/product/')) { await s.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 700) { scrollTo(0, y); await new Promise((q) => setTimeout(q, 60)) } scrollTo(0, 0) }); await s.waitForTimeout(500); await s.screenshot({ path: n + '-koko.jpg', type: 'jpeg', quality: 74, fullPage: true }) } }
    loki.push(`${huono ? 'KATSO' : 'OK'} ${r.status()} ${w} ${p} ${JSON.stringify({ ...m, e })}`)
  } catch (x) { v++; loki.push(`VIRHE ${w} ${p} ${x.message.slice(0, 140)}`) }
  await c.close()
} }))
await b.close(); const ulos = loki.sort().join('\n') + `\nloppuneita ${loput.length}, vikoja ${v}\n`; writeFileSync(O + 'loki.txt', ulos); console.log(ulos); process.exit(v ? 1 : 0)
