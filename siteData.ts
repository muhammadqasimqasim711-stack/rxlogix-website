export type Locale = 'en' | 'ja'

export interface ModuleItem {
  id: string
  slug: string
  name: string
  abbr: string
  group: 'case-management' | 'reporting' | 'signal' | 'shared-data'
  groupLabel: string
  taskLabel: string
  shortDesc: string
  isCore?: boolean
}

export interface DomainItem {
  slug: string
  title: string
  task: string
  shortDesc: string
  recommendedModuleSlug: string
  recommendedModuleName: string
}

export const MODULES: ModuleItem[] = [
  // Group 1: Case Management (4 items)
  {
    id: 'MOD-01',
    slug: 'pv-case-management',
    name: 'PV Case Management',
    abbr: 'PVCM',
    group: 'case-management',
    groupLabel: 'Case Management',
    taskLabel: 'Manage cases',
    shortDesc: 'End-to-end adverse event intake, review, and regulatory follow-up.',
    isCore: true,
  },
  {
    id: 'MOD-02',
    slug: 'pv-triage',
    name: 'PV Triage',
    abbr: 'PVT',
    group: 'case-management',
    groupLabel: 'Case Management',
    taskLabel: 'Prioritize intake',
    shortDesc: 'Automated case intake, duplicate checks, and priority routing.',
  },
  {
    id: 'MOD-03',
    slug: 'pv-gateway',
    name: 'PV Gateway',
    abbr: 'PVG',
    group: 'case-management',
    groupLabel: 'Case Management',
    taskLabel: 'Exchange E2B data',
    shortDesc: 'Electronic safety data exchange with regulators and partners.',
  },
  {
    id: 'MOD-04',
    slug: 'pv-portal',
    name: 'PV Portal',
    abbr: 'PVP',
    group: 'case-management',
    groupLabel: 'Case Management',
    taskLabel: 'Collect follow-ups',
    shortDesc: 'Structured external portal for missing safety information requests.',
  },

  // Group 2: Safety Reporting (5 items)
  {
    id: 'MOD-05',
    slug: 'pv-reports',
    name: 'PV Reports',
    abbr: 'PVR',
    group: 'reporting',
    groupLabel: 'Safety Reporting',
    taskLabel: 'Prepare reports',
    shortDesc: 'Aggregate and ad hoc regulatory safety reporting workflows.',
    isCore: true,
  },
  {
    id: 'MOD-06',
    slug: 'pv-central',
    name: 'PV Central',
    abbr: 'PVC',
    group: 'reporting',
    groupLabel: 'Safety Reporting',
    taskLabel: 'Track compliance',
    shortDesc: 'Global compliance calendar and submission workload oversight.',
  },
  {
    id: 'MOD-07',
    slug: 'pv-quality',
    name: 'PV Quality',
    abbr: 'PVQ',
    group: 'reporting',
    groupLabel: 'Safety Reporting',
    taskLabel: 'Resolve deviations',
    shortDesc: 'Quality issue tracking, root cause analysis, and CAPA management.',
  },
  {
    id: 'MOD-08',
    slug: 'pv-publisher',
    name: 'PV Publisher',
    abbr: 'PVPub',
    group: 'reporting',
    groupLabel: 'Safety Reporting',
    taskLabel: 'Author submissions',
    shortDesc: 'Automated assembly and publishing of aggregate safety reports.',
  },
  {
    id: 'MOD-09',
    slug: 'pv-agreements',
    name: 'PV Agreements',
    abbr: 'PVA',
    group: 'reporting',
    groupLabel: 'Safety Reporting',
    taskLabel: 'Manage SDEA terms',
    shortDesc: 'Partner safety data exchange obligations and milestone tracking.',
  },

  // Group 3: Signal & Risk Management (4 items)
  {
    id: 'MOD-10',
    slug: 'pv-signal',
    name: 'PV Signal',
    abbr: 'PVS',
    group: 'signal',
    groupLabel: 'Signal & Risk',
    taskLabel: 'Detect signals',
    shortDesc: 'Statistical signal detection, review, and safety governance.',
    isCore: true,
  },
  {
    id: 'MOD-11',
    slug: 'pv-risk-manager',
    name: 'PV Risk Manager',
    abbr: 'PVRM',
    group: 'signal',
    groupLabel: 'Signal & Risk',
    taskLabel: 'Mitigate risks',
    shortDesc: 'Risk management plans, mitigation actions, and effectiveness checks.',
  },
  {
    id: 'MOD-12',
    slug: 'pv-analytics',
    name: 'PV Analytics',
    abbr: 'PVAn',
    group: 'signal',
    groupLabel: 'Signal & Risk',
    taskLabel: 'Compare cohorts',
    shortDesc: 'Self-service visual analytics across multi-source safety datasets.',
  },
  {
    id: 'MOD-13',
    slug: 'pv-clinical',
    name: 'PV Clinical',
    abbr: 'PVCl',
    group: 'signal',
    groupLabel: 'Signal & Risk',
    taskLabel: 'Monitor trials',
    shortDesc: 'Ongoing clinical trial safety surveillance and medical review.',
  },

  // Group 4: Shared Data Foundation (1 item)
  {
    id: 'MOD-14',
    slug: 'pv-datahub',
    name: 'PV DataHub',
    abbr: 'PVDH',
    group: 'shared-data',
    groupLabel: 'Shared Data',
    taskLabel: 'Unify safety data',
    shortDesc: 'Common safety data foundation powering reporting and signal analysis.',
  },
]

export const DOMAINS: DomainItem[] = [
  {
    slug: 'human-health',
    title: 'Human Health',
    task: 'Manage clinical and post-market drug safety',
    shortDesc: 'End-to-end pharmacovigilance for pharmaceuticals and biologics.',
    recommendedModuleSlug: 'pv-case-management',
    recommendedModuleName: 'PV Case Management',
  },
  {
    slug: 'animal-health',
    title: 'Animal Health',
    task: 'Track veterinary adverse events',
    shortDesc: 'Species-aware safety reporting for companion and livestock medicines.',
    recommendedModuleSlug: 'pv-case-management',
    recommendedModuleName: 'PV Case Management',
  },
  {
    slug: 'medical-devices',
    title: 'Medical Devices',
    task: 'Prioritize device vigilance incidents',
    shortDesc: 'Rapid intake and regulatory reporting for device malfunctions.',
    recommendedModuleSlug: 'pv-triage',
    recommendedModuleName: 'PV Triage',
  },
  {
    slug: 'cosmetovigilance',
    title: 'Cosmetovigilance',
    task: 'Monitor consumer skin and product reactions',
    shortDesc: 'Early trend detection across global consumer cosmetic lines.',
    recommendedModuleSlug: 'pv-signal',
    recommendedModuleName: 'PV Signal',
  },
  {
    slug: 'product-safety-complaints',
    title: 'Product Safety & Complaints',
    task: 'Link quality defects with safety review',
    shortDesc: 'Unified tracking for manufacturing complaints and safety impact.',
    recommendedModuleSlug: 'pv-quality',
    recommendedModuleName: 'PV Quality',
  },
  {
    slug: 'medical-affairs',
    title: 'Medical Affairs',
    task: 'Answer scientific evidence questions',
    shortDesc: 'Cross-study safety insights for medical science teams.',
    recommendedModuleSlug: 'pv-analytics',
    recommendedModuleName: 'PV Analytics',
  },
  {
    slug: 'medical-inquiries',
    title: 'Medical Inquiries',
    task: 'Capture safety events hidden in inquiries',
    shortDesc: 'Seamless intake from medical information requests to safety review.',
    recommendedModuleSlug: 'pv-portal',
    recommendedModuleName: 'PV Portal',
  },
  {
    slug: 'medication-errors',
    title: 'Medication Errors',
    task: 'Analyze dosing and administration errors',
    shortDesc: 'Structured reporting to prevent recurring dosing issues.',
    recommendedModuleSlug: 'pv-reports',
    recommendedModuleName: 'PV Reports',
  },
]

export const UI_LABELS = {
  en: {
    nav: {
      platform: 'Platform',
      solutions: 'Solutions',
      pvoneAi: 'PVOne.AI',
      interact: 'Interact',
      company: 'Company',
      requestDemo: 'Request a Demo',
      search: 'Search',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      platformOverview: 'Platform Overview',
      platformArchitecture: 'Platform Architecture',
      solutionsOverview: 'All 8 Safety Domains',
    },
    pvoneMenu: [
      { label: 'PVOne.AI Overview', desc: 'Intelligence layer across cases, reports, and signals', path: '/pvone-ai/' },
      { label: 'AI Agents Directory', desc: 'Purpose-built agents with human-in-the-loop review', path: '/pvone-ai/agents/' },
      { label: 'AI Governance & Audit', desc: 'Confidence scores, edits, and full decision history', path: '/pvone-ai/governance/' },
    ],
    interactMenu: [
      { label: 'Webinars', desc: 'Live sessions and on-demand replays with captions', path: '/webinars/' },
      { label: 'Case Studies', desc: 'Measured outcomes from global life sciences teams', path: '/case-studies/' },
      { label: 'Events', desc: 'Upcoming industry conferences and archive', path: '/events/' },
      { label: 'Podcasts', desc: 'Conversations on drug safety and AI operations', path: '/podcasts/' },
      { label: 'All Interact Resources', desc: 'Publications, insights, and company news', path: '/interact/' },
    ],
    companyMenu: [
      { label: 'About RxLogix', desc: 'Our mission, milestones, and global footprint', path: '/company/' },
      { label: 'Why RxLogix', desc: 'Platform breadth, Build vs. Buy, and ROI evidence', path: '/why-rxlogix/' },
      { label: 'Leadership', desc: 'Executive team guiding drug safety innovation', path: '/leadership/' },
      { label: 'Locations', desc: 'Global offices across North America, Europe, and Asia', path: '/locations/' },
      { label: 'Careers', desc: 'Open roles in engineering, product, and safety', path: '/careers/' },
      { label: 'Partners & Contact', desc: 'Alliance inquiries and direct team routing', path: '/contact/' },
    ],
    footer: {
      tagline: 'Connected pharmacovigilance technology powering drug safety worldwide.',
      contact: 'Contact',
      careers: 'Careers',
      trustCenter: 'Trust Center',
      privacy: 'Privacy Policy',
      cookieChoices: 'Cookie Choices',
      safetyReporting: 'Safety Reporting',
      rights: 'All rights reserved.',
    },
  },
  ja: {
    nav: {
      platform: 'プラットフォーム',
      solutions: 'ソリューション',
      pvoneAi: 'PVOne.AI',
      interact: 'インタラクト',
      company: '企業情報',
      requestDemo: 'デモを申し込む',
      search: '検索',
      openMenu: 'メニューを開く',
      closeMenu: 'メニューを閉じる',
      platformOverview: 'プラットフォーム概要',
      platformArchitecture: 'プラットフォーム構成',
      solutionsOverview: '8つの安全性ドメイン',
    },
    pvoneMenu: [
      { label: 'PVOne.AI 概要', desc: '症例・報告・シグナルを支えるAI基盤', path: '/ja/pvone-ai/' },
      { label: 'AIエージェント一覧', desc: '業務別の承認済みAIエージェント', path: '/ja/pvone-ai/agents/' },
      { label: 'AIガバナンス', desc: '信頼度スコアと判断履歴のトレーサビリティ', path: '/ja/pvone-ai/governance/' },
    ],
    interactMenu: [
      { label: 'ウェビナー', desc: 'ライブ配信およびオンデマンド録画', path: '/ja/webinars/' },
      { label: '導入事例', desc: '製薬企業における導入効果と実績', path: '/ja/case-studies/' },
      { label: 'イベント', desc: '学会・カンファレンス出展情報', path: '/ja/events/' },
      { label: 'ポッドキャスト', desc: 'ファーマコビジランスに関する対談', path: '/ja/podcasts/' },
      { label: 'リソース一覧', desc: '論文・インサイト・最新ニュース', path: '/ja/interact/' },
    ],
    companyMenu: [
      { label: 'RxLogixについて', desc: '企業理念・沿革・グローバル拠点', path: '/ja/company/' },
      { label: '選ばれる理由', desc: 'プラットフォームの優位性とROI', path: '/ja/why-rxlogix/' },
      { label: '経営陣紹介', desc: 'リーダーシップチーム', path: '/ja/leadership/' },
      { label: '拠点一覧', desc: '日本・北米・欧州・アジアのオフィス', path: '/ja/locations/' },
      { label: '採用情報', desc: '募集職種一覧', path: '/ja/careers/' },
      { label: 'パートナー・お問い合わせ', desc: '各種お問い合わせ窓口', path: '/ja/contact/' },
    ],
    footer: {
      tagline: '世界の医薬品安全性を支えるコネクテッド・ファーマコビジランス技術',
      contact: 'お問い合わせ',
      careers: '採用情報',
      trustCenter: 'トラストセンター',
      privacy: 'プライバシーポリシー',
      cookieChoices: 'Cookie設定',
      safetyReporting: '安全性情報報告窓口',
      rights: 'All rights reserved.',
    },
  },
}
