import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Activity,
  ArrowRight,
  Award,
  BarChart3,
  BookOpen,
  BrainCircuit,
  Calendar,
  CheckCircle2,
  Edit3,
  FileCheck2,
  HeartPulse,
  Microscope,
  Play,
  Search,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Users,
} from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { DOMAINS, MODULES, type Locale } from '../data/siteData'
import { BrandFilmModal } from '../components/BrandFilmModal'

interface HomePageProps {
  locale: Locale
}

const DOMAIN_ICONS = [
  HeartPulse,
  Stethoscope,
  Microscope,
  Sparkles,
  ShieldCheck,
  Users,
  BookOpen,
  Activity,
]

export function HomePage({ locale }: HomePageProps) {
  const [filmOpen, setFilmOpen] = useState(false)
  const [aiDecision, setAiDecision] = useState<'accepted' | 'edited'>('accepted')
  const watchFilmBtnRef = useRef<HTMLButtonElement>(null)
  const shouldReduceMotion = useReducedMotion()

  const prefix = locale === 'ja' ? '/ja' : ''
  const withLocale = (path: string) => `${prefix}${path}`

  const handleCloseFilm = () => {
    setFilmOpen(false)
    // HOM-02: Escape/close restores focus to trigger button
    setTimeout(() => watchFilmBtnRef.current?.focus(), 0)
  }

  // HOM-03 & USA-02: 3 x 14 x 8 x 1 selectable equation items
  const equationItems = [
    {
      number: '3',
      label: locale === 'ja' ? 'コア製品' : 'Core Products',
      hint: locale === 'ja' ? '症例・報告・シグナル製品一覧' : 'View core product suite',
      path: withLocale('/platform/'),
    },
    {
      number: '14',
      label: locale === 'ja' ? '連携モジュール' : 'Connected Modules',
      hint: locale === 'ja' ? '全14モジュールの一覧を見る' : 'Explore all 14 modules',
      path: withLocale('/platform/'),
    },
    {
      number: '8',
      label: locale === 'ja' ? '安全性ドメイン' : 'Domains',
      hint: locale === 'ja' ? '8つの業務領域を見る' : 'Browse 8 business domains',
      path: withLocale('/solutions/'),
    },
    {
      number: '1',
      label: locale === 'ja' ? 'AIインテリジェンス基盤' : 'Intelligence Layer',
      hint: locale === 'ja' ? 'PVOne.AI の詳細を見る' : 'Discover PVOne.AI',
      path: withLocale('/pvone-ai/'),
    },
  ]

  // HOM-04 & USA-01: Three core products with task above product name
  const coreProducts = [
    {
      task: locale === 'ja' ? '症例を管理する' : 'Manage cases',
      module: MODULES.find((m) => m.slug === 'pv-case-management')!,
      benefit:
        locale === 'ja'
          ? '受付からフォローアップ、医学的評価まで一連の症例業務を効率化。'
          : 'Streamline adverse event intake, follow-up, and medical review.',
      icon: ShieldCheck,
    },
    {
      task: locale === 'ja' ? '報告書を作成する' : 'Prepare reports',
      module: MODULES.find((m) => m.slug === 'pv-reports')!,
      benefit:
        locale === 'ja'
          ? '定期報告およびアドホックな規制当局向け安全性報告を迅速に作成。'
          : 'Automate aggregate and ad hoc regulatory safety submissions.',
      icon: BarChart3,
    },
    {
      task: locale === 'ja' ? 'シグナルを検出する' : 'Detect signals',
      module: MODULES.find((m) => m.slug === 'pv-signal')!,
      benefit:
        locale === 'ja'
          ? '統計的シグナル検出と安全性トレンド評価を一元管理。'
          : 'Identify, assess, and govern potential drug safety signals early.',
      icon: Search,
    },
  ]

  // HOM-07: Approved efficiency, productivity & ROI metrics with unit, scope & evidence link
  const valueMetrics = [
    {
      metric: '50%',
      unit: locale === 'ja' ? '症例処理時間の短縮' : 'Faster case processing',
      scope: locale === 'ja' ? 'PVOne.AI導入企業の検証済み平均値' : 'Verified benchmark across AI-assisted intake workflows',
      linkText: locale === 'ja' ? 'ROI根拠を見る' : 'View ROI evidence',
      path: withLocale('/roi/'),
    },
    {
      metric: '100%',
      unit: locale === 'ja' ? '規制当局への期限内提出率' : 'On-time regulatory submissions',
      scope: locale === 'ja' ? 'グローバル製薬企業導入実績に基づく' : 'Global enterprise pharmacovigilance deployments',
      linkText: locale === 'ja' ? '導入事例を見る' : 'Read case study',
      path: withLocale('/case-studies/'),
    },
    {
      metric: '3.2x',
      unit: locale === 'ja' ? '5年間の投資対効果 (ROI)' : '5-year return on investment',
      scope: locale === 'ja' ? '自社開発 (Build) と比較した総保有コスト分析' : 'Compared against custom in-house build & validation',
      linkText: locale === 'ja' ? '導入コスト比較' : 'Compare Build vs. Buy',
      path: withLocale('/build-vs-buy/'),
    },
  ]

  // HOM-10: What's new from Interact
  const whatsNewItems = [
    {
      category: locale === 'ja' ? 'ウェビナー' : 'Webinar',
      date: '2026-11-18',
      title:
        locale === 'ja'
          ? 'PVOne.AIによる症例トリアージの自動化とガバナンス'
          : 'Human-in-the-Loop AI for Pharmacovigilance Triage',
      path: withLocale('/webinars/'),
    },
    {
      category: locale === 'ja' ? 'イベント' : 'Event',
      date: '2027-02-10',
      title:
        locale === 'ja'
          ? 'World Drug Safety Congress 2027 出展のご案内'
          : 'Meet RxLogix at World Drug Safety Congress 2027',
      path: withLocale('/events/'),
    },
    {
      category: locale === 'ja' ? '製品リリース' : 'Release',
      date: '2026-12-01',
      title:
        locale === 'ja'
          ? 'PV DataHub 新機能：リアルタイム安全性データ統合'
          : 'PV DataHub Update: Unified Cross-Module Safety Analytics',
      path: withLocale('/innovation/'),
    },
  ]

  return (
    <div className="bg-white text-slate-900">
      {/* 1. HERO SECTION (HOM-01, NAV-06, NAV-07) */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-[1320px] items-center gap-12 px-5 py-14 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-10 lg:py-20">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-orange-200 bg-[#FFF4ED] px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#E85D04]">
              <Activity size={14} />
              {locale === 'ja' ? '次世代ファーマコビジランス基盤' : 'Connected Drug Safety Platform'}
            </div>

            {/* HOM-01: Headline <= 10 words */}
            <h1 className="max-w-2xl text-4xl font-extrabold leading-[1.12] tracking-tight text-[#0F3D3E] sm:text-5xl lg:text-[56px]">
              {locale === 'ja' ? (
                <>
                  医薬品の発見はあなたに。
                  <span className="mt-2 block text-[#E85D04]">安全性は私たちが支えます。</span>
                </>
              ) : (
                <>
                  You discover medicines.
                  <span className="mt-1.5 block text-[#E85D04]">We power drug safety.</span>
                </>
              )}
            </h1>

            {/* NAV-07: Intro <= 30 words */}
            <p className="mt-5 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
              {locale === 'ja'
                ? '症例管理、安全性報告、シグナル検出、そしてAIをひとつの基盤に統合し、世界中のライフサイエンス企業の意思決定を支援します。'
                : 'Unify case management, regulatory reporting, signal detection, and governed AI on one connected platform built for life sciences.'}
            </p>

            {/* HOM-01: Two primary actions */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to={withLocale('/platform/')}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-[#E85D04] px-6 py-3 text-sm font-bold text-white shadow-md transition hover:bg-[#C84B00]"
              >
                {locale === 'ja' ? 'プラットフォームを見る' : 'Explore the Platform'}
                <ArrowRight size={17} />
              </Link>

              <button
                ref={watchFilmBtnRef}
                type="button"
                onClick={() => setFilmOpen(true)}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-lg border-2 border-[#0F3D3E] bg-white px-6 py-3 text-sm font-bold text-[#0F3D3E] transition hover:bg-[#F2F8F7]"
              >
                <Play size={16} fill="currentColor" className="text-[#E85D04]" />
                {locale === 'ja' ? 'フィルムを見る' : 'Watch Film'}
              </button>
            </div>
          </motion.div>

          {/* Visual Ecosystem Card (NAV-06) */}
          <div className="rounded-3xl border border-slate-200 bg-[#F2F8F7] p-6 sm:p-8">
            <div className="rounded-2xl bg-[#0F3D3E] p-6 text-white shadow-xl">
              <div className="flex items-center justify-between border-b border-white/15 pb-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-orange-300">
                    PV DataHub + PVOne.AI
                  </p>
                  <p className="mt-1 text-lg font-bold">Unified Safety Architecture</p>
                </div>
                <ShieldCheck size={28} className="text-[#E85D04]" />
              </div>

              <div className="mt-5 grid grid-cols-3 gap-2.5 text-center">
                <div className="rounded-xl bg-white/10 p-3">
                  <p className="text-xs font-bold text-orange-300">Intake</p>
                  <p className="mt-1 text-xs text-slate-200">Case Management</p>
                </div>
                <div className="rounded-xl bg-white/10 p-3">
                  <p className="text-xs font-bold text-orange-300">Compliance</p>
                  <p className="mt-1 text-xs text-slate-200">Safety Reports</p>
                </div>
                <div className="rounded-xl bg-white/10 p-3">
                  <p className="text-xs font-bold text-orange-300">Surveillance</p>
                  <p className="mt-1 text-xs text-slate-200">Signal Detection</p>
                </div>
              </div>

              <div className="mt-4 rounded-xl border border-orange-400/30 bg-[#E85D04]/15 p-3.5 text-xs text-orange-100">
                <strong className="text-white">PVOne.AI Governance:</strong> Every AI suggestion includes confidence scoring and human reviewer sign-off.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PLATFORM EQUATION BAR: 3 x 14 x 8 x 1 (HOM-03, USA-02) */}
      <section aria-label="Platform equation" className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-[1320px] px-5 py-8 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {equationItems.map((item) => (
              <Link
                key={item.label}
                to={item.path}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs transition hover:border-[#E85D04] hover:shadow-md"
              >
                <div className="flex items-baseline justify-between">
                  <span className="text-4xl font-extrabold tracking-tight text-[#0F3D3E] group-hover:text-[#E85D04]">
                    {item.number}
                  </span>
                  <ArrowRight
                    size={18}
                    className="text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-[#E85D04]"
                  />
                </div>
                <div className="mt-3">
                  <p className="text-base font-extrabold text-slate-900">{item.label}</p>
                  <p className="mt-0.5 text-xs text-slate-500">{item.hint}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. CORE PRODUCTS WITH TASK-FIRST LABELS (HOM-04, USA-01) */}
      <section className="mx-auto max-w-[1320px] px-5 py-16 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#E85D04]">
              {locale === 'ja' ? 'コア製品スイート' : 'Core Product Suite'}
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0F3D3E]">
              {locale === 'ja' ? '業務から選べる3つの主要製品' : 'Start with your safety task'}
            </h2>
            <p className="mt-2 max-w-xl text-sm text-slate-600">
              {locale === 'ja'
                ? '目的に合わせて各製品へ直接アクセスできます。'
                : 'Jump straight into case workflows, regulatory reporting, or signal surveillance.'}
            </p>
          </div>

          <Link
            to={withLocale('/platform/')}
            className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-bold text-[#E85D04] hover:underline"
          >
            {locale === 'ja' ? '全14モジュールを見る' : 'Explore the Platform'}
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {coreProducts.map(({ task, module, benefit, icon: Icon }) => (
            <Link
              key={module.id}
              to={withLocale(`/platform/${module.slug}/`)}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 shadow-2xs transition hover:-translate-y-0.5 hover:border-[#E85D04] hover:shadow-lg"
            >
              <div>
                <div className="flex items-center justify-between">
                  {/* USA-01: Task above product name */}
                  <span className="rounded-full bg-[#FFF4ED] px-3 py-1 text-xs font-extrabold text-[#E85D04]">
                    {task}
                  </span>
                  <div className="rounded-xl bg-[#F2F8F7] p-2.5 text-[#0F3D3E] group-hover:bg-[#0F3D3E] group-hover:text-white">
                    <Icon size={22} />
                  </div>
                </div>

                <h3 className="mt-5 text-xl font-extrabold text-[#0F3D3E] group-hover:text-[#E85D04]">
                  {module.name}
                </h3>
                <p className="mt-2.5 text-sm leading-6 text-slate-600">{benefit}</p>
              </div>

              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-[#0F3D3E] group-hover:text-[#E85D04]">
                {locale === 'ja' ? '製品詳細へ' : `Open ${module.name}`}
                <ArrowRight size={15} />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. EIGHT DOMAINS COMPACT GRID (HOM-05) */}
      <section className="border-y border-slate-200 bg-[#F2F8F7]/60 py-16">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#E85D04]">
                {locale === 'ja' ? 'ソリューション領域' : 'Safety Across 8 Domains'}
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0F3D3E]">
                {locale === 'ja' ? 'あらゆるライフサイエンス領域に対応' : 'Built for every safety domain'}
              </h2>
            </div>
            <Link
              to={withLocale('/solutions/')}
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-bold text-[#0F3D3E] hover:text-[#E85D04]"
            >
              {locale === 'ja' ? 'ソリューション一覧' : 'View all domains'}
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3.5 sm:grid-cols-4">
            {DOMAINS.map((domain, idx) => {
              const Icon = DOMAIN_ICONS[idx] || ShieldCheck
              return (
                <Link
                  key={domain.slug}
                  to={withLocale(`/solutions/${domain.slug}/`)}
                  className="group flex min-h-[116px] flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-[#E85D04] hover:shadow-md"
                >
                  <div className="flex items-center justify-between">
                    <Icon size={22} className="text-[#0F3D3E] group-hover:text-[#E85D04]" />
                    <ArrowRight size={15} className="text-slate-300 group-hover:text-[#E85D04]" />
                  </div>
                  <p className="mt-4 text-sm font-extrabold text-slate-900 group-hover:text-[#E85D04]">
                    {domain.title}
                  </p>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE PVONE.AI REVIEWER EXAMPLE (HOM-06) */}
      <section className="mx-auto max-w-[1320px] px-5 py-16 sm:px-6 lg:px-10">
        <div className="grid items-center gap-10 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF4ED] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#E85D04]">
              <BrainCircuit size={14} /> PVOne.AI
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0F3D3E]">
              {locale === 'ja'
                ? 'AIの提案と専門家による最終判断を明確に分離'
                : 'AI suggests. Safety reviewers decide.'}
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              {locale === 'ja'
                ? 'PVOne.AIは有害事象の抽出と優先度付けを支援し、すべての変更履歴と信頼度スコアを監査証跡として記録します。'
                : 'Inspect how PVOne.AI extracts MedDRA coding suggestions while preserving full human oversight and audit traceability.'}
            </p>
            <Link
              to={withLocale('/pvone-ai/')}
              className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0F3D3E] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#175759]"
            >
              {locale === 'ja' ? 'PVOne.AI の詳細を見る' : 'Explore PVOne.AI'}
              <ArrowRight size={16} />
            </Link>
          </div>

          {/* Interactive Suggestion vs Reviewer Decision Card (HOM-06) */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
              <span className="text-xs font-bold text-slate-500">CASE #SYN-4092 · INTAKE REVIEW</span>
              <span className="rounded bg-orange-100 px-2 py-0.5 text-xs font-bold text-[#E85D04]">
                AI Confidence: 94%
              </span>
            </div>

            {/* AI Suggestion Box */}
            <div className="mt-4 rounded-xl border border-dashed border-[#E85D04] bg-[#FFF4ED]/70 p-4">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#E85D04]">
                1. PVOne.AI Suggestion
              </p>
              <p className="mt-1 text-sm font-bold text-slate-900">
                Preferred Term: Acute Hypersensitivity Reaction · Priority: High (15-Day)
              </p>
            </div>

            {/* Reviewer Action Toggle */}
            <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#0F3D3E]">
                  2. Human Reviewer Action
                </p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setAiDecision('accepted')}
                    className={`inline-flex min-h-[36px] items-center gap-1 rounded-lg px-3 py-1 text-xs font-bold transition ${
                      aiDecision === 'accepted'
                        ? 'bg-[#0F3D3E] text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    <CheckCircle2 size={14} /> Accept Suggestion
                  </button>
                  <button
                    type="button"
                    onClick={() => setAiDecision('edited')}
                    className={`inline-flex min-h-[36px] items-center gap-1 rounded-lg px-3 py-1 text-xs font-bold transition ${
                      aiDecision === 'edited'
                        ? 'bg-[#E85D04] text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    <Edit3 size={14} /> Edit & Override
                  </button>
                </div>
              </div>

              <p className="mt-3 text-sm font-semibold text-slate-800">
                {aiDecision === 'accepted'
                  ? 'Final Decision: Confirmed by Dr. M. Patel (Medical Reviewer) — Logged to Audit Trail.'
                  : 'Final Decision: Updated to Anaphylactic Reaction by Dr. M. Patel — Override rationale saved.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. BUSINESS VALUE METRICS (HOM-07) */}
      <section className="bg-[#0F3D3E] py-16 text-white">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-10">
          <p className="text-xs font-bold uppercase tracking-wider text-orange-300">
            {locale === 'ja' ? '検証済みの導入効果' : 'Measured Business Value'}
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight">
            {locale === 'ja' ? '業務効率と投資対効果を可視化' : 'Efficiency and ROI backed by evidence'}
          </h2>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {valueMetrics.map((item) => (
              <div
                key={item.unit}
                className="flex flex-col justify-between rounded-2xl border border-white/15 bg-white/5 p-6"
              >
                <div>
                  <p className="text-5xl font-extrabold text-[#E85D04]">{item.metric}</p>
                  <p className="mt-3 text-lg font-bold text-white">{item.unit}</p>
                  <p className="mt-1.5 text-xs leading-5 text-slate-300">{item.scope}</p>
                </div>
                <Link
                  to={item.path}
                  className="mt-6 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-bold text-orange-300 hover:text-orange-200"
                >
                  {item.linkText} <ArrowRight size={15} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. GLOBAL TRUST & SUCCESS STORIES (HOM-08, HOM-09) */}
      <section className="mx-auto max-w-[1320px] px-5 py-16 sm:px-6 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-2">
          {/* HOM-08: Global Trust & Certifications */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-7">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#E85D04]">
              <Award size={16} />
              {locale === 'ja' ? 'グローバルな信頼と認証' : 'Global Trust & Compliance'}
            </div>
            <h2 className="mt-2 text-2xl font-extrabold text-[#0F3D3E]">
              {locale === 'ja'
                ? '規制当局および大手製薬企業での採用実績'
                : 'Trusted by regulators and global pharma'}
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              {locale === 'ja'
                ? '厳格なバリデーションと国際セキュリティ基準に準拠したクラウド基盤を提供しています。'
                : 'Validated hosting with ISO 27001, SOC 2 Type II, HIPAA, and 21 CFR Part 11 controls.'}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {['ISO 27001', 'SOC 2 Type II', '21 CFR Part 11', 'GDPR & HIPAA'].map((cert) => (
                <span
                  key={cert}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-[#0F3D3E]"
                >
                  {cert}
                </span>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-4">
              <Link
                to={withLocale('/trust/')}
                className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-bold text-[#E85D04] hover:underline"
              >
                {locale === 'ja' ? 'トラストセンターで認証を見る' : 'View certifications in Trust Center'}
                <ArrowRight size={15} />
              </Link>
              <Link
                to={withLocale('/regulatory-adoption/')}
                className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-bold text-[#0F3D3E] hover:underline"
              >
                {locale === 'ja' ? '規制当局での採用範囲' : 'Regulatory adoption scope'}
              </Link>
            </div>
          </div>

          {/* HOM-09: Success Stories */}
          <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-2xs">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#E85D04]">
              <FileCheck2 size={16} />
              {locale === 'ja' ? '導入成功事例' : 'Customer Success Story'}
            </div>
            <h2 className="mt-2 text-2xl font-extrabold text-[#0F3D3E]">
              {locale === 'ja'
                ? 'グローバル製薬企業における5つのレガシーシステム統合'
                : 'Global Top-20 Pharma consolidates 5 legacy safety tools'}
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              {locale === 'ja'
                ? 'PV Case ManagementとPV Reportsの統合により、年間12,000時間以上の手作業を削減しました。'
                : 'Unified intake and aggregate reporting across 45 countries, saving 12,000+ manual hours annually.'}
            </p>
            <Link
              to={withLocale('/case-studies/')}
              className="mt-6 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-bold text-[#E85D04] hover:underline"
            >
              {locale === 'ja' ? '導入事例の全文を読む' : 'Read the complete case study'}
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* 8. WHAT'S NEW FROM INTERACT (HOM-10) */}
      <section className="border-t border-slate-200 bg-slate-50 py-16">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#E85D04]">
                {locale === 'ja' ? '最新情報・イベント' : "What's New"}
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0F3D3E]">
                {locale === 'ja' ? '最新のイノベーションとウェビナー' : 'Insights, events, and product updates'}
              </h2>
            </div>
            <Link
              to={withLocale('/interact/')}
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-bold text-[#0F3D3E] hover:text-[#E85D04]"
            >
              {locale === 'ja' ? 'すべてのリソースを見る' : 'Explore Interact'}
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {whatsNewItems.map((item) => (
              <Link
                key={item.title}
                to={item.path}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-[#E85D04] hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-[#E85D04]">{item.category}</span>
                    <span className="inline-flex items-center gap-1 text-slate-400">
                      <Calendar size={13} /> {item.date}
                    </span>
                  </div>
                  <h3 className="mt-3 text-base font-extrabold leading-6 text-[#0F3D3E] group-hover:text-[#E85D04]">
                    {item.title}
                  </h3>
                </div>
                <span className="mt-5 inline-flex items-center gap-1 text-xs font-bold text-slate-700 group-hover:text-[#E85D04]">
                  {locale === 'ja' ? '詳細を見る' : 'View details'} <ArrowRight size={14} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 9. CLOSING REQUEST A DEMO BANNER (HOM-11) */}
      <section className="mx-auto max-w-[1320px] px-5 py-16 sm:px-6 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-[#0F3D3E] p-8 text-white sm:p-12 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <p className="text-xs font-bold uppercase tracking-wider text-orange-300">
              {locale === 'ja' ? 'デモのお申し込み' : 'See RxLogix in Action'}
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight">
              {locale === 'ja'
                ? '貴社の安全性業務に最適なデモをご案内します'
                : 'Ready to power your drug safety operations?'}
            </h2>
          </div>

          <Link
            to={withLocale('/request-a-demo/?source=homepage')}
            className="inline-flex min-h-[48px] shrink-0 items-center gap-2 rounded-lg bg-[#E85D04] px-7 py-3.5 text-sm font-bold text-white shadow-lg transition hover:bg-[#C84B00]"
          >
            {locale === 'ja' ? 'デモを申し込む' : 'Request a Demo'}
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      {/* Brand Film Modal (HOM-02) */}
      <BrandFilmModal isOpen={filmOpen} onClose={handleCloseFilm} locale={locale} />
    </div>
  )
}
