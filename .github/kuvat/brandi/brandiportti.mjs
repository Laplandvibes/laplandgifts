#!/usr/bin/env node
// Brändiportti (Dr. Eggbot 22.12.2026). Löytää koneella ne viat, jotka Vesa on joutunut huomaamaan itse:
// vanha fontti tai logo, tumma kirjepohja, Gmailissa ahdas tai kapeaksi jäävä kirje ja leikkautuvat napit.
// Kuvat tallentuvat kansioon, ja tekijä katsoo ne itse. LÄPI ei tarkoita, että työ on hieno.
//
//   node brandiportti.mjs kirje viesti.html [--otsikko "Aihe"] [--muu-brandi] [--ilman-selainta] [--ulos kansio]
//   node brandiportti.mjs sivu https://osoite/ [toinen osoite] [--ulos kansio]
//   node brandiportti.mjs koodi kansio [toinen kansio]
//   node brandiportti.mjs osat sivuston-kansio [toinen kansio] [--viite haara]     vertaa julkaistun koodin uutiskirjekortin, ponnahduksen ja
//        Verkosto-kuplan lv-opsin yhteisiin osiin ja hylkää sivuston, jolla on oma tai vanha versio. Ei selainta eikä konevuoroa.
//   node brandiportti.mjs --testi          (selaintestit erikseen: brandiportti-testi.mjs)
//
// Selainajot (kirje, sivu) konevuorolla:
//   node C:/Users/pesol/OpenBot/Shared/konevuoro/konevuoro.mjs "Agentti: brändiportti" -- node C:/Users/pesol/OpenBot/Shared/portit/brandiportti.mjs kirje viesti.html
// Paluukoodi 0 = LÄPI, 1 = HYLÄTTY, 2 = käyttövirhe tai ajo ei onnistunut.
import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { chromium as PW } from 'playwright-core';
import { avaaPonnahdus, lueSivusto, mittaaKuvatekstit, mittaaOsat, vertaaOsat, yhteisetTekstit, yhteisetVersiot } from "./yhteiset-osat.mjs";

const BRANDI = "/tmp/fake-brandi";
const VANHA_LOGO = `${BRANDI}/vanha-ennen-20261220`;
const FONTIT = /Bebas\s*Neue|DM\s*Sans/i;
const TUMMAT = "0F172A|0B1220|111C33|05080F|0A0F1C";
const TUMMA_POHJA = new RegExp(`(?:background(?:-color)?\\s*:\\s*|bgcolor=["'])#(?:${TUMMAT})\\b`, "i");
const VANHA_KIRJELOGO = /brand\/email\/(?!uusi\/)[\w./-]+\.(?:png|svg|jpg)/i;
const UUSI_KIRJELOGO = /brand\/email\/uusi\/logo-vaalealle\.png|cid:[\w.@-]*logo/i;
const SEURANTA = /googletagmanager|google-analytics|doubleclick|facebook\.(?:com|net)|hotjar|clarity\.ms|plausible|posthog/i;

const tiedostot = (kansio, ohita = () => false) => fs.readdirSync(kansio, { withFileTypes: true }).flatMap((d) => {
  const p = path.join(kansio, d.name);
  if (ohita(d.name)) return [];
  return d.isDirectory() ? tiedostot(p, ohita) : [p];
});
const tiiviste = (data) => createHash("sha256").update(data).digest("hex");
const viewBox = (svg) => svg.match(/viewBox=["']([^"']+)["']/)?.[1].trim();
const vanhatLogot = () => {
  const luo = (juuri, ohita) => tiedostot(juuri, ohita).filter((f) => /\.(svg|png)$/i.test(f));
  const vanhat = luo(VANHA_LOGO, () => false);
  const uudet = luo(BRANDI, (n) => n.startsWith("vanha-"));
  const merkit = (lista) => new Set(lista.flatMap((f) => {
    const b = fs.readFileSync(f);
    return [tiiviste(b), f.endsWith(".svg") ? viewBox(b.toString("utf8")) : null].filter(Boolean);
  }));
  const uudetMerkit = merkit(uudet);
  return new Set([...merkit(vanhat)].filter((m) => !uudetMerkit.has(m))); // risuaita ei vaihtunut, joten se ei ole vanha
};

/** Gmailin sovellus ei noudata @media-kyselyitä eikä lataa fontteja (Vesan kuva 21.12.2026). */
export function ilmanAtLohkoja(css) {
  let ulos = "", i = 0;
  while (i < css.length) {
    if (css[i] !== "@") { ulos += css[i++]; continue; }
    const auki = css.indexOf("{", i), piste = css.indexOf(";", i);
    if (piste >= 0 && (auki < 0 || piste < auki)) { i = piste + 1; continue; } // @import, @charset
    if (auki < 0) break;
    let syvyys = 1;
    for (i = auki + 1; i < css.length && syvyys; i++) syvyys += css[i] === "{" ? 1 : css[i] === "}" ? -1 : 0;
  }
  return ulos;
}
// Fontti on asennettu tälle koneelle, joten se poistetaan listasta. Muuten kuva näyttäisi paremmalta kuin vastaanottajalla.
export const ilmanOmaaFonttia = (h) => h.replace(/(?:['"]|&quot;|&#39;)?Schibsted Grotesk(?:['"]|&quot;|&#39;)?\s*,\s*/gi, "");
const ilmanLinkkeja = (h, omaFontti = false) => ((s) => (omaFontti ? s : ilmanOmaaFonttia(s)))(h.replace(/<link\b[^>]*>/gi, ""));
export const gmailSovellus = (h) => ilmanLinkkeja(h).replace(/(<style\b[^>]*>)([\s\S]*?)(<\/style>)/gi, (_, a, css, b) => a + ilmanAtLohkoja(css) + b);
// Gmailin kirjoitusikkuna poistaa <style>-lohkon ja näyttää muun omalla perustyylillään (13 px Arial). Vesa lukee luonnokset siinä (23.12.2026).
const GMAILIN_PERUSTYYLI = "<!doctype html><style>body{margin:0;font:13px/1.5 Arial,Helvetica,sans-serif}</style>";
const pelkkaInline = (h, omaFontti) => GMAILIN_PERUSTYYLI + ilmanLinkkeja(h, omaFontti).replace(/<!doctype[^>]*>|<style\b[\s\S]*?<\/style>/gi, "");
/** Kirje niissä muodoissa, joissa se luetaan: versio, sisältö ja leveys. Alle 600 px:n näkymät mitataan, leveämmät vain kuvataan. Kirjoitusikkunassa kirje on 541 px leveä. */
export const kirjeenNakymat = (h) => [["gmail-sovellus", gmailSovellus(h), 360], ["gmail-sovellus", gmailSovellus(h), 390], ["pelkka-inline", pelkkaInline(h), 390],
  ["pelkka-inline", pelkkaInline(h), 541], ["tavallinen", h, 390], ["tavallinen", h, 680], ["tavallinen", h, 1000]];
/** Luettelot mitataan puhelimesta tietokoneeseen, ilman omaa fonttia ja sen kanssa. Kirjoitusikkunassa Vesa näkee oman fontin, koska se on asennettu tälle koneelle. */
export const luettelonVersiot = (h) => [["gmail-sovellus", gmailSovellus(h)], ["pelkka-inline", pelkkaInline(h)], ["pelkka-inline, oma fontti", pelkkaInline(h, true)], ["tavallinen, oma fontti", h]];
const LUETTELOLEVEYDET = [320, 360, 390, 430, 541, 600, 680, 1000];

export function otsikkoviat(otsikko) {
  if (!otsikko?.trim()) return ["otsikko puuttuu, anna --otsikko tai lisää <title>"];
  const viat = [];
  if (/&(?:#x?[0-9a-f]+|[a-z]{2,8});/i.test(otsikko)) viat.push(`otsikossa on HTML-koodia, kirjoita merkki suoraan: ${otsikko.trim()}`);
  if (/^\s*(?:aihe|subject|otsikko)\b/i.test(otsikko)) viat.push(`otsikko alkaa sanalla, joka kuuluu vain omaan muistiinpanoon: ${otsikko.trim()}`);
  if (/Ã.|â€|\uFFFD/.test(otsikko)) viat.push(`otsikon merkit ovat rikki: ${otsikko.trim()}`);
  return viat;
}

export function kirjeenTekstiviat(html, { otsikko, muuBrandi = false } = {}) {
  const viat = otsikkoviat(otsikko ?? html.match(/<title>([\s\S]*?)<\/title>/i)?.[1]);
  if (muuBrandi) return viat;
  if (FONTIT.test(html)) viat.push(`vanha fontti: ${html.match(FONTIT)[0]}`);
  if (!/Schibsted Grotesk/i.test(html)) viat.push("fontti Schibsted Grotesk puuttuu fonttilistasta");
  if (VANHA_KIRJELOGO.test(html)) viat.push(`vanha kirjelogo: ${html.match(VANHA_KIRJELOGO)[0]}`);
  if (!UUSI_KIRJELOGO.test(html)) viat.push("virallinen logo puuttuu (laplandvibes.com/brand/email/uusi/logo-vaalealle.png)");
  if (TUMMA_POHJA.test(html)) viat.push(`tumma pohja tai palkki: ${html.match(TUMMA_POHJA)[0]}`);
  return viat;
}

// Selaimessa ajettavat mittarit. Ne eivät näe tämän tiedoston muuttujia.
export function mittaaKirje() {
  const W = document.documentElement.clientWidth;
  const tyyli = (e) => getComputedStyle(e);
  const siisti = (s) => s.replace(/\s+/g, " ").trim();
  const nakyy = (e) => { const s = tyyli(e), r = e.getBoundingClientRect(); return s.visibility !== "hidden" && s.opacity !== "0" && r.width > 1 && r.height > 1; };
  const oma = (e) => siisti([...e.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join(" "));
  const kaikki = [...document.body.querySelectorAll("*")].filter(nakyy);
  const viat = [], huomiot = [];
  const yli = document.documentElement.scrollWidth - W;
  if (yli > 0) viat.push(`sivu vierii sivulle ${yli} px`);

  const leveydet = kaikki.filter((e) => oma(e).length >= 60).map((e) => { const s = tyyli(e); return e.getBoundingClientRect().width - parseFloat(s.paddingLeft) - parseFloat(s.paddingRight); });
  const levein = Math.max(0, ...leveydet);
  if (leveydet.length && levein < 0.83 * W) viat.push(`leipäteksti on vain ${Math.round(levein)} px leveä eli ${Math.floor((100 * levein) / W)} % näytöstä (vähintään 83 %), reunukset ovat liian isot`);

  const kapeat = new Map();
  for (const e of kaikki) {
    if (siisti(e.innerText || "").length < 25 || e.getBoundingClientRect().width >= 200) continue;
    kapeat.set(e.parentElement, [...(kapeat.get(e.parentElement) || []), e]);
  }
  for (const lapset of kapeat.values()) {
    const r = lapset.map((e) => e.getBoundingClientRect());
    const pari = r.findIndex((a, i) => r.some((b, j) => j > i && Math.abs(a.top - b.top) < 12 && (a.right <= b.left + 1 || b.right <= a.left + 1)));
    if (pari >= 0) viat.push(`kaksi kapeaa palstaa vierekkäin (${Math.round(r[pari].width)} px): "${siisti(lapset[pari].innerText).slice(0, 40)}"`);
  }

  // Rinnakkaiset palstat menevät allekkain, kun tila loppuu. Silloin jokainen täyttää rivin, muuten palstat jäävät kapeiksi keskelle (Vesa 23.12.2026). Nappi ei ole palsta.
  const rinnakkaiset = new Map();
  for (const e of kaikki.filter((e) => e.matches("div,table,td,p,ul") && (tyyli(e).display.startsWith("inline-") || tyyli(e).float !== "none"))) {
    const teksti = siisti(e.innerText || "");
    if (teksti.length >= 25 && ![...e.querySelectorAll("a")].some((a) => siisti(a.innerText) === teksti)) rinnakkaiset.set(e.parentElement, [...(rinnakkaiset.get(e.parentElement) || []), e]);
  }
  for (const [rivi, palstat] of rinnakkaiset) {
    const r = palstat.map((e) => e.getBoundingClientRect()), s = tyyli(rivi), tila = rivi.clientWidth - parseFloat(s.paddingLeft) - parseFloat(s.paddingRight);
    const allekkain = r.length > 1 && r.every((a, i) => r.every((b, j) => i === j || a.bottom <= b.top + 1 || b.bottom <= a.top + 1));
    const kapea = r.findIndex((a) => a.width < 0.95 * tila);
    if (allekkain && kapea >= 0) viat.push(`rinnakkaiset palstat menevät allekkain ja jäävät kapeiksi (${Math.round(r[kapea].width)} px, rivi ${Math.round(tila)} px): "${siisti(palstat[kapea].innerText).slice(0, 40)}"`);
  }

  const pienin = kaikki.filter((e) => oma(e).length >= 3).map((e) => [parseFloat(tyyli(e).fontSize), oma(e).slice(0, 40)]).sort((a, b) => a[0] - b[0])[0];
  if (pienin && pienin[0] < 13) viat.push(`liian pieni teksti ${pienin[0]} px: "${pienin[1]}"`);
  // Teksti, jolle ei ole kirjoitettu kokoa, näkyy kirjoitusikkunassa 13 px:n koossa muun tekstin keskellä (Vesa 23.12.2026). Itse kirjoitettu 13 px on sallittu, koska uutiskirjeiden kuvatiedot ovat siinä koossa.
  const pitkat = kaikki.filter((e) => oma(e).length > 60), koko = (e) => parseFloat(tyyli(e).fontSize), koot = [...new Set(pitkat.map(koko))].sort((a, b) => a - b);
  const kooton = pitkat.find((e) => koko(e) < 14 && !e.closest("[style*='font-size'],[style*='font:'],font[size]"));
  if (kooton && koot.length > 1) viat.push(`leipätekstissä on eri kokoja (${koot.join(", ")} px), kirjoita koko myös tähän: "${oma(kooton).slice(0, 40)}"`);

  for (const a of kaikki.filter((e) => e.tagName === "A" && siisti(e.innerText || ""))) {
    const nappi = [a, a.parentElement].find((e) => {
      if (siisti(e.innerText) !== siisti(a.innerText)) return false;
      const s = tyyli(e);
      return s.backgroundColor !== "rgba(0, 0, 0, 0)" || parseFloat(s.borderTopWidth) >= 1;
    });
    const h = nappi && Math.round(nappi.getBoundingClientRect().height);
    if (h && h < 44) viat.push(`nappi "${siisti(a.innerText)}" on ${h} px korkea (vähintään 44)`);
  }
  for (const k of document.images) {
    if (k.src.startsWith("cid:")) huomiot.push(`upotettu kuva ${k.src} näkyy vasta Gmailissa, katso se sieltä`);
    else if (!k.naturalWidth) viat.push(`kuva ei lataudu: ${k.src.slice(0, 120)}`);
  }
  return { viat, huomiot };
}

/** Selaimessa: luettelot nykyisessä leveydessä. Kohta on <li> tai taulukon rivi, jonka ensimmäisessä solussa on pelkkä pallo. */
export function mittaaLuettelot() {
  const siisti = (s) => (s || "").replace(/\s+/g, " ").trim(), R = (e) => e.getBoundingClientRect(), listat = new Map();
  const lisaa = (lista, pallo, solu) => listat.set(lista, [...(listat.get(lista) || []), [pallo, solu]]);
  const pallosolu = (e) => /^[•●○◦▪■·\s]*$/.test(e.textContent) && !e.querySelector("img") && R(e).width <= 34 && (e.firstElementChild || siisti(e.textContent));
  for (const li of document.querySelectorAll("ul > li")) lisaa(li.parentElement, li, li);
  for (const tr of document.querySelectorAll("tr")) {
    const [a, b] = tr.children;
    if (tr.children.length === 2 && pallosolu(a) && siisti(b.textContent)) lisaa(tr.closest("table"), a.firstElementChild || a, b);
  }
  return [...listat].map(([lista, kohdat]) => {
    const l = R(lista), reuna = R(lista.parentElement).right;
    return { nakyy: l.width > 1 && l.height > 1, vasen: l.left, oikea: l.right, yla: l.top, ala: l.bottom, kohdat: kohdat.map(([pallo, solu]) => {
      const r = document.createRange(), rivit = []; r.selectNodeContents(solu);
      const osat = [...r.getClientRects()].filter((b) => b.width > 1);
      for (const b of osat) if (!rivit.some((y) => Math.abs(y - b.top - b.height / 2) < b.height / 2)) rivit.push(b.top + b.height / 2);
      return { teksti: siisti(solu.textContent), rivit: rivit.length, yli: Math.max(0, ...osat.map((b) => b.right - reuna)), pallo: R(pallo).top };
    }) };
  });
}
/** Rinnakkaisissa luetteloissa jokainen kohta on yhdellä rivillä ja pallot ovat samalla korkeudella (Vesa 23.12.2026: "muuten pallot menee epäjärjestykseen").
 *  Luettelot ovat rinnakkaiset, jos ne ovat vierekkäin jossakin leveydessä. Yksittäisestä luettelosta vain huomautetaan, koska sen kohta voi olla kokonainen lause. */
export function luettelonViat(mittaukset) {
  const vierekkain = (a, b) => a.nakyy && b.nakyy && a.yla < b.ala && b.yla < a.ala && (a.oikea <= b.vasen + 1 || b.oikea <= a.vasen + 1);
  const rinnakkaiset = new Set(mittaukset.flatMap(({ listat }) => listat.flatMap((a, i) => (listat.some((b) => b !== a && vierekkain(a, b)) ? [i] : []))));
  const viat = new Map(), pitkat = [], lyhyt = (s) => s.slice(0, 50), kerran = (laji, vika) => viat.has(laji) || viat.set(laji, vika);
  for (const { versio, W, listat } of mittaukset) {
    for (const [i, a] of listat.entries()) {
      if (!a.nakyy) continue;
      for (const x of a.kohdat) {
        if (x.yli > 1) kerran("yli", `luettelon kohta menee palstan reunan yli (${versio} ${W} px): "${lyhyt(x.teksti)}"`);
        if (x.rivit > 1) pitkat.push({ rinnan: rinnakkaiset.has(i), teksti: x.teksti, W, oma: versio.includes("oma fontti") });
      }
      for (const b of listat.slice(i + 1).filter((b) => vierekkain(a, b))) {
        const n = a.kohdat.findIndex((x, n) => b.kohdat[n] && Math.abs(x.pallo - b.kohdat[n].pallo) > 1);
        if (n >= 0) kerran("pallot", `rinnakkaisten luetteloiden pallot ovat eri korkeudella (${versio} ${W} px): "${lyhyt(a.kohdat[n].teksti)}" ja "${lyhyt(b.kohdat[n].teksti)}"`);
      }
    }
  }
  for (const [teksti, osumat] of Map.groupBy(pitkat.filter((x) => x.rinnan), (x) => x.teksti)) {
    const leveydet = [...new Set(osumat.map((x) => x.W))].sort((a, b) => a - b).join(", ");
    viat.set(teksti, `rinnakkaisen luettelon kohta menee kahdelle riville (${leveydet} px${osumat.every((x) => x.oma) ? ", omalla fontilla" : ""}), lyhennä teksti: "${lyhyt(teksti)}"`);
  }
  const lauseet = [...new Set(pitkat.filter((x) => !x.rinnan && x.W === 541).map((x) => x.teksti))];
  return { viat: [...viat.values()], huomiot: lauseet.length ? [`luettelon ${lauseet.length} kohtaa menee tietokoneella kahdelle riville, lyhennä, jos sisältö ei kärsi: "${lyhyt(lauseet[0])}"`] : [] };
}
/** Kirjeen luettelot sivulla p kaikissa versioissa ja leveyksissä. */
export async function kirjeenLuettelot(p, html) {
  const mittaukset = [];
  for (const [versio, sisalto] of luettelonVersiot(html)) {
    await p.setContent(sisalto, { waitUntil: "load", timeout: 30000 });
    await p.evaluate(() => document.fonts.ready);
    for (const W of LUETTELOLEVEYDET) {
      await p.setViewportSize({ width: W, height: 844 });
      const listat = await p.evaluate(mittaaLuettelot);
      if (!listat.length) return { viat: [], huomiot: [] };
      mittaukset.push({ versio, W, listat });
    }
  }
  return luettelonViat(mittaukset);
}

export function mittaaSivu(W) {
  const siisti = (s) => (s || "").replace(/\s+/g, " ").trim();
  const tyyli = (e) => getComputedStyle(e);
  const nakyy = (e) => { const s = tyyli(e), r = e.getBoundingClientRect(); return s.visibility !== "hidden" && s.opacity !== "0" && r.width > 1 && r.height > 1 && !e.closest("[inert],[aria-hidden=true]"); };
  const nimi = (e) => siisti(e.innerText || e.getAttribute("aria-label") || e.title || e.tagName).slice(0, 40);
  const vierii = (s) => /auto|scroll/.test(s.overflowX + s.overflowY);
  const kaikki = [...document.body.querySelectorAll("*")].filter(nakyy);
  const viat = [], huomiot = [];
  const yli = document.documentElement.scrollWidth - document.documentElement.clientWidth;
  if (yli > 0) viat.push(`sivu vierii sivulle ${yli} px`);

  // Kiinteät ikkunat (evästeet, sovellusmainos, yläpalkki): jokainen nappi on kokonaan näytöllä.
  for (const k of kaikki.filter((e) => /fixed|sticky/.test(tyyli(e).position))) {
    const kr = k.getBoundingClientRect(), piilossa = [];
    // Tarttuva palsta rullaa sivun mukana, kunnes sen yläreuna on tarttumiskohdassa (top), joten sen napit katsotaan siitä hetkestä. Piiloon jää vain ikkunaa
    // korkeamman palstan alaosa (hubin blogi 22.12.2026: viimeiset kumppanit 15 000 px:n päässä). Se haittaa, jos palsta pysyy paikallaan yli näytöllisen.
    // Tämä kokeillaan vierittämällä, koska sivun leikkaava kehys tai lyhyt rinnakkaispalsta estää tarttumisen, vaikka tyyli lupaa sen.
    const kohta = parseFloat(tyyli(k).top), matka = tyyli(k).position === "sticky" && kr.top - kohta > 2 ? kr.top - kohta : 0;
    if (matka) {
      const alussa = scrollY;
      scrollTo({ top: alussa + matka + innerHeight, behavior: "instant" });
      const pysyi = Math.abs(k.getBoundingClientRect().top - kohta) < 2;
      scrollTo({ top: alussa, behavior: "instant" });
      if (!pysyi) continue;
    }
    const [vasen, yla, oikea, ala] = matka ? [-Infinity, -Infinity, Infinity, innerHeight + matka] : [0, 0, W, innerHeight];
    if (kr.right <= vasen || kr.left >= oikea || kr.bottom <= yla || kr.top >= ala) continue; // suljettu valikko
    for (const n of k.querySelectorAll("button,a,input,select")) {
      if (!nakyy(n)) continue;
      const r = n.getBoundingClientRect();
      let x1 = Math.max(vasen, r.left), x2 = Math.min(oikea, r.right), y1 = Math.max(yla, r.top), y2 = Math.min(ala, r.bottom), ohita = false;
      for (let p = n.parentElement; p && p !== k.parentElement; p = p.parentElement) {
        const s = tyyli(p);
        if (vierii(s)) { ohita = true; break; }
        if (/hidden|clip/.test(s.overflowX + s.overflowY)) { const pr = p.getBoundingClientRect(); x1 = Math.max(x1, pr.left); x2 = Math.min(x2, pr.right); y1 = Math.max(y1, pr.top); y2 = Math.min(y2, pr.bottom); }
      }
      const osa = (Math.max(0, x2 - x1) * Math.max(0, y2 - y1)) / (r.width * r.height);
      if (!ohita && osa < 0.95) piilossa.push(`"${nimi(n)}"${matka ? "" : ` näkyy vain ${Math.round(osa * 100)} % (kiinteä ikkuna leikkaa sen)`}`);
    }
    if (!matka) viat.push(...piilossa);
    else if (piilossa.length) viat.push(`tarttuva palsta on ikkunaa korkeampi, ja sen alaosasta jää piiloon ${piilossa.length} linkkiä, viimeisenä ${piilossa.at(-1)}`);
  }

  const vanhat = new Map();
  for (const e of kaikki) {
    const t = siisti([...e.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join(" "));
    if (!t || e.closest("[data-lv-sanamerkki],.notranslate,svg")) continue;
    const f = tyyli(e).fontFamily.split(",")[0].replace(/["']/g, "").trim();
    if (/^(Bebas Neue|DM Sans)$/i.test(f)) vanhat.set(f, [...(vanhat.get(f) || []), t]);
  }
  for (const [f, tekstit] of vanhat) viat.push(`vanha fontti ${f} ${tekstit.length} kohdassa, esim. "${tekstit[0].slice(0, 40)}"`);

  if (W < 600) {
    const pienet = kaikki.filter((e) => e.matches("button,[role=button],input[type=submit],select") || (e.tagName === "A" && (tyyli(e).backgroundColor !== "rgba(0, 0, 0, 0)" || parseFloat(tyyli(e).borderTopWidth) >= 1)))
      .filter((e) => e.getBoundingClientRect().height < 40).map((e) => `${nimi(e)} ${Math.round(e.getBoundingClientRect().height)} px`);
    if (pienet.length) huomiot.push(`matalia nappeja ${pienet.length} (alle 40 px): ${[...new Set(pienet)].slice(0, 6).join(", ")}`);
    for (const r of kaikki.filter((e) => /auto|scroll/.test(tyyli(e).overflowX) && e.scrollWidth > e.clientWidth + 20 && e.clientHeight > 80)) {
      const reuna = r.getBoundingClientRect().right;
      const kurkistaa = [...r.querySelectorAll("*")].some((c) => { const b = c.getBoundingClientRect(); return b.width > 60 && b.width < r.clientWidth && b.left < reuna - 12 && b.right > reuna + 12; });
      if (!kurkistaa) huomiot.push(`rullasta ei näe, että se jatkuu sivulle: ${siisti(r.innerText).slice(0, 40) || `<${r.tagName.toLowerCase()} class="${String(r.className).slice(0, 60)}">`}`);
    }
  }
  const logot = [...document.images].filter((i) => /logo|brand|sanamerkki/i.test(i.src)).map((i) => i.src);
  const svgt = [...document.querySelectorAll("svg[viewBox]")].map((s) => s.getAttribute("viewBox").trim());
  return { viat, huomiot, logot: [...new Set(logot)], svgt: [...new Set(svgt)], jakokuva: document.querySelector('meta[property="og:image"]')?.content };
}

/**
 * Selaimessa: otsikot ja yläosa (Vesa 23.12.2026: "otsikot ihan miten sattuu, eikö meillä ole portteja tälle", säännöt 101 ja 104).
 * Viat: sana katkeaa keskeltä, johdanto on irrallaan otsikon oikealla puolella, yläosa ei mahdu ensimmäiseen ruutuun, otsikko alkaa
 * yläpalkin sisällön vasemmalta puolelta. Huomiot: yksi sana viimeisellä rivillä, otsikko mahtuisi yhdelle riville, kysymysmerkki puuttuu.
 */
export function mittaaOtsikot(W) {
  const siisti = (s) => (s || "").replace(/\s+/g, " ").trim();
  const nakyy = (e) => { const s = getComputedStyle(e), r = e.getBoundingClientRect(); return s.visibility !== "hidden" && s.opacity !== "0" && s.display !== "none" && r.width > 1 && r.height > 1 && !e.closest("[inert],[aria-hidden=true],[role=dialog]"); };
  const kiintea = (e) => { for (let p = e; p; p = p.parentElement) if (/fixed|sticky/.test(getComputedStyle(p).position)) return true; return false; };
  const viat = [], huomiot = [], lyhyt = (e) => siisti(e.innerText).slice(0, 60);
  const otsikot = [...document.querySelectorAll("h1,h2,h3")].filter((e) => nakyy(e) && !kiintea(e) && siisti(e.innerText));
  const rivit = (e) => { const r = document.createRange(); r.selectNodeContents(e); const y = []; for (const b of r.getClientRects()) if (b.width > 1 && !y.some((k) => Math.abs(k - (b.top + b.height / 2)) < b.height / 2)) y.push(b.top + b.height / 2); return y.length; };
  for (const h of otsikot) {
    const s = getComputedStyle(h), n = rivit(h), teksti = lyhyt(h);
    // Sana katkeaa: kaksi peräkkäistä kirjainta samassa sanassa on eri riveillä. Yhdysmerkki, tavuviiva ja kiinan, japanin ja korean kirjoitus ovat sallittuja.
    const kulkija = document.createTreeWalker(h, NodeFilter.SHOW_TEXT);
    let katkennut = null;
    for (let solmu; !katkennut && (solmu = kulkija.nextNode());) {
      for (const m of solmu.data.matchAll(/[\p{Script=Latin}\p{M}\u00AD'’]{4,}/gu)) {
        const r = document.createRange(); let ed = null;
        for (let i = 0; i < m[0].length; i++) {
          r.setStart(solmu, m.index + i); r.setEnd(solmu, m.index + i + 1);
          const b = [...r.getClientRects()].filter((x) => x.width >= 0.5).at(-1); if (!b || m[0][i] === "\u00AD") continue;
          if (ed !== null && b.top - ed > b.height / 2 && m[0][i - 1] !== "\u00AD" && s.hyphens !== "auto") { katkennut = `${m[0].slice(0, i)}|${m[0].slice(i)}`; break; }
          ed = b.top;
        }
        if (katkennut) break;
      }
    }
    if (katkennut) viat.push(`otsikon sana katkeaa keskeltä: "${katkennut}" (${h.tagName.toLowerCase()} "${teksti}")`);
    const viimeinen = siisti(h.innerText).split(/(?<=[.!?])\s+/).at(-1);
    if (/^(Miten|Miksi|Milloin|Missä|Mistä|Mihin|Mitä|Mikä|Millainen|Kuinka|Paljonko|Kannattaako|Onko|Voiko|Saako|Pitääkö)\b/.test(viimeinen) && !/[?:]/.test(viimeinen)) huomiot.push(`kysymysotsikosta voi puuttua kysymysmerkki: "${teksti}"`);
    if (W < 1024) continue;
    const hr = h.getBoundingClientRect();
    // Johdanto omassa palstassaan otsikon oikealla puolella: sama rivi, ei korttia, kuvaa eikä kenttää samassa palstassa.
    for (let p = h; h.tagName !== "H3" && p.parentElement && p.parentElement !== document.body; p = p.parentElement) {
      const vieressa = [...p.parentElement.children].filter((x) => x !== p && nakyy(x)).find((x) => { const r = x.getBoundingClientRect(); return r.left >= p.getBoundingClientRect().right - 2 && r.top < hr.bottom && r.bottom > hr.top; });
      if (!vieressa) continue;
      const teksteja = vieressa.matches("p") ? [vieressa] : [...vieressa.querySelectorAll("p")];
      const muuta = vieressa.matches("img,form,ul,ol,a,button") || vieressa.querySelector("img,svg,form,input,button,a,ul,ol,h2,h3,h4,table");
      if (teksteja.length && !muuta && siisti(vieressa.innerText).length < 260) viat.push(`johdanto on irrallaan otsikon oikealla puolella: "${teksti}" ja "${siisti(vieressa.innerText).slice(0, 50)}"`);
      break;
    }
    if (n > 1 && h.tagName !== "H3") {
      const sanat = siisti(h.innerText).split(" "), k = h.cloneNode(true);
      k.style.cssText += ";position:absolute;visibility:hidden;white-space:nowrap;width:auto;max-width:none"; k.querySelectorAll("br").forEach((b) => b.replaceWith(" ")); h.parentElement.append(k);
      const luonnollinen = k.getBoundingClientRect().width; k.remove();
      let sailio = h; while (sailio.parentElement && sailio.parentElement !== document.body && sailio.parentElement.getBoundingClientRect().width <= 1500) sailio = sailio.parentElement;
      const cs = getComputedStyle(sailio), tila = sailio.getBoundingClientRect().width - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      if (h.tagName === "H2" && luonnollinen <= tila) huomiot.push(`otsikko on ${n} rivillä, vaikka se mahtuisi yhdelle: "${teksti}" (${Math.round(luonnollinen)}/${Math.round(tila)} px)`);
      const r = document.createRange(), loppu = [...h.childNodes].filter((x) => x.nodeType === 3 && x.data.trim()).at(-1);
      if (loppu && sanat.length > 2) { const i = loppu.data.trimEnd().lastIndexOf(" "); if (i > 0) { r.setStart(loppu, i - 1); r.setEnd(loppu, i); const a = r.getBoundingClientRect().top; r.setStart(loppu, i + 1); r.setEnd(loppu, i + 2); if (r.getBoundingClientRect().top - a > 8) huomiot.push(`otsikon viimeisellä rivillä on yksi sana: "${teksti}"`); } }
    }
  }
  const h1 = otsikot.find((e) => e.tagName === "H1");
  if (W >= 1024 && h1) {
    const osio = h1.closest("section,header") || h1.parentElement, r = osio.getBoundingClientRect();
    const isoKuva = [...osio.querySelectorAll("img,video,picture")].some((i) => i.getBoundingClientRect().width > 500);
    if (isoKuva && r.top + scrollY < 200 && r.height < innerHeight * 2 && r.bottom + scrollY > innerHeight + 24) viat.push(`yläosa ei mahdu ensimmäiseen ruutuun: ${Math.round(r.bottom + scrollY)} px, ruutu ${innerHeight} px`);
    const palkki = [...document.querySelectorAll("header a,nav a,header button,nav button")].filter((e) => nakyy(e) && e.getBoundingClientRect().top < 90).map((e) => e.getBoundingClientRect().left);
    if (W >= 1920 && palkki.length && /start|left/.test(getComputedStyle(h1).textAlign)) { const ero = Math.min(...palkki) - h1.getBoundingClientRect().left; if (ero > 40) viat.push(`pääotsikko alkaa ${Math.round(ero)} px yläpalkin sisällön vasemmalta puolelta`); }
  }
  return { viat: [...new Set(viat)], huomiot: [...new Set(huomiot)] };
}

/** Selaimessa: missä kiinteiden osien napit ovat, ja onko evästeikkuna jo näkyvissä. */
function kiinteatNapit() {
  const osat = [...document.body.querySelectorAll("*")].filter((e) => getComputedStyle(e).position === "fixed");
  const nakyvissa = (e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.top < innerHeight && r.bottom > 0; };
  return {
    paikat: osat.flatMap((e) => [...e.querySelectorAll("button,a,input,select")]).map((n) => { const r = n.getBoundingClientRect(); return [r.left, r.top].map(Math.round); }).join(" "),
    evasteet: osat.some((e) => nakyvissa(e) && e.querySelector("button") && /cookie|eväste|クッキー|쿠키/i.test(`${e.ariaLabel} ${e.innerText}`)),
  };
}
/** Evästelippu lähtee nousuun vasta, kun sivu on latautunut, ja on perillä 5–8 sekunnissa (Hero 22.12.2026). Siksi odotetaan, että evästeikkuna on tullut ja
 *  kiinteiden osien napit ovat pysyneet sekunnin paikallaan. Matkalle jäänyt ikkuna mitataan siitä, missä se on. Palauttaa huomion, jos jokin jäi tarkistamatta. */
export async function odotaIkkunat(p) {
  const alku = Date.now();
  let paikat, alkaen = alku;
  for (;;) {
    const nyt = await p.evaluate(kiinteatNapit).catch(() => ({})), kello = Date.now(); // sivu voi vaihtua toiseen kesken odotuksen
    if (nyt.paikat !== paikat) { paikat = nyt.paikat; alkaen = kello; }
    if (kello - alkaen >= 1000 && kello - alku >= (nyt.evasteet ? 2500 : 6000)) return nyt.evasteet ? null : "evästeikkunaa ei tullut 6 sekunnissa, sen napit jäivät tarkistamatta";
    if (kello - alku >= 10000) return "kiinteä ikkuna liikkui vielä 10 sekunnin kohdalla";
    await p.waitForTimeout(200);
  }
}

const selain = async () => PW.launch({ channel: "chrome" });
/** Kolme sivua auki yhtä aikaa samassa selaimessa: ajo on nopea eikä koneen muisti lopu. Tulokset tulevat tehtävien järjestyksessä. */
async function rinnan(tyot, montako = 3) {
  const tulokset = [], jono = tyot.entries();
  await Promise.all(Array.from({ length: montako }, async () => { for (const [i, tyo] of jono) tulokset[i] = await tyo(); }));
  return tulokset;
}
const tulosta = (kohde, viat, huomiot = []) => {
  for (const h of [...new Set(huomiot)]) console.log(`  huomaa  ${h}`);
  for (const v of [...new Set(viat)]) console.log(`  VIKA    ${v}`);
  console.log(`${viat.length ? "HYLÄTTY" : "LÄPI"}  ${kohde}`);
  return viat.length ? 1 : 0;
};

async function kirje(tiedosto, valinnat) {
  const html = fs.readFileSync(tiedosto, "utf8");
  const viat = kirjeenTekstiviat(html, valinnat), huomiot = [];
  if (!valinnat.ilmanSelainta) {
    fs.mkdirSync(valinnat.ulos, { recursive: true });
    const b = await selain();
    try {
      const luettelot = async () => { const p = await b.newPage(), t = await kirjeenLuettelot(p, html); await p.close(); return t; };
      const tulokset = await rinnan([luettelot, ...kirjeenNakymat(html).map(([versio, sisalto, W]) => async () => {
        const p = await b.newPage({ viewport: { width: W, height: 844 }, deviceScaleFactor: W < 500 ? 2 : 1 });
        await p.setContent(sisalto, { waitUntil: "load", timeout: 30000 });
        await p.evaluate(() => document.fonts.ready);
        const t = W < 600 ? await p.evaluate(mittaaKirje) : { viat: [], huomiot: [] };
        await p.screenshot({ path: path.join(valinnat.ulos, `${path.parse(tiedosto).name}-${versio}-${W}.png`), fullPage: true });
        await p.close();
        return { viat: t.viat.map((v) => `${versio} ${W} px: ${v}`), huomiot: t.huomiot };
      })]);
      for (const t of tulokset) { viat.push(...t.viat); huomiot.push(...t.huomiot); }
    } finally { await b.close(); }
    console.log(`Kuvat, katso ne itse: ${valinnat.ulos}`);
  }
  return tulosta(tiedosto, viat, huomiot);
}

async function sivu(osoite, valinnat) {
  const vanhat = vanhatLogot(), viat = [], huomiot = [], logot = new Set(), svgt = new Set();
  const nimi = osoite.replace(/^https?:\/\//, "").replace(/[^\w.-]+/g, "_").replace(/_$/, "").slice(0, 80);
  let jakokuva;
  fs.mkdirSync(valinnat.ulos, { recursive: true });
  const tekstit = await yhteisetTekstit(yhteisetVersiot());
  const b = await selain();
  try {
    const tulokset = await rinnan([360, 390, 768, 1024, 1280, 1920, 2560].map((W) => async () => {
      const p = await b.newPage({ viewport: { width: W, height: W < 600 ? 780 : W === 2560 ? 1270 : 800 }, deviceScaleFactor: W < 600 ? 2 : 1, locale: "fi-FI" });
      await p.route("**/*", (r) => (SEURANTA.test(r.request().url()) ? r.abort() : r.continue()));
      const vastaus = await p.goto(osoite, { waitUntil: "load", timeout: 45000 });
      if (vastaus && !vastaus.ok()) throw new Error(`${osoite} vastasi ${vastaus.status()}`);
      const odotus = await odotaIkkunat(p);
      const t = await p.evaluate(mittaaSivu, W), o = await p.evaluate(mittaaOtsikot, W);
      t.viat.push(...o.viat); t.huomiot.push(...o.huomiot.map((h) => `${W} px: ${h}`));
      await p.screenshot({ path: path.join(valinnat.ulos, `${nimi}-${W}-avautuu.png`) });
      if (W === 390 || W === 1280) {
        await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 700) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); } scrollTo(0, 0); });
        // Vasta vierityksen jälkeen, koska alempana olevat osiot latautuvat silloin.
        t.viat.push(...await p.evaluate(mittaaKuvatekstit));
        const erot = (await p.evaluate(mittaaOsat, tekstit)).erot;
        await p.addStyleTag({ content: "*{animation:none!important}" });
        await p.screenshot({ path: path.join(valinnat.ulos, `${nimi}-${W}-koko.png`), fullPage: true });
        // Oma tai vanha yhteinen osa on tässä huomio, koska sivustot siirtyvät yhteisiin osiin yksi kerrallaan. Tila osat hylkää ne.
        if (W === 1280) {
          if (await avaaPonnahdus(p)) { erot.push(...(await p.evaluate(mittaaOsat, tekstit)).erot.filter((e) => e.startsWith("ponnahdus"))); await p.screenshot({ path: path.join(valinnat.ulos, `${nimi}-${W}-ponnahdus.png`) }); }
          else t.huomiot.push("uutiskirjeen ponnahdus ei auennut, se jäi vertaamatta");
        }
        t.huomiot.push(...erot);
      }
      await p.close();
      return { ...t, W, odotus, viat: t.viat.map((v) => `${W} px: ${v}`) };
    }));
    for (const syy of new Set(tulokset.map((t) => t.odotus).filter(Boolean))) huomiot.push(`${syy} (${tulokset.filter((t) => t.odotus === syy).map((t) => t.W).join(", ")} px)`);
    for (const t of tulokset) {
      viat.push(...t.viat); huomiot.push(...t.huomiot);
      t.logot.forEach((l) => logot.add(l)); t.svgt.forEach((s) => svgt.add(s)); jakokuva ??= t.jakokuva;
    }
  } finally { await b.close(); }
  for (const s of svgt) if (vanhat.has(s)) viat.push(`vanha logo sivun koodissa (viewBox ${s})`);
  for (const l of logot) {
    const data = Buffer.from(await (await fetch(l)).arrayBuffer());
    if (vanhat.has(tiiviste(data)) || (/\.svg/i.test(l) && vanhat.has(viewBox(data.toString("utf8"))))) viat.push(`vanha logo: ${l}`);
  }
  if (jakokuva) {
    const kohde = path.join(valinnat.ulos, `${nimi}-jakokuva${path.extname(new URL(jakokuva).pathname) || ".jpg"}`);
    fs.writeFileSync(kohde, Buffer.from(await (await fetch(jakokuva)).arrayBuffer()));
    huomiot.push(`jakokuvan logon ja aiheen näkee vain katsomalla: ${kohde}`);
  } else huomiot.push("sivulla ei ole jakokuvaa (og:image)");
  console.log(`Kuvat, katso ne itse: ${valinnat.ulos}`);
  return tulosta(osoite, viat, huomiot);
}

/** Sivuston julkaistu koodi yhteisiin osiin. */
let versiot;
function osat(kansio, { viite }) {
  const sivusto = lueSivusto(kansio, viite), t = vertaaOsat(sivusto, versiot ??= yhteisetVersiot());
  return tulosta(`${sivusto.nimi} (${viite ?? "origin/main"} ${sivusto.versio})`, t.viat, t.huomiot);
}

function koodi(kansio) {
  const vanhat = vanhatLogot(), viat = [];
  const ohita = (n) => /^(node_modules|dist|build|\.git|\.next|coverage)$|^_?varmuuskopio|^vanha/i.test(n);
  for (const f of tiedostot(kansio, ohita)) {
    const suhteellinen = path.relative(kansio, f);
    if (/\.(svg|png)$/i.test(f)) {
      const data = fs.readFileSync(f);
      if (vanhat.has(tiiviste(data)) || (f.endsWith(".svg") && vanhat.has(viewBox(data.toString("utf8"))))) viat.push(`vanha logotiedosto ${suhteellinen}`);
    } else if (/\.(html?|tsx?|jsx?|mjs|cjs|css|py)$/i.test(f) && fs.statSync(f).size < 2e6) {
      const sisalto = fs.readFileSync(f, "utf8"), kirjepohja = /role=\\?["']presentation/.test(sisalto);
      sisalto.split("\n").forEach((rivi, i) => {
        for (const [mika, rx] of [["vanha fontti", FONTIT], ["vanha kirjelogo", VANHA_KIRJELOGO], ...(kirjepohja ? [["tumma kirjepohja", TUMMA_POHJA]] : [])]) {
          if (rx.test(rivi)) viat.push(`${mika} ${suhteellinen}:${i + 1}`);
        }
      });
    }
  }
  return tulosta(kansio, viat);
}

/** Yhteisten osien vertailu keksityillä tiedostoilla: [nimi, muutos hyvään sivustoon, odotettu vika tai null]. */
function osienTestit() {
  const nakyma = (a) => `const KIRJE_STYLES = \`${a}\`;\nconst LETTER = {\n  fi: {}\n};\nexport default function P() {}`;
  const V = { "NewsletterPopup.tsx": { nyt: nakyma("uusi"), vanha: (s) => s === "vanha ikkuna" }, "EcosystemMenu.tsx": { nyt: "url(/lv-logo-tumma.svg)", vanha: (s) => s === "vanha valikko" },
    "uutiskirje/UutiskirjeKortti.tsx": { nyt: "kortti", vanha: () => false }, "uutiskirje/tekstit.ts": { nyt: "订阅", vanha: () => false }, "uutiskirje/tyylit.ts": { nyt: "tyylit", vanha: () => false } };
  const hyva = () => ({ nimi: "laplandkoe", julkiset: new Set(["lv-logo-tumma.svg", "lv-logo-vaalea.svg"]), tiedostot: new Map([...Object.entries(V).map(([f, { nyt }]) => [`shared/${f}`, nyt]),
    ["components/Newsletter.tsx", "import K from '../shared/uutiskirje/UutiskirjeKortti';"], ["components/NewsletterPopup.tsx", "import P from '../shared/NewsletterPopup';<SharedNewsletterPopup siteId='x' />"]]) });
  const LOMAKE = "ageConfirmed: true";
  return [
    ["sivusto, jolla on yhteiset osat", () => {}, null],
    ["oma ponnahdus", (s) => s.tiedostot.set("shared/NewsletterPopup.tsx", nakyma("oma")), /ponnahdus: sivuston oma versio/],
    ["vanha ponnahdus", (s) => s.tiedostot.set("shared/NewsletterPopup.tsx", "vanha ikkuna"), /ponnahdus: vanha yhteinen versio/],
    ["ponnahduksen näkymätön ero", (s) => s.tiedostot.set("shared/NewsletterPopup.tsx", `// oma rivi\n${nakyma("uusi")}`), null],
    ["ponnahdus aukeaa eri tahtiin", (s) => s.tiedostot.set("components/NewsletterPopup.tsx", "<SharedNewsletterPopup delaySeconds={25} />"), /eri tahtiin/],
    ["oma aihe väärällä sivustolla", (s) => s.tiedostot.set("components/NewsletterPopup.tsx", "<SharedNewsletterPopup letter={L} />"), /oma aihe/],
    ["oma aihe laplandworkissa", (s) => { s.nimi = "laplandwork-com"; s.tiedostot.set("components/NewsletterPopup.tsx", "<SharedNewsletterPopup letter={L} />"); }, null],
    ["vanha Verkosto-kupla", (s) => s.tiedostot.set("shared/EcosystemMenu.tsx", "vanha valikko"), /Verkosto-kupla: vanha yhteinen versio/],
    ["valikon logo puuttuu", (s) => s.julkiset.delete("lv-logo-tumma.svg"), /logon paikka jää tyhjäksi/],
    ["oma uutiskirjekortti", (s) => { s.tiedostot.set("components/Newsletter.tsx", LOMAKE); s.tiedostot.set("pages/Home.tsx", "import N from '../components/Newsletter'"); }, /sivuston oma kortti/],
    ["vanha yhteinen lohko", (s) => { s.tiedostot.set("shared/NewsletterInline.tsx", LOMAKE); s.tiedostot.set("pages/Home.tsx", "import N from '../shared/NewsletterInline'"); }, /vanha yhteinen lohko/],
    ["käyttämätön vanha lohko", (s) => s.tiedostot.set("shared/NewsletterInline.tsx", LOMAKE), null],
    ["samanniminen tiedosto toisessa kansiossa", (s) => { s.tiedostot.set("shared/NewsletterInline.tsx", LOMAKE); s.tiedostot.set("blog/NewsletterInline.tsx", LOMAKE); s.tiedostot.set("pages/BlogPost.tsx", "import N from '../blog/NewsletterInline'"); }, null],
    ["muu sähköpostilomake", (s) => { s.tiedostot.set("pages/SignIn.tsx", LOMAKE); s.tiedostot.set("App.tsx", "import S from './pages/SignIn'"); }, null],
    ["perinteinen kiina ei ole ero", (s) => { s.perinteinenKiina = true; s.tiedostot.set("shared/uutiskirje/tekstit.ts", "訂閱"); }, null],
    ["kiina eroaa sivustolla, jolla ei ole omaa kiinaa", (s) => s.tiedostot.set("shared/uutiskirje/tekstit.ts", "訂閱"), /uutiskirjekortti: sivuston oma versio/],
  ].map(([nimi, muuta, vika]) => { const s = hyva(); muuta(s); const { viat } = vertaaOsat(s, V); return [`yhteiset osat, ${nimi}`, vika ? viat.length === 1 && vika.test(viat[0]) : viat.length === 0]; });
}

function testi() {
  const hyva = `<html><head><title>Lapin oma kauppa on auki</title><style>td{font-family:'Schibsted Grotesk',Arial}</style></head><body bgcolor="#E4ECF7"><img src="https://laplandvibes.com/brand/email/uusi/logo-vaalealle.png"></body></html>`;
  const css = "td{a:b}@media (max-width:520px){.x{c:d}.y{e:f}}p{g:h}@font-face{src:url(x)}@import 'z';b{i:j}";
  const vaihda = (a, b) => kirjeenTekstiviat(hyva.replace(a, b)).length;
  const tulokset = [
    ["hyvä kirje menee läpi", kirjeenTekstiviat(hyva).length === 0],
    ["HTML-koodi otsikossa", vaihda("Lapin oma", "Lapland&#x27;s own") === 1],
    ["Aihe-sana otsikossa", vaihda("Lapin oma", "Aihe  Lapin oma") === 1],
    ["otsikko puuttuu", vaihda(/<title>.*<\/title>/, "") === 1],
    ["vanha fontti", vaihda("Arial", "'DM Sans'") === 1],
    ["tumma palkki", vaihda('bgcolor="#E4ECF7"', 'bgcolor="#0F172A"') === 1],
    ["vanha logo", vaihda("uusi/logo-vaalealle.png", "laplandvibes-tummalle.png") === 2],
    ["toisen yrityksen kirje ei tarvitse meidän logoa", kirjeenTekstiviat("<title>Tarjous</title>", { muuBrandi: true }).length === 0],
    ["oma fontti poistuu listasta, varafontti jää", ilmanOmaaFonttia(`<td style="font-family:'Schibsted Grotesk',Helvetica,Arial">`) === `<td style="font-family:Helvetica,Arial">`],
    ["@media, @font-face ja @import poistuvat, muu jää", ilmanAtLohkoja(css) === "td{a:b}p{g:h}b{i:j}"],
    ["vanhat logot löytyvät eikä uusi ole niissä", vanhatLogot().size > 10 && !vanhatLogot().has(viewBox(fs.readFileSync(`${BRANDI}/logo-vaalealle.svg`, "utf8")))],
    ...osienTestit(),
  ];
  for (const [n, ok] of tulokset) console.log(`${ok ? "ok  " : "VIKA"} ${n}`);
  return tulokset.every(([, ok]) => ok) ? 0 : 1;
}

/** Komentorivi. Funktiot voi myös tuoda toiseen skriptiin ilman, että mitään ajetaan. */
if (path.resolve(process.argv[1] ?? "").toLowerCase() === fileURLToPath(import.meta.url).toLowerCase()) {
  const argit = process.argv.slice(2);
  const arvo = (nimi) => { const i = argit.indexOf(nimi); return i < 0 ? undefined : argit.splice(i, 2)[1]; };
  const kytkin = (nimi) => { const i = argit.indexOf(nimi); return i >= 0 && argit.splice(i, 1).length > 0; };
  const valinnat = { otsikko: arvo("--otsikko"), ulos: path.resolve(arvo("--ulos") || "brandiportti-kuvat"), muuBrandi: kytkin("--muu-brandi"), ilmanSelainta: kytkin("--ilman-selainta"), viite: arvo("--viite") };
  const [tila, ...kohteet] = argit;
  const ajo = { kirje: (k) => kirje(k, valinnat), sivu: (k) => sivu(k, valinnat), osat: (k) => osat(k, valinnat), koodi }[tila];
  if (tila === "--testi") process.exitCode = testi();
  else if (!ajo || !kohteet.length) { console.error("Käyttö: node brandiportti.mjs kirje|sivu|osat|koodi <kohde> [...]  tai  --testi. Ohje on tiedoston alussa."); process.exitCode = 2; }
  else {
    try {
      let koodiarvo = 0;
      for (const k of kohteet) koodiarvo = Math.max(koodiarvo, await ajo(k));
      process.exitCode = koodiarvo;
    } catch (e) { console.error(`AJO EI ONNISTUNUT, ei tulosta: ${e.message.split("\n")[0]}`); process.exitCode = 2; }
  }
}
