import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowRight, Calendar, FileText, Headphones, Play, RotateCcw, Video } from 'lucide-react'
import type { Locale } from '../data/siteData'

interface InteractPageProps {
  formatFilter?: string
  locale: Locale
}

interface ResourceItem {
  id: string
  format: 'Case Studies' | 'Webinars' | 'Events' | 'Podcasts' | 'Insights' | 'Publications' | 'News'
  title: string
  product: string
  domain: string
  date: string
  summary: string
  meta: string
  isUpcoming?: boolean
}

const RESOURCES: ResourceItem[] = [
  {
    id: 'RES-CS-01',
    format: 'Case Studies',
    title: 'Top-20 Pharma Unifies 5 Legacy Safety Systems Across 45 Countries',
    product: 'PV Case Management',
    domain: 'Human Health',
    date: '2026-10-12',
    summary: 'Challenge: Fragmented intake. Solution: PV Case Management + PV DataHub. Outcome: 12,000+ manual hours saved annually.',
    meta: 'Verified Customer Outcome · 12-month scope',
  },
  {
    id: 'RES-WB-01',
    format: 'Webinars',
    title: 'Automated Aggregate Reporting & PBRER Governance in 2027',
    product: 'PV Reports',
    domain: 'Human Health',
    date: '2027-01-22 10:00 EST',
    summary: 'Live session with regulatory reporting leads on automating line listings and submission publishing.',
    meta: 'Upcoming Live Webinar · Captions & Q&A included',
    isUpcoming: true,
  },
  {
    id: 'RES-WB-02',
    format: 'Webinars',
    title: 'Past Recording: Early Signal Detection with Quantitative Algorithms',
    product: 'PV Signal',
    domain: 'Human Health',
    date: '2026-09-14',
    summary: 'On-demand replay demonstrating EBGM signal prioritization and safety committee audit trails.',
    meta: 'Published Replay (42 min) · English & Japanese Captions',
    isUpcoming: false,
  },
  {
    id: 'RES-EV-01',
    format: 'Events',
    title: 'World Drug Safety Congress Americas 2027',
    product: 'PVOne.AI',
    domain: 'Human Health',
    date: '2027-03-18 09:00 EST',
    summary: 'Venue: Boston Convention Center, Booth #402 · Live PVOne.AI governance demonstrations.',
    meta: 'Upcoming Conference · Boston, MA (EST)',
    isUpcoming: true,
  },
  {
    id: 'RES-EV-02',
    format: 'Events',
    title: 'DIA Global Annual Meeting 2026 (Archive)',
    product: 'PV DataHub',
    domain: 'Medical Devices',
    date: '2026-06-15',
    summary: 'Past conference session archive on unified device vigilance and post-market safety data.',
    meta: 'Past Event Archive · San Diego, CA',
    isUpcoming: false,
  },
  {
    id: 'RES-PD-01',
    format: 'Podcasts',
    title: 'Episode 18: Human-in-the-Loop AI in Pharmacovigilance',
    product: 'PVOne.AI',
    domain: 'Human Health',
    date: '2026-11-05',
    summary: 'Guest: Chief Medical Safety Officer · Duration: 28:40 · Full accessible transcript included below.',
    meta: 'Audio Episode · 28:40',
  },
  {
    id: 'RES-IN-01',
    format: 'Insights',
    title: 'Preparing Safety Operations for Global E2B(R3) Harmonization',
    product: 'PV Gateway',
    domain: 'Animal Health',
    date: '2026-11-20',
    summary: 'Author: Regulatory Operations Practice · Practical checklist for multi-region electronic submissions.',
    meta: 'Article · 6 min read',
  },
  {
    id: 'RES-PB-01',
    format: 'Publications',
    title: 'Whitepaper: Validating AI-Assisted Medical Coding Under 21 CFR Part 11',
    product: 'PVOne.AI',
    domain: 'Human Health',
    date: '2026-10-28',
    summary: 'Peer-reviewed technical framework for confidence scoring and reviewer sign-off.',
    meta: 'Accessible PDF · 1.4 MB',
  },
  {
    id: 'RES-NW-01',
    format: 'News',
    title: 'RxLogix Expands Tokyo Operations to Support Japanese Life Sciences Teams',
    product: 'PV Case Management',
    domain: 'Human Health',
    date: '2026-12-10',
    summary: 'Dedicated bilingual implementation and PMDA compliance support team in Tokyo.',
    meta: 'Company Announcement · Dec 10, 2026',
  },
]

export function InteractPages({ formatFilter, locale }: InteractPageProps) {
  const [searchParams, setSearchParams] = useSearchParams()
  const [activeMediaId, setActiveMediaId] = useState<string | null>(null)
  const prefix = locale === 'ja' ? '/ja' : ''
  const withLocale = (path: string) => `${prefix}${path}`

  const activeFormat = formatFilter || searchParams.get('format') || 'All'
  const activeProduct = searchParams.get('product') || 'All'
  const activeDomain = searchParams.get('domain') || 'All'

  const updateFilter = (key: 'format' | 'product' | 'domain', value: string) => {
    const next = new URLSearchParams(searchParams)
    if (value === 'All') {
      next.delete(key)
    } else {
      next.set(key, value)
    }
    setSearchParams(next)
  }

  const resetAll = () => {
    setSearchParams({})
  }

  const filtered = RESOURCES.filter((item) => {
    if (activeFormat !== 'All' && item.format !== activeFormat) return false
    if (activeProduct !== 'All' && item.product !== activeProduct) return false
    if (activeDomain !== 'All' && item.domain !== activeDomain) return false
    return true
  })

  return (
    <div className="bg-white text-slate-900">
      <section className="border-b border-slate-200 bg-slate-50/70 py-12">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-10">
          <p className="text-xs font-bold uppercase tracking-wider text-[#E85D04]">Interact Hub</p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0F3D3E] sm:text-5xl">
            {activeFormat === 'All' ? 'Knowledge, Webinars & Customer Evidence' : activeFormat}
          </h1>

          {/* Format Navigation Pills (USA-07) */}
          <div className="mt-6 flex flex-wrap gap-2">
            {[
              { label: 'All Resources', path: '/interact/' },
              { label: 'Webinars', path: '/webinars/' },
              { label: 'Case Studies', path: '/case-studies/' },
              { label: 'Events', path: '/events/' },
              { label: 'Podcasts', path: '/podcasts/' },
              { label: 'Insights', path: '/insights/' },
              { label: 'Publications', path: '/publications/' },
              { label: 'News', path: '/news/' },
            ].map((tab) => {
              const isCurrent =
                (tab.label === 'All Resources' && activeFormat === 'All') ||
                tab.label === activeFormat
              return (
                <Link
                  key={tab.path}
                  to={withLocale(tab.path)}
                  className={`inline-flex min-h-[40px] items-center rounded-full border px-4 py-1.5 text-xs font-bold transition ${
                    isCurrent
                      ? 'border-[#E85D04] bg-[#E85D04] text-white'
                      : 'border-slate-300 bg-white text-slate-800 hover:border-[#E85D04]'
                  }`}
                >
                  {tab.label}
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1320px] px-5 py-12 sm:px-6 lg:px-10">
        {/* URL-Persisted Product & Domain Filters (RES-01, USA-09) */}
        <div className="flex flex-wrap items-end gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-4">
          {!formatFilter && (
            <label className="text-xs font-bold text-slate-700">
              Format
              <select
                value={activeFormat}
                onChange={(e) => updateFilter('format', e.target.value)}
                className="mt-1 block min-h-[42px] rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
              >
                <option value="All">All Formats</option>
                <option value="Case Studies">Case Studies</option>
                <option value="Webinars">Webinars</option>
                <option value="Events">Events</option>
                <option value="Podcasts">Podcasts</option>
                <option value="Insights">Insights</option>
                <option value="Publications">Publications</option>
                <option value="News">News</option>
              </select>
            </label>
          )}

          <label className="text-xs font-bold text-slate-700">
            Product
            <select
              value={activeProduct}
              onChange={(e) => updateFilter('product', e.target.value)}
              className="mt-1 block min-h-[42px] rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
            >
              <option value="All">All Products</option>
              <option value="PV Case Management">PV Case Management</option>
              <option value="PV Reports">PV Reports</option>
              <option value="PV Signal">PV Signal</option>
              <option value="PV Gateway">PV Gateway</option>
              <option value="PV DataHub">PV DataHub</option>
              <option value="PVOne.AI">PVOne.AI</option>
            </select>
          </label>

          <label className="text-xs font-bold text-slate-700">
            Domain
            <select
              value={activeDomain}
              onChange={(e) => updateFilter('domain', e.target.value)}
              className="mt-1 block min-h-[42px] rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
            >
              <option value="All">All Domains</option>
              <option value="Human Health">Human Health</option>
              <option value="Animal Health">Animal Health</option>
              <option value="Medical Devices">Medical Devices</option>
            </select>
          </label>

          {(activeFormat !== 'All' || activeProduct !== 'All' || activeDomain !== 'All') && (
            <button
              type="button"
              onClick={resetAll}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-[#E85D04] hover:bg-[#FFF4ED]"
            >
              <RotateCcw size={14} /> Clear all
            </button>
          )}
        </div>

        {/* Empty State with Reset (RES-01) */}
        {filtered.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-slate-200 p-10 text-center">
            <p className="text-base font-bold text-slate-800">No resources match your selected filters.</p>
            <button
              type="button"
              onClick={resetAll}
              className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#E85D04] px-5 py-2.5 text-sm font-bold text-white"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item) => {
              const isPlayingThis = activeMediaId === item.id
              return (
                <article
                  key={item.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span className="rounded bg-[#FFF4ED] px-2.5 py-0.5 text-[#E85D04]">
                        {item.format}
                      </span>
                      <span className="text-slate-400">{item.product}</span>
                    </div>

                    <h2 className="mt-3 text-lg font-extrabold leading-6 text-[#0F3D3E]">
                      {item.title}
                    </h2>
                    <p className="mt-2 text-xs font-semibold text-slate-500">{item.meta}</p>
                    <p className="mt-3 text-sm leading-6 text-slate-600">{item.summary}</p>
                  </div>

                  <div className="mt-6 border-t border-slate-100 pt-4">
                    {/* Webinars: Register vs Watch Replay (RES-03, USA-07) */}
                    {item.format === 'Webinars' && item.isUpcoming && (
                      <Link
                        to={withLocale('/request-a-demo/?source=webinar-registration')}
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#E85D04] px-4 py-2 text-xs font-bold text-white"
                      >
                        <Calendar size={14} /> Register for Session
                      </Link>
                    )}

                    {item.format === 'Webinars' && !item.isUpcoming && (
                      <div>
                        <button
                          type="button"
                          onClick={() => setActiveMediaId(isPlayingThis ? null : item.id)}
                          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0F3D3E] px-4 py-2 text-xs font-bold text-white"
                        >
                          <Video size={14} /> {isPlayingThis ? 'Close Replay' : 'Watch Recording'}
                        </button>
                        {isPlayingThis && (
                          <div className="mt-3 rounded-xl bg-slate-900 p-4 text-xs text-white">
                            <p className="font-bold text-orange-300">[Playing Captioned Replay — 42:00]</p>
                            <p className="mt-1 text-slate-200">
                              Caption: &ldquo;Quantitative EBGM thresholds help safety teams prioritize validated signals early.&rdquo;
                            </p>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Podcasts: Player + Transcript (RES-05) */}
                    {item.format === 'Podcasts' && (
                      <div>
                        <button
                          type="button"
                          onClick={() => setActiveMediaId(isPlayingThis ? null : item.id)}
                          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0F3D3E] px-4 py-2 text-xs font-bold text-white"
                        >
                          <Headphones size={14} /> {isPlayingThis ? 'Hide Audio & Transcript' : 'Play Episode & Transcript'}
                        </button>
                        {isPlayingThis && (
                          <div className="mt-3 rounded-xl bg-slate-50 p-3 text-xs text-slate-700">
                            <p className="font-bold text-[#0F3D3E]">Audio Player Active (00:15 / 28:40)</p>
                            <p className="mt-1">
                              <strong>Transcript:</strong> &ldquo;AI should accelerate medical coding while preserving full human accountability.&rdquo;
                            </p>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Other formats */}
                    {item.format !== 'Webinars' && item.format !== 'Podcasts' && (
                      <Link
                        to={withLocale('/request-a-demo/')}
                        className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-bold text-[#E85D04] hover:underline"
                      >
                        {item.format === 'Publications' ? <FileText size={14} /> : <Play size={14} />}
                        {item.format === 'Events'
                          ? item.isUpcoming
                            ? 'Book Event Meeting'
                            : 'View Event Archive'
                          : 'Access Full Resource'}{' '}
                        <ArrowRight size={14} />
                      </Link>
                    )}
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </section>
    </div>
  )
}
