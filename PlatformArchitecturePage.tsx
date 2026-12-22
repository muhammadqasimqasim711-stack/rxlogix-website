import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, BrainCircuit, Database, Layers } from 'lucide-react'
import { MODULES, type Locale } from '../data/siteData'

interface PlatformArchitecturePageProps {
  locale: Locale
}

type ProductFocus = 'case-management' | 'reporting' | 'signal'

export function PlatformArchitecturePage({ locale }: PlatformArchitecturePageProps) {
  const [selectedProduct, setSelectedProduct] = useState<ProductFocus>('case-management')
  const prefix = locale === 'ja' ? '/ja' : ''
  const withLocale = (path: string) => `${prefix}${path}`

  const productPillars: { key: ProductFocus; title: string; subtitle: string }[] = [
    {
      key: 'case-management',
      title: 'PV Case Management Suite',
      subtitle: '4 modules for intake, triage, E2B exchange & follow-up',
    },
    {
      key: 'reporting',
      title: 'PV Reports Suite',
      subtitle: '5 modules for aggregate reporting, compliance, quality & SDEAs',
    },
    {
      key: 'signal',
      title: 'PV Signal Suite',
      subtitle: '4 modules for signal detection, risk plans, analytics & trials',
    },
  ]

  const activeModules = MODULES.filter((m) => m.group === selectedProduct)
  const dataHub = MODULES.find((m) => m.slug === 'pv-datahub')!

  return (
    <div className="bg-white text-slate-900">
      <section className="border-b border-slate-200 bg-slate-50/70 py-14">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-10">
          <p className="text-xs font-bold uppercase tracking-wider text-[#E85D04]">
            Platform Architecture
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0F3D3E] sm:text-5xl">
            {locale === 'ja'
              ? 'PV DataHubとPVOne.AIによる統合アーキテクチャ'
              : 'One data foundation. One intelligence layer.'}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
            Select a core product suite below to inspect its connected modules over PV DataHub and PVOne.AI.
          </p>
        </div>
      </section>

      {/* Interactive Diagram (PLA-02) */}
      <section className="mx-auto max-w-[1320px] px-5 py-12 sm:px-6 lg:px-10">
        <div className="space-y-6 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
          {/* Top Layer: PVOne.AI (Not counted as a module) */}
          <div className="flex flex-col justify-between gap-4 rounded-2xl border-2 border-[#E85D04] bg-[#FFF4ED] p-5 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-[#E85D04] p-2.5 text-white">
                <BrainCircuit size={24} />
              </div>
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#E85D04]">
                  Cross-Cutting Intelligence Layer (Separate from 14 Modules)
                </span>
                <h2 className="text-lg font-extrabold text-[#0F3D3E]">
                  PVOne.AI — Human-in-the-Loop AI Across All Suites
                </h2>
              </div>
            </div>
            <Link
              to={withLocale('/pvone-ai/')}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-[#E85D04] px-4 py-2 text-sm font-bold text-white hover:bg-[#C84B00]"
            >
              Explore PVOne.AI <ArrowRight size={15} />
            </Link>
          </div>

          {/* Middle Layer: Selectable 3 Core Product Suites */}
          <div>
            <p className="mb-3 text-xs font-extrabold uppercase tracking-wider text-slate-500">
              Select a Product Suite to Reveal Connected Modules:
            </p>
            <div className="grid gap-3 md:grid-cols-3">
              {productPillars.map((pillar) => {
                const isSelected = selectedProduct === pillar.key
                return (
                  <button
                    key={pillar.key}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedProduct(pillar.key)}
                    className={`min-h-[76px] rounded-2xl border-2 p-4 text-left transition ${
                      isSelected
                        ? 'border-[#0F3D3E] bg-[#0F3D3E] text-white shadow-md'
                        : 'border-slate-200 bg-white text-slate-900 hover:border-[#E85D04]'
                    }`}
                  >
                    <p className="text-base font-extrabold">{pillar.title}</p>
                    <p className={`mt-1 text-xs ${isSelected ? 'text-teal-100' : 'text-slate-500'}`}>
                      {pillar.subtitle}
                    </p>
                  </button>
                )
              })}
            </div>

            {/* Revealed Connected Modules */}
            <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#E85D04]">
                Connected Modules ({activeModules.length}):
              </p>
              <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {activeModules.map((mod) => (
                  <Link
                    key={mod.id}
                    to={withLocale(`/platform/${mod.slug}/`)}
                    className="group flex items-center justify-between rounded-xl border border-slate-200 p-4 transition hover:border-[#E85D04] hover:bg-[#FFF4ED]/40"
                  >
                    <div>
                      <p className="text-sm font-extrabold text-[#0F3D3E] group-hover:text-[#E85D04]">
                        {mod.name}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500">{mod.taskLabel}</p>
                    </div>
                    <ArrowRight size={16} className="text-slate-400 group-hover:text-[#E85D04]" />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Layer: PV DataHub Common Foundation */}
          <div className="flex flex-col justify-between gap-4 rounded-2xl border-2 border-[#0F3D3E] bg-[#F2F8F7] p-5 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-[#0F3D3E] p-2.5 text-white">
                <Database size={24} />
              </div>
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#0F3D3E]">
                  Common Data Foundation (Module 14 of 14)
                </span>
                <h2 className="text-lg font-extrabold text-[#0F3D3E]">
                  {dataHub.name} — Unified Safety Data Warehouse
                </h2>
              </div>
            </div>
            <Link
              to={withLocale(`/platform/${dataHub.slug}/`)}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-[#0F3D3E] px-4 py-2 text-sm font-bold text-white hover:bg-[#175759]"
            >
              Explore PV DataHub <ArrowRight size={15} />
            </Link>
          </div>
        </div>

        {/* Accessible Text Alternative Directory (PLA-02) */}
        <div className="mt-12">
          <h2 className="flex items-center gap-2 text-xl font-extrabold text-[#0F3D3E]">
            <Layers size={20} className="text-[#E85D04]" />
            Complete Text Directory of All 14 Connected Modules
          </h2>
          <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs font-extrabold uppercase text-slate-700">
                <tr>
                  <th className="px-4 py-3">Suite / Layer</th>
                  <th className="px-4 py-3">Module Name</th>
                  <th className="px-4 py-3">Primary Safety Task</th>
                  <th className="px-4 py-3">Direct Link</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {MODULES.map((mod) => (
                  <tr key={mod.id} className="hover:bg-slate-50/80">
                    <td className="px-4 py-3 font-medium text-slate-600">{mod.groupLabel}</td>
                    <td className="px-4 py-3 font-bold text-[#0F3D3E]">{mod.name}</td>
                    <td className="px-4 py-3 text-slate-600">{mod.taskLabel}</td>
                    <td className="px-4 py-3">
                      <Link
                        to={withLocale(`/platform/${mod.slug}/`)}
                        className="font-bold text-[#E85D04] hover:underline"
                      >
                        Open {mod.name}
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  )
}
