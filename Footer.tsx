import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ShieldAlert, X } from 'lucide-react'
import { UI_LABELS, type Locale } from '../data/siteData'

interface FooterProps {
  locale: Locale
}

export function Footer({ locale }: FooterProps) {
  const [cookieModalOpen, setCookieModalOpen] = useState(false)
  const [analyticsConsent, setAnalyticsConsent] = useState<boolean>(() => {
    return localStorage.getItem('rx_analytics_consent') === 'granted'
  })

  const t = UI_LABELS[locale]
  const prefix = locale === 'ja' ? '/ja' : ''
  const withLocale = (path: string) => `${prefix}${path}`

  const saveCookieChoice = (granted: boolean) => {
    setAnalyticsConsent(granted)
    localStorage.setItem('rx_analytics_consent', granted ? 'granted' : 'denied')
    setCookieModalOpen(false)
  }

  return (
    <>
      <footer className="border-t border-slate-200 bg-[#0F3D3E] text-slate-200">
        <div className="mx-auto max-w-[1320px] px-5 py-12 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-start">
            <div className="max-w-sm">
              <Link to={withLocale('/')} className="inline-flex items-center gap-2 text-2xl font-extrabold text-white">
                <span>
                  Rx<span className="text-[#E85D04]">Logix</span>
                </span>
              </Link>
              <p className="mt-3 text-sm leading-6 text-slate-300">{t.footer.tagline}</p>
            </div>

            {/* Required Footer Links in Both Languages (NAV-05) */}
            <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium">
              <Link to={withLocale('/contact/')} className="inline-flex min-h-[44px] items-center hover:text-[#E85D04]">
                {t.footer.contact}
              </Link>
              <Link to={withLocale('/careers/')} className="inline-flex min-h-[44px] items-center hover:text-[#E85D04]">
                {t.footer.careers}
              </Link>
              <Link to={withLocale('/trust/')} className="inline-flex min-h-[44px] items-center hover:text-[#E85D04]">
                {t.footer.trustCenter}
              </Link>
              <Link to={withLocale('/privacy/')} className="inline-flex min-h-[44px] items-center hover:text-[#E85D04]">
                {t.footer.privacy}
              </Link>
              <button
                type="button"
                onClick={() => setCookieModalOpen(true)}
                className="inline-flex min-h-[44px] items-center hover:text-[#E85D04]"
              >
                {t.footer.cookieChoices}
              </button>
              <Link
                to={withLocale('/safety-reporting/')}
                className="inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-orange-300 hover:text-orange-200"
              >
                <ShieldAlert size={16} />
                {t.footer.safetyReporting}
              </Link>
            </nav>
          </div>

          <div className="mt-8 border-t border-white/15 pt-6 text-xs text-slate-300">
            © {new Date().getFullYear()} RxLogix Corporation. {t.footer.rights}
          </div>
        </div>
      </footer>

      {/* Cookie Preferences Panel (NAV-05, UTI-03) */}
      {cookieModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cookie-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4"
        >
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 text-slate-900 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h2 id="cookie-dialog-title" className="text-lg font-bold text-[#0F3D3E]">
                {locale === 'ja' ? 'Cookieとプライバシー設定' : 'Cookie & Privacy Preferences'}
              </h2>
              <button
                type="button"
                onClick={() => setCookieModalOpen(false)}
                aria-label="Close cookie settings"
                className="flex h-[44px] w-[44px] items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>
            <p className="mt-4 text-sm leading-6 text-slate-600">
              {locale === 'ja'
                ? '必須Cookieはサイトの基本機能に必要です。分析Cookieは任意であり、いつでも撤回できます。'
                : 'Essential cookies keep core navigation and demo forms working. Optional analytics cookies remain off unless you accept them, and you may withdraw consent anytime.'}
            </p>
            <div className="mt-4 rounded-xl bg-slate-50 p-3 text-xs font-semibold text-slate-700">
              {locale === 'ja' ? '現在の分析Cookie状態: ' : 'Current optional analytics status: '}
              <span className="text-[#E85D04]">
                {analyticsConsent
                  ? locale === 'ja' ? '許可済み' : 'Accepted'
                  : locale === 'ja' ? '拒否 / 停止中' : 'Rejected / Withdrawn'}
              </span>
            </div>
            <div className="mt-6 flex flex-wrap justify-end gap-3">
              <button
                type="button"
                onClick={() => saveCookieChoice(false)}
                className="min-h-[44px] rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                {locale === 'ja' ? '任意Cookieを拒否' : 'Reject Optional'}
              </button>
              <button
                type="button"
                onClick={() => saveCookieChoice(true)}
                className="min-h-[44px] rounded-lg bg-[#E85D04] px-5 py-2 text-sm font-bold text-white hover:bg-[#C84B00]"
              >
                {locale === 'ja' ? 'すべて許可' : 'Accept All'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
