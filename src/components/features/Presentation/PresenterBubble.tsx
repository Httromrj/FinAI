import { Mic, Sparkles, User, Volume2 } from 'lucide-react'

interface PresenterBubbleProps {
  isSpeaking: boolean
  mode: 'pip' | 'split' | 'spotlight'
  imageSrc?: string
  name?: string
  role?: string
}

export function PresenterBubble({
  isSpeaking,
  mode = 'pip',
  imageSrc = '/presenter.jpg',
  name = 'Romulo',
  role = 'Criador & Apresentador do FinAI',
}: PresenterBubbleProps) {
  if (mode === 'spotlight') {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-white">
        <div className="relative mb-6">
          {/* Audio glowing ripple effect */}
          {isSpeaking && (
            <div className="absolute -inset-4 animate-ping rounded-full bg-emerald-500/30 opacity-75 duration-1000" />
          )}
          <div
            className={`relative h-48 w-48 overflow-hidden rounded-full border-4 shadow-2xl transition-all duration-300 sm:h-56 sm:w-56 ${
              isSpeaking
                ? 'border-emerald-400 ring-8 ring-emerald-500/20'
                : 'border-slate-700'
            }`}
          >
            <img
              src={imageSrc}
              alt={name}
              className="h-full w-full object-cover"
              onError={(e) => {
                // Fallback to placeholder if not loaded
                e.currentTarget.style.display = 'none'
              }}
            />
            {/* Fallback avatar icon */}
            <div className="flex h-full w-full items-center justify-center bg-slate-800 text-slate-400">
              <User size={64} />
            </div>
          </div>

          {/* Status badge */}
          <div className="absolute -bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-emerald-500/40 bg-slate-900 px-3 py-1 text-xs font-semibold text-emerald-300 shadow-md">
            {isSpeaking ? (
              <>
                <Volume2 size={13} className="animate-pulse text-emerald-400" />
                <span>Apresentando...</span>
              </>
            ) : (
              <>
                <Mic size={13} className="text-slate-400" />
                <span>Apresentador</span>
              </>
            )}
          </div>
        </div>

        <h3 className="text-2xl font-bold text-slate-100">{name}</h3>
        <p className="mt-1 text-sm text-emerald-400">{role}</p>
        <p className="mt-4 max-w-md text-xs leading-relaxed text-slate-400 sm:text-sm">
          Apresentando a plataforma FinAI: democratizando o planejamento
          financeiro com Inteligência Artificial e diagnósticos em tempo real.
        </p>
      </div>
    )
  }

  if (mode === 'split') {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center rounded-xl border border-slate-800 bg-slate-900/90 p-4 text-center text-white sm:p-6">
        <div className="relative mb-3">
          {isSpeaking && (
            <div className="absolute -inset-2 animate-pulse rounded-full bg-emerald-500/20" />
          )}
          <div
            className={`relative h-28 w-28 overflow-hidden rounded-full border-2 shadow-lg transition-all sm:h-36 sm:w-36 ${
              isSpeaking
                ? 'border-emerald-400 ring-4 ring-emerald-500/30'
                : 'border-slate-700'
            }`}
          >
            <img
              src={imageSrc}
              alt={name}
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-400">
          <Sparkles size={13} /> {name}
        </div>
        <div className="text-[11px] text-slate-400">{role}</div>

        {/* Audio active wave visualizer */}
        <div className="mt-4 flex items-center justify-center gap-1">
          {[12, 24, 16, 28, 14, 22, 10].map((h, i) => (
            <span
              key={i}
              className={`inline-block w-1 rounded-full bg-emerald-400 transition-all duration-150 ${
                isSpeaking ? 'opacity-100' : 'h-1.5 opacity-30'
              }`}
              style={{
                height: isSpeaking ? `${h}px` : '4px',
                animationDelay: `${i * 0.1}s`,
              }}
            />
          ))}
        </div>
      </div>
    )
  }

  // Default: PiP floating bubble
  return (
    <div className="group relative">
      {/* Floating Card */}
      <div className="flex items-center gap-3 rounded-2xl border border-slate-700/80 bg-slate-900/95 p-2 pr-4 shadow-2xl backdrop-blur-md transition-all duration-300 hover:border-emerald-500/60">
        <div className="relative">
          {isSpeaking && (
            <span className="absolute -inset-1 animate-ping rounded-full bg-emerald-500/40 opacity-75" />
          )}
          <div
            className={`relative h-14 w-14 overflow-hidden rounded-full border-2 transition sm:h-16 sm:w-16 ${
              isSpeaking
                ? 'border-emerald-400 ring-4 ring-emerald-500/25'
                : 'border-slate-600'
            }`}
          >
            <img
              src={imageSrc}
              alt={name}
              className="h-full w-full object-cover"
            />
          </div>
          {/* Micro status indicator */}
          <span
            className={`absolute right-0 bottom-0 h-3.5 w-3.5 rounded-full border-2 border-slate-900 ${
              isSpeaking ? 'bg-emerald-400' : 'bg-slate-500'
            }`}
          />
        </div>

        <div className="flex flex-col">
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-bold text-slate-100">{name}</span>
            <span className="py-0.2 rounded bg-emerald-500/20 px-1.5 text-[9px] font-semibold text-emerald-300">
              Host
            </span>
          </div>
          <span className="text-[10px] text-slate-400">FinAI Presenter</span>
          {isSpeaking && (
            <div className="mt-1 flex items-center gap-0.5">
              <span className="h-2 w-0.5 animate-pulse bg-emerald-400" />
              <span className="h-3 w-0.5 animate-pulse bg-emerald-400 delay-75" />
              <span className="h-1.5 w-0.5 animate-pulse bg-emerald-400 delay-150" />
              <span className="h-2.5 w-0.5 animate-pulse bg-emerald-400 delay-200" />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
