import { Link, useLocation } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { DOMAINS, MODULES, type Locale } from '../data/siteData'

interface BreadcrumbsProps {
  locale: Locale
}

const STATIC_LABELS: Record<string, { en: string; ja: string; parent?: { labelEn: string; labelJa: string; path: string } }> = {
  platform: { en: 'Platform', ja: 'プラットフォーム' },
  architecture: {
    en: 'Platform Architecture',
    ja: 'プラットフォーム構成',
    parent: { labelEn: 'Platform', labelJa: 'プラットフォーム', path: '/platform/' },
  },
  solutions: { en: 'Solutions', ja: 'ソリューション' },
  'pvone-ai': { en: 'PVOne.AI', ja: 'PVOne.AI' },
  agents: {
    en: 'AI Agents',
    ja: 'AIエージェント',
    parent: { labelEn: 'PVOne.AI', labelJa: 'PVOne.AI', path: '/pvone-ai/' },
  },
  governance: {
    en: 'AI Governance',
    ja: 'AIガバナンス',
    parent: { labelEn: 'PVOne.AI', labelJa: 'PVOne.AI', path: '/pvone-ai/' },
  },
  'why-rxlogix': { en: 'Why RxLogix', ja: '選ばれる理由' },
  'build-vs-buy': {
    en: 'Build vs. Buy',
    ja: '自社開発 vs 導入比較',
    parent: { labelEn: 'Why RxLogix', labelJa: '選ばれる理由', path: '/why-rxlogix/' },
  },
  'ownership-costs': {
    en: 'Ownership Costs',
    ja: '総保有コスト (TCO)',
    parent: { labelEn: 'Why RxLogix', labelJa: '選ばれる理由', path: '/why-rxlogix/' },
  },
  roi: {
    en: 'Business Case & ROI',
    ja: '投資対効果 (ROI)',
    parent: { labelEn: 'Why RxLogix', labelJa: '選ばれる理由', path: '/why-rxlogix/' },
  },
  'regulatory-adoption': {
    en: 'Regulatory Adoption',
    ja: '規制当局での採用実績',
    parent: { labelEn: 'Why RxLogix', labelJa: '選ばれる理由', path: '/why-rxlogix/' },
  },
  innovation: {
    en: 'Innovation & Releases',
    ja: 'イノベーション・リリース履歴',
    parent: { labelEn: 'Why RxLogix', labelJa: '選ばれる理由', path: '/why-rxlogix/' },
  },
  trust: {
    en: 'Trust Center',
    ja: 'トラストセンター',
    parent: { labelEn: 'Why RxLogix', labelJa: '選ばれる理由', path: '/why-rxlogix/' },
  },
  interact: { en: 'Interact', ja: 'インタラクト' },
  'case-studies': {
    en: 'Case Studies',
    ja: '導入事例',
    parent: { labelEn: 'Interact', labelJa: 'インタラクト', path: '/interact/' },
  },
  webinars: {
    en: 'Webinars',
    ja: 'ウェビナー',
    parent: { labelEn: 'Interact', labelJa: 'インタラクト', path: '/interact/' },
  },
  events: {
    en: 'Events',
    ja: 'イベント',
    parent: { labelEn: 'Interact', labelJa: 'インタラクト', path: '/interact/' },
  },
  podcasts: {
    en: 'Podcasts',
    ja: 'ポッドキャスト',
    parent: { labelEn: 'Interact', labelJa: 'インタラクト', path: '/interact/' },
  },
  insights: {
    en: 'Insights',
    ja: 'インサイト',
    parent: { labelEn: 'Interact', labelJa: 'インタラクト', path: '/interact/' },
  },
  publications: {
    en: 'Publications',
    ja: '論文・出版物',
    parent: { labelEn: 'Interact', labelJa: 'インタラクト', path: '/interact/' },
  },
  news: {
    en: 'News',
    ja: 'ニュース',
    parent: { labelEn: 'Interact', labelJa: 'インタラクト', path: '/interact/' },
  },
  company: { en: 'Company', ja: '企業情報' },
  leadership: {
    en: 'Leadership',
    ja: '経営陣紹介',
    parent: { labelEn: 'Company', labelJa: '企業情報', path: '/company/' },
  },
  locations: {
    en: 'Locations',
    ja: '拠点一覧',
    parent: { labelEn: 'Company', labelJa: '企業情報', path: '/company/' },
  },
  careers: {
    en: 'Careers',
    ja: '採用情報',
    parent: { labelEn: 'Company', labelJa: '企業情報', path: '/company/' },
  },
  partners: {
    en: 'Partners',
    ja: 'パートナー',
    parent: { labelEn: 'Company', labelJa: '企業情報', path: '/company/' },
  },
  contact: {
    en: 'Contact',
    ja: 'お問い合わせ',
    parent: { labelEn: 'Company', labelJa: '企業情報', path: '/company/' },
  },
  'request-a-demo': { en: 'Request a Demo', ja: 'デモを申し込む' },
  confirmation: { en: 'Confirmation', ja: '受付完了' },
  'site-search': { en: 'Site Search', ja: 'サイト内検索' },
  privacy: { en: 'Privacy Policy', ja: 'プライバシーポリシー' },
  'safety-reporting': { en: 'Safety Reporting', ja: '安全性情報報告窓口' },
}

export function Breadcrumbs({ locale }: BreadcrumbsProps) {
  const { pathname } = useLocation()
  const prefix = locale === 'ja' ? '/ja' : ''
  const cleanPath = pathname.replace(/^\/ja/, '').replace(/^\/|\/$/g, '')

  // Do not show breadcrumbs on Homepage
  if (!cleanPath) return null

  const segments = cleanPath.split('/')
  const lastSegment = segments[segments.length - 1]

  const crumbs: { label: string; path?: string }[] = [
    { label: locale === 'ja' ? 'ホーム' : 'Home', path: `${prefix}/` },
  ]

  // Check if it's one of the 14 module pages
  const matchedModule = MODULES.find((m) => m.slug === lastSegment)
  const matchedDomain = DOMAINS.find((d) => d.slug === lastSegment)

  if (matchedModule) {
    crumbs.push({
      label: locale === 'ja' ? 'プラットフォーム' : 'Platform',
      path: `${prefix}/platform/`,
    })
    crumbs.push({ label: matchedModule.name })
  } else if (matchedDomain) {
    crumbs.push({
      label: locale === 'ja' ? 'ソリューション' : 'Solutions',
      path: `${prefix}/solutions/`,
    })
    crumbs.push({ label: matchedDomain.title })
  } else {
    const meta = STATIC_LABELS[lastSegment]
    if (meta?.parent) {
      crumbs.push({
        label: locale === 'ja' ? meta.parent.labelJa : meta.parent.labelEn,
        path: `${prefix}${meta.parent.path}`,
      })
    }
    crumbs.push({
      label: meta ? (locale === 'ja' ? meta.ja : meta.en) : lastSegment.replace(/-/g, ' '),
    })
  }

  return (
    <nav aria-label="Breadcrumb" className="border-b border-slate-200/80 bg-slate-50/70">
      <ol className="mx-auto flex max-w-[1320px] flex-wrap items-center gap-2 px-5 py-3 text-xs font-medium text-slate-600 lg:px-10">
        {crumbs.map((crumb, idx) => {
          const isLast = idx === crumbs.length - 1
          return (
            <li key={crumb.label} className="flex items-center gap-2">
              {idx > 0 && <ChevronRight size={14} className="text-slate-400" aria-hidden="true" />}
              {isLast || !crumb.path ? (
                <span aria-current="page" className="font-semibold text-slate-900">
                  {crumb.label}
                </span>
              ) : (
                <Link to={crumb.path} className="transition hover:text-[#E85D04]">
                  {crumb.label}
                </Link>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
