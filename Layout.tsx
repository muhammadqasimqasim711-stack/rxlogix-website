import { useEffect, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { Header } from './Header'
import { Breadcrumbs } from './Breadcrumbs'
import { Footer } from './Footer'
import type { Locale } from '../data/siteData'

interface LayoutProps {
  children: ReactNode
}

export function Layout({ children }: LayoutProps) {
  const { pathname } = useLocation()
  const locale: Locale = pathname === '/ja' || pathname.startsWith('/ja/') ? 'ja' : 'en'

  useEffect(() => {
    document.documentElement.lang = locale
    window.scrollTo(0, 0)
  }, [pathname, locale])

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      <Header locale={locale} />
      <Breadcrumbs locale={locale} />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer locale={locale} />
    </div>
  )
}
