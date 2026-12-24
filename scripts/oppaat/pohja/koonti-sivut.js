// Kiinteäsivuisen oppaan sovitus selaimessa: jokaiselle arkille valitaan suurin kuva, joka mahtuu, ja vapaa tila jaetaan lohkojen väliin.
(function () {
  const cfg = window.__OPAS__;
  const MM = 96 / 25.4;
  const sivut = [...document.querySelectorAll('#book > .page')];
  const inner = (p) => p.querySelector('.inner');
  const mahtuu = (p) => { const i = inner(p); return i.scrollHeight <= i.clientHeight + 1; };
  const taytto = (p) => { const i = inner(p); const l = [...i.children].pop(); return l ? (l.getBoundingClientRect().bottom - i.getBoundingClientRect().top) / i.clientHeight : 0; };
  const raportti = { sivuja: sivut.length, viat: [], sivut: [], kuvat: {} };

  for (const p of sivut) {
    const a = p.querySelector('.ark'); if (!a) continue;
    const kuva = a.querySelector(':scope .lede > figure img');
    if (kuva) {
      const suhde = kuva.naturalWidth / kuva.naturalHeight;
      const rajaa = kuva.dataset.rajaa === '1';
      const pakko = a.dataset.pakko;
      let ok = false;
      if (suhde >= 1.25 && pakko !== 'M') {
        a.dataset.v = 'L'; ok = mahtuu(p);
        if (!ok && rajaa) {
          const taysi = 180 / suhde;
          for (let h = Math.floor(taysi); h >= Math.max(68, taysi * 0.62) && !ok; h -= 2) { a.dataset.v = 'C'; a.style.setProperty('--kh', h + 'mm'); ok = mahtuu(p); }
          if (ok) kuva.dataset.rajattu = '1';
        }
      }
      if (!ok) {
        a.dataset.v = 'M';
        for (let w = suhde < 1 ? 82 : Number(a.dataset.levein || 112); w >= 46 && !ok; w -= 2) { a.style.setProperty('--kw', w + 'mm'); ok = mahtuu(p); }
      }
    }
  }
  for (const p of sivut) {
    const i = inner(p); if (!i || p.classList.contains('back')) continue;
    let x = 0; let y = cfg.vali || 7;
    for (let k = 0; k < 9; k++) { const m = (x + y) / 2; i.style.setProperty('--gap', m.toFixed(3) + 'mm'); if (mahtuu(p) && taytto(p) <= 0.985) x = m; else y = m; }
    i.style.setProperty('--gap', x.toFixed(3) + 'mm');
  }
  const sivuNro = {};
  sivut.forEach((p, i) => {
    const n = i + 1;
    const pn = p.querySelector('.run-foot .pn'); if (pn) pn.textContent = String(n);
    const fl = p.querySelector('.run-foot .fl'); if (fl) fl.textContent = cfg.alarivi;
    if (p.id) sivuNro[p.id] = n;
  });
  document.querySelectorAll('[data-pageref]').forEach((e) => { const n = sivuNro[e.dataset.pageref]; if (!n) raportti.viat.push('sivuviite puuttuu: ' + e.dataset.pageref); else e.textContent = String(n); });

  const kaytetyt = {};
  sivut.forEach((p, i) => p.querySelectorAll('img[data-credit]').forEach((k) => {
    const a = k.dataset.credit; (kaytetyt[a] = kaytetyt[a] || []).push(i + 1);
    const r = k.getBoundingClientRect(); const lev = Math.max(r.width, k.dataset.rajattu ? r.height * k.naturalWidth / k.naturalHeight : 0);
    raportti.kuvat[a] = Math.max(raportti.kuvat[a] || 0, Math.round(lev));
    if (k.dataset.rajattu) { const c = document.querySelector('.credits .c[data-img="' + a + '"] .raj'); if (c && !c.textContent) c.textContent = ', ' + cfg.rajattu; }
  }));
  const rivit = [];
  document.querySelectorAll('.credits .c').forEach((r) => { const pp = kaytetyt[r.dataset.img]; if (!pp) { r.remove(); return; } r.querySelector('.pg').textContent = [...new Set(pp)].join(', '); rivit.push([Math.min(...pp), r]); });
  rivit.sort((a, b) => a[0] - b[0]).forEach(([, r]) => r.parentNode.appendChild(r));

  sivut.forEach((p, i) => {
    const inn = inner(p); if (!inn) return; const n = i + 1;
    const a = p.querySelector('.ark');
    raportti.sivut.push({ n, taytto: Math.round(taytto(p) * 100), kuva: a ? (a.dataset.v || '') + (a.dataset.v === 'M' ? a.style.getPropertyValue('--kw') : a.dataset.v === 'C' ? a.style.getPropertyValue('--kh') : '') : '', vali: inn.style.getPropertyValue('--gap') });
    if (inn.scrollHeight > inn.clientHeight + 1) raportti.viat.push('s. ' + n + ' ei mahdu, yli ' + Math.round((inn.scrollHeight - inn.clientHeight) / MM) + ' mm');
    const oikea = inn.getBoundingClientRect().right;
    inn.querySelectorAll('table, td, th, p, li, dd, dt, h1, h2, h3, .card, figure').forEach((e) => {
      const r = e.getBoundingClientRect();
      if (r.width > 0 && r.right > oikea + 1) raportti.viat.push('s. ' + n + ' reunan yli: ' + (e.textContent || '').trim().slice(0, 40));
      if (/^T[DH]$/.test(e.tagName) && e.scrollWidth > e.clientWidth + 1) raportti.viat.push('s. ' + n + ' solu yli: ' + (e.textContent || '').trim().slice(0, 40));
    });
  });
  // Kannen teksti ei saa mennä kuvan päälle.
  const k = document.querySelector('.cover');
  if (k) { const t = k.querySelector('.cv-lead').getBoundingClientRect().bottom; const f = k.querySelector('.cv-foot').getBoundingClientRect().top; if (t > f - 8) raportti.viat.push('kansi: teksti osuu kuvaan, tilaa puuttuu ' + Math.round((t - f + 8) / MM) + ' mm'); }
  window.__RAPORTTI__ = raportti;
})();
