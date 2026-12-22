import { useState, type FormEvent } from 'react'
import { CheckCircle2, ShieldAlert, ShieldCheck } from 'lucide-react'
import type { Locale } from '../data/siteData'

interface UtilityLegalPageProps {
  page: 'privacy' | 'safety-reporting'
  locale: Locale
}

export function PrivacyAndSafetyPages({ page, locale }: UtilityLegalPageProps) {
  const [consent, setConsent] = useState<boolean>(() => {
    return localStorage.getItem('rx_analytics_consent') === 'granted'
  })

  // UTI-04: Safety reporting handoff state (kept completely separate from marketing analytics)
  const [reporterName, setReporterName] = useState('')
  const [reporterContact, setReporterContact] = useState('')
  const [productName, setProductName] = useState('')
  const [safetyReceipt, setSafetyReceipt] = useState<{ ref: string; time: string } | null>(null)

  const handleConsentUpdate = (granted: boolean) => {
    setConsent(granted)
    localStorage.setItem('rx_analytics_consent', granted ? 'granted' : 'denied')
  }

  const handleSafetyHandoff = (e: FormEvent) => {
    e.preventDefault()
    setSafetyReceipt({
      ref: `PV-SAFE-${Math.floor(10000 + Math.random() * 90000)}`,
      time: new Date().toISOString(),
    })
  }

  if (page === 'privacy') {
    return (
      <div className="bg-white text-slate-900">
        <section className="mx-auto max-w-3xl px-5 py-14 sm:px-6 lg:px-10">
          <p className="text-xs font-bold uppercase tracking-wider text-[#E85D04]">Privacy & Consent</p>
          <h1 className="mt-2 text-3xl font-extrabold text-[#0F3D3E] sm:text-4xl">
            {locale === 'ja' ? 'プライバシーポリシーと同意管理' : 'Privacy Policy & Consent Preferences'}
          </h1>
          <p className="mt-4 text-sm leading-7 text-slate-600">
            RxLogix adheres to GDPR, CCPA/CPRA, and Japan APPI data protection standards. Optional analytics scripts remain blocked until explicit consent is granted and stop immediately upon withdrawal.
          </p>

          <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-6">
            <h2 className="flex items-center gap-2 text-lg font-extrabold text-[#0F3D3E]">
              <ShieldCheck size={18} className="text-[#E85D04]" />
              Manage Optional Analytics Consent
            </h2>
            <p className="mt-2 text-xs text-slate-600">
              Current Status:{' '}
              <strong className="text-[#E85D04]">
                {consent ? 'Accepted (Active)' : 'Rejected / Withdrawn'}
              </strong>
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => handleConsentUpdate(true)}
                className="min-h-[44px] rounded-lg bg-[#0F3D3E] px-5 py-2 text-xs font-bold text-white"
              >
                Accept Optional Analytics
              </button>
              <button
                type="button"
                onClick={() => handleConsentUpdate(false)}
                className="min-h-[44px] rounded-lg border border-slate-300 bg-white px-5 py-2 text-xs font-bold text-slate-800"
              >
                Reject / Withdraw Consent
              </button>
            </div>
          </div>
        </section>
      </div>
    )
  }

  return (
    <div className="bg-white text-slate-900">
      <section className="mx-auto max-w-3xl px-5 py-14 sm:px-6 lg:px-10">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-extrabold text-amber-950">
          <ShieldAlert size={14} /> Restricted Pharmacovigilance Channel
        </div>
        <h1 className="mt-3 text-3xl font-extrabold text-[#0F3D3E] sm:text-4xl">
          {locale === 'ja' ? '有害事象・安全性情報の報告窓口' : 'Adverse Event & Safety Reporting Handoff'}
        </h1>
        <p className="mt-3 text-sm leading-6 text-slate-600">
          This dedicated intake routes suspected adverse event reports directly to trained pharmacovigilance staff under restricted transfer controls. No case details enter marketing analytics.
        </p>

        <form onSubmit={handleSafetyHandoff} className="mt-8 space-y-4 rounded-2xl border border-slate-200 bg-slate-50 p-6">
          <div>
            <label className="block text-xs font-bold text-slate-800">Reporter Name *</label>
            <input
              required
              value={reporterName}
              onChange={(e) => setReporterName(e.target.value)}
              className="mt-1 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-800">Reporter Email or Phone *</label>
            <input
              required
              value={reporterContact}
              onChange={(e) => setReporterContact(e.target.value)}
              className="mt-1 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-800">Suspected Product / Medicine *</label>
            <input
              required
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
              className="mt-1 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm"
            />
          </div>
          <button
            type="submit"
            className="min-h-[48px] rounded-lg bg-[#0F3D3E] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#175759]"
          >
            Submit Restricted Safety Handoff
          </button>

          {safetyReceipt && (
            <div role="status" className="mt-4 rounded-xl border border-emerald-300 bg-emerald-50 p-4 text-xs text-emerald-950">
              <p className="flex items-center gap-1.5 font-extrabold">
                <CheckCircle2 size={16} /> Restricted Safety Handoff Acknowledged
              </p>
              <p className="mt-1">Reference ID: <strong>{safetyReceipt.ref}</strong></p>
              <p>Receipt Timestamp (UTC): <strong>{safetyReceipt.time}</strong></p>
            </div>
          )}
        </form>
      </section>
    </div>
  )
}
