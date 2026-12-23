import { useEffect, useRef, useState } from 'react'
import { BookOpen, Map } from 'lucide-react'
import { trackNewsletterSignup } from '../lib/analytics'
import { useLang, useLocalePath } from '../i18n/useLang'
import type { Lang } from '../i18n/useLang'
import { COPY } from '../locales/copy'
import KirjeKortti from '../shared/uusiIlme/KirjeKortti'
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
    <section id="newsletter" ref={sectionRef} className="ev-osio ev-kirje scroll-mt-20" aria-labelledby="ev-kirje-otsikko">
      <KirjeKortti
        otsikko={t.h2} johdanto={t.body} perustaja={<FounderByline tone="light" lang={lang} />}
        valmis={status === 'success' ? (
          <>
            <p><strong>{t.successHeading}</strong></p>
            <a href="/guides/The-Secret-Craft-Guide-2026.pdf" download className="ev-nappi"><BookOpen className="ev-nuoli" aria-hidden="true" /> {t.btnSecret}</a>
            <a href="/guides/7-Days-of-Lapland-Magic-2026a.pdf" download className="ev-nappi ev-nappi--teko"><Map className="ev-nuoli" aria-hidden="true" /> {t.btnSeven}</a>
            <p>{t.successFootnote}</p>
          </>
        ) : undefined}
        onSubmit={handleSubmit}
        onEstetty={(e) => {
          if (blockedTracked.current) return
          blockedTracked.current = true
          window.setTimeout(() => { blockedTracked.current = false; }, 400)
          track('nl_blocked', { ...funnelData, reason: (e.target as HTMLInputElement).type === 'checkbox' ? 'consent' : 'email' })
        }}
        onAloitus={trackStart}
        sahkoposti={email} onSahkoposti={setEmail}
        kentanNimi={NL_EMAIL_LABEL[nlLang(lang)] ?? NL_EMAIL_LABEL.en} esimerkki={NL_EMAIL_EXAMPLE[nlLang(lang)] ?? NL_EMAIL_EXAMPLE.en} kielihuomautus={NL_LANG_NOTICE[nlLang(lang)]}
        suostumus={consented} onSuostumus={setConsented} suostumusTeksti={c.consent} tietosuoja={{ href: to('/privacy/'), teksti: c.privacy }}
        nappi={t.submit} odotus={t.submitting} lahettaa={status === 'loading'} alarivi={t.spamNote}
        virhe={status === 'error' ? t.errorMsg : undefined}
      />
    </section>
  )
}

export default Newsletter
