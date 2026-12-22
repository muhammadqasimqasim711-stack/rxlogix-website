import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, CheckCircle2, Globe2, Sparkles } from 'lucide-react'
import { DOMAINS, MODULES, type Locale } from '../data/siteData'
import { DOMAIN_DETAILS } from '../data/productDomainDetails'

interface DomainDetailPageProps {
  slug: string
  locale: Locale
}

export function DomainDetailPage({ slug, locale }: DomainDetailPageProps) {
  const prefix = locale === 'ja' ? '/ja' : ''
  const withLocale = (path: string) => `${prefix}${path}`

  const domain = DOMAINS.find((d) => d.slug === slug) || DOMAINS[0]
  const detail = DOMAIN_DETAILS[domain.slug]
  const recommendedMod = MODULES.find((m) => m.slug === domain.recommendedModuleSlug)!
  const relatedMods = MODULES.filter((m) => detail.relatedModuleSlugs.includes(m.slug))

  return (
    <div className="bg-white text-slate-900">
      {/* Header Section */}
      <section className="border-b border-slate-200 bg-slate-50/70 py-12 lg:py-16">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-10">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-full bg-[#FFF4ED] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#E85D04]">
              Safety Domain
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700">
              <Globe2 size={13} className="text-[#0F3D3E]" />
              {detail.availability}
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0F3D3E] sm:text-5xl">
            {domain.title}
          </h1>

          <p className="mt-4 max-w-2xl text-lg leading-7 text-slate-700">
            {detail.buyerProblem}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              to={withLocale(`/request-a-demo/?domain=${domain.slug}&product=${recommendedMod.slug}`)}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-[#E85D04] px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#C84B00]"
            >
              Request a {domain.title} Demo
              <ArrowRight size={16} />
            </Link>
            <Link
              to={withLocale('/solutions/')}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:border-[#0F3D3E]"
            >
              <ArrowLeft size={16} />
              Back to Solutions
            </Link>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="mx-auto max-w-[1320px] px-5 py-14 sm:px-6 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr]">
          {/* Left Column: Recommended Starting Point & Supporting Modules (USA-06, SOL-02) */}
          <div className="space-y-6">
            <div className="rounded-2xl border-2 border-[#0F3D3E] bg-[#F2F8F7] p-6 sm:p-7">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#E85D04]">
                <Sparkles size={14} /> Recommended Starting Point · {domain.task}
              </span>
              <h2 className="mt-2 text-2xl font-extrabold text-[#0F3D3E]">
                Start with {recommendedMod.name}
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-700">{detail.rationale}</p>

              <Link
                to={withLocale(`/platform/${recommendedMod.slug}/`)}
                className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0F3D3E] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#175759]"
              >
                Explore {recommendedMod.name}
                <ArrowRight size={15} />
              </Link>
            </div>

            {detail.futureNote && (
              <div className="rounded-xl border border-amber-300 bg-amber-50/70 p-4 text-xs leading-5 text-amber-900">
                <strong>Future Roadmap Label:</strong> {detail.futureNote}
              </div>
            )}

            <div>
              <h3 className="text-base font-extrabold text-[#0F3D3E]">
                Supporting Platform Modules
              </h3>
              <div className="mt-3 grid gap-3 sm:grid-cols-3">
                {relatedMods.map((mod) => (
                  <Link
                    key={mod.id}
                    to={withLocale(`/platform/${mod.slug}/`)}
                    className="group rounded-xl border border-slate-200 bg-white p-4 transition hover:border-[#E85D04]"
                  >
                    <p className="text-sm font-extrabold text-[#0F3D3E] group-hover:text-[#E85D04]">
                      {mod.name}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">{mod.taskLabel}</p>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Reviewed Domain Use Case (DOM-01..08) */}
          <div className="rounded-2xl border border-slate-200 bg-[#0F3D3E] p-6 text-white shadow-lg sm:p-8">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-orange-300">
              <CheckCircle2 size={15} /> Reviewed Domain Use Case
            </div>
            <h2 className="mt-2 text-xl font-extrabold text-white">{detail.exampleTitle}</h2>

            <dl className="mt-5 space-y-3.5">
              {detail.exampleRows.map((row) => (
                <div key={row.label} className="rounded-xl border border-white/10 bg-white/5 p-4">
                  <dt className="text-xs font-extrabold uppercase tracking-wider text-orange-300">
                    {row.label}
                  </dt>
                  <dd className="mt-1.5 text-sm leading-6 text-slate-100">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </div>
  )
}
