import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Layers, Network } from 'lucide-react'
import { MODULES, type Locale } from '../data/siteData'

interface PlatformOverviewPageProps {
  locale: Locale
}

type GroupFilter = 'all' | 'case-management' | 'reporting' | 'signal' | 'shared-data'

export function PlatformOverviewPage({ locale }: PlatformOverviewPageProps) {
  const [activeFilter, setActiveFilter] = useState<GroupFilter>('all')
  const prefix = locale === 'ja' ? '/ja' : ''
  const withLocale = (path: string) => `${prefix}${path}`

  const filters: { key: GroupFilter; label: string; count: number }[] = [
    { key: 'all', label: locale === 'ja' ? 'すべて' : 'All Modules', count: MODULES.length },
    {
      key: 'case-management',
      label: locale === 'ja' ? '症例管理' : 'PV Case Management',
      count: MODULES.filter((m) => m.group === 'case-management').length,
    },
    {
      key: 'reporting',
      label: locale === 'ja' ? '安全性報告' : 'PV Reports',
      count: MODULES.filter((m) => m.group === 'reporting').length,
    },
    {
      key: 'signal',
      label: locale === 'ja' ? 'シグナル管理' : 'PV Signal',
      count: MODULES.filter((m) => m.group === 'signal').length,
    },
    {
      key: 'shared-data',
      label: locale === 'ja' ? '共通データ基盤' : 'Shared Data',
      count: MODULES.filter((m) => m.group === 'shared-data').length,
    },
  ]

  const visibleModules =
    activeFilter === 'all' ? MODULES : MODULES.filter((m) => m.group === activeFilter)

  return (
    <div className="bg-white text-slate-900">
      <section className="border-b border-slate-200 bg-slate-50/70 py-14">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-10">
          <p className="text-xs font-bold uppercase tracking-wider text-[#E85D04]">
            {locale === 'ja' ? 'コネクテッド・プラットフォーム' : 'Connected Safety Platform'}
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0F3D3E] sm:text-5xl">
            {locale === 'ja' ? '14の連携モジュール一覧' : 'Explore all 14 connected modules'}
          </h1>
          {/* NAV-07: Short copy <= 30 words */}
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
            {locale === 'ja'
              ? '症例管理、安全性報告、シグナル検出、共通データ基盤の4つの領域で全14モジュールをフィルタリングできます。'
              : 'Filter our unified pharmacovigilance suite across case management, reporting, signal detection, and shared data.'}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to={withLocale('/platform/architecture/')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0F3D3E] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#175759]"
            >
              <Network size={16} />
              {locale === 'ja' ? 'プラットフォーム構成図を見る' : 'View Platform Architecture'}
            </Link>
            <Link
              to={withLocale('/request-a-demo/')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#E85D04] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#C84B00]"
            >
              {locale === 'ja' ? 'デモを申し込む' : 'Request a Demo'} <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Filter Bar (PLA-01: 4, 5, 4, 1 and All = 14) */}
      <section className="mx-auto max-w-[1320px] px-5 py-12 sm:px-6 lg:px-10">
        <div role="group" aria-label="Filter modules by product group" className="flex flex-wrap gap-2">
          {filters.map((filter) => {
            const isSelected = activeFilter === filter.key
            return (
              <button
                key={filter.key}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setActiveFilter(filter.key)}
                className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border px-4 py-2 text-sm font-bold transition ${
                  isSelected
                    ? 'border-[#E85D04] bg-[#E85D04] text-white shadow-xs'
                    : 'border-slate-300 bg-white text-slate-800 hover:border-[#E85D04]'
                }`}
              >
                <span>{filter.label}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-xs ${
                    isSelected ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  {filter.count}
                </span>
              </button>
            )
          })}
        </div>

        <p aria-live="polite" className="mt-4 text-xs font-semibold text-slate-500">
          Showing {visibleModules.length} of {MODULES.length} modules
        </p>

        {/* Module Cards Grid */}
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleModules.map((mod) => (
            <Link
              key={mod.id}
              to={withLocale(`/platform/${mod.slug}/`)}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs transition hover:-translate-y-0.5 hover:border-[#E85D04] hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[#FFF4ED] px-3 py-1 text-xs font-extrabold text-[#E85D04]">
                    {mod.taskLabel}
                  </span>
                  <span className="text-xs font-bold text-slate-400">{mod.groupLabel}</span>
                </div>

                <div className="mt-4 flex items-center gap-2">
                  <h2 className="text-xl font-extrabold text-[#0F3D3E] group-hover:text-[#E85D04]">
                    {mod.name}
                  </h2>
                  {mod.isCore && (
                    <span className="rounded bg-[#0F3D3E] px-2 py-0.5 text-[10px] font-bold text-white">
                      CORE
                    </span>
                  )}
                </div>

                <p className="mt-2.5 text-sm leading-6 text-slate-600">{mod.shortDesc}</p>
              </div>

              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-[#0F3D3E] group-hover:text-[#E85D04]">
                <Layers size={15} />
                {locale === 'ja' ? 'モジュール詳細を見る' : `Explore ${mod.name}`}
                <ArrowRight size={15} />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
