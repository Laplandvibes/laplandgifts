import type { Evasteasetukset } from './shared/evasteet/asetukset';

/** Sivuston laplandgifts.com evästeasetukset. Kaikki muu evästelipusta on verkoston yhteistä (src/shared/evasteet). */
export const EVASTEET: Evasteasetukset = {
  avain: 'laplandgifts_cookie_consent',
  ryhmat: [{ tunnus: 'analytics' }, { tunnus: 'marketing' }],
  kaytanto: '/cookie-policy',
  domain: 'laplandgifts.com',
  palvelut: {
    googleAnalytics: 'G-485H5Y4LHP',
    getYourGuide: 'VRMKD7N',
  },
};
