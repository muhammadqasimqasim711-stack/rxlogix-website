import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { PlaceholderPage } from './pages/PlaceholderPage'
import { HomePage } from './pages/HomePage'
import { PlatformOverviewPage } from './pages/PlatformOverviewPage'
import { PlatformArchitecturePage } from './pages/PlatformArchitecturePage'
import { ModuleDetailPage } from './pages/ModuleDetailPage'
import { SolutionsOverviewPage } from './pages/SolutionsOverviewPage'
import { DomainDetailPage } from './pages/DomainDetailPage'
import { PvOneAiPage } from './pages/PvOneAiPage'
import { ValuePages } from './pages/ValuePages'
import { InteractPages } from './pages/InteractPages'
import { CompanyPages } from './pages/CompanyPages'
import { DemoRequestPage } from './pages/DemoRequestPage'
import { ConfirmationPage } from './pages/ConfirmationPage'
import { SiteSearchPage } from './pages/SiteSearchPage'
import { PrivacyAndSafetyPages } from './pages/PrivacyAndSafetyPages'
import { DOMAINS, MODULES } from './data/siteData'

function AppRoutes({ isJa = false }: { isJa?: boolean }) {
  const locale = isJa ? 'ja' : 'en'

  return (
    <Routes>
      {/* Homepage (HOM-01..11) */}
      <Route index element={<HomePage locale={locale} />} />

      {/* Platform & All 14 Modules (PLA-01..05, MOD-01..14) */}
      <Route path="platform" element={<PlatformOverviewPage locale={locale} />} />
      <Route path="platform/architecture" element={<PlatformArchitecturePage locale={locale} />} />
      {MODULES.map((mod) => (
        <Route
          key={mod.id}
          path={`platform/${mod.slug}`}
          element={<ModuleDetailPage slug={mod.slug} locale={locale} />}
        />
      ))}

      {/* Solutions & All 8 Domains (SOL-01..02, DOM-01..08) */}
      <Route path="solutions" element={<SolutionsOverviewPage locale={locale} />} />
      {DOMAINS.map((domain) => (
        <Route
          key={domain.slug}
          path={`solutions/${domain.slug}`}
          element={<DomainDetailPage slug={domain.slug} locale={locale} />}
        />
      ))}

      {/* PVOne.AI (PVO-01..03) */}
      <Route path="pvone-ai" element={<PvOneAiPage section="overview" locale={locale} />} />
      <Route path="pvone-ai/agents" element={<PvOneAiPage section="agents" locale={locale} />} />
      <Route path="pvone-ai/governance" element={<PvOneAiPage section="governance" locale={locale} />} />

      {/* Value Pages (VAL-01..08) */}
      <Route path="why-rxlogix" element={<ValuePages page="why-rxlogix" locale={locale} />} />
      <Route path="build-vs-buy" element={<ValuePages page="build-vs-buy" locale={locale} />} />
      <Route path="ownership-costs" element={<ValuePages page="ownership-costs" locale={locale} />} />
      <Route path="roi" element={<ValuePages page="roi" locale={locale} />} />
      <Route path="regulatory-adoption" element={<ValuePages page="regulatory-adoption" locale={locale} />} />
      <Route path="innovation" element={<ValuePages page="innovation" locale={locale} />} />
      <Route path="trust" element={<ValuePages page="trust" locale={locale} />} />

      {/* Interact & Resources (RES-01..08) */}
      <Route path="interact" element={<InteractPages locale={locale} />} />
      <Route path="case-studies" element={<InteractPages formatFilter="Case Studies" locale={locale} />} />
      <Route path="webinars" element={<InteractPages formatFilter="Webinars" locale={locale} />} />
      <Route path="events" element={<InteractPages formatFilter="Events" locale={locale} />} />
      <Route path="podcasts" element={<InteractPages formatFilter="Podcasts" locale={locale} />} />
      <Route path="insights" element={<InteractPages formatFilter="Insights" locale={locale} />} />
      <Route path="publications" element={<InteractPages formatFilter="Publications" locale={locale} />} />
      <Route path="news" element={<InteractPages formatFilter="News" locale={locale} />} />

      {/* Company Pages (COM-01..06) */}
      <Route path="company" element={<CompanyPages page="company" locale={locale} />} />
      <Route path="leadership" element={<CompanyPages page="leadership" locale={locale} />} />
      <Route path="locations" element={<CompanyPages page="locations" locale={locale} />} />
      <Route path="careers" element={<CompanyPages page="careers" locale={locale} />} />
      <Route path="partners" element={<CompanyPages page="partners" locale={locale} />} />
      <Route path="contact" element={<CompanyPages page="contact" locale={locale} />} />

      {/* Demo, Confirmation & Utilities (DEM-01..04, UTI-01..05) */}
      <Route path="request-a-demo" element={<DemoRequestPage locale={locale} />} />
      <Route path="confirmation" element={<ConfirmationPage locale={locale} />} />
      <Route path="site-search" element={<SiteSearchPage locale={locale} />} />
      <Route path="privacy" element={<PrivacyAndSafetyPages page="privacy" locale={locale} />} />
      <Route path="safety-reporting" element={<PrivacyAndSafetyPages page="safety-reporting" locale={locale} />} />

      {/* 404 Recovery (UTI-05) */}
      <Route
        path="*"
        element={
          <PlaceholderPage
            isNotFound
            requirementId="UTI-05 (404)"
            title={isJa ? 'ページが見つかりません' : 'Page not found'}
            subtitle={
              isJa
                ? 'お探しのページは移動または削除された可能性があります。以下のリンクから目的のページをお探しください。'
                : 'The page you requested could not be found. Use search, return home, or contact our team below.'
            }
          />
        }
      />
    </Routes>
  )
}

export function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/ja/*" element={<AppRoutes isJa />} />
        <Route path="/*" element={<AppRoutes />} />
      </Routes>
    </Layout>
  )
}

export default App
