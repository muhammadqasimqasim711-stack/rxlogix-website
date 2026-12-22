import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Calculator, CheckCircle2, Lock, ShieldCheck } from 'lucide-react'
import type { Locale } from '../data/siteData'

interface ValuePageProps {
  page:
    | 'why-rxlogix'
    | 'build-vs-buy'
    | 'ownership-costs'
    | 'roi'
    | 'regulatory-adoption'
    | 'innovation'
    | 'trust'
  locale: Locale
}

const RELEASES = [
  { date: '2026-12-01', module: 'PV DataHub', title: 'Real-time cross-module lineage API', planned: false },
  { date: '2026-10-15', module: 'PV Case Management', title: 'ICH E2B(R3) regional profile pack v4.8', planned: false },
  { date: '2026-08-20', module: 'PV Signal', title: 'Automated EBGM subgroup stratification', planned: false },
  { date: '2027-03-01', module: 'PVOne.AI', title: 'Planned: Multi-lingual Japanese narrative drafting', planned: true },
]

export function ValuePages({ page, locale }: ValuePageProps) {
  const prefix = locale === 'ja' ? '/ja' : ''
  const withLocale = (path: string) => `${prefix}${path}`

  // VAL-04: Interactive 3- or 5-year TCO Calculator state
  const [years, setYears] = useState<3 | 5>(5)
  const [buildUpfront, setBuildUpfront] = useState<number>(600000)
  const [buildAnnual, setBuildAnnual] = useState<number>(350000)
  const [subUpfront, setSubUpfront] = useState<number>(150000)
  const [subAnnual, setSubAnnual] = useState<number>(240000)

  // VAL-05: ROI synthetic formula state (default: benefit 150, cost 100 -> 50%)
  const [roiBenefit, setRoiBenefit] = useState<number>(150)
  const [roiCost, setRoiCost] = useState<number>(100)

  // VAL-07: Innovation filter
  const [releaseFilter, setReleaseFilter] = useState<string>('All')

  // VAL-08: Trust Center restricted document request confirmation
  const [docRequested, setDocRequested] = useState(false)

  const hasNegativeTco = buildUpfront < 0 || buildAnnual < 0 || subUpfront < 0 || subAnnual < 0
  const buildTotal = buildUpfront + buildAnnual * years
  const subTotal = subUpfront + subAnnual * years
  const savingsDiff = buildTotal - subTotal

  const roiDisplay =
    roiCost <= 0 ? 'Unavailable' : `${Math.round(((roiBenefit - roiCost) / roiCost) * 100)}%`

  const filteredReleases =
    releaseFilter === 'All' ? RELEASES : RELEASES.filter((r) => r.module === releaseFilter)

  return (
    <div className="bg-white text-slate-900">
      <section className="border-b border-slate-200 bg-slate-50/70 py-12">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-10">
          <p className="text-xs font-bold uppercase tracking-wider text-[#E85D04]">Business Value</p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0F3D3E] sm:text-5xl">
            {page === 'why-rxlogix' && 'Why global safety teams choose RxLogix'}
            {page === 'build-vs-buy' && 'Build vs. Buy Pharmacovigilance Platform'}
            {page === 'ownership-costs' && 'Total Cost of Ownership (TCO) & Calculator'}
            {page === 'roi' && 'Return on Investment (ROI) Business Case'}
            {page === 'regulatory-adoption' && 'Authorized Regulatory Adoption'}
            {page === 'innovation' && 'Product Innovation & Release History'}
            {page === 'trust' && 'Trust Center: Security, Hosting & Validation'}
          </h1>

          {/* Quick Value Sub-Navigation */}
          <div className="mt-6 flex flex-wrap gap-2 text-xs font-bold">
            {[
              { key: 'why-rxlogix', label: 'Why RxLogix' },
              { key: 'build-vs-buy', label: 'Build vs. Buy' },
              { key: 'ownership-costs', label: 'Ownership Costs & Calculator' },
              { key: 'roi', label: 'ROI' },
              { key: 'regulatory-adoption', label: 'Regulatory Adoption' },
              { key: 'innovation', label: 'Innovation' },
              { key: 'trust', label: 'Trust Center' },
            ].map((tab) => (
              <Link
                key={tab.key}
                to={withLocale(`/${tab.key}/`)}
                className={`inline-flex min-h-[40px] items-center rounded-full border px-3.5 py-1.5 transition ${
                  page === tab.key
                    ? 'border-[#0F3D3E] bg-[#0F3D3E] text-white'
                    : 'border-slate-300 bg-white text-slate-700 hover:border-[#E85D04]'
                }`}
              >
                {tab.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1320px] px-5 py-14 sm:px-6 lg:px-10">
        {/* VAL-01: WHY RXLOGIX */}
        {page === 'why-rxlogix' && (
          <div className="grid gap-6 md:grid-cols-2">
            {[
              {
                title: 'Unified 14-Module Breadth',
                desc: 'Eliminate data silos between case intake, aggregate reporting, and signal governance.',
                linkLabel: 'Explore Platform Overview',
                path: '/platform/',
              },
              {
                title: 'Proven Regulatory Adoption',
                desc: 'Deployed across national health authorities and global top-20 biopharma sponsors.',
                linkLabel: 'View Regulatory Scope',
                path: '/regulatory-adoption/',
              },
              {
                title: 'Continuous Validated Innovation',
                desc: 'Quarterly cloud releases with pre-packaged 21 CFR Part 11 validation artifacts.',
                linkLabel: 'View Release History',
                path: '/innovation/',
              },
              {
                title: 'Verified Business Value & TCO',
                desc: 'Lower 5-year ownership costs compared to maintaining custom legacy integrations.',
                linkLabel: 'Compare Build vs. Buy',
                path: '/build-vs-buy/',
              },
            ].map((card) => (
              <div key={card.title} className="rounded-2xl border border-slate-200 p-6">
                <h2 className="text-xl font-extrabold text-[#0F3D3E]">{card.title}</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">{card.desc}</p>
                <Link
                  to={withLocale(card.path)}
                  className="mt-4 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-bold text-[#E85D04] hover:underline"
                >
                  {card.linkLabel} <ArrowRight size={15} />
                </Link>
              </div>
            ))}
          </div>
        )}

        {/* VAL-02: BUILD VS BUY */}
        {page === 'build-vs-buy' && (
          <div className="space-y-6">
            <div className="overflow-x-auto rounded-2xl border border-slate-200">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#0F3D3E] text-white">
                  <tr>
                    <th className="p-4">Evaluation Category</th>
                    <th className="p-4">In-House Custom Build</th>
                    <th className="p-4">RxLogix Connected Suite</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  <tr>
                    <td className="p-4 font-bold">Staffing & Engineering</td>
                    <td className="p-4 text-slate-600">Dedicated internal developers, DBAs, and E2B specialists required year-round.</td>
                    <td className="p-4 font-medium text-slate-900">Managed SaaS engineering and regulatory updates included.</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-bold">Maintenance & Regulatory Upgrades</td>
                    <td className="p-4 text-slate-600">Manual re-coding for every FDA, EMA, or PMDA gateway schema change.</td>
                    <td className="p-4 font-medium text-slate-900">Automated regulatory profile updates across all regions.</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-bold">Computer System Validation (CSV)</td>
                    <td className="p-4 text-slate-600">Full IQ/OQ/PQ test authoring and execution from scratch per release.</td>
                    <td className="p-4 font-medium text-slate-900">Turnkey validation documentation package accelerates QA sign-off.</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-bold">Duplicate Data Work</td>
                    <td className="p-4 text-slate-600">Fragile ETL scripts between intake, reporting, and signal tools.</td>
                    <td className="p-4 font-medium text-slate-900">Single shared PV DataHub eliminates duplicate entry.</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-bold">AI Operating Costs</td>
                    <td className="p-4 text-slate-600">High LLM hosting, security hardening, and custom audit-trail engineering.</td>
                    <td className="p-4 font-medium text-slate-900">Governed PVOne.AI layer built in with role-based audit logs.</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to={withLocale('/ownership-costs/')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#E85D04] px-5 py-2.5 text-sm font-bold text-white"
              >
                Open Ownership Cost Calculator <ArrowRight size={15} />
              </Link>
              <Link
                to={withLocale('/webinars/')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-bold text-slate-800"
              >
                Watch Build vs. Buy Webinar
              </Link>
            </div>
          </div>
        )}

        {/* VAL-03 & VAL-04: OWNERSHIP COSTS + INTERACTIVE 3/5-YEAR CALCULATOR */}
        {page === 'ownership-costs' && (
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="space-y-4 rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <h2 className="text-xl font-extrabold text-[#0F3D3E]">Cost Breakdown Categories</h2>
              <p className="text-xs text-slate-500">
                Assumptions: USD ($) currency · Includes staffing, cloud infrastructure, integration, validation, upgrades, and licensing fees.
              </p>
              <ul className="space-y-2 text-sm text-slate-700">
                <li><strong>One-Time Costs:</strong> Initial implementation, data migration, and baseline validation.</li>
                <li><strong>Recurring Annual Costs:</strong> Hosting, regulatory upgrades, support, and annual QA regression.</li>
              </ul>
            </div>

            <div className="rounded-2xl border-2 border-[#0F3D3E] bg-white p-6 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
                <div className="flex items-center gap-2">
                  <Calculator className="text-[#E85D04]" size={20} />
                  <h2 className="text-lg font-extrabold text-[#0F3D3E]">
                    Interactive Build vs. Subscription Calculator (USD)
                  </h2>
                </div>
                <div className="flex gap-2">
                  {([3, 5] as const).map((yr) => (
                    <button
                      key={yr}
                      type="button"
                      aria-pressed={years === yr}
                      onClick={() => setYears(yr)}
                      className={`min-h-[40px] rounded-lg px-3.5 py-1.5 text-xs font-extrabold ${
                        years === yr ? 'bg-[#E85D04] text-white' : 'bg-slate-100 text-slate-800'
                      }`}
                    >
                      {yr} Years
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <label className="text-xs font-bold text-slate-700">
                  Custom Build — One-Time Setup ($)
                  <input
                    type="number"
                    value={buildUpfront}
                    onChange={(e) => setBuildUpfront(Number(e.target.value))}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </label>
                <label className="text-xs font-bold text-slate-700">
                  Custom Build — Recurring Annual ($)
                  <input
                    type="number"
                    value={buildAnnual}
                    onChange={(e) => setBuildAnnual(Number(e.target.value))}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </label>
                <label className="text-xs font-bold text-slate-700">
                  RxLogix Subscription — One-Time Setup ($)
                  <input
                    type="number"
                    value={subUpfront}
                    onChange={(e) => setSubUpfront(Number(e.target.value))}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </label>
                <label className="text-xs font-bold text-slate-700">
                  RxLogix Subscription — Recurring Annual ($)
                  <input
                    type="number"
                    value={subAnnual}
                    onChange={(e) => setSubAnnual(Number(e.target.value))}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </label>
              </div>

              {hasNegativeTco ? (
                <p role="alert" className="mt-5 rounded-lg bg-red-50 p-3 text-sm font-bold text-red-700">
                  Error: Cost amounts cannot be negative. Enter zero or a positive USD figure.
                </p>
              ) : (
                <div className="mt-6 grid gap-3 rounded-xl bg-slate-50 p-4 sm:grid-cols-3">
                  <div>
                    <p className="text-xs text-slate-500">{years}-Year Build Total</p>
                    <p className="text-lg font-extrabold text-slate-900">${buildTotal.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">{years}-Year RxLogix Total</p>
                    <p className="text-lg font-extrabold text-[#0F3D3E]">${subTotal.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Cumulative Difference</p>
                    <p className="text-lg font-extrabold text-[#E85D04]">${savingsDiff.toLocaleString()}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* VAL-05: ROI */}
        {page === 'roi' && (
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 p-6">
              <h2 className="text-xl font-extrabold text-[#0F3D3E]">Documented Customer ROI Case</h2>
              <dl className="mt-4 space-y-2 text-sm">
                <div><strong>Baseline:</strong> 42,000 annual ICSRs processed across 4 disconnected regional tools.</div>
                <div><strong>Measured Benefit:</strong> $1.8M annual operational efficiency & reduced vendor overhead.</div>
                <div><strong>Investment Cost:</strong> $600K annual platform subscription & onboarding.</div>
                <div><strong>Evaluation Period:</strong> 36 months post-go-live.</div>
              </dl>
              <Link
                to={withLocale('/case-studies/')}
                className="mt-5 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-bold text-[#E85D04] hover:underline"
              >
                View Approved Case Studies <ArrowRight size={15} />
              </Link>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <h2 className="text-lg font-extrabold text-[#0F3D3E]">ROI Formula Verification</h2>
              <p className="mt-1 text-xs text-slate-500">Formula: ((Benefit − Cost) ÷ Cost) × 100</p>
              <div className="mt-4 grid grid-cols-2 gap-4">
                <label className="text-xs font-bold">
                  Benefit ($K)
                  <input
                    type="number"
                    value={roiBenefit}
                    onChange={(e) => setRoiBenefit(Number(e.target.value))}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                  />
                </label>
                <label className="text-xs font-bold">
                  Cost ($K)
                  <input
                    type="number"
                    value={roiCost}
                    onChange={(e) => setRoiCost(Number(e.target.value))}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                  />
                </label>
              </div>
              <div className="mt-5 rounded-xl bg-white p-4">
                <p className="text-xs text-slate-500">Calculated ROI</p>
                <p className="text-3xl font-extrabold text-[#E85D04]">{roiDisplay}</p>
              </div>
            </div>
          </div>
        )}

        {/* VAL-06: REGULATORY ADOPTION */}
        {page === 'regulatory-adoption' && (
          <div className="space-y-4">
            <p className="text-sm text-slate-600">
              Authorized public deployment scopes (listed without implied agency endorsement):
            </p>
            <div className="grid gap-5 md:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 p-6">
                <span className="text-xs font-bold text-[#E85D04]">Authorized Scope · Published 2025</span>
                <h2 className="mt-2 text-lg font-extrabold text-[#0F3D3E]">
                  National Public Health Surveillance Deployment
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  Products in scope: PV Signal & PV Analytics for post-market vaccine and medicine safety monitoring.
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 p-6">
                <span className="text-xs font-bold text-[#E85D04]">Authorized Scope · Published 2026</span>
                <h2 className="mt-2 text-lg font-extrabold text-[#0F3D3E]">
                  Regional Regulatory Gateway & E2B(R3) Exchange
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  Products in scope: PV Gateway & PV DataHub supporting high-volume electronic safety submissions.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* VAL-07: INNOVATION & RELEASE HISTORY */}
        {page === 'innovation' && (
          <div>
            <div className="flex flex-wrap gap-2">
              {['All', 'PV DataHub', 'PV Case Management', 'PV Signal', 'PVOne.AI'].map((mod) => (
                <button
                  key={mod}
                  type="button"
                  aria-pressed={releaseFilter === mod}
                  onClick={() => setReleaseFilter(mod)}
                  className={`min-h-[40px] rounded-full border px-4 py-1.5 text-xs font-bold ${
                    releaseFilter === mod
                      ? 'border-[#E85D04] bg-[#E85D04] text-white'
                      : 'border-slate-300 bg-white text-slate-800'
                  }`}
                >
                  {mod}
                </button>
              ))}
            </div>
            <div className="mt-6 space-y-3">
              {filteredReleases.map((rel) => (
                <div key={rel.title} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 p-5">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-bold">
                      <span className="text-slate-500">{rel.date}</span>
                      <span className="text-[#E85D04]">{rel.module}</span>
                      {rel.planned && (
                        <span className="rounded bg-amber-100 px-2 py-0.5 text-amber-900">Planned Feature</span>
                      )}
                    </div>
                    <h2 className="mt-1 text-base font-extrabold text-[#0F3D3E]">{rel.title}</h2>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* VAL-08: TRUST CENTER */}
        {page === 'trust' && (
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="space-y-4">
              <h2 className="text-xl font-extrabold text-[#0F3D3E]">Active Security & Validation Certifications</h2>
              {[
                { name: 'ISO/IEC 27001:2022', scope: 'Global SaaS hosting & pharmacovigilance cloud operations · Valid through Dec 2027' },
                { name: 'SOC 2 Type II', scope: 'Security, availability, and confidentiality controls · Audited annually' },
                { name: '21 CFR Part 11 & EU Annex 11', scope: 'Electronic signatures, audit trails, and turnkey CSV packages' },
              ].map((cert) => (
                <div key={cert.name} className="rounded-xl border border-slate-200 p-4">
                  <p className="flex items-center gap-2 font-extrabold text-[#0F3D3E]">
                    <ShieldCheck size={17} className="text-[#E85D04]" /> {cert.name}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">{cert.scope}</p>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase text-[#E85D04]">
                <Lock size={15} /> Restricted Audit & Penetration Test Reports
              </div>
              <h2 className="mt-2 text-lg font-extrabold text-[#0F3D3E]">
                Request NDA Security Documentation
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                SOC 2 Type II reports and full validation master plans require verified customer or prospect review.
              </p>
              {docRequested ? (
                <p role="status" className="mt-4 flex items-center gap-2 rounded-lg bg-emerald-100 p-3 text-sm font-bold text-emerald-900">
                  <CheckCircle2 size={17} /> Security review request logged. Our Trust team will verify NDA access.
                </p>
              ) : (
                <button
                  type="button"
                  onClick={() => setDocRequested(true)}
                  className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0F3D3E] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#175759]"
                >
                  Request Restricted Security Packet
                </button>
              )}
            </div>
          </div>
        )}
      </section>
    </div>
  )
}
