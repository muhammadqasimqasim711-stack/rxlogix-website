import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, RotateCcw } from 'lucide-react'
import { DOMAINS, MODULES, type Locale } from '../data/siteData'

interface SolutionsOverviewPageProps {
  locale: Locale
}

export function SolutionsOverviewPage({ locale }: SolutionsOverviewPageProps) {
  const [selectedModule, setSelectedModule] = useState<string>('all')
  const prefix = locale === 'ja' ? '/ja' : ''
  const withLocale = (path: string) => `${prefix}${path}`

  // Only show modules that are mapped to at least one domain
  const mappedModules = MODULES.filter((m) =>
    DOMAINS.some((d) => d.recommendedModuleSlug === m.slug),
  )

  const visibleDomains =
    selectedModule === 'all'
      ? DOMAINS
      : DOMAINS.filter((d) => d.recommendedModuleSlug === selectedModule)

  return (
    <div className="bg-white text-slate-900">
      <section className="border-b border-slate-200 bg-slate-50/70 py-14">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-10">
          <p className="text-xs font-bold uppercase tracking-wider text-[#E85D04]">
            Solutions Directory
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0F3D3E] sm:text-5xl">
            {locale === 'ja'
              ? '8つの安全性・メディカルドメイン'
              : 'Safety workflows across 8 business domains'}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
            Browse all eight life sciences and consumer safety domains or filter by recommended product.
          </p>
        </div>
      </section>

      {/* Product Filter + Reset (SOL-01) */}
      <section className="mx-auto max-w-[1320px] px-5 py-12 sm:px-6 lg:px-10">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            aria-pressed={selectedModule === 'all'}
            onClick={() => setSelectedModule('all')}
            className={`min-h-[44px] rounded-full border px-4 py-2 text-sm font-bold transition ${
              selectedModule === 'all'
                ? 'border-[#E85D04] bg-[#E85D04] text-white'
                : 'border-slate-300 bg-white text-slate-800 hover:border-[#E85D04]'
            }`}
          >
            All Domains ({DOMAINS.length})
          </button>

          {mappedModules.map((mod) => (
            <button
              key={mod.slug}
              type="button"
              aria-pressed={selectedModule === mod.slug}
              onClick={() => setSelectedModule(mod.slug)}
              className={`min-h-[44px] rounded-full border px-4 py-2 text-sm font-bold transition ${
                selectedModule === mod.slug
                  ? 'border-[#0F3D3E] bg-[#0F3D3E] text-white'
                  : 'border-slate-300 bg-white text-slate-800 hover:border-[#0F3D3E]'
              }`}
            >
              {mod.name}
            </button>
          ))}

          {selectedModule !== 'all' && (
            <button
              type="button"
              onClick={() => setSelectedModule('all')}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-3 py-2 text-xs font-bold text-[#E85D04] hover:bg-[#FFF4ED]"
            >
              <RotateCcw size={14} /> Reset
            </button>
          )}
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {visibleDomains.map((domain) => (
            <Link
              key={domain.slug}
              to={withLocale(`/solutions/${domain.slug}/`)}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs transition hover:-translate-y-0.5 hover:border-[#E85D04] hover:shadow-md"
            >
              <div>
                <span className="inline-block rounded-full bg-[#F2F8F7] px-3 py-1 text-xs font-bold text-[#0F3D3E]">
                  {domain.recommendedModuleName}
                </span>
                <h2 className="mt-4 text-lg font-extrabold text-[#0F3D3E] group-hover:text-[#E85D04]">
                  {domain.title}
                </h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">{domain.shortDesc}</p>
              </div>

              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-[#E85D04]">
                Explore domain <ArrowRight size={15} />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
