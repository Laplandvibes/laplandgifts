import fs from 'node:fs'; import path from 'node:path'; import { chromium as KONE } from 'playwright-core';
const chromium = { launch: (o = {}) => KONE.launch({ channel: 'chrome', ...o }) };
const [baseUrl, outDir] = process.argv.slice(2);
const SEURANTA = /googletagmanager|google-analytics|doubleclick|facebook\.(?:com|net)|hotjar|clarity\.ms|plausible|posthog|umami/i;
const KIELET = [['fi','/fi','fi-FI'],['en','','en-US'],['de','/de','de-DE'],['ja','/ja','ja-JP']];
const SIVUT = [['etusivu','/'],['kategoria','/design/'],['tuote','/product/arabia-moomin-figurine-moomintroll/'],['putiikki','/boutique/siida-shop/'],['lahjaoppaat','/gift-guides/']];
fs.mkdirSync(outDir,{recursive:true}); const report=[]; const issues=[];
const browser = await chromium.launch();
try {
  for (const [lang,prefix,locale] of KIELET) {
    const ctx = await browser.newContext({ viewport:{width:2560,height:1270}, deviceScaleFactor:1, locale });
    for (const [name,route] of SIVUT) {
      const p = await ctx.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(e.message));
      await p.route('**/*', r=>SEURANTA.test(r.request().url())?r.abort():r.continue());
      try {
        const resp = await p.goto(`${baseUrl}${prefix}${route}`, { waitUntil:'load', timeout:45000 });
        const status = resp?resp.status():0;
        await p.evaluate(()=>document.fonts.ready).catch(()=>{});
        await p.waitForTimeout(700);
        const btn = p.locator('.lvl-kyltti [data-t="vain"], [data-lv-cookie-prompt] button[data-t="vain"], [data-lv-cookie-prompt] button').first();
        if (await btn.count()) await btn.click({timeout:1000}).catch(()=>{});
        await p.locator('.lvk-kiinni, .lvn-kiinni').first().click({timeout:600}).catch(()=>{});
        await p.waitForTimeout(200);
        await p.evaluate(async()=>{ document.querySelectorAll('img').forEach(i=>{if(i.loading==='lazy')i.loading='eager';}); await new Promise(r=>setTimeout(r,400)); });
        await p.addStyleTag({content:'*{animation:none!important;transition:none!important}.lvl,.lvk,.lvn{display:none!important}.lux-rise{opacity:1!important;transform:none!important}.lux-scene{opacity:0!important}.lux-scene:first-of-type{opacity:1!important}.lux-caption{opacity:0!important}.lux-caption:first-of-type{opacity:1!important}'});
        const m = await p.evaluate(()=>({overflow:document.documentElement.scrollWidth-document.documentElement.clientWidth,h1:(document.querySelector('h1')?.innerText||'').trim().slice(0,70),broken:[...document.images].filter(i=>i.complete&&i.naturalWidth===0&&i.getBoundingClientRect().width>0).length}));
        const file=`elava-${lang}-${name}-2560.jpg`;
        await p.screenshot({path:path.join(outDir,file),fullPage:false,type:'jpeg',quality:85});
        report.push({lang,name,status,...m,errors:errs.length,file});
        if(status!==200)issues.push(`${lang} ${name} 2560: HTTP ${status}`);
        if(m.overflow>1)issues.push(`${lang} ${name} 2560: overflow ${m.overflow}`);
        if(m.broken)issues.push(`${lang} ${name} 2560: broken ${m.broken}`);
        if(errs.length)issues.push(`${lang} ${name} 2560: errors ${errs.join(' | ')}`);
        console.log(` ok ${lang} ${name} HTTP ${status} ov=${m.overflow} broken=${m.broken}`);
      } catch(e){ issues.push(`${lang} ${name} 2560: ${e.message}`); console.log(' !',e.message); }
      finally { await p.close(); }
    }
    await ctx.close();
  }
} finally { await browser.close(); }
fs.writeFileSync(path.join(outDir,'_raportti-elava-2560.json'),JSON.stringify({baseUrl,report,issues},null,2));
console.log(`Valmis 2560: ${report.length} sivua, ${issues.length} havaintoa.`); issues.forEach(i=>console.log(' ! '+i)); if(issues.length)process.exit(1);
