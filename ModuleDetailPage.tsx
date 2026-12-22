import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  BrainCircuit,
  CheckCircle2,
  ChevronDown,
  FileText,
  TrendingUp,
} from 'lucide-react'
import { MODULES, type Locale } from '../data/siteData'
import { MODULE_DETAILS } from '../data/productDomainDetails'

interface ModuleDetailPageProps {
  slug: string
  locale: Locale
}

export function ModuleDetailPage({ slug, locale }: ModuleDetailPageProps) {
  const [techExpanded, setTechExpanded] = useState(false)
  const prefix = locale === 'ja' ? '/ja' : ''
  const withLocale = (path: string) => `${prefix}${path}`

  const mod = MODULES.find((m) => m.slug === slug) || MODULES[0]
  const detail = MODULE_DETAILS[mod.slug]
  const relatedModules = MODULES.filter((m) => detail.relatedSlugs.includes(m.slug))

  return (
    <div className="bg-white text-slate-900">
      {/* Above-the-Fold Hero: Product Name, Benefit & Contextual Demo Action (USA-05, PLA-05) */}
      <section className="border-b border-slate-200 bg-slate-50/70 py-12 lg:py-16">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-10">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#FFF4ED] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#E85D04]">
              {mod.groupLabel} · {mod.id}
            </span>
            <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-[#0F3D3E] shadow-2xs">
              {mod.taskLabel}
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0F3D3E] sm:text-5xl">
            {mod.name}
          </h1>

          {/* Clear Benefit (USA-05) */}
          <p className="mt-4 max-w-2xl text-lg font-medium leading-7 text-slate-700">
            {detail.benefit}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              to={withLocale(`/request-a-demo/?product=${mod.slug}`)}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-[#E85D04] px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#C84B00]"
            >
              {locale === 'ja' ? `${mod.name} のデモを申し込む` : `Request a Demo of ${mod.name}`}
              <ArrowRight size={16} />
            </Link>
            <Link
              to={withLocale('/platform/')}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:border-[#0F3D3E]"
            >
              <ArrowLeft size={16} />
              {locale === 'ja' ? 'プラットフォーム一覧へ' : 'Back to Platform'}
            </Link>
          </div>
        </div>
      </section>

      {/* Main Content: Problem, Workflow, Synthetic Example, AI & Business Value (PLA-03, PLA-04) */}
      <section className="mx-auto max-w-[1320px] px-5 py-14 sm:px-6 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="space-y-8">
            {/* Business Problem */}
            <div className="rounded-2xl border border-slate-200 p-6">
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#E85D04]">
                Business Challenge Solved
              </h2>
              <p className="mt-2 text-base leading-7 text-slate-700">{detail.problem}</p>
            </div>

            {/* 3-Step Workflow */}
            <div>
              <h2 className="text-xl font-extrabold text-[#0F3D3E]">Connected Safety Workflow</h2>
              <div className="mt-4 space-y-3">
                {detail.workflowSteps.map((step) => (
                  <div
                    key={step}
                    className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4"
                  >
                    <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-[#E85D04]" />
                    <p className="text-sm font-semibold text-slate-800">{step}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* AI Use & Business Value */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-orange-200 bg-[#FFF4ED]/60 p-5">
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase text-[#E85D04]">
                  <BrainCircuit size={16} /> PVOne.AI Support
                </div>
                <p className="mt-2 text-sm leading-6 text-slate-700">{detail.aiUse}</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-[#F2F8F7] p-5">
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase text-[#0F3D3E]">
                  <TrendingUp size={16} /> Business Value
                </div>
                <p className="mt-2 text-sm leading-6 text-slate-700">{detail.businessValue}</p>
              </div>
            </div>
          </div>

          {/* Right Column: Synthetic Data Visual Card (PLA-04) */}
          <div className="space-y-6">
            <figure
              aria-label={`Synthetic product workflow example for ${mod.name}`}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-[#0F3D3E] text-white shadow-lg"
            >
              <div className="flex items-center justify-between border-b border-white/15 px-6 py-4">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-300">
                  <FileText size={15} /> Synthetic Data Preview
                </span>
                <span className="rounded bg-white/10 px-2 py-0.5 text-[11px] font-semibold">
                  No Patient Identifiers
                </span>
              </div>
              <div className="p-6">
                <h2 className="text-lg font-extrabold text-white">{detail.exampleTitle}</h2>
                <dl className="mt-4 space-y-3">
                  {detail.exampleRows.map((row) => (
                    <div key={row.label} className="rounded-xl border border-white/10 bg-white/5 p-4">
                      <dt className="text-xs font-extrabold uppercase tracking-wider text-orange-300">
                        {row.label}
                      </dt>
                      <dd className="mt-1 text-sm leading-6 text-slate-100">{row.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <figcaption className="border-t border-white/10 bg-slate-950/30 px-6 py-3 text-xs text-slate-300">
                Synthetic demonstration record illustrating {mod.name} capabilities.
              </figcaption>
            </figure>

            {/* Expandable Technical Details (USA-05) */}
            <div className="rounded-2xl border border-slate-200 bg-white">
              <button
                type="button"
                aria-expanded={techExpanded}
                onClick={() => setTechExpanded((prev) => !prev)}
                className="flex min-h-[52px] w-full items-center justify-between px-6 py-4 text-left text-sm font-extrabold text-[#0F3D3E]"
              >
                <span>Technical & Compliance Specifications</span>
                <ChevronDown
                  size={18}
                  className={`transition-transform ${techExpanded ? 'rotate-180 text-[#E85D04]' : ''}`}
                />
              </button>
              {techExpanded && (
                <ul className="space-y-2 border-t border-slate-200 px-6 py-4 text-sm text-slate-700">
                  {detail.techSpecs.map((spec) => (
                    <li key={spec} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#E85D04]" />
                      {spec}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>

        {/* Related Connected Modules */}
        <div className="mt-14 border-t border-slate-200 pt-10">
          <h2 className="text-xl font-extrabold text-[#0F3D3E]">Connected Modules</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {relatedModules.map((rel) => (
              <Link
                key={rel.id}
                to={withLocale(`/platform/${rel.slug}/`)}
                className="group rounded-xl border border-slate-200 p-4 transition hover:border-[#E85D04]"
              >
                <p className="text-sm font-extrabold text-[#0F3D3E] group-hover:text-[#E85D04]">
                  {rel.name}
                </p>
                <p className="mt-1 text-xs text-slate-500">{rel.taskLabel}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
