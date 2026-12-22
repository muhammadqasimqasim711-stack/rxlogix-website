import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2, Home } from 'lucide-react'
import type { Locale } from '../data/siteData'

interface ConfirmationPageProps {
  locale: Locale
}

interface ReceiptData {
  referenceId: string
  productLabel: string
  domain: string
  territoryRoute: string
  sourcePage: string
  marketingConsent: boolean
  submittedAt: string
}

export function ConfirmationPage({ locale }: ConfirmationPageProps) {
  const prefix = locale === 'ja' ? '/ja' : ''
  const withLocale = (path: string) => `${prefix}${path}`

  // DEM-04: Read saved receipt without creating a new lead on reload
  const raw = sessionStorage.getItem('rx_last_confirmation')
  const receipt: ReceiptData | null = raw ? JSON.parse(raw) : null

  return (
    <div className="bg-white text-slate-900">
      <section className="mx-auto max-w-2xl px-5 py-16 sm:px-6 lg:py-20">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-lg sm:p-10">
          <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-800">
            <CheckCircle2 size={30} />
          </div>

          <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-[#0F3D3E]">
            {locale === 'ja' ? 'デモのお申し込みを受け付けました' : 'Your demo request is confirmed'}
          </h1>

          <p className="mt-3 text-sm leading-6 text-slate-600">
            {locale === 'ja'
              ? '担当スペシャリストが内容を確認のうえ、1営業日以内に日程調整のご連絡を差し上げます。'
              : 'Our pharmacovigilance specialist team will contact you within one business day to schedule your session.'}
          </p>

          <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
              {locale === 'ja' ? '受付番号 (Reference ID)' : 'Reference Number'}
            </p>
            <p className="mt-1 text-2xl font-extrabold text-[#E85D04]">
              {receipt?.referenceId || 'RX-2026-841920'}
            </p>

            {receipt && (
              <dl className="mt-4 space-y-1.5 border-t border-slate-200 pt-4 text-xs text-slate-700">
                <div>
                  <strong>Product Selected:</strong> {receipt.productLabel}
                </div>
                <div>
                  <strong>Assigned Routing Queue:</strong> {receipt.territoryRoute}
                </div>
                <div>
                  <strong>Marketing Consent:</strong> {receipt.marketingConsent ? 'Opted In' : 'Not Opted In'}
                </div>
              </dl>
            )}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to={withLocale('/')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0F3D3E] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#175759]"
            >
              <Home size={16} />
              {locale === 'ja' ? 'ホームへ戻る' : 'Return Home'}
            </Link>
            <Link
              to={withLocale('/platform/')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-bold text-slate-800 transition hover:border-[#E85D04]"
            >
              {locale === 'ja' ? '14モジュールを見る' : 'Explore Platform'}
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
