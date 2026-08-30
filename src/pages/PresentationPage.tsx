import { Calculator, History, Shield, Sparkles, User, Zap } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

import { VideoPresentation } from '@/components/features/Presentation/VideoPresentation'
import { Button } from '@/components/shared/Button'

export function PresentationPage() {
  const navigate = useNavigate()

  return (
    <main className="mx-auto max-w-6xl space-y-10 px-4 py-8 sm:py-12">
      {/* Top Banner / Hero Intro */}
      <div className="flex flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
            <Sparkles size={14} /> Vídeo de Demonstração & Pitch
          </div>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Apresentação Oficial do <span className="text-primary">FinAI</span>
          </h1>
          <p className="text-muted-foreground mt-2 max-w-2xl text-sm leading-relaxed sm:text-base">
            Conheça a proposta do FinAI através do vídeo interativo apresentado
            por Romulo. Descubra como a Inteligência Artificial simplifica o
            planejamento e o alcance de metas.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Button
            variant="primary"
            icon={Calculator}
            onClick={() => void navigate('/')}
          >
            Fazer Simulação
          </Button>
          <Button
            variant="secondary"
            icon={History}
            onClick={() => void navigate('/historico')}
          >
            Ver Histórico
          </Button>
        </div>
      </div>

      {/* Main Interactive Video Presentation Player */}
      <section aria-label="Player de Apresentação">
        <VideoPresentation />
      </section>

      {/* Presenter & Platform Highlights Grid */}
      <section className="grid gap-6 md:grid-cols-3">
        <div className="bg-card border-border rounded-xl border p-5 shadow-sm">
          <div className="bg-muted-primary text-primary mb-3 flex h-10 w-10 items-center justify-center rounded-lg">
            <User size={20} />
          </div>
          <h2 className="text-base font-bold">Sobre o Apresentador</h2>
          <p className="text-muted-foreground mt-2 text-xs leading-relaxed sm:text-sm">
            Romulo apresenta a visão do FinAI: unir tecnologia de ponta com
            linguagem acessível para ajudar qualquer pessoa a entender suas
            finanças sem barreiras.
          </p>
        </div>

        <div className="bg-card border-border rounded-xl border p-5 shadow-sm">
          <div className="bg-muted-primary text-primary mb-3 flex h-10 w-10 items-center justify-center rounded-lg">
            <Zap size={20} />
          </div>
          <h2 className="text-base font-bold">Diagnóstico em Tempo Real</h2>
          <p className="text-muted-foreground mt-2 text-xs leading-relaxed sm:text-sm">
            Utilizando o modelo Google Gemini 3.7, o FinAI avalia sua capacidade
            de poupança, sugere cortes estratégicos e propõe fontes de renda
            extra personalizadas.
          </p>
        </div>

        <div className="bg-card border-border rounded-xl border p-5 shadow-sm">
          <div className="bg-muted-primary text-primary mb-3 flex h-10 w-10 items-center justify-center rounded-lg">
            <Shield size={20} />
          </div>
          <h2 className="text-base font-bold">Privacidade & Praticidade</h2>
          <p className="text-muted-foreground mt-2 text-xs leading-relaxed sm:text-sm">
            Simulações salvas localmente no navegador, sem exigir dados
            bancários sensíveis ou cadastros demorados. Simule à vontade.
          </p>
        </div>
      </section>
    </main>
  )
}
