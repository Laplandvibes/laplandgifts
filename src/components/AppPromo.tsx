/**
 * laplandgifts: appimainoksen aihe. Komponentti on jaettu — src/shared/appPromo/ on lv-opsin shared/appPromo/:n vendoroitu
 * kopio, jota ei muokata täällä (gate:apppromo-kopiot vertaa tavuilleen; muutos kanoniseen ja `node scripts/rollout_apppromo.mjs`).
 * Sivustokohtainen valinta kuuluu tähän tiedostoon. Aihe on kirjattu lv-opsin scripts/sivustot.json:iin (appiAihe).
 */
import { AppPromoNudge as Nudge, AppPromoVaalea } from '../shared/appPromo/AppPromo';

const FOCUS = 'general';

export function AppPromoHero() {
  // Kuvat ovat nykyisestä vaaleasta sovelluksesta: Nyt kohteessa ja Sää (sama kuin laplandtransport).
  return <AppPromoVaalea focus={FOCUS} kuvat={['now', 'weather']} />;
}

export function AppPromoNudge() {
  return <Nudge focus={FOCUS} />;
}
