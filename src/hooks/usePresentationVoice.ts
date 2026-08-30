import { useCallback, useEffect, useRef, useState } from 'react'

export interface VoiceState {
  isSpeaking: boolean
  isPaused: boolean
  isSupported: boolean
  rate: number
  volume: number
  availableVoices: SpeechSynthesisVoice[]
  selectedVoice: SpeechSynthesisVoice | null
}

export function usePresentationVoice(onEndCallback?: () => void) {
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const [rate, setRate] = useState(1.0)
  const [volume, setVolume] = useState(1.0)
  const [availableVoices, setAvailableVoices] = useState<
    SpeechSynthesisVoice[]
  >([])
  const [selectedVoice, setSelectedVoice] =
    useState<SpeechSynthesisVoice | null>(null)

  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null)
  const callbackRef = useRef(onEndCallback)

  const isSupported =
    typeof window !== 'undefined' && 'speechSynthesis' in window

  useEffect(() => {
    callbackRef.current = onEndCallback
  }, [onEndCallback])

  // Carregar vozes disponíveis
  useEffect(() => {
    if (!isSupported) {
      return
    }

    const updateVoices = () => {
      const voices = window.speechSynthesis.getVoices()
      setAvailableVoices(voices)

      // Preferir voz em Português do Brasil (pt-BR)
      const ptBrVoice =
        voices.find(
          (v) =>
            v.lang === 'pt-BR' &&
            (v.name.includes('Google') ||
              v.name.includes('Natural') ||
              v.name.includes('Luciana') ||
              v.name.includes('Felipe')),
        ) ||
        voices.find((v) => v.lang.startsWith('pt')) ||
        voices[0] ||
        null

      setSelectedVoice(ptBrVoice)
    }

    updateVoices()

    if (window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = updateVoices
    }

    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel()
      }
    }
  }, [isSupported])

  const stop = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel()
      setIsSpeaking(false)
      setIsPaused(false)
    }
  }, [])

  const speak = useCallback(
    (text: string) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
        return
      }

      window.speechSynthesis.cancel()

      if (!text || volume === 0) {
        return
      }

      const utterance = new SpeechSynthesisUtterance(text)
      utterance.rate = rate
      utterance.volume = volume
      utterance.pitch = 1.0

      if (selectedVoice) {
        utterance.voice = selectedVoice
      } else {
        utterance.lang = 'pt-BR'
      }

      utterance.onstart = () => {
        setIsSpeaking(true)
        setIsPaused(false)
      }

      utterance.onend = () => {
        setIsSpeaking(false)
        setIsPaused(false)
        if (callbackRef.current) {
          callbackRef.current()
        }
      }

      utterance.onerror = (e) => {
        console.warn('Speech synthesis note/error:', e)
        setIsSpeaking(false)
        setIsPaused(false)
      }

      utteranceRef.current = utterance
      window.speechSynthesis.speak(utterance)
    },
    [rate, volume, selectedVoice],
  )

  const pause = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.pause()
      setIsPaused(true)
      setIsSpeaking(false)
    }
  }, [])

  const resume = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.resume()
      setIsPaused(false)
      setIsSpeaking(true)
    }
  }, [])

  return {
    isSpeaking,
    isPaused,
    isSupported,
    rate,
    setRate,
    volume,
    setVolume,
    availableVoices,
    selectedVoice,
    setSelectedVoice,
    speak,
    pause,
    resume,
    stop,
  }
}
