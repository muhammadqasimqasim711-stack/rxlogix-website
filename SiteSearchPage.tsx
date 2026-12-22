import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowRight, Search } from 'lucide-react'
import { DOMAINS, MODULES, type Locale } from '../data/siteData'

interface SiteSearchPageProps {
  locale: Locale
}

interface SearchEntry {
  title: string
  category: string
  description: string
  path: string
  keywords: string[]
}

const TYPO_CORRECTIONS: Record<string, string> = {
  'pv reprots': 'PV Reports',
  'pv repots': 'PV Reports',
  'pv signla': 'PV Signal',
  'pv triag': 'PV Triage',
  'pv data hub': 'PV DataHub',
  'pvone ai': 'PVOne.AI',
}

export function SiteSearchPage({ locale }: SiteSearchPageProps) {
  const [searchParams, setSearchParams] = useSearchParams()
  const initialQuery = searchParams.get('q') || ''
  const [query, setQuery] = useState(initialQuery)

  const prefix = locale === 'ja' ? '/ja' : ''
  const withLocale = (path: string) => `${prefix}${path}`

  // Build unified index from approved pages (drafts excluded - UTI-01)
  const index: SearchEntry[] = [
    ...MODULES.map((m) => ({
      title: m.name,
      category: `Platform · ${m.groupLabel}`,
      description: m.shortDesc,
      path: `/platform/${m.slug}/`,
      keywords: [
        m.name.toLowerCase(),
        m.abbr.toLowerCase(),
        m.taskLabel.toLowerCase(),
        ...(m.slug === 'pv-reports' ? ['pvr', 'aggregate reporting', 'psur', 'pbrer', 'periodic report'] : []),
        ...(m.slug === 'pv-case-management' ? ['pvcm', 'case intake', 'adverse event', 'icsr'] : []),
        ...(m.slug === 'pv-signal' ? ['pvs', 'signal detection', 'disproportionality'] : []),
      ],
    })),
    ...DOMAINS.map((d) => ({
      title: d.title,
      category: 'Solutions Domain',
      description: d.shortDesc,
      path: `/solutions/${d.slug}/`,
      keywords: [d.title.toLowerCase(), d.task.toLowerCase()],
    })),
    {
      title: 'PVOne.AI Intelligence Layer',
      category: 'AI & Governance',
      description: 'Human-in-the-loop AI agents, confidence scoring, and audit decision history.',
      path: '/pvone-ai/',
      keywords: ['pvone', 'pvone.ai', 'ai', 'artificial intelligence', 'agents', 'governance'],
    },
    {
      title: 'Ownership Costs & Interactive Calculator',
      category: 'Business Value',
      description: 'Compare 3-year and 5-year Build vs. Subscription costs.',
      path: '/ownership-costs/',
      keywords: ['tco', 'calculator', 'cost', 'pricing', 'build vs buy', 'roi'],
    },
    {
      title: 'Trust Center & Certifications',
      category: 'Security & Compliance',
      description: 'ISO 27001, SOC 2 Type II, 21 CFR Part 11, and validation packages.',
      path: '/trust/',
      keywords: ['security', 'iso', 'soc2', 'validation', '21 cfr part 11', 'trust'],
    },
  ]

  const trimmed = query.trim().toLowerCase()
  const didYouMean = TYPO_CORRECTIONS[trimmed]

  const results = !trimmed
    ? index.slice(0, 6)
    : index.filter(
        (entry) =>
          entry.title.toLowerCase().includes(trimmed) ||
          entry.description.toLowerCase().includes(trimmed) ||
          entry.keywords.some((kw) => kw.includes(trimmed) || trimmed.includes(kw)),
      )

  const handleQueryChange = (val: string) => {
    setQuery(val)
    if (val.trim()) setSearchParams({ q: val })
    else setSearchParams({})
  }

  return (
    <div className="bg-white text-slate-900">
      <section className="border-b border-slate-200 bg-slate-50/70 py-12">
        <div className="mx-auto max-w-[1000px] px-5 sm:px-6 lg:px-10">
          <p className="text-xs font-bold uppercase tracking-wider text-[#E85D04]">
            {locale === 'ja' ? 'サイト内検索' : 'Site Search'}
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0F3D3E] sm:text-4xl">
            {locale === 'ja' ? '製品・略称・ドメインを検索' : 'Search products, tasks, and abbreviations'}
          </h1>

          <div className="relative mt-6">
            <Search
              size={20}
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => handleQueryChange(e.target.value)}
              placeholder={
                locale === 'ja'
                  ? '例: PVR, PVCM, aggregate reporting, PV Signal...'
                  : 'Try "PVR", "PVCM", "aggregate reporting", or "PV Reprots"...'
              }
              aria-label="Search RxLogix"
              className="min-h-[52px] w-full rounded-xl border-2 border-slate-300 bg-white pl-12 pr-4 text-base font-medium outline-none focus:border-[#E85D04]"
            />
          </div>

          {/* Quick Suggested Queries */}
          <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
            <span className="font-semibold text-slate-500">Quick searches:</span>
            {['PVR', 'PVCM', 'aggregate reporting', 'PVOne.AI', 'PV Reprots'].map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => handleQueryChange(chip)}
                className="rounded-full border border-slate-300 bg-white px-3 py-1 font-bold text-slate-700 hover:border-[#E85D04] hover:text-[#E85D04]"
              >
                {chip}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1000px] px-5 py-12 sm:px-6 lg:px-10">
        {/* Spelling Correction Suggestion (USA-08) */}
        {didYouMean && (
          <div className="mb-6 rounded-xl border border-orange-200 bg-[#FFF4ED] p-4 text-sm">
            Did you mean:{' '}
            <button
              type="button"
              onClick={() => handleQueryChange(didYouMean)}
              className="font-extrabold text-[#E85D04] underline"
            >
              {didYouMean}
            </button>
            ?
          </div>
        )}

        {results.length === 0 ? (
          /* Unknown Terms Recovery (UTI-01) */
          <div className="rounded-2xl border border-slate-200 p-8">
            <h2 className="text-lg font-extrabold text-[#0F3D3E]">
              No exact matches found for &ldquo;{query}&rdquo;
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Browse our core categories below or contact our team directly for assistance.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                to={withLocale('/platform/')}
                className="inline-flex min-h-[44px] items-center rounded-lg bg-[#0F3D3E] px-4 py-2 text-xs font-bold text-white"
              >
                Explore All 14 Modules
              </Link>
              <Link
                to={withLocale('/solutions/')}
                className="inline-flex min-h-[44px] items-center rounded-lg border border-slate-300 px-4 py-2 text-xs font-bold text-slate-800"
              >
                Browse 8 Domains
              </Link>
              <Link
                to={withLocale('/contact/')}
                className="inline-flex min-h-[44px] items-center rounded-lg bg-[#E85D04] px-4 py-2 text-xs font-bold text-white"
              >
                Contact Us
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            {results.map((item) => (
              <Link
                key={item.path}
                to={withLocale(item.path)}
                className="group block rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-[#E85D04] hover:shadow-sm"
              >
                <span className="text-xs font-extrabold uppercase text-[#E85D04]">{item.category}</span>
                <div className="mt-1 flex items-center justify-between">
                  <h2 className="text-lg font-extrabold text-[#0F3D3E] group-hover:text-[#E85D04]">
                    {item.title}
                  </h2>
                  <ArrowRight size={16} className="text-slate-400 group-hover:text-[#E85D04]" />
                </div>
                <p className="mt-1 text-sm text-slate-600">{item.description}</p>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
