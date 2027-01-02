import { useLang, type Lang } from '../i18n/useLang'
import { SUPABASE_URL, SUPABASE_ANON_KEY } from '../lib/supabase';
import { trackNewsletterSignup } from '../lib/analytics'
import { COPY } from '../locales/copy'
import UutiskirjeKortti from '../shared/uutiskirje/UutiskirjeKortti'

// Molemmat oppaat ovat englanniksi. Englanninkielisellä sivulla riviä ei ole.
const OPPAIDEN_KIELI: Partial<Record<Lang, string>> = {
  fi: 'Oppaat ovat englanniksi.',
  de: 'Die Ratgeber sind auf Englisch.',
  sv: 'Guiderna är på engelska.',
  ja: 'ガイドは英語で書かれています。',
  es: 'Las guías están en inglés.',
  'pt-BR': 'Os guias estão em inglês.',
  'zh-CN': '指南为英文版。',
  ko: '가이드는 영어로 되어 있습니다.',
  fr: 'Les guides sont en anglais.',
  it: 'Le guide sono in inglese.',
  nl: 'De gidsen zijn in het Engels.',
}

export default function Newsletter() {
  const lang = useLang()
  const t = COPY[lang].newsletter
  return (
    <UutiskirjeKortti
      siteId="laplandgifts"
      source="laplandgifts-website"
      lang={lang}
      intro={{ [lang]: t.body }}
      guides={[
        { href: '/guides/The-Secret-Craft-Guide-2026.pdf', label: t.btnSecret },
        { href: '/guides/7-Days-of-Lapland-Magic-2026a.pdf', label: t.btnSeven },
      ]}
      guidesNote={OPPAIDEN_KIELI[lang]}
      supabaseUrl={SUPABASE_URL}
      supabaseAnonKey={SUPABASE_ANON_KEY}
      onSubscribed={() => trackNewsletterSignup('laplandgifts-guides')}
    />
  )
}
