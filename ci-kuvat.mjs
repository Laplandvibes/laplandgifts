// kuvat.mjs <juuriosoite> <kansio>: loppuneiden tuotteiden sivut 390 ja 1280 px. Tarkistaa: tuotesivulla ei ostonappia eikä hintaa, merkki ja vaihtoehdot näkyvät; saatavilla olevalla ostonappi. Vain lukua.
import { chromium } from 'playwright'
import { mkdirSync, readFileSync } from 'node:fs'
const [juuri, kansio] = process.argv.slice(2)
const O = `kuvat-ulos/${kansio}/`; mkdirSync(O, { recursive: true })
const lahde = readFileSync('src/data/products.ts', 'utf8').replace(/\r/g, '')
const lohkot = lahde.split(/\n {2}\{\n/).slice(1)
const loput = lohkot.filter((l) => /\n {4}outOfStockSince:/.test(l)).map((l) => l.match(/slug: '([^']+)'/)[1])
const muu = lohkot.find((l) => !/outOfStockSince:/.test(l) && /partnerId: 'suomikauppa'/.test(l)).match(/slug: '([^']+)'/)[1]
const L = ['', 'fi', 'de', 'ja', 'es', 'br', 'cn', 'kr', 'fr', 'it', 'nl', 'sv']
const esim = loput.includes('sk-fazer-christmas-box') ? 'sk-fazer-christmas-box' : loput[0]
const T = []
// Jokainen loppunut suomeksi 390 px, yksi tuote 12 kielellä 390 px, ja mallisivut kummallakin leveydellä.
for (const s of loput) T.push([`/fi/product/${s}/`, 390, 'loppu', s === esim])
for (const l of L) if (l !== 'fi') T.push([`${l ? '/' + l : ''}/product/${esim}/`, 390, 'loppu', ['', 'de', 'ja', 'fr', 'nl'].includes(l)])
for (const p of [`/fi/product/${esim}/`, `/product/${esim}/`, `/de/product/${esim}/`]) T.push([p, 1280, 'loppu', true])
for (const p of ['/fi/clothing/', '/fi/superfoods/', '/fi/gear/', '/fi/treats/', '/fi/design/', '/fi/theme/moomin/', '/de/treats/', '/nl/superfoods/', '/sv/treats/']) for (const w of [360, 390]) T.push([p, w, 'lista', p.includes('treats')])
for (const w of [390, 1280]) for (const p of ['/fi/', '/fi/treats/', '/fi/theme/moomin/', '/fi/gift-guides/']) T.push([p, w, 'lista', true])
for (const p of ['/fi/', '/fi/treats/', `/fi/product/${esim}/`]) T.push([p, 2560, p.includes('product') ? 'loppu' : 'lista', true])
T.push([`/fi/product/${muu}/`, 390, 'ostettava', true], [`/fi/product/${muu}/`, 1280, 'ostettava', true])
const b = await chromium.launch(); let v = 0; const loki = []
await Promise.all([1, 2, 3, 4].map(async () => { while (T.length) {
  const [p, w, laji, kuva] = T.shift()
  const c = await b.newContext({ viewport: { width: w, height: w < 700 ? 844 : w > 2000 ? 1270 : 900 }, isMobile: w < 700, hasTouch: w < 700, reducedMotion: 'reduce' })
  await c.route('**/*', (r) => (/umami|clarity|googletagmanager|google-analytics/.test(r.request().url()) || !['GET', 'HEAD', 'OPTIONS'].includes(r.request().method()) ? r.abort() : r.continue()))
  await c.addInitScript(() => { const g = Storage.prototype.getItem; Storage.prototype.getItem = function (k) { return /cookie_consent/.test(k) ? 'declined' : /nl_popup|promo|nudge/i.test(k) ? String(Date.now()) : g.call(this, k) } })
  const s = await c.newPage(), e = []; s.on('pageerror', (x) => e.push(String(x).slice(0, 120)))
  try {
    const r = await s.goto(juuri + p, { waitUntil: 'load', timeout: 30000 }); await s.waitForTimeout(1200)
    const m = await s.evaluate(() => {
      const paa = document.querySelector('main') || document.body
      const osto = [...paa.querySelectorAll('a[rel*="sponsored"]')].filter((a) => a.className.includes('bg-amber')).length
      const merkit = [...paa.querySelectorAll('span.bg-gray')].filter((x) => x.offsetParent).length
      const laatikko = [...paa.querySelectorAll('section.bg-card h2')].map((h) => h.textContent)[0] || ''
      const rikki = [...paa.querySelectorAll('span.bg-gray')].filter((x) => x.offsetParent && (x.scrollWidth > x.clientWidth + 1 || x.getBoundingClientRect().height > 30)).length
      // Nimen katkokset: sana katkeaa kirjaimen kohdalta ilman tavuviivaa, tai rivi päättyy yksinäiseen viivaan.
      const katkos = []
      for (const h of paa.querySelectorAll('h3, main p, main dd')) { if (!h.offsetParent) continue; const w = document.createTreeWalker(h, 4); let n; while ((n = w.nextNode())) { const t = n.data; let ed = null; const r = document.createRange(); for (let i = 0; i < t.length; i++) { if (/[\u00ad\u2060\s]/.test(t[i])) continue; r.setStart(n, i); r.setEnd(n, i + 1); const y = r.getBoundingClientRect().top; if (ed !== null && y > ed.y + 6) { const vali = t.slice(ed.i + 1, i); if ((!vali && /\p{L}/u.test(t[ed.i]) && /\p{L}/u.test(t[i])) || (/^-$/.test(t[ed.i]) && /(^|\s)$/.test(t.slice(0, ed.i)))) katkos.push(t.slice(Math.max(0, ed.i - 14), i + 8)) } ed = { i, y } } } }
      return { osto, merkit, laatikko, rikki, katkos: [...new Set(katkos)].slice(0, 12), tarjous: [...document.querySelectorAll('script[type="application/ld+json"]')].some((x) => /"@type":\s*"Offer"/.test(x.textContent)), yli: document.documentElement.scrollWidth - innerWidth }
    })
    const huono = r.status() !== 200 || m.yli > 0 || m.rikki || e.length || (laji === 'loppu' && (m.osto || !m.laatikko || m.tarjous)) || (laji === 'ostettava' && (!m.osto || m.laatikko))
    if (huono) v++
    if (kuva) { const n = O + (p.replace(/\W+/g, '_') || '_') + w; await s.screenshot({ path: n + '.jpg', type: 'jpeg', quality: 82 }); if (laji !== 'lista') await s.screenshot({ path: n + '-koko.jpg', type: 'jpeg', quality: 78, fullPage: true }) }
    loki.push(`${huono ? 'KATSO' : 'OK'} ${r.status()} ${w} ${p} ${JSON.stringify({ ...m, e })}`)
  } catch (x) { v++; loki.push(`VIRHE ${w} ${p} ${x.message.slice(0, 140)}`) }
  await c.close()
} }))
await b.close(); mkdirSync(O, { recursive: true }); (await import('node:fs')).writeFileSync(O + 'loki.txt', loki.sort().join('\n') + '\nvikoja ' + v + '\n'); console.log(loki.sort().join('\n')); console.log('loppuneita', loput.length, 'vikoja', v); process.exit(v ? 1 : 0)
