import { useEffect, useRef, useState } from 'react'
import { Mail, ArrowRight, BookOpen, Map } from 'lucide-react'
import { trackNewsletterSignup } from '../lib/analytics'
import { useLang, useLocalePath } from '../i18n/useLang'
import type { Lang } from '../i18n/useLang'
import { COPY } from '../locales/copy'
import { taustat } from './evOsat'
import FounderByline from '../shared/FounderByline';

// Uutiskirjeen kieliohje sivun kielestä (ei <html lang>:sta, joka on esirenderöinnissä aina 'en').
// Kirjeitä lähtee vain suomeksi ja englanniksi, joten fi/en-sivulla ohje toistaisi itsestäänselvää
// eikä näy. Vesa 1.11.2026: "kuinka monta kertaa lukee sähköpostiosoite" (sama kuin skiresorts 92e9878).
const NL_LANG_NOTICE: Record<string, string> = {
  de: 'Die Newsletter werden auf Englisch versendet.', ja: 'ニュースレターは英語でお届けします。',
  es: 'Los boletines se envían en inglés.', pt: 'As newsletters são enviadas em inglês.', zh: '订阅邮件以英语发送。',
  ko: '뉴스레터는 영어로 발송됩니다.', fr: 'Les newsletters sont envoyées en anglais.', it: 'Le newsletter sono inviate in inglese.',
  nl: 'De nieuwsbrieven zijn in het Engels.', sv: 'Nyhetsbreven skickas på engelska.',
};
const NL_EMAIL_LABEL: Record<string, string> = {
  en: 'Email address', fi: 'Sähköpostiosoite', de: 'E-Mail-Adresse', ja: 'メールアドレス',
  es: 'Correo electrónico', pt: 'E-mail', zh: '电子邮箱', ko: '이메일 주소',
  fr: 'Adresse e-mail', it: 'Indirizzo e-mail', nl: 'E-mailadres', sv: 'E-postadress',
};
// Esimerkkiosoite kentän taustalle (4.11.2026): näyttää muodon, ei toista otsikkoa.
const NL_EMAIL_EXAMPLE: Record<string, string> = {
  en: 'name@example.com', fi: 'nimi@esimerkki.fi', de: 'name@beispiel.de', ja: 'name@example.com',
  es: 'nombre@ejemplo.es', pt: 'nome@exemplo.com.br', zh: 'name@example.com', ko: 'name@example.com',
  fr: 'nom@exemple.fr', it: 'nome@esempio.it', nl: 'naam@voorbeeld.nl', sv: 'namn@exempel.se',
};
const nlLang = (l?: string): string => {
  const x = (l || 'en').toLowerCase();
  return x === 'br' ? 'pt' : x === 'cn' ? 'zh' : x === 'kr' ? 'ko' : x === 'jp' ? 'ja' : x.split('-')[0];
};

/**
 * [LV-FUNNEL 2026-08-21] Lomakesuppilon eventit Umamiin — paikallinen apuri,
 * ei jaettua importtia (vendoroitu sync on refresh-only). Ei saa koskaan
 * rikkoa lomaketta. Standardi: memory _procedural/lv_form_funnel_events.md.
 */
function track(event: string, data?: Record<string, unknown>) {
  try {
    (window as unknown as { umami?: { track: (e: string, d?: unknown) => void } }).umami?.track(event, data);
  } catch { /* ignore */ }
}

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

/**
 * Suostumuksen ja ikävahvistuksen teksti. Sama teksti menee `consentText`-
 * kenttänä palvelimelle, eli tietokantaan tallentuu se sanamuoto jonka
 * tilaaja tosiasiassa näki — ei kovakoodattu `marketing_consent: true`.
 */
const NEWSLETTER_CONSENT: Record<Lang, { consent: string; privacy: string }> = {
  en: {
    consent:
      'Yes, send the LaplandVibes newsletter (travel tips, seasonal updates and offers) to this email address. I confirm I am 18 or over.',
    privacy: 'Privacy Policy',
  },
  fi: {
    consent:
      'LaplandVibes saa lähettää minulle uutiskirjettä (matkailuvinkkejä, sesonkitietoa ja tarjouksia) antamaani sähköpostiosoitteeseen. Olen täyttänyt 18 vuotta.',
    privacy: 'Tietosuojaseloste',
  },
  de: {
    consent:
      'Ja, LaplandVibes darf mir den Newsletter mit Reisetipps, Saisoninfos und Angeboten an diese E-Mail-Adresse senden. Ich bin mindestens 18 Jahre alt.',
    privacy: 'Datenschutzerklärung',
  },
  ja: {
    consent:
      '入力したメールアドレス宛に、LaplandVibesがニュースレター（旅のヒント、シーズン情報、キャンペーン情報）を送ることに同意します。私は18歳以上です。',
    privacy: 'プライバシーポリシー',
  },
  es: {
    consent:
      'Acepto recibir en mi correo el boletín de LaplandVibes (consejos de viaje, información de temporada y ofertas) y confirmo que tengo al menos 18 años.',
    privacy: 'Política de privacidad',
  },
  'pt-BR': {
    consent:
      'Aceito receber a newsletter do LaplandVibes no e-mail informado, com dicas de viagem, informações de temporada e ofertas. Tenho 18 anos ou mais.',
    privacy: 'Política de Privacidade',
  },
  'zh-CN': {
    consent:
      '我同意 LaplandVibes 向我填写的邮箱发送订阅邮件，内容包括拉普兰旅行建议、季节资讯和优惠信息，并确认本人已年满18周岁。',
    privacy: '隐私政策',
  },
  ko: {
    consent:
      '입력한 이메일 주소로 LaplandVibes가 보내는 여행 팁·시즌 정보·프로모션 소식 뉴스레터 수신에 동의하며, 만 18세 이상임을 확인합니다.',
    privacy: '개인정보처리방침',
  },
  fr: {
    consent:
      "J'accepte de recevoir la newsletter LaplandVibes (conseils voyage, infos saisonnières, offres) à cette adresse e-mail et je confirme avoir 18 ans ou plus.",
    privacy: 'Politique de confidentialité',
  },
  it: {
    consent:
      "Sì, desidero ricevere la newsletter di LaplandVibes (consigli di viaggio, novità stagionali e offerte) all'indirizzo indicato. Ho almeno 18 anni.",
    privacy: 'Informativa sulla privacy',
  },
  nl: {
    consent:
      'Ja, LaplandVibes mag de nieuwsbrief met reistips, seizoensinfo en aanbiedingen naar dit e-mailadres sturen. Ik ben 18 jaar of ouder.',
    privacy: 'Privacyverklaring',
  },
  sv: {
    consent:
      'Ja, jag vill ha nyhetsbrevet från LaplandVibes med restips, säsongsinfo och erbjudanden till min e-postadress. Jag är minst 18 år.',
    privacy: 'Integritetspolicy',
  },
}

function Newsletter() {
  const lang = useLang()
  const to = useLocalePath()
  const t = COPY[lang].newsletter
  const c = NEWSLETTER_CONSENT[lang]
  const [email, setEmail] = useState('')
  const [consented, setConsented] = useState(false)
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  // [LV-FUNNEL] view = osio vieritetty näkyviin (kerran), start = 1. fokus,
  // blocked kerran per submit-yritys (natiivi invalid laukeaa per kenttä).
  const funnelData = { surface: 'inline', lang }
  const sectionRef = useRef<HTMLElement | null>(null)
  const startTracked = useRef(false)
  const blockedTracked = useRef(false)
  useEffect(() => {
    const el = sectionRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver((entries) => {
      if (entries.some((en) => en.isIntersecting)) {
        track('nl_view', funnelData)
        io.disconnect()
      }
    }, { threshold: 0.4 })
    io.observe(el)
    return () => io.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  const trackStart = () => {
    if (startTracked.current) return
    startTracked.current = true
    track('nl_start', funnelData)
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!email || !consented) {
      track('nl_blocked', { ...funnelData, reason: !email ? 'email' : 'consent' })
      return
    }

    setStatus('loading')
    track('nl_submit', funnelData)
    try {
      const res = await fetch(`${SUPABASE_URL}/functions/v1/send-welcome-email`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
        },
        body: JSON.stringify({
          email,
          source: 'laplandgifts-website',
          consent: true,
          ageConfirmed: true,
          consentText: c.consent,
        }),
      })
      if (res.ok) {
        setStatus('success')
        track('nl_success', funnelData)
        setEmail('')
        trackNewsletterSignup('laplandgifts-guides')
      } else {
        setStatus('error')
        track('nl_error', funnelData)
      }
    } catch {
      setStatus('error')
      track('nl_error', funnelData)
    }
  }

  return (
    <section id="newsletter" ref={sectionRef} className="ev-osio lg-kirje scroll-mt-20" style={taustat('lumi', 'lumi')} aria-labelledby="lg-kirje">
      <div className="ev-sisus">
      <div className="ev-paneeli lg-kirje-paneeli">
        <div className="lg-kirje-teksti">
          <h2 id="lg-kirje" className="ev-h2">{t.h2}</h2>
          <p>{t.body}</p>
          <FounderByline tone="light" lang={lang} />
        </div>
        <div>
        {status === 'success' ? (
          <div className="lg-kirje-valmis">
            <p className="text-lg font-bold">{t.successHeading}</p>
            <a href="/guides/The-Secret-Craft-Guide-2026.pdf" download className="ev-nappi"><BookOpen className="ev-nuoli" aria-hidden="true" /> {t.btnSecret}</a>
            <a href="/guides/7-Days-of-Lapland-Magic-2026a.pdf" download className="ev-nappi ev-nappi--teko"><Map className="ev-nuoli" aria-hidden="true" /> {t.btnSeven}</a>
            <p>{t.successFootnote}</p>
          </div>
        ) : (
          <>
          {/* 4.11.2026 (Vesa: kenttä "leijuu" eikä "anna esimerkkiä taustalle"): Codexin 28.10. tumma laatikko pois, otsikko kentän yllä, kenttä ja nappi samalla rivillä, esimerkkiosoite kentässä. */}
          <form onSubmit={handleSubmit}
            onInvalidCapture={(e) => {
              if (blockedTracked.current) return
              blockedTracked.current = true
              window.setTimeout(() => { blockedTracked.current = false; }, 400)
              const el = e.target as HTMLInputElement
              track('nl_blocked', { ...funnelData, reason: el.type === 'checkbox' ? 'consent' : 'email' })
            }}
            className="text-left"
          >
            <label htmlFor="nl-inline-email" className="block font-bold text-base mb-2">
              {NL_EMAIL_LABEL[nlLang(lang)] ?? NL_EMAIL_LABEL.en}
            </label>
            {NL_LANG_NOTICE[nlLang(lang)] && (
              <p id="nl-inline-email-lang" className="text-[#334155] text-[15px] leading-relaxed -mt-1 mb-2">
                {NL_LANG_NOTICE[nlLang(lang)]}
              </p>
            )}
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1 min-w-0">
                <Mail aria-hidden className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
                <input
                  id="nl-inline-email"
                  aria-describedby={NL_LANG_NOTICE[nlLang(lang)] ? 'nl-inline-email-lang' : undefined} autoComplete="email"
                  type="email"
                  value={email}
                  placeholder={NL_EMAIL_EXAMPLE[nlLang(lang)] ?? NL_EMAIL_EXAMPLE.en}
                  onFocus={trackStart}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full h-14 bg-white text-slate-900 border-[1.5px] border-[#7C93B2] rounded-full pl-11 pr-4 text-base placeholder:text-slate-500 focus:outline-none focus:ring-4 focus:ring-[#002F6C]/25 transition-shadow disabled:opacity-60"
                />
              </div>
              <button
                type="submit"
                disabled={status === 'loading'}
                className="h-14 shrink-0 bg-[#DB2777] hover:bg-[#BE185D] text-white font-bold px-7 rounded-full shadow-lg transition-colors text-base whitespace-nowrap inline-flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {status === 'loading' ? t.submitting : t.submit}
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
            {/* Suostumus kysytään erikseen eikä johdeta tilaamisesta:
                esivalittu ruutu ei ole GDPR:n tarkoittama suostumus. */}
            <label className="mt-4 flex items-start gap-2.5 text-left text-[15px] leading-relaxed cursor-pointer">
              <input
                type="checkbox"
                checked={consented}
                onFocus={trackStart}
                onChange={(e) => setConsented(e.target.checked)}
                required
                className="mt-0.5 w-5 h-5 shrink-0 accent-[#002F6C]"
              />
              <span>
                {c.consent}{' '}
                <a
                  href={to('/privacy/')}
                  target="_blank"
                  rel="noopener"
                  className="font-semibold text-[#002F6C] underline underline-offset-2"
                >
                  {c.privacy}
                </a>
              </span>
            </label>
          </form></>
        )}

        {status === 'error' && (
          <p className="text-[#B91C1C] mt-3 text-base">{t.errorMsg}</p>
        )}

        {/* Tietosuoja-asetuksen 13 art.: käsittelystä kerrotaan keruuhetkellä suostumusrivin linkillä;
            tässä toistettu "Näin käsittelemme tietojasi" -linkki poistettu 1.11.2026. */}
        <p className="lg-kirje-pieni">{t.spamNote}</p>
        </div>
      </div>
      </div>
    </section>
  )
}

export default Newsletter
