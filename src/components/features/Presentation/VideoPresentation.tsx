import {
  AlignLeft,
  ChevronLeft,
  ChevronRight,
  Expand,
  LayoutGrid,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  Settings2,
  Sparkles,
  Subtitles,
  User,
  Volume2,
  VolumeX,
} from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'

import {
  PRESENTATION_CHAPTERS,
  type PresentationChapter,
} from '@/data/presentationData'
import { usePresentationVoice } from '@/hooks/usePresentationVoice'

import { PresenterBubble } from './PresenterBubble'
import { SlideViewer } from './SlideViewer'

export function VideoPresentation() {
  const [currentChapterIndex, setCurrentChapterIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTimeSec, setCurrentTimeSec] = useState(0)
  const [playbackSpeed, setPlaybackSpeed] = useState(1.0)
  const [isMuted, setIsMuted] = useState(false)
  const [showSubtitles, setShowSubtitles] = useState(true)
  const [presenterMode, setPresenterMode] = useState<
    'pip' | 'split' | 'spotlight'
  >('pip')
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [activeTab, setActiveTab] = useState<
    'video' | 'transcript' | 'settings'
  >('video')

  const containerRef = useRef<HTMLDivElement>(null)
  const timerRef = useRef<NodeJS.Timeout | null>(null)

  const currentChapter: PresentationChapter =
    PRESENTATION_CHAPTERS[currentChapterIndex] || PRESENTATION_CHAPTERS[0]

  // Calculate total presentation duration
  const totalDuration = PRESENTATION_CHAPTERS.reduce(
    (acc, chap) => acc + chap.durationSec,
    0,
  )

  // Calculate elapsed time from previous chapters + current chapter time
  const elapsedTotalTime =
    PRESENTATION_CHAPTERS.slice(0, currentChapterIndex).reduce(
      (acc, c) => acc + c.durationSec,
      0,
    ) + currentTimeSec

  // Callback when voice finishes speaking chapter text
  const handleChapterEnd = useCallback(() => {
    setCurrentChapterIndex((prev) => {
      if (prev < PRESENTATION_CHAPTERS.length - 1) {
        return prev + 1
      }
      setIsPlaying(false)
      return prev
    })
    setCurrentTimeSec(0)
  }, [])

  const {
    isSpeaking,
    speak,
    pause,
    stop,
    setRate,
    setVolume,
    availableVoices,
    selectedVoice,
    setSelectedVoice,
  } = usePresentationVoice(handleChapterEnd)

  // Sync playback speed with voice rate
  useEffect(() => {
    setRate(playbackSpeed)
  }, [playbackSpeed, setRate])

  // Handle timer tick for playback progress
  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(() => {
        setCurrentTimeSec((prev) => {
          if (prev >= currentChapter.durationSec) {
            handleChapterEnd()
            return 0
          }
          return prev + 1
        })
      }, 1000 / playbackSpeed)
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current)
      }
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current)
      }
    }
  }, [
    isPlaying,
    currentChapterIndex,
    playbackSpeed,
    currentChapter.durationSec,
    handleChapterEnd,
  ])

  // Speak script when chapter changes or playback starts
  useEffect(() => {
    if (isPlaying) {
      if (!isMuted) {
        speak(currentChapter.script)
      }
    } else {
      pause()
    }
  }, [
    currentChapterIndex,
    isPlaying,
    isMuted,
    currentChapter.script,
    pause,
    speak,
  ])

  const togglePlay = () => {
    if (isPlaying) {
      setIsPlaying(false)
      pause()
    } else {
      setIsPlaying(true)
      if (currentTimeSec >= currentChapter.durationSec) {
        setCurrentTimeSec(0)
      }
      if (!isMuted) {
        speak(currentChapter.script)
      }
    }
  }

  const handleNextChapter = () => {
    stop()
    if (currentChapterIndex < PRESENTATION_CHAPTERS.length - 1) {
      setCurrentChapterIndex((prev) => prev + 1)
      setCurrentTimeSec(0)
      if (isPlaying && !isMuted) {
        speak(PRESENTATION_CHAPTERS[currentChapterIndex + 1].script)
      }
    }
  }

  const handlePrevChapter = () => {
    stop()
    if (currentChapterIndex > 0) {
      setCurrentChapterIndex((prev) => prev - 1)
      setCurrentTimeSec(0)
      if (isPlaying && !isMuted) {
        speak(PRESENTATION_CHAPTERS[currentChapterIndex - 1].script)
      }
    } else {
      setCurrentTimeSec(0)
    }
  }

  const handleSeekChapter = (index: number) => {
    stop()
    setCurrentChapterIndex(index)
    setCurrentTimeSec(0)
    if (isPlaying && !isMuted) {
      speak(PRESENTATION_CHAPTERS[index].script)
    }
  }

  const handleRestart = () => {
    stop()
    setCurrentChapterIndex(0)
    setCurrentTimeSec(0)
    setIsPlaying(true)
    if (!isMuted) {
      speak(PRESENTATION_CHAPTERS[0].script)
    }
  }

  const toggleMute = () => {
    if (isMuted) {
      setIsMuted(false)
      setVolume(1.0)
      if (isPlaying) {
        speak(currentChapter.script)
      }
    } else {
      setIsMuted(true)
      setVolume(0)
      stop()
    }
  }

  const toggleFullscreen = () => {
    if (!containerRef.current) return

    if (!document.fullscreenElement) {
      containerRef.current
        .requestFullscreen()
        .then(() => setIsFullscreen(true))
        .catch(() => setIsFullscreen(true))
    } else {
      document.exitFullscreen().then(() => setIsFullscreen(false))
    }
  }

  // Active subtitle text matching current time
  const currentSubtitle =
    currentChapter.subtitles
      .filter((s) => s.startSec <= currentTimeSec)
      .slice(-1)[0]?.text || currentChapter.subtitles[0]?.text

  // Format seconds to mm:ss
  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60)
    const s = Math.floor(secs % 60)
    return `${m}:${s < 10 ? '0' : ''}${s}`
  }

  return (
    <div
      ref={containerRef}
      className={`mx-auto flex w-full flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 shadow-2xl transition-all ${
        isFullscreen ? 'h-screen max-w-none rounded-none' : 'max-w-6xl'
      }`}
    >
      {/* Top Video Header / Presenter Title Bar */}
      <div className="flex flex-wrap items-center justify-between border-b border-slate-800/80 bg-slate-900/90 px-4 py-3 text-white">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-400">
            <Sparkles size={18} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-sm font-bold sm:text-base">
                FinAI • Vídeo de Apresentação
              </h1>
              <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-300">
                HD 1080p
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Apresentado por Romulo • Guia Completo e Demonstração
            </p>
          </div>
        </div>

        {/* View Layout Tabs */}
        <div className="flex items-center gap-1.5 pt-2 sm:pt-0">
          <button
            onClick={() => setActiveTab('video')}
            className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              activeTab === 'video'
                ? 'bg-emerald-500/20 text-emerald-300'
                : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
            }`}
          >
            <LayoutGrid size={14} /> Vídeo
          </button>
          <button
            onClick={() => setActiveTab('transcript')}
            className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              activeTab === 'transcript'
                ? 'bg-emerald-500/20 text-emerald-300'
                : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
            }`}
          >
            <AlignLeft size={14} /> Roteiro
          </button>
          <button
            onClick={() => setActiveTab('settings')}
            className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              activeTab === 'settings'
                ? 'bg-emerald-500/20 text-emerald-300'
                : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
            }`}
          >
            <Settings2 size={14} /> Opções
          </button>
        </div>
      </div>

      {/* Main Presentation Viewport */}
      {activeTab === 'video' && (
        <div className="relative flex aspect-video w-full flex-col justify-between overflow-hidden bg-black">
          {/* Main Stage Grid based on Presenter Mode */}
          {presenterMode === 'spotlight' ? (
            <PresenterBubble
              isSpeaking={isSpeaking || (isPlaying && !isMuted)}
              mode="spotlight"
            />
          ) : presenterMode === 'split' ? (
            <div className="grid h-full w-full grid-cols-1 md:grid-cols-12">
              <div className="h-full md:col-span-8">
                <SlideViewer
                  currentChapterIndex={currentChapterIndex}
                  currentTime={currentTimeSec}
                />
              </div>
              <div className="h-full border-t border-slate-800 p-3 md:col-span-4 md:border-t-0 md:border-l">
                <PresenterBubble
                  isSpeaking={isSpeaking || (isPlaying && !isMuted)}
                  mode="split"
                />
              </div>
            </div>
          ) : (
            // Default Picture-in-Picture mode
            <div className="relative h-full w-full">
              <SlideViewer
                currentChapterIndex={currentChapterIndex}
                currentTime={currentTimeSec}
              />

              {/* Floating Presenter Bubble in Bottom-Right */}
              <div className="absolute right-4 bottom-14 z-20 transition-all sm:right-6 sm:bottom-16">
                <PresenterBubble
                  isSpeaking={isSpeaking || (isPlaying && !isMuted)}
                  mode="pip"
                />
              </div>
            </div>
          )}

          {/* Real-time Subtitles / CC Overlay */}
          {showSubtitles && currentSubtitle && (
            <div className="pointer-events-none absolute right-0 bottom-14 left-0 z-30 flex justify-center px-4 text-center">
              <div className="max-w-2xl rounded-lg bg-slate-950/85 px-4 py-2 text-xs font-medium text-slate-100 shadow-2xl backdrop-blur-md sm:text-sm">
                <span className="text-emerald-400">Romulo: </span>
                {currentSubtitle}
              </div>
            </div>
          )}

          {/* Big Play Overlay if paused */}
          {!isPlaying && (
            <div className="absolute inset-0 z-20 flex items-center justify-center bg-slate-950/40 backdrop-blur-xs">
              <button
                onClick={togglePlay}
                className="group flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500 text-slate-950 shadow-2xl shadow-emerald-500/50 transition-all duration-300 hover:scale-110 hover:bg-emerald-400 active:scale-95"
                aria-label="Reproduzir apresentação"
              >
                <Play
                  size={32}
                  fill="currentColor"
                  className="ml-1 transition"
                />
              </button>
            </div>
          )}
        </div>
      )}

      {/* Transcript Tab View */}
      {activeTab === 'transcript' && (
        <div className="max-h-[500px] overflow-y-auto p-4 text-white sm:p-6">
          <div className="mb-4 flex items-center justify-between border-b border-slate-800 pb-3">
            <div>
              <h3 className="text-base font-bold">
                Roteiro Completo de Apresentação
              </h3>
              <p className="text-xs text-slate-400">
                Clique em qualquer capítulo para pular e ouvir o trecho
                desejado.
              </p>
            </div>
            <span className="rounded-md bg-emerald-500/20 px-2.5 py-1 text-xs font-semibold text-emerald-400">
              {PRESENTATION_CHAPTERS.length} Capítulos
            </span>
          </div>

          <div className="space-y-4">
            {PRESENTATION_CHAPTERS.map((chap, idx) => (
              <div
                key={chap.id}
                onClick={() => {
                  handleSeekChapter(idx)
                  setActiveTab('video')
                }}
                className={`cursor-pointer rounded-xl border p-4 transition ${
                  currentChapterIndex === idx
                    ? 'border-emerald-500/60 bg-emerald-950/20'
                    : 'border-slate-800/80 bg-slate-900/50 hover:border-slate-700 hover:bg-slate-900'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-emerald-400">
                      {chap.tag}
                    </span>
                    <h4 className="text-sm font-bold text-slate-200">
                      {chap.title}
                    </h4>
                  </div>
                  <span className="text-xs text-slate-500">
                    {formatTime(chap.durationSec)}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">
                  {chap.script}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Settings Tab View */}
      {activeTab === 'settings' && (
        <div className="max-h-[500px] overflow-y-auto p-4 text-white sm:p-6">
          <h3 className="mb-4 text-base font-bold">
            Configurações de Áudio & Vídeo
          </h3>
          <div className="grid gap-6 sm:grid-cols-2">
            {/* Presenter Layout Setting */}
            <div className="space-y-3 rounded-xl border border-slate-800 bg-slate-900/60 p-4">
              <label className="text-xs font-bold tracking-wider text-slate-300 uppercase">
                Modo do Apresentador
              </label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={() => setPresenterMode('pip')}
                  className={`flex flex-col items-center gap-1.5 rounded-lg border p-2.5 text-xs transition ${
                    presenterMode === 'pip'
                      ? 'border-emerald-500 bg-emerald-500/10 text-emerald-300'
                      : 'border-slate-800 text-slate-400 hover:bg-slate-800'
                  }`}
                >
                  <User size={18} />
                  <span>Flutuante (PiP)</span>
                </button>
                <button
                  onClick={() => setPresenterMode('split')}
                  className={`flex flex-col items-center gap-1.5 rounded-lg border p-2.5 text-xs transition ${
                    presenterMode === 'split'
                      ? 'border-emerald-500 bg-emerald-500/10 text-emerald-300'
                      : 'border-slate-800 text-slate-400 hover:bg-slate-800'
                  }`}
                >
                  <LayoutGrid size={18} />
                  <span>Lado a Lado</span>
                </button>
                <button
                  onClick={() => setPresenterMode('spotlight')}
                  className={`flex flex-col items-center gap-1.5 rounded-lg border p-2.5 text-xs transition ${
                    presenterMode === 'spotlight'
                      ? 'border-emerald-500 bg-emerald-500/10 text-emerald-300'
                      : 'border-slate-800 text-slate-400 hover:bg-slate-800'
                  }`}
                >
                  <Expand size={18} />
                  <span>Apenas Host</span>
                </button>
              </div>
            </div>

            {/* Voice Synthesis Selector */}
            <div className="space-y-3 rounded-xl border border-slate-800 bg-slate-900/60 p-4">
              <label className="text-xs font-bold tracking-wider text-slate-300 uppercase">
                Voz de Narração (SpeechSynthesis)
              </label>
              {availableVoices.length > 0 ? (
                <select
                  value={selectedVoice?.name || ''}
                  onChange={(e) => {
                    const voice = availableVoices.find(
                      (v) => v.name === e.target.value,
                    )
                    if (voice) setSelectedVoice(voice)
                  }}
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-slate-200 outline-none focus:border-emerald-500"
                >
                  {availableVoices
                    .filter(
                      (v) => v.lang.startsWith('pt') || v.lang.startsWith('en'),
                    )
                    .map((v) => (
                      <option key={v.name} value={v.name}>
                        {v.name} ({v.lang})
                      </option>
                    ))}
                </select>
              ) : (
                <p className="text-xs text-slate-400">
                  Usando sintetizador padrão do navegador em Português (pt-BR).
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Video Scrubber & Playback Controls Bar */}
      <div className="border-t border-slate-800 bg-slate-950 px-4 py-3 text-white sm:px-6">
        {/* Scrubber Timeline with Chapter Markers */}
        <div className="group relative mb-3">
          <div className="flex h-2 w-full gap-1 overflow-hidden rounded-full bg-slate-800">
            {PRESENTATION_CHAPTERS.map((chap, idx) => {
              const isActive = idx === currentChapterIndex
              const isPast = idx < currentChapterIndex
              const widthPct = (chap.durationSec / totalDuration) * 100

              let fillPct = 0
              if (isPast) fillPct = 100
              if (isActive) fillPct = (currentTimeSec / chap.durationSec) * 100

              return (
                <div
                  key={chap.id}
                  onClick={() => handleSeekChapter(idx)}
                  className="relative h-full cursor-pointer overflow-hidden bg-slate-800 transition hover:opacity-90"
                  style={{ width: `${widthPct}%` }}
                  title={`${chap.title} (${formatTime(chap.durationSec)})`}
                >
                  <div
                    className="h-full bg-emerald-500 transition-all duration-300"
                    style={{ width: `${fillPct}%` }}
                  />
                </div>
              )
            })}
          </div>
        </div>

        {/* Action Controls Row */}
        <div className="flex flex-wrap items-center justify-between gap-3 text-slate-300">
          {/* Left Controls: Play, Prev, Next, Time */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={handlePrevChapter}
              disabled={currentChapterIndex === 0}
              className="rounded-lg p-2 transition hover:bg-slate-800 hover:text-white disabled:opacity-40"
              title="Capítulo Anterior"
            >
              <ChevronLeft size={18} />
            </button>

            <button
              onClick={togglePlay}
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500 text-slate-950 shadow-md transition hover:bg-emerald-400 active:scale-95"
              title={isPlaying ? 'Pausar' : 'Reproduzir'}
            >
              {isPlaying ? (
                <Pause size={18} />
              ) : (
                <Play size={18} fill="currentColor" />
              )}
            </button>

            <button
              onClick={handleNextChapter}
              disabled={
                currentChapterIndex === PRESENTATION_CHAPTERS.length - 1
              }
              className="rounded-lg p-2 transition hover:bg-slate-800 hover:text-white disabled:opacity-40"
              title="Próximo Capítulo"
            >
              <ChevronRight size={18} />
            </button>

            <button
              onClick={handleRestart}
              className="rounded-lg p-2 transition hover:bg-slate-800 hover:text-white"
              title="Reiniciar Apresentação"
            >
              <RotateCcw size={16} />
            </button>

            {/* Time Indicators */}
            <div className="ml-1 text-xs font-medium text-slate-400">
              <span className="text-slate-200">
                {formatTime(elapsedTotalTime)}
              </span>{' '}
              / <span>{formatTime(totalDuration)}</span>
            </div>
          </div>

          {/* Center: Current Chapter Badge */}
          <div className="hidden items-center gap-2 rounded-full border border-slate-800 bg-slate-900/80 px-3 py-1 text-xs md:flex">
            <span className="font-semibold text-emerald-400">
              Capítulo {currentChapterIndex + 1}/{PRESENTATION_CHAPTERS.length}:
            </span>
            <span className="max-w-[200px] truncate text-slate-300">
              {currentChapter.title}
            </span>
          </div>

          {/* Right Controls: Mute, Speed, CC, Layout Mode, Fullscreen */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Speed Selector */}
            <button
              onClick={() => {
                const speeds = [1.0, 1.25, 1.5]
                const nextIdx =
                  (speeds.indexOf(playbackSpeed) + 1) % speeds.length
                setPlaybackSpeed(speeds[nextIdx])
              }}
              className="rounded-lg border border-slate-800 bg-slate-900/60 px-2 py-1 text-xs font-semibold text-slate-300 transition hover:border-slate-700 hover:text-white"
              title="Velocidade de Reprodução"
            >
              {playbackSpeed}x
            </button>

            {/* Mute Toggle */}
            <button
              onClick={toggleMute}
              className={`rounded-lg p-2 transition hover:bg-slate-800 ${
                isMuted ? 'text-red-400' : 'text-slate-300 hover:text-white'
              }`}
              title={isMuted ? 'Ativar Som' : 'Silenciar'}
            >
              {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
            </button>

            {/* CC Subtitles Toggle */}
            <button
              onClick={() => setShowSubtitles((prev) => !prev)}
              className={`rounded-lg p-2 transition hover:bg-slate-800 ${
                showSubtitles ? 'text-emerald-400' : 'text-slate-500'
              }`}
              title="Legendas (CC)"
            >
              <Subtitles size={18} />
            </button>

            {/* Layout Mode Toggle */}
            <button
              onClick={() => {
                const modes: ('pip' | 'split' | 'spotlight')[] = [
                  'pip',
                  'split',
                  'spotlight',
                ]
                const next = (modes.indexOf(presenterMode) + 1) % modes.length
                setPresenterMode(modes[next])
              }}
              className="rounded-lg p-2 text-slate-300 transition hover:bg-slate-800 hover:text-white"
              title="Alternar Layout do Apresentador"
            >
              <User size={18} />
            </button>

            {/* Fullscreen Toggle */}
            <button
              onClick={toggleFullscreen}
              className="rounded-lg p-2 text-slate-300 transition hover:bg-slate-800 hover:text-white"
              title={isFullscreen ? 'Sair da Tela Cheia' : 'Tela Cheia'}
            >
              {isFullscreen ? <Minimize2 size={18} /> : <Maximize2 size={18} />}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
