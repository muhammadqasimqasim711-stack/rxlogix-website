import { useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Briefcase, CheckCircle2, Handshake, MapPin, ShieldAlert, X } from 'lucide-react'
import type { Locale } from '../data/siteData'

interface CompanyPageProps {
  page: 'company' | 'leadership' | 'locations' | 'careers' | 'partners' | 'contact'
  locale: Locale
}

const LEADERS = [
  {
    name: 'Rajeev Kumar',
    role: 'Chief Executive Officer',
    bio: 'Leads global product vision and enterprise pharmacovigilance partnerships across North America, Europe, and Asia.',
  },
  {
    name: 'Dr. Elena Vance, MD',
    role: 'Chief Medical & Safety Officer',
    bio: 'Guides clinical safety workflows, signal governance methodologies, and PVOne.AI medical oversight frameworks.',
  },
  {
    name: 'Kenji Takahashi',
    role: 'VP, Japan & APAC Operations',
    bio: 'Oversees Tokyo delivery teams, PMDA regulatory alignment, and regional life sciences implementations.',
  },
]

const OFFICES = [
  { region: 'North America', country: 'United States', city: 'Princeton, NJ (Global HQ)', address: '100 Overlook Center, Suite 200, Princeton, NJ 08540' },
  { region: 'Europe', country: 'United Kingdom', city: 'London', address: '30 St Mary Axe, London EC3A 8BF, UK' },
  { region: 'Asia', country: 'India', city: 'Noida & Bengaluru', address: 'Sector 62 Technology Hub, Noida, UP 201309' },
  { region: 'Asia', country: 'Japan', city: 'Tokyo', address: 'Marunouchi Trust Tower, Chiyoda-ku, Tokyo 100-0005' },
]

const JOBS = [
  { id: 'JOB-101', title: 'Senior Pharmacovigilance Solution Architect', team: 'Product', location: 'Princeton, NJ' },
  { id: 'JOB-102', title: 'Principal AI Safety Engineer (PVOne.AI)', team: 'Engineering', location: 'Bengaluru, India' },
  { id: 'JOB-103', title: 'Bilingual PV Implementation Consultant (JA/EN)', team: 'Delivery', location: 'Tokyo, Japan' },
]

export function CompanyPages({ page, locale }: CompanyPageProps) {
  const prefix = locale === 'ja' ? '/ja' : ''
  const withLocale = (path: string) => `${prefix}${path}`

  // COM-02: Leadership modal state + focus restoration
  const [selectedLeader, setSelectedLeader] = useState<(typeof LEADERS)[0] | null>(null)
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null)

  // COM-03: Locations filter
  const [regionFilter, setRegionFilter] = useState('All')

  // COM-04: Careers filter
  const [teamFilter, setTeamFilter] = useState('All')

  // COM-05: Partner inquiry submitted state
  const [partnerSubmitted, setPartnerSubmitted] = useState(false)

  // COM-06: Contact purpose router
  const [contactPurpose, setContactPurpose] = useState<'sales' | 'support' | 'careers' | 'partners' | 'safety'>('sales')

  const closeLeaderModal = () => {
    setSelectedLeader(null)
    setTimeout(() => lastTriggerRef.current?.focus(), 0)
  }

  const handlePartnerSubmit = (e: FormEvent) => {
    e.preventDefault()
    setPartnerSubmitted(true)
  }

  const visibleOffices =
    regionFilter === 'All' ? OFFICES : OFFICES.filter((o) => o.region === regionFilter)
  const visibleJobs =
    teamFilter === 'All' ? JOBS : JOBS.filter((j) => j.team === teamFilter)

  return (
    <div className="bg-white text-slate-900">
      <section className="border-b border-slate-200 bg-slate-50/70 py-12">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-10">
          <p className="text-xs font-bold uppercase tracking-wider text-[#E85D04]">Company</p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0F3D3E] sm:text-5xl">
            {page === 'company' && 'About RxLogix: Purpose-built for drug safety'}
            {page === 'leadership' && 'Executive Leadership Team'}
            {page === 'locations' && 'Global Office Directory'}
            {page === 'careers' && 'Careers at RxLogix'}
            {page === 'partners' && 'Alliance & Implementation Partners'}
            {page === 'contact' && 'Contact RxLogix'}
          </h1>

          {/* Company Sub-Nav (COM-01) */}
          <div className="mt-6 flex flex-wrap gap-2 text-xs font-bold">
            {[
              { key: 'company', label: 'About' },
              { key: 'leadership', label: 'Leadership' },
              { key: 'locations', label: 'Locations' },
              { key: 'careers', label: 'Careers' },
              { key: 'partners', label: 'Partners' },
              { key: 'contact', label: 'Contact' },
            ].map((tab) => (
              <Link
                key={tab.key}
                to={withLocale(`/${tab.key}/`)}
                className={`inline-flex min-h-[40px] items-center rounded-full border px-4 py-1.5 ${
                  page === tab.key
                    ? 'border-[#0F3D3E] bg-[#0F3D3E] text-white'
                    : 'border-slate-300 bg-white text-slate-800 hover:border-[#E85D04]'
                }`}
              >
                {tab.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1320px] px-5 py-14 sm:px-6 lg:px-10">
        {/* COM-01: OVERVIEW */}
        {page === 'company' && (
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="space-y-4">
              <h2 className="text-2xl font-extrabold text-[#0F3D3E]">Our Mission</h2>
              <p className="text-base leading-7 text-slate-600">
                RxLogix builds connected pharmacovigilance technology that helps life sciences teams detect safety risks earlier, comply with global regulations, and protect patients worldwide.
              </p>
              <div className="grid grid-cols-3 gap-3 pt-2">
                <div className="rounded-xl bg-slate-50 p-4">
                  <p className="text-2xl font-extrabold text-[#E85D04]">14</p>
                  <p className="text-xs font-bold text-slate-700">Connected Modules</p>
                </div>
                <div className="rounded-xl bg-slate-50 p-4">
                  <p className="text-2xl font-extrabold text-[#0F3D3E]">4</p>
                  <p className="text-xs font-bold text-slate-700">Global Delivery Hubs</p>
                </div>
                <div className="rounded-xl bg-slate-50 p-4">
                  <p className="text-2xl font-extrabold text-[#E85D04]">100%</p>
                  <p className="text-xs font-bold text-slate-700">Safety Focused</p>
                </div>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {[
                { title: 'Leadership', desc: 'Meet our executive and medical safety leaders.', path: '/leadership/' },
                { title: 'Locations', desc: 'Offices in US, UK, India, and Japan.', path: '/locations/' },
                { title: 'Careers', desc: 'Explore open engineering and PV roles.', path: '/careers/' },
                { title: 'Partners', desc: 'Join our global systems integrator network.', path: '/partners/' },
              ].map((card) => (
                <Link
                  key={card.title}
                  to={withLocale(card.path)}
                  className="rounded-2xl border border-slate-200 p-5 transition hover:border-[#E85D04]"
                >
                  <h3 className="font-extrabold text-[#0F3D3E]">{card.title}</h3>
                  <p className="mt-1 text-xs text-slate-600">{card.desc}</p>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* COM-02: LEADERSHIP */}
        {page === 'leadership' && (
          <>
            <div className="grid gap-6 md:grid-cols-3">
              {LEADERS.map((leader) => (
                <div key={leader.name} className="rounded-2xl border border-slate-200 p-6">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#0F3D3E] text-lg font-extrabold text-white">
                    {leader.name.slice(0, 2).toUpperCase()}
                  </div>
                  <h2 className="mt-4 text-xl font-extrabold text-[#0F3D3E]">{leader.name}</h2>
                  <p className="text-xs font-bold text-[#E85D04]">{leader.role}</p>
                  <button
                    type="button"
                    onClick={(e) => {
                      lastTriggerRef.current = e.currentTarget
                      setSelectedLeader(leader)
                    }}
                    className="mt-5 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-bold text-[#0F3D3E] underline hover:text-[#E85D04]"
                  >
                    Read Biography
                  </button>
                </div>
              ))}
            </div>

            {selectedLeader && (
              <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="leader-modal-title"
                className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4"
              >
                <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                    <h3 id="leader-modal-title" className="text-lg font-extrabold text-[#0F3D3E]">
                      {selectedLeader.name}
                    </h3>
                    <button
                      type="button"
                      onClick={closeLeaderModal}
                      aria-label="Close biography"
                      className="flex h-[44px] w-[44px] items-center justify-center rounded-lg hover:bg-slate-100"
                    >
                      <X size={20} />
                    </button>
                  </div>
                  <p className="mt-2 text-xs font-bold text-[#E85D04]">{selectedLeader.role}</p>
                  <p className="mt-4 text-sm leading-6 text-slate-700">{selectedLeader.bio}</p>
                </div>
              </div>
            )}
          </>
        )}

        {/* COM-03: LOCATIONS */}
        {page === 'locations' && (
          <div>
            <div className="flex flex-wrap gap-2">
              {['All', 'North America', 'Europe', 'Asia'].map((reg) => (
                <button
                  key={reg}
                  type="button"
                  aria-pressed={regionFilter === reg}
                  onClick={() => setRegionFilter(reg)}
                  className={`min-h-[44px] rounded-full border px-4 py-2 text-xs font-bold ${
                    regionFilter === reg
                      ? 'border-[#E85D04] bg-[#E85D04] text-white'
                      : 'border-slate-300 bg-white text-slate-800'
                  }`}
                >
                  {reg}
                </button>
              ))}
            </div>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {visibleOffices.map((office) => (
                <div key={office.city} className="rounded-2xl border border-slate-200 p-6">
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#E85D04]">
                    <MapPin size={14} /> {office.region} · {office.country}
                  </span>
                  <h2 className="mt-2 text-lg font-extrabold text-[#0F3D3E]">{office.city}</h2>
                  <p className="mt-1 text-sm text-slate-600">{office.address}</p>
                  <Link
                    to={withLocale('/contact/')}
                    className="mt-4 inline-flex min-h-[44px] items-center gap-1 text-xs font-bold text-[#0F3D3E] hover:text-[#E85D04]"
                  >
                    Contact regional office <ArrowRight size={14} />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* COM-04: CAREERS */}
        {page === 'careers' && (
          <div>
            <div className="flex flex-wrap gap-2">
              {['All', 'Product', 'Engineering', 'Delivery'].map((team) => (
                <button
                  key={team}
                  type="button"
                  aria-pressed={teamFilter === team}
                  onClick={() => setTeamFilter(team)}
                  className={`min-h-[44px] rounded-full border px-4 py-2 text-xs font-bold ${
                    teamFilter === team
                      ? 'border-[#0F3D3E] bg-[#0F3D3E] text-white'
                      : 'border-slate-300 bg-white text-slate-800'
                  }`}
                >
                  {team}
                </button>
              ))}
            </div>
            <div className="mt-6 space-y-3">
              {visibleJobs.map((job) => (
                <div key={job.id} className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 p-5">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E85D04]">
                      <Briefcase size={14} /> {job.team} · {job.location}
                    </span>
                    <h2 className="mt-1 text-lg font-extrabold text-[#0F3D3E]">{job.title}</h2>
                  </div>
                  <Link
                    to={withLocale('/contact/')}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0F3D3E] px-5 py-2 text-xs font-bold text-white"
                  >
                    Apply via Recruitment Portal <ArrowRight size={14} />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* COM-05: PARTNERS (Separate partner queue — does NOT create a demo request) */}
        {page === 'partners' && (
          <div className="grid gap-8 lg:grid-cols-2">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase text-[#E85D04]">
                <Handshake size={15} /> Global Partner Program
              </span>
              <h2 className="mt-2 text-2xl font-extrabold text-[#0F3D3E]">
                Systems Integrators, CROs & Technology Alliances
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Partner inquiries route directly to our Alliance Operations queue rather than sales demo queues.
              </p>
            </div>

            <form onSubmit={handlePartnerSubmit} className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <h3 className="text-lg font-extrabold text-[#0F3D3E]">Partner Alliance Inquiry</h3>
              <div className="mt-4 space-y-3">
                <input required placeholder="Full Name" className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm" />
                <input required type="email" placeholder="Work Email" className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm" />
                <input required placeholder="Partner Organization" className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm" />
              </div>
              <button
                type="submit"
                className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#E85D04] px-6 py-2.5 text-sm font-bold text-white"
              >
                Route to Partner Team
              </button>
              {partnerSubmitted && (
                <p role="status" className="mt-4 flex items-center gap-2 rounded-lg bg-emerald-100 p-3 text-xs font-bold text-emerald-900">
                  <CheckCircle2 size={16} /> Partner inquiry routed to Alliance Queue (Ref: PRT-2026-84).
                </p>
              )}
            </form>
          </div>
        )}

        {/* COM-06: CONTACT INQUIRY ROUTING */}
        {page === 'contact' && (
          <div className="max-w-2xl rounded-2xl border border-slate-200 p-6 sm:p-8">
            <h2 className="text-xl font-extrabold text-[#0F3D3E]">Select Your Inquiry Purpose</h2>
            <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {[
                { key: 'sales', label: 'Product Demo / Sales' },
                { key: 'support', label: 'Customer Support' },
                { key: 'careers', label: 'Careers & HR' },
                { key: 'partners', label: 'Partner Alliance' },
                { key: 'safety', label: 'Safety Reporting' },
              ].map((opt) => (
                <button
                  key={opt.key}
                  type="button"
                  aria-pressed={contactPurpose === opt.key}
                  onClick={() => setContactPurpose(opt.key as typeof contactPurpose)}
                  className={`min-h-[44px] rounded-xl border p-3 text-left text-xs font-bold transition ${
                    contactPurpose === opt.key
                      ? 'border-[#E85D04] bg-[#FFF4ED] text-[#E85D04]'
                      : 'border-slate-200 bg-white text-slate-800'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div className="mt-6 rounded-xl bg-slate-50 p-5">
              {contactPurpose === 'sales' && (
                <div>
                  <p className="text-sm font-bold text-[#0F3D3E]">Product Demonstration & Sales Team</p>
                  <p className="mt-1 text-xs text-slate-600">Schedule a tailored walkthrough of any RxLogix product.</p>
                  <Link to={withLocale('/request-a-demo/')} className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#E85D04] px-5 py-2 text-xs font-bold text-white">
                    Open Demo Request Form <ArrowRight size={14} />
                  </Link>
                </div>
              )}
              {contactPurpose === 'support' && (
                <div>
                  <p className="text-sm font-bold text-[#0F3D3E]">24/7 Global Customer Support Portal</p>
                  <p className="mt-1 text-xs text-slate-600">Existing clients can open validated production tickets directly.</p>
                  <Link to={withLocale('/trust/')} className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0F3D3E] px-5 py-2 text-xs font-bold text-white">
                    Open Support & Trust Center <ArrowRight size={14} />
                  </Link>
                </div>
              )}
              {contactPurpose === 'careers' && (
                <div>
                  <p className="text-sm font-bold text-[#0F3D3E]">Talent Acquisition & Careers</p>
                  <p className="mt-1 text-xs text-slate-600">Browse open positions across US, UK, India, and Japan.</p>
                  <Link to={withLocale('/careers/')} className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0F3D3E] px-5 py-2 text-xs font-bold text-white">
                    View Open Positions <ArrowRight size={14} />
                  </Link>
                </div>
              )}
              {contactPurpose === 'partners' && (
                <div>
                  <p className="text-sm font-bold text-[#0F3D3E]">Partner & Alliance Team</p>
                  <p className="mt-1 text-xs text-slate-600">Submit an implementation or technology partnership request.</p>
                  <Link to={withLocale('/partners/')} className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0F3D3E] px-5 py-2 text-xs font-bold text-white">
                    Go to Partner Inquiries <ArrowRight size={14} />
                  </Link>
                </div>
              )}
              {contactPurpose === 'safety' && (
                <div className="rounded-lg border border-amber-300 bg-amber-50 p-4">
                  <p className="flex items-center gap-1.5 text-sm font-extrabold text-amber-950">
                    <ShieldAlert size={16} /> Direct Adverse Event & Safety Handoff
                  </p>
                  <p className="mt-1 text-xs text-amber-900">
                    Safety reports bypass marketing forms and route directly to trained pharmacovigilance staff.
                  </p>
                  <Link to={withLocale('/safety-reporting/')} className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-amber-900 px-5 py-2 text-xs font-bold text-white">
                    Proceed to Safety Reporting Handoff <ArrowRight size={14} />
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </section>
    </div>
  )
}
