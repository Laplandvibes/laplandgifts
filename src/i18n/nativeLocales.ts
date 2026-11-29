/**
 * Reitit, joiden oma sisältö on kirjoitettu vain osalle kielistä. Muut kielet näyttävät
 * englanninkielisen sivun, joten niiden kieliversio viittaa englantiin (canonical) eikä
 * esiinny kieliversioiden listassa (hreflang).
 *
 * 🔴 Tämä on ainoa paikka, jossa lista on. `scripts/build-routes-json.mjs` kirjoittaa sen
 * routes.jsonin `nativeLocales`-kenttään (esirenderöity HTML), ja `Hreflang.tsx` lukee sen
 * selaimessa. Ennen 29.11.2026 lista oli vain build-skriptissä: valmis sivu listasi kaksi
 * kieltä ja selaimen ohjelma kaksitoista (gate:og-js ristiriita 10 sivulla livenä).
 *
 * Kun sivu käännetään kaikille kielille, poista sen rivi täältä.
 * Ei arvoimportteja: build-skripti lataa tämän suoraan Nodella.
 */
export const NATIVE_LOCALES: Readonly<Record<string, readonly string[]>> = {
  '/gift-guides': ['en', 'fi'],
  '/shipping': ['en', 'fi'],
  '/harvinaiset-muumimukit': ['en', 'fi'],
  '/pakuri': ['en', 'fi'],
  // Saksalaiselle ostajalle kirjoitettu opas ("finnische spezialitäten"), sisältö de + en.
  '/finnish-specialties': ['en', 'de'],
}
