import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, BrainCircuit, History, ShieldCheck } from 'lucide-react'

import type { Locale } from '../data/siteData'

interface PvOneAiPageProps {
  section: 'overview' | 'agents' | 'governance'
  locale: Locale
}

const AI_WORKFLOWS = [
  {
    key: 'cases',
    label: 'Case Management',
    moduleName: 'PV Case Management',
    moduleSlug: 'pv-case-management',
    input: 'Unstructured PDF hospital discharge summary + concomitant drug list.',
    output: 'Extracted 6 structured E2B fields, MedDRA PT codes, and seriousness flag (96% confidence).',
    decisionOwner: 'Medical Safety Reviewer (must confirm seriousness & causality before case lock).',
  },
  {
    key: 'reports',
    label: 'Safety Reporting',
    moduleName: 'PV Reports',
    moduleSlug: 'pv-reports',
    input: '6-month PBRER cumulative line listing across 1,420 patient cases.',
    output: 'Drafted interval summary narrative and highlighted 3 emerging subgroup trends.',
    decisionOwner: 'Aggregate Report Lead & Regulatory Approver (electronic signature required).',
  },
  {
    key: 'signals',
    label: 'Signal Review',
    moduleName: 'PV Signal',
    moduleSlug: 'pv-signal',
    input: 'Statistical disproportionality alert (EBGM 2.91) with 22 supporting cases.',
    output: 'Clustered cases by time-to-onset and summarized positive dechallenge evidence.',
    decisionOwner: 'Safety Risk Management Committee (records formal signal disposition).',
  },
]

const AGENTS_LIST = [
  {
    id: 'AGT-01',
    name: 'Intake & Duplicate Triage Agent',
    workflow: 'Case Management',
    purpose: 'Detects duplicate reports and assigns regulatory SLA priority at receipt.',
    trigger: 'New E2B XML, email, or PDF report arrives in intake queue.',
    output: 'Duplicate match score + recommended 7-day / 15-day priority queue.',
    reviewPoint: 'Intake Specialist confirms routing before case creation.',
    relatedModule: 'PV Triage',
    status: 'Approved',
  },
  {
    id: 'AGT-02',
    name: 'MedDRA Auto-Coding Assistant',
    workflow: 'Case Management',
    purpose: 'Maps verbatim adverse event terms to current MedDRA hierarchy.',
    trigger: 'Case narrative or event description saved during data entry.',
    output: 'Ranked LLT/PT code suggestions with confidence percentages.',
    reviewPoint: 'Certified Medical Coder accepts or edits every suggested term.',
    relatedModule: 'PV Case Management',
    status: 'Approved',
  },
  {
    id: 'AGT-03',
    name: 'PBRER Narrative Synthesizer',
    workflow: 'Safety Reporting',
    purpose: 'Generates structured clinical summaries from validated interval tables.',
    trigger: 'Medical writer selects validated tabulation in PV Publisher.',
    output: 'Draft section narrative linked to source case IDs.',
    reviewPoint: 'Medical Writer and Safety Physician review and approve text.',
    relatedModule: 'PV Publisher',
    status: 'Approved',
  },
  {
    id: 'AGT-04',
    name: 'Signal Evidence Summarizer',
    workflow: 'Signal Review',
    purpose: 'Synthesizes case series patterns for emerging statistical alerts.',
    trigger: 'Signal threshold exceeded during scheduled surveillance run.',
    output: 'Structured evidence brief highlighting onset, dose, and dechallenge.',
    reviewPoint: 'Signal Lead validates clinical relevance before committee vote.',
    relatedModule: 'PV Signal',
    status: 'Approved',
  },
  {
    id: 'AGT-05',
    name: 'Autonomous SDEA Clause Negotiator',
    workflow: 'Safety Reporting',
    purpose: 'Suggests redline edits for partner safety data exchange agreements.',
    trigger: 'Partner contract draft uploaded to agreement workspace.',
    output: 'Clause comparison matrix against standard SDEA templates.',
    reviewPoint: 'Legal & Alliance PV Manager mandatory sign-off.',
    relatedModule: 'PV Agreements',
    status: 'Unreleased Preview',
  },
]

export function PvOneAiPage({ section, locale }: PvOneAiPageProps) {
  const [selectedWorkflow, setSelectedWorkflow] = useState<'cases' | 'reports' | 'signals'>('cases')
  const [agentFilter, setAgentFilter] = useState<string>('All')
  const prefix = locale === 'ja' ? '/ja' : ''
  const withLocale = (path: string) => `${prefix}${path}`

  const activeWorkflow = AI_WORKFLOWS.find((w) => w.key === selectedWorkflow)!
  const visibleAgents =
    agentFilter === 'All'
      ? AGENTS_LIST
      : AGENTS_LIST.filter((a) => a.workflow === agentFilter)

  return (
    <div className="bg-white text-slate-900">
      {/* Sub-navigation Banner */}
      <section className="border-b border-slate-200 bg-[#0F3D3E] py-12 text-white">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-10">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-orange-300">
            <BrainCircuit size={14} /> PVOne.AI Intelligence Layer
          </span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-5xl">
            {section === 'overview' && 'Governed AI across cases, reporting, and signals'}
            {section === 'agents' && 'Purpose-built AI Agents Directory'}
            {section === 'governance' && 'AI Governance & Decision Audit Trail'}
          </h1>

          {/* Section Switcher Tabs */}
          <div className="mt-7 flex flex-wrap gap-2">
            <Link
              to={withLocale('/pvone-ai/')}
              className={`inline-flex min-h-[44px] items-center rounded-lg px-4 py-2 text-sm font-bold transition ${
                section === 'overview' ? 'bg-[#E85D04] text-white' : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              AI Capabilities (PVO-01)
            </Link>
            <Link
              to={withLocale('/pvone-ai/agents/')}
              className={`inline-flex min-h-[44px] items-center rounded-lg px-4 py-2 text-sm font-bold transition ${
                section === 'agents' ? 'bg-[#E85D04] text-white' : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              AI Agents Directory (PVO-02)
            </Link>
            <Link
              to={withLocale('/pvone-ai/governance/')}
              className={`inline-flex min-h-[44px] items-center rounded-lg px-4 py-2 text-sm font-bold transition ${
                section === 'governance' ? 'bg-[#E85D04] text-white' : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              AI Governance & Audit (PVO-03)
            </Link>
          </div>
        </div>
      </section>

      {/* PVO-01: OVERVIEW */}
      {section === 'overview' && (
        <section className="mx-auto max-w-[1320px] px-5 py-14 sm:px-6 lg:px-10">
          <p className="max-w-2xl text-base leading-7 text-slate-600">
            Select a pharmacovigilance workflow below to inspect the input, AI output, and human decision owner.
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {AI_WORKFLOWS.map((wf) => (
              <button
                key={wf.key}
                type="button"
                aria-pressed={selectedWorkflow === wf.key}
                onClick={() => setSelectedWorkflow(wf.key as 'cases' | 'reports' | 'signals')}
                className={`min-h-[44px] rounded-lg border px-5 py-2.5 text-sm font-bold transition ${
                  selectedWorkflow === wf.key
                    ? 'border-[#E85D04] bg-[#E85D04] text-white'
                    : 'border-slate-300 bg-white text-slate-800 hover:border-[#E85D04]'
                }`}
              >
                {wf.label}
              </button>
            ))}
          </div>

          <div className="mt-8 grid gap-6 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8 lg:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <p className="text-xs font-extrabold uppercase text-slate-500">1. Input Data</p>
              <p className="mt-2 text-sm leading-6 text-slate-800">{activeWorkflow.input}</p>
            </div>
            <div className="rounded-xl border border-orange-200 bg-[#FFF4ED] p-5">
              <p className="text-xs font-extrabold uppercase text-[#E85D04]">2. PVOne.AI Output</p>
              <p className="mt-2 text-sm leading-6 text-slate-900">{activeWorkflow.output}</p>
            </div>
            <div className="rounded-xl border border-[#0F3D3E] bg-[#0F3D3E] p-5 text-white">
              <p className="text-xs font-extrabold uppercase text-orange-300">3. Responsible Decision Owner</p>
              <p className="mt-2 text-sm leading-6 text-slate-100">{activeWorkflow.decisionOwner}</p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to={withLocale(`/platform/${activeWorkflow.moduleSlug}/`)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0F3D3E] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#175759]"
            >
              Open {activeWorkflow.moduleName} <ArrowRight size={15} />
            </Link>
            <Link
              to={withLocale('/request-a-demo/?product=pvone-ai')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#E85D04] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#C84B00]"
            >
              Request PVOne.AI Demo <ArrowRight size={15} />
            </Link>
          </div>
        </section>
      )}

      {/* PVO-02: AGENT DIRECTORY */}
      {section === 'agents' && (
        <section className="mx-auto max-w-[1320px] px-5 py-14 sm:px-6 lg:px-10">
          <div className="flex flex-wrap gap-2">
            {['All', 'Case Management', 'Safety Reporting', 'Signal Review'].map((wf) => (
              <button
                key={wf}
                type="button"
                aria-pressed={agentFilter === wf}
                onClick={() => setAgentFilter(wf)}
                className={`min-h-[44px] rounded-full border px-4 py-2 text-sm font-bold transition ${
                  agentFilter === wf
                    ? 'border-[#0F3D3E] bg-[#0F3D3E] text-white'
                    : 'border-slate-300 bg-white text-slate-800 hover:border-[#0F3D3E]'
                }`}
              >
                {wf}
              </button>
            ))}
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {visibleAgents.map((agent) => (
              <article key={agent.id} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold uppercase text-[#E85D04]">
                    {agent.workflow} · {agent.relatedModule}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                      agent.status === 'Approved'
                        ? 'bg-emerald-100 text-emerald-900'
                        : 'bg-amber-100 text-amber-900'
                    }`}
                  >
                    {agent.status}
                  </span>
                </div>
                <h2 className="mt-3 text-xl font-extrabold text-[#0F3D3E]">{agent.name}</h2>
                <p className="mt-2 text-sm text-slate-600">{agent.purpose}</p>

                <dl className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-xs">
                  <div>
                    <dt className="font-bold text-slate-500">Trigger:</dt>
                    <dd className="text-slate-800">{agent.trigger}</dd>
                  </div>
                  <div>
                    <dt className="font-bold text-slate-500">Output:</dt>
                    <dd className="text-slate-800">{agent.output}</dd>
                  </div>
                  <div>
                    <dt className="font-bold text-[#0F3D3E]">Mandatory Human Review Point:</dt>
                    <dd className="font-semibold text-slate-900">{agent.reviewPoint}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* PVO-03: GOVERNANCE & DECISION HISTORY */}
      {section === 'governance' && (
        <section className="mx-auto max-w-[1320px] px-5 py-14 sm:px-6 lg:px-10">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
              <div className="flex items-center gap-2">
                <History className="text-[#E85D04]" size={20} />
                <h2 className="text-xl font-extrabold text-[#0F3D3E]">
                  Synthetic Decision Audit Trace · Case #SYN-9041
                </h2>
              </div>
              <span className="rounded bg-[#0F3D3E] px-3 py-1 text-xs font-bold text-white">
                Model Version: PVOne-MedDRA-v4.2
              </span>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <p className="text-xs font-extrabold uppercase text-slate-500">1. Synthetic Input</p>
                <p className="mt-2 text-sm text-slate-800">
                  Verbatim text: &ldquo;Patient developed severe hives and throat tightness 20 min post-infusion.&rdquo;
                </p>
              </div>
              <div className="rounded-xl border border-orange-200 bg-[#FFF4ED] p-4">
                <p className="text-xs font-extrabold uppercase text-[#E85D04]">
                  2. AI Suggested Field (91% Confidence)
                </p>
                <p className="mt-2 text-sm font-bold text-slate-900">
                  MedDRA PT: Urticaria (10046735) · Seriousness: Important Medical Event
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <p className="text-xs font-extrabold uppercase text-[#0F3D3E]">3. Reviewer Correction</p>
                <p className="mt-2 text-sm text-slate-800">
                  Edited PT to <strong>Anaphylactic Reaction (10002198)</strong> due to throat tightness symptom.
                </p>
              </div>
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
                <p className="text-xs font-extrabold uppercase text-emerald-900">4. Final Recorded Outcome</p>
                <p className="mt-2 text-sm font-semibold text-emerald-950">
                  Signed by Dr. S. Nair (2026-12-10 14:22 UTC) — Immutable 21 CFR Part 11 audit log saved.
                </p>
              </div>
            </div>

            <div className="mt-8 flex items-center justify-between border-t border-slate-200 pt-5">
              <p className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600">
                <ShieldCheck size={16} className="text-[#0F3D3E]" />
                Every AI inference and human edit is preserved for regulatory inspection.
              </p>
              <Link
                to={withLocale('/request-a-demo/?product=pvone-ai')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#E85D04] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#C84B00]"
              >
                Request Governance Demo <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
