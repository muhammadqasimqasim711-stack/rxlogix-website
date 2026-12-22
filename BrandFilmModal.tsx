import { useEffect, useRef, useState } from 'react'
import { Captions, FileText, Pause, Play, X } from 'lucide-react'
import type { Locale } from '../data/siteData'

interface BrandFilmModalProps {
  isOpen: boolean
  onClose: () => void
  locale: Locale
}

const FILM_SCENES = [
  {
    time: '0:00 – 0:15',
    visual: 'Global clinical & post-market safety teams collaborating across hubs',
    captionEn: 'Every medicine carries a promise—to improve lives safely.',
    captionJa: 'すべての医薬品には、安全に人々の暮らしを支えるという使命があります。',
  },
  {
    time: '0:15 – 0:30',
    visual: 'Unified PV DataHub connecting intake, reporting, and signal detection',
    captionEn: 'RxLogix connects 14 pharmacovigilance modules on one unified data foundation.',
    captionJa: 'RxLogixは14のファーマコビジランスモジュールを単一のデータ基盤で連携します。',
  },
  {
    time: '0:30 – 0:45',
    visual: 'PVOne.AI highlighting case fields while a safety physician confirms the decision',
    captionEn: 'PVOne.AI accelerates triage and review—keeping human experts in full control.',
    captionJa: 'PVOne.AIがトリアージと評価を支援し、最終判断は常に専門家が担います。',
  },
  {
    time: '0:45 – 1:00',
    visual: 'Regulatory submissions delivered on time across global health authorities',
    captionEn: 'You discover medicines. We power drug safety.',
    captionJa: '医薬品の発見はあなたに。安全性は私たちが支えます。',
  },
]

export function BrandFilmModal({ isOpen, onClose, locale }: BrandFilmModalProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [captionsEnabled, setCaptionsEnabled] = useState(true)
  const [showTranscript, setShowTranscript] = useState(false)
  const [sceneIndex, setSceneIndex] = useState(0)
  const closeBtnRef = useRef<HTMLButtonElement>(null)

  // Reset state when opened and focus close button
  useEffect(() => {
    if (isOpen) {
      setIsPlaying(false)
      setSceneIndex(0)
      setTimeout(() => closeBtnRef.current?.focus(), 0)
    }
  }, [isOpen])

  // Escape key closes modal (HOM-02)
  useEffect(() => {
    if (!isOpen) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  // Advance simulated film scenes when playing
  useEffect(() => {
    if (!isOpen || !isPlaying) return
    const timer = window.setInterval(() => {
      setSceneIndex((prev) => {
        if (prev >= FILM_SCENES.length - 1) {
          setIsPlaying(false)
          return 0
        }
        return prev + 1
      })
    }, 4000)
    return () => window.clearInterval(timer)
  }, [isOpen, isPlaying])

  if (!isOpen) return null

  const currentScene = FILM_SCENES[sceneIndex]

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="brand-film-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-xs"
    >
      <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#E85D04]">
              {locale === 'ja' ? 'ブランドフィルム (01:00)' : 'Brand Film (01:00)'}
            </span>
            <h2 id="brand-film-title" className="text-lg font-extrabold text-[#0F3D3E]">
              {locale === 'ja' ? 'RxLogix：医薬品の安全性を支えるテクノロジー' : 'RxLogix: Powering Drug Safety'}
            </h2>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label={locale === 'ja' ? '閉じる' : 'Close film player'}
            className="flex h-[44px] w-[44px] items-center justify-center rounded-lg text-slate-600 transition hover:bg-slate-100"
          >
            <X size={22} />
          </button>
        </div>

        {/* Still Poster / Video Viewport (HOM-02: Still image before play, no autoplay) */}
        <div className="relative aspect-video w-full overflow-hidden bg-gradient-to-br from-[#0F3D3E] via-[#134E4F] to-[#1A6364] p-6 text-white sm:p-10">
          <div className="flex h-full flex-col justify-between">
            <div className="flex items-center justify-between text-xs font-semibold text-teal-200">
              <span>{currentScene.time}</span>
              <span>{isPlaying ? 'PLAYING' : 'PAUSED / READY'}</span>
            </div>

            <div className="my-auto text-center">
              <p className="mx-auto max-w-xl text-sm font-medium uppercase tracking-widest text-orange-300">
                {currentScene.visual}
              </p>
              {!isPlaying && (
                <button
                  type="button"
                  onClick={() => setIsPlaying(true)}
                  className="mt-5 inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-[#E85D04] px-7 py-3 text-sm font-bold text-white shadow-lg transition hover:bg-[#C84B00]"
                >
                  <Play size={18} fill="currentColor" />
                  {locale === 'ja' ? 'フィルムを再生' : 'Play Film'}
                </button>
              )}
            </div>

            {/* Captions Overlay (HOM-02) */}
            {captionsEnabled && (
              <div
                aria-live="polite"
                className="mx-auto max-w-2xl rounded-lg bg-slate-950/80 px-4 py-2.5 text-center text-sm font-medium text-white"
              >
                {locale === 'ja' ? currentScene.captionJa : currentScene.captionEn}
              </div>
            )}
          </div>
        </div>

        {/* Player Controls Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-6 py-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0F3D3E] px-4 py-2 text-sm font-bold text-white transition hover:bg-[#175759]"
            >
              {isPlaying ? <Pause size={16} /> : <Play size={16} />}
              {isPlaying ? (locale === 'ja' ? '一時停止' : 'Pause') : (locale === 'ja' ? '再生' : 'Play')}
            </button>

            <button
              type="button"
              onClick={() => setCaptionsEnabled((prev) => !prev)}
              aria-pressed={captionsEnabled}
              className={`inline-flex min-h-[44px] items-center gap-2 rounded-lg border px-4 py-2 text-sm font-semibold transition ${
                captionsEnabled
                  ? 'border-[#E85D04] bg-[#FFF4ED] text-[#E85D04]'
                  : 'border-slate-300 bg-white text-slate-700'
              }`}
            >
              <Captions size={16} />
              {locale === 'ja' ? '字幕' : 'Captions'}
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowTranscript((prev) => !prev)}
            aria-expanded={showTranscript}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 transition hover:border-[#0F3D3E]"
          >
            <FileText size={16} />
            {locale === 'ja' ? '全文トランスクリプト' : 'Transcript'}
          </button>
        </div>

        {/* Full Accessible Transcript (Always available even if video fails - HOM-02) */}
        {showTranscript && (
          <div className="bg-white px-6 py-5">
            <h3 className="text-sm font-bold text-[#0F3D3E]">
              {locale === 'ja' ? 'フィルム・トランスクリプト' : 'Full Film Transcript'}
            </h3>
            <dl className="mt-3 space-y-2.5 text-sm">
              {FILM_SCENES.map((scene) => (
                <div key={scene.time} className="rounded-lg bg-slate-50 p-3">
                  <dt className="text-xs font-bold text-[#E85D04]">{scene.time}</dt>
                  <dd className="mt-1 text-slate-700">
                    {locale === 'ja' ? scene.captionJa : scene.captionEn}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        )}
      </div>
    </div>
  )
}
