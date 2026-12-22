import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import {
  ArrowRight,
  ChevronDown,
  Globe,
  Menu,
  Search,
  X,
} from 'lucide-react'
import { DOMAINS, MODULES, UI_LABELS, type Locale } from '../data/siteData'

interface HeaderProps {
  locale: Locale
}

type MenuKey = 'platform' | 'solutions' | 'pvone' | 'interact' | 'company' | null

const MODULE_GROUPS = [
  { key: 'case-management', titleEn: 'Case Management (4)', titleJa: '症例管理 (4)' },
  { key: 'reporting', titleEn: 'Safety Reporting (5)', titleJa: '安全性報告 (5)' },
  { key: 'signal', titleEn: 'Signal & Risk (4)', titleJa: 'シグナル・リスク管理 (4)' },
  { key: 'shared-data', titleEn: 'Shared Data (1)', titleJa: '共通データ基盤 (1)' },
] as const

export function Header({ locale }: HeaderProps) {
  const [openMenu, setOpenMenu] = useState<MenuKey>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const triggerRefs = useRef<Record<string, HTMLButtonElement | null>>({})
  const location = useLocation()
  const navigate = useNavigate()

  const t = UI_LABELS[locale]
  const prefix = locale === 'ja' ? '/ja' : ''
  const withLocale = (path: string) => `${prefix}${path}`

  // Close menus on route change
  useEffect(() => {
    setOpenMenu(null)
    setMobileOpen(false)
  }, [location.pathname])

  // NAV-03: Close on outside click & Escape key with focus restoration
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenMenu(null)
      }
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (openMenu) {
          const prevTrigger = triggerRefs.current[openMenu]
          setOpenMenu(null)
          prevTrigger?.focus()
        } else if (mobileOpen) {
          setMobileOpen(false)
        }
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [openMenu, mobileOpen])

  // UTI-02: Switch between EN and /ja/ while retaining the equivalent page
  const handleLanguageSwitch = () => {
    const currentPath = location.pathname
    if (locale === 'en') {
      const target = currentPath === '/' ? '/ja/' : `/ja${currentPath}`
      navigate(`${target}${location.search}`)
    } else {
      const stripped = currentPath.replace(/^\/ja/, '') || '/'
      navigate(`${stripped}${location.search}`)
    }
  }

  const toggleMenu = (key: Exclude<MenuKey, null>) => {
    setOpenMenu((prev) => (prev === key ? null : key))
  }

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-2 px-3 py-2.5 sm:px-6 lg:px-10">
        {/* Official Brand Logo (NAV-01, NAV-06) */}
        <Link
          to={withLocale('/')}
          className="flex min-h-[44px] shrink-0 items-center gap-2 rounded-lg px-0.5 focus-visible:outline-2"
          aria-label="RxLogix Home"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 32 32"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <rect width="32" height="32" rx="8" fill="#0F3D3E" />
            <path
              d="M9 22V10H15.5C18.2 10 20 11.6 20 14C20 15.9 18.8 17.3 16.9 17.8L20.6 22H17.1L13.8 18H11.8V22H9ZM11.8 15.7H15.2C16.5 15.7 17.2 15.1 17.2 14C17.2 12.9 16.5 12.3 15.2 12.3H11.8V15.7Z"
              fill="#FFFFFF"
            />
            <circle cx="24" cy="21" r="3" fill="#E85D04" />
          </svg>
          <span className="text-xl font-extrabold tracking-tight text-[#0F3D3E] sm:text-2xl">
            Rx<span className="text-[#E85D04]">Logix</span>
          </span>
        </Link>

        {/* Desktop 5 Menus in Exact Order (NAV-01) */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {/* 1. Platform */}
          <button
            ref={(el) => { triggerRefs.current.platform = el }}
            type="button"
            onClick={() => toggleMenu('platform')}
            aria-expanded={openMenu === 'platform'}
            aria-haspopup="true"
            className={`flex min-h-[44px] items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-semibold transition ${
              openMenu === 'platform'
                ? 'bg-[#FFF4ED] text-[#E85D04]'
                : 'text-slate-800 hover:bg-slate-50 hover:text-[#E85D04]'
            }`}
          >
            {t.nav.platform}
            <ChevronDown
              size={15}
              className={`transition-transform ${openMenu === 'platform' ? 'rotate-180 text-[#E85D04]' : ''}`}
            />
          </button>

          {/* 2. Solutions */}
          <button
            ref={(el) => { triggerRefs.current.solutions = el }}
            type="button"
            onClick={() => toggleMenu('solutions')}
            aria-expanded={openMenu === 'solutions'}
            aria-haspopup="true"
            className={`flex min-h-[44px] items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-semibold transition ${
              openMenu === 'solutions'
                ? 'bg-[#FFF4ED] text-[#E85D04]'
                : 'text-slate-800 hover:bg-slate-50 hover:text-[#E85D04]'
            }`}
          >
            {t.nav.solutions}
            <ChevronDown
              size={15}
              className={`transition-transform ${openMenu === 'solutions' ? 'rotate-180 text-[#E85D04]' : ''}`}
            />
          </button>

          {/* 3. PVOne.AI */}
          <button
            ref={(el) => { triggerRefs.current.pvone = el }}
            type="button"
            onClick={() => toggleMenu('pvone')}
            aria-expanded={openMenu === 'pvone'}
            aria-haspopup="true"
            className={`flex min-h-[44px] items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-semibold transition ${
              openMenu === 'pvone'
                ? 'bg-[#FFF4ED] text-[#E85D04]'
                : 'text-slate-800 hover:bg-slate-50 hover:text-[#E85D04]'
            }`}
          >
            {t.nav.pvoneAi}
            <ChevronDown
              size={15}
              className={`transition-transform ${openMenu === 'pvone' ? 'rotate-180 text-[#E85D04]' : ''}`}
            />
          </button>

          {/* 4. Interact */}
          <button
            ref={(el) => { triggerRefs.current.interact = el }}
            type="button"
            onClick={() => toggleMenu('interact')}
            aria-expanded={openMenu === 'interact'}
            aria-haspopup="true"
            className={`flex min-h-[44px] items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-semibold transition ${
              openMenu === 'interact'
                ? 'bg-[#FFF4ED] text-[#E85D04]'
                : 'text-slate-800 hover:bg-slate-50 hover:text-[#E85D04]'
            }`}
          >
            {t.nav.interact}
            <ChevronDown
              size={15}
              className={`transition-transform ${openMenu === 'interact' ? 'rotate-180 text-[#E85D04]' : ''}`}
            />
          </button>

          {/* 5. Company */}
          <button
            ref={(el) => { triggerRefs.current.company = el }}
            type="button"
            onClick={() => toggleMenu('company')}
            aria-expanded={openMenu === 'company'}
            aria-haspopup="true"
            className={`flex min-h-[44px] items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-semibold transition ${
              openMenu === 'company'
                ? 'bg-[#FFF4ED] text-[#E85D04]'
                : 'text-slate-800 hover:bg-slate-50 hover:text-[#E85D04]'
            }`}
          >
            {t.nav.company}
            <ChevronDown
              size={15}
              className={`transition-transform ${openMenu === 'company' ? 'rotate-180 text-[#E85D04]' : ''}`}
            />
          </button>
        </nav>

        {/* Right Utility Controls + Always-Visible Request a Demo (NAV-01, NAV-03, USA-04, DEL-06) */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          {/* Separate Search Link */}
          <Link
            to={withLocale('/site-search/')}
            aria-label={t.nav.search}
            className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition hover:border-[#E85D04] hover:text-[#E85D04]"
          >
            <Search size={18} />
          </Link>

          {/* Compact Language Switcher (No multi-line wrapping at 360px) */}
          <button
            type="button"
            onClick={handleLanguageSwitch}
            aria-label={locale === 'en' ? 'Switch language to Japanese' : 'Switch language to English'}
            className="flex min-h-[44px] shrink-0 items-center gap-1 whitespace-nowrap rounded-lg border border-slate-200 px-2.5 text-xs font-bold text-slate-800 transition hover:border-[#E85D04] hover:text-[#E85D04] sm:px-3"
          >
            <Globe size={14} className="hidden text-[#E85D04] sm:inline" />
            <span>{locale === 'en' ? '日本語' : 'EN'}</span>
          </button>

          {/* Always-visible Request a Demo CTA */}
          <Link
            to={withLocale('/request-a-demo/')}
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center whitespace-nowrap rounded-lg bg-[#E85D04] px-3 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-[#C84B00] sm:px-5 sm:text-sm"
          >
            <span>{locale === 'en' ? 'Demo' : 'デモ'}</span>
            <span className="hidden sm:inline">{locale === 'en' ? '\u00A0Request' : '申込'}</span>
            <ArrowRight className="ml-1.5 hidden sm:inline" size={16} />
          </Link>

          {/* Mobile Hamburger Button (44x44px tap target - USA-04) */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={mobileOpen}
            className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-800 lg:hidden"
          >
            {mobileOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>

      {/* DESKTOP SINGLE-LEVEL DROPDOWN PANELS (NAV-02, NAV-03, USA-03) */}
      {openMenu === 'platform' && (
        <div className="hidden border-t border-slate-200 bg-white shadow-2xl lg:block">
          <div className="mx-auto max-w-[1320px] px-10 py-8">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#E85D04]">
                  Connected Pharmacovigilance Suite
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  All 14 modules grouped by task and shared data foundation.
                </p>
              </div>
              <div className="flex items-center gap-4">
                <Link
                  to={withLocale('/platform/')}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#FFF4ED] px-4 py-2 text-sm font-bold text-[#E85D04] transition hover:bg-[#E85D04] hover:text-white"
                >
                  {t.nav.platformOverview} <ArrowRight size={15} />
                </Link>
                <Link
                  to={withLocale('/platform/architecture/')}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-800 transition hover:border-[#0F3D3E]"
                >
                  {t.nav.platformArchitecture}
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-6">
              {MODULE_GROUPS.map((group) => {
                const groupModules = MODULES.filter((m) => m.group === group.key)
                return (
                  <div key={group.key} className="rounded-xl bg-slate-50/80 p-4">
                    <p className="mb-3 border-b border-slate-200 pb-2 text-xs font-extrabold uppercase tracking-wider text-[#0F3D3E]">
                      {locale === 'ja' ? group.titleJa : group.titleEn}
                    </p>
                    <ul className="space-y-1.5">
                      {groupModules.map((mod) => (
                        <li key={mod.id}>
                          <Link
                            to={withLocale(`/platform/${mod.slug}/`)}
                            className="group block rounded-lg p-2 transition hover:bg-white hover:shadow-xs"
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-bold text-slate-900 group-hover:text-[#E85D04]">
                                {mod.name}
                              </span>
                              {mod.isCore && (
                                <span className="rounded bg-[#FFF4ED] px-1.5 py-0.5 text-[10px] font-bold text-[#E85D04]">
                                  CORE
                                </span>
                              )}
                            </div>
                            <p className="mt-0.5 text-xs text-slate-500">{mod.taskLabel}</p>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      )}

      {openMenu === 'solutions' && (
        <div className="hidden border-t border-slate-200 bg-white shadow-2xl lg:block">
          <div className="mx-auto max-w-[1320px] px-10 py-8">
            <div className="mb-5 flex items-center justify-between border-b border-slate-100 pb-4">
              <p className="text-sm font-semibold text-slate-600">
                Purpose-built safety workflows across 8 life sciences and consumer domains.
              </p>
              <Link
                to={withLocale('/solutions/')}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#E85D04] hover:underline"
              >
                {t.nav.solutionsOverview} <ArrowRight size={15} />
              </Link>
            </div>
            <div className="grid grid-cols-4 gap-4">
              {DOMAINS.map((domain) => (
                <Link
                  key={domain.slug}
                  to={withLocale(`/solutions/${domain.slug}/`)}
                  className="group rounded-xl border border-slate-200/80 p-4 transition hover:border-[#E85D04] hover:bg-[#FFF4ED]/40"
                >
                  <p className="text-sm font-bold text-slate-900 group-hover:text-[#E85D04]">
                    {domain.title}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">{domain.task}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {(openMenu === 'pvone' || openMenu === 'interact' || openMenu === 'company') && (
        <div className="hidden border-t border-slate-200 bg-white shadow-2xl lg:block">
          <div className="mx-auto max-w-[1320px] px-10 py-7">
            <div className="grid grid-cols-3 gap-4">
              {(openMenu === 'pvone'
                ? t.pvoneMenu
                : openMenu === 'interact'
                  ? t.interactMenu
                  : t.companyMenu
              ).map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className="group rounded-xl border border-slate-200/80 p-4 transition hover:border-[#E85D04] hover:bg-[#FFF4ED]/40"
                >
                  <p className="text-sm font-bold text-slate-900 group-hover:text-[#E85D04]">
                    {item.label}
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-500">{item.desc}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* MOBILE DRAWER: EXPOSES ALL 14 MODULES WITHOUT EXTRA EXPANSION (NAV-02, USA-04) */}
      {mobileOpen && (
        <div className="max-h-[calc(100vh-70px)] overflow-y-auto border-t border-slate-200 bg-white px-5 py-6 lg:hidden">
          <div className="space-y-6">
            {/* Platform (All 14 modules immediately visible by task group) */}
            <div>
              <div className="mb-3 flex items-center justify-between">
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#E85D04]">
                  {t.nav.platform} (14 Modules)
                </p>
                <Link
                  to={withLocale('/platform/')}
                  className="inline-flex min-h-[44px] items-center text-xs font-bold text-[#0F3D3E] underline"
                >
                  {t.nav.platformOverview}
                </Link>
              </div>
              <div className="space-y-4">
                {MODULE_GROUPS.map((group) => (
                  <div key={group.key} className="rounded-xl bg-slate-50 p-3">
                    <p className="mb-2 text-xs font-bold text-slate-500">
                      {locale === 'ja' ? group.titleJa : group.titleEn}
                    </p>
                    <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
                      {MODULES.filter((m) => m.group === group.key).map((mod) => (
                        <Link
                          key={mod.id}
                          to={withLocale(`/platform/${mod.slug}/`)}
                          className="flex min-h-[44px] items-center justify-between rounded-lg bg-white px-3 py-2 text-sm font-semibold text-slate-900 shadow-2xs"
                        >
                          <span>{mod.name}</span>
                          <span className="text-xs font-normal text-slate-500">{mod.taskLabel}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Solutions (8 Domains) */}
            <div>
              <div className="mb-2 flex items-center justify-between">
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#E85D04]">
                  {t.nav.solutions} (8 Domains)
                </p>
                <Link
                  to={withLocale('/solutions/')}
                  className="inline-flex min-h-[44px] items-center text-xs font-bold text-[#0F3D3E] underline"
                >
                  {t.nav.solutionsOverview}
                </Link>
              </div>
              <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                {DOMAINS.map((domain) => (
                  <Link
                    key={domain.slug}
                    to={withLocale(`/solutions/${domain.slug}/`)}
                    className="flex min-h-[44px] items-center rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-800"
                  >
                    {domain.title}
                  </Link>
                ))}
              </div>
            </div>

            {/* PVOne.AI, Interact & Company */}
            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <p className="mb-2 text-xs font-extrabold uppercase tracking-wider text-[#E85D04]">
                  {t.nav.pvoneAi}
                </p>
                {t.pvoneMenu.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className="flex min-h-[44px] items-center text-sm font-medium text-slate-800"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
              <div>
                <p className="mb-2 text-xs font-extrabold uppercase tracking-wider text-[#E85D04]">
                  {t.nav.interact}
                </p>
                {t.interactMenu.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className="flex min-h-[44px] items-center text-sm font-medium text-slate-800"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
              <div>
                <p className="mb-2 text-xs font-extrabold uppercase tracking-wider text-[#E85D04]">
                  {t.nav.company}
                </p>
                {t.companyMenu.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className="flex min-h-[44px] items-center text-sm font-medium text-slate-800"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
