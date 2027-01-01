import SharedNewsletterPopup from '../shared/NewsletterPopup';
import { asetaOstosivut } from '../shared/nostot';
import { useLang } from '../i18n/useLang';
import { POPUP_LETTER } from './newsletterPopupSite';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined;

// Tuotesivulla ei nouse kirjettä eikä sovelluskorttia (sääntö 148 d).
asetaOstosivut(/^\/product\//);

// Ulkoasu ja otsikko ovat verkoston yhteiset, lause, aiheet ja kuvat lahjojen omat (newsletterPopupSite.ts). Muut propsit jäävät
// jaetun komponentin oletuksiksi: tämä on sama #LaplandVibes-kirje, ei oma lahjakirje.
export default function NewsletterPopup() {
  const lang = useLang();
  return (
    <SharedNewsletterPopup
      lang={lang as 'en' | 'fi' | 'de' | 'ja' | 'es' | 'pt-BR' | 'zh-CN' | 'ko' | 'fr' | 'it' | 'nl' | 'sv'}
      siteId="laplandgifts"
      brandWord="GIFTS"
      letter={POPUP_LETTER}
      supabaseUrl={SUPABASE_URL}
      supabaseAnonKey={SUPABASE_ANON_KEY}
    />
  );
}
