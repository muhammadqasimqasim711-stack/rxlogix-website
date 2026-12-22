import { useRef, useState, type FormEvent } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { ArrowRight, ShieldAlert, ShieldCheck } from 'lucide-react'
import { DOMAINS, MODULES, type Locale } from '../data/siteData'

interface DemoRequestPageProps {
  locale: Locale
}

interface FormErrors {
  fullName?: string
  workEmail?: string
  organization?: string
  country?: string
  product?: string
}

export function DemoRequestPage({ locale }: DemoRequestPageProps) {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const prefix = locale === 'ja' ? '/ja' : ''
  const withLocale = (path: string) => `${prefix}${path}`

  // Preselect context from URL query params (DEM-01, SOL-02, PLA-05, USA-10)
  const initialProduct = searchParams.get('product') || ''
  const initialDomain = searchParams.get('domain') || ''
  const sourcePage = searchParams.get('source') || 'direct'

  const [fullName, setFullName] = useState('')
  const [workEmail, setWorkEmail] = useState('')
  const [organization, setOrganization] = useState('')
  const [country, setCountry] = useState(locale === 'ja' ? 'Japan' : '')
  const [product, setProduct] = useState(initialProduct)
  const [domain, setDomain] = useState(initialDomain)
  const [marketingConsent, setMarketingConsent] = useState(false)
  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const nameRef = useRef<HTMLInputElement>(null)
  const emailRef = useRef<HTMLInputElement>(null)
  const orgRef = useRef<HTMLInputElement>(null)
  const countryRef = useRef<HTMLInputElement>(null)
  const productRef = useRef<HTMLSelectElement>(null)

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {}
    if (!fullName.trim()) {
      nextErrors.fullName = locale === 'ja' ? 'お名前を入力してください。' : 'Please enter your full name.'
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!workEmail.trim()) {
      nextErrors.workEmail = locale === 'ja' ? '勤務先メールアドレスを入力してください。' : 'Please enter your work email address.'
    } else if (!emailPattern.test(workEmail.trim())) {
      nextErrors.workEmail =
        locale === 'ja'
          ? '有効なメールアドレス形式（例: name@company.com）を入力してください。'
          : 'Please enter a valid work email address (e.g., name@company.com).'
    }
    if (!organization.trim()) {
      nextErrors.organization = locale === 'ja' ? '会社名・組織名を入力してください。' : 'Please enter your organization name.'
    }
    if (!country.trim()) {
      nextErrors.country = locale === 'ja' ? '国・地域を入力してください。' : 'Please enter your country.'
    }
    if (!product) {
      nextErrors.product = locale === 'ja' ? 'ご希望の製品を選択してください。' : 'Please select a product of interest.'
    }
    return nextErrors
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (isSubmitting) return // DEM-03: Prevent duplicate double-click submissions

    const validationErrors = validate()
    setErrors(validationErrors)

    // DEM-02 & USA-10: Move focus to first invalid field while preserving all valid fields
    if (Object.keys(validationErrors).length > 0) {
      if (validationErrors.fullName) nameRef.current?.focus()
      else if (validationErrors.workEmail) emailRef.current?.focus()
      else if (validationErrors.organization) orgRef.current?.focus()
      else if (validationErrors.country) countryRef.current?.focus()
      else if (validationErrors.product) productRef.current?.focus()
      return
    }

    setIsSubmitting(true)

    // DEM-03: Deduplicate identical email+product submission within session
    const dedupeKey = `rx_demo_${workEmail.trim().toLowerCase()}_${product}`
    let referenceId = sessionStorage.getItem(dedupeKey)
    if (!referenceId) {
      const randomNum = Math.floor(100000 + Math.random() * 900000)
      referenceId = `RX-${new Date().getFullYear()}-${randomNum}`
      sessionStorage.setItem(dedupeKey, referenceId)
    }

    const selectedModuleObj = MODULES.find((m) => m.slug === product)
    const productLabel =
      product === 'pvone-ai'
        ? 'PVOne.AI'
        : product === 'full-suite'
          ? 'Full Connected Suite'
          : selectedModuleObj?.name || product

    // DEM-04: Store confirmation receipt in sessionStorage (zero PII in URL!)
    sessionStorage.setItem(
      'rx_last_confirmation',
      JSON.stringify({
        referenceId,
        productLabel,
        domain: domain || 'General Life Sciences',
        territoryRoute:
          country.trim().toLowerCase() === 'japan'
            ? 'Japan Regional Team (Tokyo)'
            : country.trim().toLowerCase() === 'india'
              ? 'APAC / India Team'
              : 'Global Enterprise Queue',
        sourcePage,
        marketingConsent,
        submittedAt: new Date().toISOString(),
      }),
    )

    navigate(withLocale('/confirmation/'))
  }

  return (
    <div className="bg-white text-slate-900">
      <section className="mx-auto max-w-[1180px] px-5 py-12 sm:px-6 lg:px-10 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          {/* Left Context & Safety Notice (DEM-01, UTI-04) */}
          <div className="space-y-6">
            <span className="inline-block rounded-full bg-[#FFF4ED] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#E85D04]">
              {locale === 'ja' ? 'デモのお申し込み' : 'Personalized Product Demo'}
            </span>
            <h1 className="text-3xl font-extrabold tracking-tight text-[#0F3D3E] sm:text-4xl">
              {locale === 'ja'
                ? '貴社の安全性業務に合わせたデモをご案内します'
                : 'See RxLogix tailored to your safety workflows'}
            </h1>
            <p className="text-sm leading-6 text-slate-600">
              {locale === 'ja'
                ? '必要事項をご入力ください。担当チームより個別デモンストレーションの日程をご連絡いたします。'
                : 'Complete the fields to schedule a tailored walkthrough with our pharmacovigilance specialists.'}
            </p>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 text-xs leading-5 text-slate-600">
              <p className="flex items-center gap-1.5 font-extrabold text-[#0F3D3E]">
                <ShieldCheck size={16} className="text-[#E85D04]" />
                {locale === 'ja' ? 'プライバシー保護' : 'Privacy & Data Protection'}
              </p>
              <p className="mt-1.5">
                {locale === 'ja'
                  ? 'ご入力いただいた情報はデモのご案内のみに使用します。詳細はプライバシーポリシーをご確認ください。'
                  : 'We use your contact details solely to coordinate your demonstration. Review our '}
                <Link to={withLocale('/privacy/')} className="font-bold text-[#E85D04] underline">
                  {locale === 'ja' ? 'プライバシーポリシー' : 'Privacy Policy'}
                </Link>
                .
              </p>
            </div>

            {/* UTI-04: Safety Reporting Handoff Notice on Demo Page */}
            <div className="rounded-2xl border border-amber-300 bg-amber-50/80 p-5 text-xs leading-5 text-amber-950">
              <p className="flex items-center gap-1.5 font-extrabold">
                <ShieldAlert size={16} className="text-amber-700" />
                {locale === 'ja' ? '有害事象・安全性情報の報告について' : 'Need to report an adverse event?'}
              </p>
              <p className="mt-1">
                {locale === 'ja'
                  ? 'このフォームには患者情報や臨床データを入力しないでください。安全性情報の報告は専用窓口をご利用ください。'
                  : 'Do not enter patient details or clinical event text here. Use our dedicated '}
                <Link to={withLocale('/safety-reporting/')} className="font-bold underline">
                  {locale === 'ja' ? '安全性情報報告窓口' : 'Safety Reporting Handoff'}
                </Link>
                .
              </p>
            </div>
          </div>

          {/* Right Form (DEM-01, DEM-02, USA-10) */}
          <form
            noValidate
            onSubmit={handleSubmit}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-lg sm:p-8"
          >
            <h2 className="text-xl font-extrabold text-[#0F3D3E]">
              {locale === 'ja' ? 'デモ申込フォーム' : 'Request a Demo'}
            </h2>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {/* Full Name */}
              <div>
                <label htmlFor="demo-name" className="block text-sm font-bold text-slate-800">
                  {locale === 'ja' ? 'お名前 *' : 'Full name *'}
                </label>
                <input
                  ref={nameRef}
                  id="demo-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={errors.fullName ? 'err-name' : undefined}
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder={locale === 'ja' ? '山田 太郎' : 'Dr. Jordan Taylor'}
                  className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm"
                />
                {errors.fullName && (
                  <p id="err-name" role="alert" className="mt-1 text-xs font-bold text-red-700">
                    {errors.fullName}
                  </p>
                )}
              </div>

              {/* Work Email */}
              <div>
                <label htmlFor="demo-email" className="block text-sm font-bold text-slate-800">
                  {locale === 'ja' ? '勤務先メールアドレス *' : 'Work email *'}
                </label>
                <input
                  ref={emailRef}
                  id="demo-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  aria-invalid={Boolean(errors.workEmail)}
                  aria-describedby={errors.workEmail ? 'err-email' : undefined}
                  value={workEmail}
                  onChange={(e) => setWorkEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm"
                />
                {errors.workEmail && (
                  <p id="err-email" role="alert" className="mt-1 text-xs font-bold text-red-700">
                    {errors.workEmail}
                  </p>
                )}
              </div>

              {/* Organization */}
              <div>
                <label htmlFor="demo-org" className="block text-sm font-bold text-slate-800">
                  {locale === 'ja' ? '会社名・組織名 *' : 'Organization *'}
                </label>
                <input
                  ref={orgRef}
                  id="demo-org"
                  name="organization"
                  type="text"
                  autoComplete="organization"
                  required
                  aria-invalid={Boolean(errors.organization)}
                  aria-describedby={errors.organization ? 'err-org' : undefined}
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  placeholder={locale === 'ja' ? '株式会社サンプル製薬' : 'Apex Biopharma'}
                  className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm"
                />
                {errors.organization && (
                  <p id="err-org" role="alert" className="mt-1 text-xs font-bold text-red-700">
                    {errors.organization}
                  </p>
                )}
              </div>

              {/* Country */}
              <div>
                <label htmlFor="demo-country" className="block text-sm font-bold text-slate-800">
                  {locale === 'ja' ? '国・地域 *' : 'Country *'}
                </label>
                <input
                  ref={countryRef}
                  id="demo-country"
                  name="country"
                  type="text"
                  autoComplete="country-name"
                  required
                  aria-invalid={Boolean(errors.country)}
                  aria-describedby={errors.country ? 'err-country' : undefined}
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  placeholder="United States / Japan / India"
                  className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm"
                />
                {errors.country && (
                  <p id="err-country" role="alert" className="mt-1 text-xs font-bold text-red-700">
                    {errors.country}
                  </p>
                )}
              </div>

              {/* Editable Product Context (DEM-01, USA-10) */}
              <div className="sm:col-span-2">
                <label htmlFor="demo-product" className="block text-sm font-bold text-slate-800">
                  {locale === 'ja' ? 'ご関心のある製品 *' : 'Product of interest *'}
                </label>
                <select
                  ref={productRef}
                  id="demo-product"
                  name="product"
                  required
                  aria-invalid={Boolean(errors.product)}
                  aria-describedby={errors.product ? 'err-product' : undefined}
                  value={product}
                  onChange={(e) => setProduct(e.target.value)}
                  className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm"
                >
                  <option value="" disabled>
                    {locale === 'ja' ? '製品を選択してください' : 'Select a product or module'}
                  </option>
                  <option value="full-suite">Full Connected Suite (All 14 Modules)</option>
                  <option value="pvone-ai">PVOne.AI Intelligence Layer</option>
                  {MODULES.map((m) => (
                    <option key={m.id} value={m.slug}>
                      {m.name} ({m.groupLabel})
                    </option>
                  ))}
                </select>
                {errors.product && (
                  <p id="err-product" role="alert" className="mt-1 text-xs font-bold text-red-700">
                    {errors.product}
                  </p>
                )}
              </div>

              {/* Optional Domain Context */}
              <div className="sm:col-span-2">
                <label htmlFor="demo-domain" className="block text-sm font-bold text-slate-800">
                  {locale === 'ja' ? '対象ドメイン（任意）' : 'Safety domain (Optional)'}
                </label>
                <select
                  id="demo-domain"
                  name="domain"
                  value={domain}
                  onChange={(e) => setDomain(e.target.value)}
                  className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm"
                >
                  <option value="">{locale === 'ja' ? '指定なし' : 'Select a domain (optional)'}</option>
                  {DOMAINS.map((d) => (
                    <option key={d.slug} value={d.slug}>
                      {d.title}
                    </option>
                  ))}
                </select>
              </div>

              {/* Optional Marketing Consent (DEM-01: Valid details submit with consent unchecked) */}
              <div className="sm:col-span-2">
                <label className="flex min-h-[44px] cursor-pointer items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs leading-5 text-slate-700">
                  <input
                    type="checkbox"
                    checked={marketingConsent}
                    onChange={(e) => setMarketingConsent(e.target.checked)}
                    className="mt-0.5 h-4 w-4 accent-[#E85D04]"
                  />
                  <span>
                    {locale === 'ja'
                      ? '（任意）RxLogixの製品アップデート、ウェビナー、安全性インサイトに関するメール配信を希望します。チェックなしでもデモ申し込みは可能です。'
                      : '(Optional) Send me occasional product updates, webinar invitations, and pharmacovigilance insights. You can submit this request with this box unchecked.'}
                  </span>
                </label>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-6 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#E85D04] px-7 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#C84B00] disabled:opacity-60 sm:w-auto"
            >
              {locale === 'ja' ? 'デモを申し込む' : 'Submit Demo Request'}
              <ArrowRight size={17} />
            </button>
          </form>
        </div>
      </section>
    </div>
  )
}
