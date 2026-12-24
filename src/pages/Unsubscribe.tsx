import { useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle, AlertCircle, Loader2 } from 'lucide-react'
import ShopNav from '../components/ShopNav'
import Footer from '../components/Footer'
import Sanamerkki from '../components/Sanamerkki'
import { useLang, useLocalePath } from '../i18n/useLang'
import { COPY } from '../locales/copy'

function track(event: string, data?: Record<string, unknown>) {
  try {
    (window as unknown as { umami?: { track: (e: string, d?: unknown) => void } }).umami?.track(event, data)
  } catch { /* ignore */ }
}

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

export default function Unsubscribe() {
  const lang = useLang()
  const to = useLocalePath()
  const t = COPY[lang].unsubscribe

  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const funnelData = { surface: 'unsubscribe', lang }
  const startTracked = useRef(false)
  const trackStart = () => {
    if (startTracked.current) return
    startTracked.current = true
    track('unsub_start', funnelData)
  }

  async function handleUnsubscribe(e: React.FormEvent) {
    e.preventDefault()
    if (!email) return
    setStatus('loading')
    track('unsub_submit', funnelData)
    try {
      const res = await fetch(`${SUPABASE_URL}/functions/v1/unsubscribe-newsletter`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
        },
        body: JSON.stringify({ email }),
      })
      if (!res.ok) throw new Error('Failed to unsubscribe')
      setStatus('success')
      track('unsub_success', funnelData)
    } catch {
      setStatus('error')
      track('unsub_error', funnelData)
    }
  }

  return (
    <>
      <title>{t.title}</title>
      <link rel="canonical" href={`https://laplandgifts.com${to('/unsubscribe/')}`} />
      <meta name="robots" content="noindex, follow" />

      <ShopNav />
      <main className="alasivu py-12 md:py-20" id="main-content" tabIndex={-1}>
        <div className="ev-sisus flex justify-center">
          <div className="asa-kortti w-full max-w-lg p-6 text-center sm:p-9">
            <div className="mb-6 flex justify-center">
              <span className="inline-block text-[26px] leading-none">
                <Sanamerkki pohja="vaalea" />
              </span>
            </div>

            {status === 'success' ? (
              <div>
                <CheckCircle className="mx-auto mb-4 h-12 w-12 text-[#15803D]" aria-hidden="true" />
                <h1 className="text-2xl font-bold text-[#0F172A]">{t.successH1}</h1>
                <p className="mt-3 text-[16px] text-[#334155]">{t.successBody}</p>
                <div className="mt-6">
                  <Link to={to('/')} className="ev-nappi ev-nappi--toinen">
                    {t.backHome}
                  </Link>
                </div>
              </div>
            ) : (
              <div>
                <h1 className="text-2xl font-bold text-[#0F172A] sm:text-3xl">{t.h1}</h1>
                <p className="mt-3 text-[16px] text-[#334155]">{t.body}</p>

                <form onSubmit={handleUnsubscribe} className="mt-6 space-y-4">
                  <input
                    type="email"
                    value={email}
                    onFocus={trackStart}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    required
                    disabled={status === 'loading'}
                    className="w-full rounded-[14px] border-[1.5px] border-[#64809F] bg-[#F6FAFE] px-4 py-3 text-[16px] text-[#0F172A] placeholder:text-[#475569] focus:outline-none focus:ring-3 focus:ring-[#DB2777]/30 disabled:opacity-50"
                  />
                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="ev-nappi ev-nappi--teko w-full disabled:opacity-50"
                  >
                    {status === 'loading' ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        {t.submitting}
                      </>
                    ) : (
                      t.submit
                    )}
                  </button>
                </form>

                {status === 'error' && (
                  <div className="mt-4 flex items-center justify-center gap-2 text-[#B91C1C]">
                    <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span className="text-[15px]">{t.errorMsg}</span>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
