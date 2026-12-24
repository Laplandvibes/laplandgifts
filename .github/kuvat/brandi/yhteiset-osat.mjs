// Brändiportin osa: sivuston yhteiset osat ja tekstit kuvien päällä (säännöt 118 ja 121). Käyttö ja ohje: brandiportti.mjs.
// Malli luetaan joka ajossa lv-opsin päähaarasta, joten portti ei vanhene, kun yhteinen osa muuttuu.
// Mukana: uutiskirjekortti, uutiskirjeen ponnahdus ja Verkosto-kupla. Sovelluskorttia ei verrata, koska se odottaa Vesan päätöstä vaaleasta ilmeestä.
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import path from "node:path";
import { stripTypeScriptTypes } from "node:module";

const LVOPS = "/tmp/fake-lvops";
const PAA = "origin/main";
const OSAT = { ponnahdus: "NewsletterPopup.tsx", valikko: "EcosystemMenu.tsx", kortti: ["uutiskirje/UutiskirjeKortti.tsx", "uutiskirje/tekstit.ts", "uutiskirje/tyylit.ts"] };
const KAIKKI = [OSAT.ponnahdus, OSAT.valikko, ...OSAT.kortti];
/** Sivustot, joiden ponnahduksessa saa olla oma aihe (Vesa 19.12.2026). */
const OMA_AIHE = /laplandwork|laplandweddings|laplandgifts/;
const lf = (s) => s.replace(/\r\n/g, "\n");
const git = (kansio, ...argit) => execFileSync("git", ["-C", kansio, ...argit], { encoding: "utf8", maxBuffer: 1 << 28, stdio: ["ignore", "pipe", "ignore"] });
const gitTiiviste = (s) => createHash("sha1").update(`blob ${Buffer.byteLength(s)}\0`).update(s).digest("hex");
const yrita = (f) => { try { return f(); } catch { return null; } };

/** Yhteisten osien nykyiset ja aiemmat versiot lv-opsista. */
export function yhteisetVersiot() {
  const versiot = {};
  for (const f of KAIKKI) {
    // Historian tiedostot tunnistetaan gitin omasta tiivisteestä, joten yksi kutsu riittää.
    const tunnisteet = new Set(git(LVOPS, "log", "--format=", "--raw", "--no-abbrev", "--no-renames", PAA, "--", `shared/${f}`).split("\n").filter((r) => r.startsWith(":")).map((r) => r.split(/\s+/)[3]));
    versiot[f] = { nyt: lf(git(LVOPS, "show", `${PAA}:shared/${f}`)), vanha: (s) => tunnisteet.has(gitTiiviste(s)),
      edelliset: () => [...tunnisteet].slice(1, 4).map((t) => yrita(() => lf(git(LVOPS, "cat-file", "blob", t)))).filter(Boolean) };
  }
  return versiot;
}
/** Otsikot ja nappien tekstit kielittäin, samoista tiedostoista. */
export async function yhteisetTekstit(versiot) {
  const tuo = (lahde) => import(`data:text/javascript;base64,${Buffer.from(stripTypeScriptTypes(lahde)).toString("base64")}`);
  const { TEKSTIT, OPAS } = await tuo(versiot["uutiskirje/tekstit.ts"].nyt);
  const kirje = versiot[OSAT.ponnahdus].nyt.match(/const LETTER\b[^=]*= (\{[\s\S]*?\n\});/)?.[1];
  if (!kirje) throw new Error("ponnahduksen tekstejä ei löytynyt lv-opsin tiedostosta NewsletterPopup.tsx");
  const { K } = await tuo(`export const K = ${kirje};`);
  return Object.fromEntries(Object.keys(TEKSTIT).map((k) => [k, {
    otsikko: TEKSTIT[k].headline, nappi: TEKSTIT[k].submit, suostumus: TEKSTIT[k].consent, opas: OPAS[k].headline, ikkunanOtsikko: K[k].headline, ikkunanNappi: K[k].submit,
  }]));
}

/** Tiedostot ovat samat kiinankielisiä rivejä lukuun ottamatta. laplandstaysin perinteinen kiina on viimeistelty käsin. */
const vainKiinaEroaa = (a, b) => { const x = a.split("\n"), y = b.split("\n"); return x.length === y.length && x.every((r, i) => r === y[i] || (/\p{Script=Han}/u.test(r) && /\p{Script=Han}/u.test(y[i]))); };
/** Ponnahduksen näkyvä osa: tyylit, kirjeen tekstit ja rakenne. Muu ero on huomio, ei oma versio. */
const nakyva = (s) => [/const KIRJE_STYLES = `[\s\S]*?`;/, /const LETTER\b[\s\S]*?\n\};/, /export default function[\s\S]*$/].map((r) => s.match(r)?.[0] ?? "").join("\n");

/**
 * Sivuston tiedostot yhteisiin osiin. `sivusto` = { nimi, tiedostot: Map(polku src/-kansiosta → sisältö), julkiset: Set(public-polut), perinteinenKiina: kiina on sivustolla perinteisillä merkeillä }.
 * Puhdas funktio, jotta sen voi testata ilman gitiä.
 */
export function vertaaOsat({ nimi, tiedostot, julkiset, perinteinenKiina }, versiot) {
  const viat = [], huomiot = [];
  const malli = (f) => versiot[f].nyt;
  // Käytössä on vain tiedosto, jonka jokin toinen tiedosto tuo. Samanniminen tiedosto toisessa kansiossa ei sekoita tätä.
  const tuodut = new Set();
  for (const [p, s] of tiedostot) for (const [, kohde] of s.matchAll(/(?:from\s*|import\s*\(\s*|import\s+)['"]((?:\.{1,2}|@)\/[^'"]+)['"]/g)) {
    tuodut.add(path.posix.normalize(kohde.startsWith("@/") ? kohde.slice(2) : path.posix.join(path.posix.dirname(p), kohde)).replace(/\.[jt]sx?$/, ""));
  }
  const tuodaan = (polku) => { const kanta = polku.replace(/\.tsx?$/, ""); return tuodut.has(kanta) || tuodut.has(kanta.replace(/\/index$/, "")); };
  const tila = (f, osa) => {
    const s = tiedostot.get(`shared/${f}`);
    if (s === undefined) return "puuttuu";
    if (s === malli(f) || (perinteinenKiina && vainKiinaEroaa(s, malli(f)))) return "sama";
    if (osa === "ponnahdus" && nakyva(s) === nakyva(malli(f))) { huomiot.push(`ponnahdus näyttää samalta, mutta tiedosto eroaa yhteisestä: src/shared/${f}`); return "sama"; }
    const vanha = versiot[f].vanha(s) || (perinteinenKiina && versiot[f].edelliset().some((e) => vainKiinaEroaa(s, e)));
    viat.push(vanha ? `${osa}: vanha yhteinen versio, kopioi uusi lv-opsista: src/shared/${f}` : `${osa}: sivuston oma versio: src/shared/${f}`);
    return "eri";
  };

  // Ponnahdus ja sen kääre
  if (tila(OSAT.ponnahdus, "ponnahdus") === "puuttuu") huomiot.push("sivustolla ei ole uutiskirjeen ponnahdusta");
  for (const [p, s] of tiedostot) {
    const kutsu = p.startsWith("shared/") ? null : s.match(/<(?:Shared)?NewsletterPopup\b[\s\S]*?\/>/)?.[0];
    if (!kutsu) continue;
    const tahti = kutsu.match(/\b(delaySeconds|scrollPercent)=\{[^}]*\}/g);
    if (tahti) viat.push(`ponnahdus: aukeaa eri tahtiin kuin muilla (${tahti.join(", ")}): src/${p}`);
    if (/\bletter=/.test(kutsu) && !OMA_AIHE.test(nimi)) viat.push(`ponnahdus: oma aihe on sallittu vain laplandworkissa, laplandweddingsissä ja laplandgiftsissä: src/${p}`);
    if (/\bdict=/.test(kutsu)) huomiot.push(`ponnahdus: omia tekstejä kentässä dict, tarkista: src/${p}`);
  }

  // Verkosto-kupla ja valikko
  const valikko = tila(OSAT.valikko, "Verkosto-kupla");
  if (valikko === "puuttuu") huomiot.push("sivustolla ei ole Verkosto-valikkoa");
  if (valikko === "sama" && /lv-logo-tumma\.svg/.test(malli(OSAT.valikko)) && !julkiset.has("lv-logo-tumma.svg")) viat.push("Verkosto-valikko: logon paikka jää tyhjäksi, public/lv-logo-tumma.svg puuttuu");

  // Uutiskirjekortti
  for (const f of OSAT.kortti) tila(f, "uutiskirjekortti");
  const kortti = tiedostot.has("shared/uutiskirje/UutiskirjeKortti.tsx") && tuodaan("shared/uutiskirje/UutiskirjeKortti.tsx");
  if (kortti && !julkiset.has("lv-logo-vaalea.svg")) viat.push("uutiskirjekortti: logo puuttuu, lisää public/lv-logo-vaalea.svg");
  const omat = [];
  for (const [p, s] of tiedostot) {
    if (p === `shared/${OSAT.ponnahdus}` || p.startsWith("shared/uutiskirje/") || !p.endsWith(".tsx") || !/ageConfirmed/.test(s) || !tuodaan(p)) continue;
    if (p === "shared/NewsletterInline.tsx") omat.push(`uutiskirjekortti: vanha yhteinen lohko: src/${p}`);
    else if (p.startsWith("blog/")) huomiot.push(`jutun oma kirjelomake: src/${p}`);
    else if (/newsletter|uutiskirje/i.test(p)) omat.push(`uutiskirjekortti: sivuston oma kortti: src/${p}`);
    else huomiot.push(`muu sähköpostilomake: src/${p}`);
  }
  viat.push(...omat);
  if (!kortti && !omat.length) huomiot.push("sivustolla ei ole uutiskirjekorttia");
  return { viat, huomiot };
}

/** Sivuston julkaistu koodi gitistä, ei työpuusta: toisen kesken oleva muutos ei vaikuta tulokseen. */
export function lueSivusto(kansio, viite = PAA) {
  const juuri = git(kansio, "rev-parse", "--show-toplevel").trim();
  const polut = git(juuri, "ls-tree", "-r", "--name-only", viite).split("\n").filter(Boolean);
  const koodi = polut.filter((p) => /^src\/.*\.tsx?$/.test(p) && !/__tests__|\.test\.|\.d\.ts$/.test(p));
  // Yksi git-kutsu kaikille tiedostoille: satojen erillisten kutsujen sijaan ajo kestää noin sekunnin.
  const puskuri = execFileSync("git", ["-C", juuri, "cat-file", "--batch"], { input: koodi.map((p) => `${viite}:${p}`).join("\n") + "\n", maxBuffer: 1 << 29, stdio: ["pipe", "pipe", "ignore"] });
  const tiedostot = new Map();
  let i = 0;
  for (const p of koodi) {
    const nl = puskuri.indexOf(10, i), koko = Number(puskuri.subarray(i, nl).toString().split(" ")[2]);
    if (!Number.isFinite(koko)) { i = nl + 1; continue; }
    tiedostot.set(p.slice(4), lf(puskuri.subarray(nl + 1, nl + 1 + koko).toString("utf8")));
    i = nl + 1 + koko + 1;
  }
  return { nimi: path.basename(juuri), tiedostot, julkiset: new Set(polut.filter((p) => p.startsWith("public/")).map((p) => p.slice(7))), perinteinenKiina: polut.includes("scripts/zh-hant.mjs"), versio: git(juuri, "rev-parse", "--short", viite).trim() };
}

// Selaimessa ajettavat mittarit. Ne eivät näe tämän tiedoston muuttujia.

/** Kuvan päällä ei ole kuvatekstiä, tekijää eikä lisenssiä (sääntö 121). Alaosan rivi "Kuvien tekijät" ja kuvan alla oleva kuvateksti ovat sallittuja, koska ne eivät ole kuvan kohdalla. */
export function mittaaKuvatekstit() {
  const siisti = (s) => (s || "").replace(/\s+/g, " ").trim();
  const MERKINTA = /\bKuva\b|\bCC[ -]?BY\b|\bCC0\b|\b(?:Photo|Foto|Bild|Crédit photo)\s*:|(?:写真|写真提供|图片|사진)\s*[:：]/;
  const KARTTA = ".leaflet-control-attribution,.maplibregl-ctrl-attrib,.mapboxgl-ctrl-attrib,.gm-style"; // kartta-aineiston lisenssi vaatii maininnan kartan päällä
  const nakyy = (e) => (e.checkVisibility ? e.checkVisibility({ opacityProperty: true, visibilityProperty: true }) : e.offsetParent !== null);
  const kuvat = [];
  for (const e of document.body.querySelectorAll("*")) {
    const r = e.getBoundingClientRect();
    if (r.width < 120 || r.height < 80 || !nakyy(e)) continue;
    const tausta = /url\((?!["']?data:image\/svg)[^)]*\.(?:webp|jpe?g|png|avif)/i.test(getComputedStyle(e).backgroundImage);
    if (e.matches("img,video") ? !/\.svg(?:[?#]|$)/i.test(e.currentSrc || e.src || "") : tausta) kuvat.push([e, r]);
  }
  const viat = new Map(), kulkija = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let solmu; (solmu = kulkija.nextNode());) {
    const e = solmu.parentElement;
    if (!MERKINTA.test(solmu.data) || !e || e.closest(`script,style,noscript,${KARTTA}`) || !nakyy(e)) continue;
    const alue = document.createRange(); alue.selectNodeContents(solmu);
    const t = alue.getBoundingClientRect();
    if (t.width < 2 || t.height < 2) continue;
    const osuma = kuvat.find(([k, r]) => {
      if (k.contains(e) && k.matches("body,main,html")) return false; // koko sivun taustakuva
      const ala = Math.max(0, Math.min(t.right, r.right) - Math.max(t.left, r.left)) * Math.max(0, Math.min(t.bottom, r.bottom) - Math.max(t.top, r.top));
      if (ala < 0.5 * t.width * t.height) return false;
      // Oma pinta, joka ulottuu kuvan ulkopuolelle (esimerkiksi kuvan alareunan päälle nouseva kortti), ei ole kuvan päällä oleva teksti.
      for (let p = e; p && !p.contains(k); p = p.parentElement) {
        const vari = getComputedStyle(p).backgroundColor.match(/[\d.]+/g) ?? [], peitto = vari.length === 4 ? Number(vari[3]) : 1, b = p.getBoundingClientRect();
        if (vari.length && peitto >= 0.9 && (b.left < r.left - 4 || b.right > r.right + 4 || b.top < r.top - 4 || b.bottom > r.bottom + 4)) return false;
      }
      return true;
    });
    const teksti = siisti(e.innerText || solmu.data).slice(0, 70);
    if (osuma && !viat.has(teksti)) viat.set(teksti, `kuvan päällä on kuvateksti, tekijä tai lisenssi: "${teksti}" (kuva ${(osuma[0].currentSrc || osuma[0].src || "taustakuva").split("/").pop().slice(0, 50)})`);
  }
  return [...viat.values()];
}

/** Sivun uutiskirjekortti, ponnahdus ja kupla verrattuna malliin. Palauttaa erot ja sen, mitä osia sivulla oli. */
export function mittaaOsat(tekstit) {
  const siisti = (s) => (s || "").replace(/\s+/g, " ").trim(), W = document.documentElement.clientWidth;
  const kieli = ((l) => (/^(pt|br)/.test(l) ? "pt-BR" : /^(zh|cn)/.test(l) ? "zh-CN" : /^(ko|kr)/.test(l) ? "ko" : l.split("-")[0]))((document.documentElement.lang || "en").toLowerCase());
  const T = tekstit[kieli] ?? tekstit.en, erot = [], osat = [];
  const nakyy = (e) => { const r = e.getBoundingClientRect(); return r.width > 1 && r.height > 1 && getComputedStyle(e).visibility !== "hidden"; };
  const fontti = (e) => getComputedStyle(e).fontFamily.split(",")[0].replace(/["']/g, "").trim();
  const napinTeksti = (juuri) => siisti(juuri.querySelector("button[type=submit],form button:last-of-type")?.innerText);
  const vertaa = (osa, mika, on, pitaa) => on === pitaa || erot.push(`${osa}: ${mika} on "${on}", pitää olla "${pitaa}"`);

  for (const osio of [...document.querySelectorAll("section.lvuk")].filter(nakyy)) {
    osat.push("uutiskirjekortti");
    const h = osio.querySelector("h2"), kortti = osio.querySelector(".lvuk-kortti"), otsikko = siisti(h?.innerText);
    if (!h || !kortti) { erot.push("uutiskirjekortti: rakenne eroaa yhteisestä kortista"); continue; }
    if (otsikko !== T.opas) vertaa("uutiskirjekortti", "otsikko", otsikko, T.otsikko);
    if (osio.querySelector("form")) vertaa("uutiskirjekortti", "nappi", napinTeksti(osio), T.nappi);
    if (!["ja", "ko", "zh-CN"].includes(kieli)) vertaa("uutiskirjekortti", "fontti", fontti(h), "Schibsted Grotesk");
    const leveys = Math.min(W - 2 * (W < 640 ? 16 : 32), W >= 1720 && W < 2080 ? 1280 : 1472), oma = kortti.getBoundingClientRect().width;
    if (Math.abs(oma - leveys) > 2) erot.push(`uutiskirjekortti: leveys on ${Math.round(oma)} px, pitää olla ${leveys} px`);
    const logo = osio.querySelector(".lvuk-logo img");
    if (logo?.complete && !logo.naturalWidth) erot.push("uutiskirjekortti: logokuva ei lataudu");
  }
  // Oma kortti tunnistetaan suostumuslauseesta, joka on sama koko verkostossa. Jutun kirjelomake (blog-kirje) on hubin oma, hyväksytty osa.
  const lause = siisti(T.suostumus).slice(0, 36);
  for (const f of [...document.forms].filter((f) => nakyy(f) && siisti(f.innerText).includes(lause) && !f.closest("section.lvuk,.lvk,.blog-kirje,footer"))) {
    const dialogi = f.closest("[role=dialog]"), osio = dialogi ?? f.closest("section,[id*=newsletter]") ?? f.parentElement, h = osio.querySelector("h1,h2,h3");
    const osa = dialogi ? "ponnahdus" : "uutiskirjekortti";
    osat.push(osa);
    erot.push(`${osa}: sivuston oma versio, otsikko "${siisti(h?.innerText).slice(0, 60)}", nappi "${napinTeksti(f)}", leveys ${Math.round(osio.getBoundingClientRect().width)} px, fontti ${fontti(h ?? f)}`);
  }
  for (const k of [...document.querySelectorAll(".lvk-kortti")].filter(nakyy)) {
    if (!k.querySelector("form")) continue;
    osat.push("ponnahdus");
    vertaa("ponnahdus", "otsikko", siisti(k.querySelector(".lvk-otsikko")?.innerText), T.ikkunanOtsikko);
    vertaa("ponnahdus", "nappi", napinTeksti(k), T.ikkunanNappi);
    const oma = Math.round(k.getBoundingClientRect().width), leveys = innerWidth >= 701 ? 640 : W;
    if (Math.abs(oma - leveys) > 2) erot.push(`ponnahdus: leveys on ${oma} px, pitää olla ${leveys} px`);
    if (!["ja", "ko", "zh-CN"].includes(kieli)) vertaa("ponnahdus", "fontti", fontti(k), "Schibsted Grotesk");
  }
  const tyyli = [...document.querySelectorAll("style")].map((s) => s.textContent).find((s) => s.includes(".lv-eco-hint-pill"));
  if (tyyli) {
    osat.push("Verkosto-kupla");
    const vari = tyyli.match(/\.lv-eco-hint-pill\{[^}]*background:\s*(#[0-9a-f]{6})/i)?.[1]?.toUpperCase();
    if (vari !== "#DB2777") erot.push(`Verkosto-kupla: vanha versio, pohja ${vari ?? "ei tiedossa"}, pitää olla pinkki #DB2777`);
  }
  return { erot: [...new Set(erot)], osat: [...new Set(osat)], kieli };
}

/** Vastaa evästekyselyyn "Vain välttämättömät", vierittää loppuun ja odottaa uutiskirjeen ponnahdusta enintään `ms` millisekuntia. Mitään ei lähetetä. */
export async function avaaPonnahdus(p, ms = 7000) {
  const vain = p.locator('[data-lv-cookie-prompt] button[data-t="vain"]').or(p.getByRole("button", { name: /^(Vain välttämättömät|Hylkää|Only necessary|Necessary only|Reject)/i })).first();
  await vain.click({ timeout: 2500 }).catch(() => {});
  const alku = Date.now();
  while (Date.now() - alku < ms) {
    if (await p.locator(".lvk-kortti form, [role=dialog][aria-modal=true] input[type=email]").count()) { await p.waitForTimeout(500); return true; }
    await p.evaluate(() => { const loppu = document.documentElement.scrollHeight; scrollTo({ top: loppu - innerHeight - 200, behavior: "instant" }); setTimeout(() => scrollTo({ top: loppu, behavior: "instant" }), 120); }).catch(() => {});
    await p.waitForTimeout(400);
  }
  return false;
}
