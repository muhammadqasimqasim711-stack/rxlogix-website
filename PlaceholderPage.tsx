import { Link, useLocation } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

interface PlaceholderPageProps {
  title: string
  subtitle: string
  requirementId: string
  isNotFound?: boolean
}

export function PlaceholderPage({
  title,
  subtitle,
  requirementId,
  isNotFound = false,
}: PlaceholderPageProps) {
  const { pathname } = useLocation()
  const isJa = pathname === '/ja' || pathname.startsWith('/ja/')
  const prefix = isJa ? '/ja' : ''

  return (
    <section className="mx-auto max-w-[1320px] px-5 py-16 sm:px-6 lg:px-10">
      <span className="inline-block rounded-full bg-[#FFF4ED] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#E85D04]">
        {requirementId}
      </span>
      <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0F3D3E] sm:text-5xl">
        {title}
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">{subtitle}</p>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          to={`${prefix}/`}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0F3D3E] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#175759]"
        >
          {isJa ? 'ホームへ戻る' : 'Return Home'}
        </Link>
        <Link
          to={`${prefix}/site-search/`}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-[#E85D04]"
        >
          {isJa ? 'サイト内検索' : 'Search Site'}
        </Link>
        <Link
          to={`${prefix}/request-a-demo/`}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#E85D04] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#C84B00]"
        >
          {isJa ? 'デモを申し込む' : 'Request a Demo'} <ArrowRight size={16} />
        </Link>
      </div>

      {isNotFound && (
        <p className="mt-6 text-xs text-slate-500">
          HTTP 404 Recovery ({requirementId}): Search, Home, and Contact options available above.
        </p>
      )}
    </section>
  )
}
