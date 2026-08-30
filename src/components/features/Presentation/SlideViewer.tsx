import {
  ArrowRight,
  Brain,
  CheckCircle2,
  Clock,
  Coins,
  Cpu,
  FileSpreadsheet,
  History,
  Layers,
  Lock,
  PieChart,
  Play,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Wallet,
  Zap,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'

import { PRESENTATION_CHAPTERS } from '@/data/presentationData'

interface SlideViewerProps {
  currentChapterIndex: number
  currentTime: number
  onStartSimulation?: () => void
}

export function SlideViewer({
  currentChapterIndex,
  onStartSimulation,
}: SlideViewerProps) {
  const navigate = useNavigate()
  const chapter =
    PRESENTATION_CHAPTERS[currentChapterIndex] || PRESENTATION_CHAPTERS[0]

  const handleStartSim = () => {
    if (onStartSimulation) {
      onStartSimulation()
    } else {
      void navigate('/')
    }
  }

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-slate-950 p-4 text-white sm:p-8">
      {/* Background Decorative Gradients */}
      <div className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-emerald-600/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 -bottom-24 h-96 w-96 rounded-full bg-teal-500/15 blur-3xl" />

      {/* Top Header of Slide */}
      <div className="relative z-10 flex items-center justify-between border-b border-slate-800/80 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-emerald-500/20 text-emerald-400">
            <Sparkles size={16} />
          </div>
          <div>
            <span className="text-xs font-semibold tracking-wider text-emerald-400 uppercase">
              {chapter.tag}
            </span>
            <h3 className="text-sm font-medium text-slate-200">
              {chapter.badge}
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/90 px-3 py-1 text-xs text-slate-400">
          <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
          FinAI Video Studio
        </div>
      </div>

      {/* Main Slide Content Area */}
      <div className="relative z-10 my-auto py-2">
        {/* Slide 1: Welcome & Overview */}
        {chapter.id === 1 && (
          <div className="grid gap-6 md:grid-cols-12 md:items-center">
            <div className="space-y-4 md:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
                <Zap size={13} /> Inteligência Artificial Financeira
              </div>
              <h2 className="text-2xl leading-tight font-bold sm:text-3xl lg:text-4xl">
                Planejamento financeiro <br className="hidden sm:inline" />
                <span className="text-emerald-400">
                  simples, rápido e inteligente.
                </span>
              </h2>
              <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                Descubra em segundos se o seu sonho cabe no seu orçamento mensal
                com diagnósticos automáticos pelo Google Gemini.
              </p>

              <div className="grid grid-cols-3 gap-2 pt-2 sm:gap-3">
                {chapter.keyMetrics?.map((metric, idx) => (
                  <div
                    key={idx}
                    className="rounded-lg border border-slate-800 bg-slate-900/80 p-2.5 text-center"
                  >
                    <div className="text-base font-bold text-emerald-400 sm:text-lg">
                      {metric.value}
                    </div>
                    <div className="text-[11px] text-slate-400">
                      {metric.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2 md:col-span-5">
              <div className="rounded-xl border border-slate-800 bg-gradient-to-br from-slate-900/90 to-slate-900/40 p-4 shadow-xl backdrop-blur">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-400">
                    O QUE VOCÊ VAI VER:
                  </span>
                  <span className="rounded bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-300">
                    DEMO
                  </span>
                </div>
                <div className="space-y-2.5">
                  {chapter.highlights.map((h, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-2.5 rounded-lg border border-slate-800/60 bg-slate-950/60 p-2.5 text-xs text-slate-300"
                    >
                      <CheckCircle2
                        size={15}
                        className="mt-0.5 shrink-0 text-emerald-400"
                      />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Slide 2: The Problem */}
        {chapter.id === 2 && (
          <div className="grid gap-6 md:grid-cols-2 md:items-center">
            {/* Left: Traditional Pain Points */}
            <div className="rounded-xl border border-red-500/20 bg-slate-900/70 p-4 sm:p-5">
              <div className="mb-3 flex items-center gap-2 text-red-400">
                <FileSpreadsheet size={18} />
                <span className="text-xs font-bold tracking-wider uppercase">
                  Planejamento Antigo
                </span>
              </div>
              <h4 className="text-base font-bold text-slate-200">
                Planilhas manuais e estresse
              </h4>
              <ul className="mt-3 space-y-2 text-xs text-slate-300 sm:text-sm">
                <li className="flex items-center gap-2 text-slate-300">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-500/20 text-xs font-bold text-red-400">
                    ✕
                  </span>
                  Fórmulas difíceis e dados desatualizados
                </li>
                <li className="flex items-center gap-2 text-slate-300">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-500/20 text-xs font-bold text-red-400">
                    ✕
                  </span>
                  Nenhum feedback sobre o que cortar
                </li>
                <li className="flex items-center gap-2 text-slate-300">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-500/20 text-xs font-bold text-red-400">
                    ✕
                  </span>
                  85% das pessoas abandonam no primeiro mês
                </li>
              </ul>
            </div>

            {/* Right: FinAI Solution */}
            <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-4 shadow-lg sm:p-5">
              <div className="mb-3 flex items-center gap-2 text-emerald-400">
                <Sparkles size={18} />
                <span className="text-xs font-bold tracking-wider uppercase">
                  Com o FinAI
                </span>
              </div>
              <h4 className="text-base font-bold text-emerald-300">
                Respostas claras e plano automático
              </h4>
              <ul className="mt-3 space-y-2 text-xs text-slate-200 sm:text-sm">
                <li className="flex items-center gap-2">
                  <CheckCircle2
                    size={16}
                    className="shrink-0 text-emerald-400"
                  />
                  Passo a passo guiado em 5 perguntas rápidas
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2
                    size={16}
                    className="shrink-0 text-emerald-400"
                  />
                  Diagnóstico realista da sua margem financeira
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2
                    size={16}
                    className="shrink-0 text-emerald-400"
                  />
                  Sugestões práticas de corte sem sacrifício extremo
                </li>
              </ul>
            </div>
          </div>
        )}

        {/* Slide 3: Step-by-Step Flow */}
        {chapter.id === 3 && (
          <div className="space-y-4">
            <div className="text-center">
              <h3 className="text-xl font-bold text-slate-100 sm:text-2xl">
                Jornada Guiada em 5 Etapas
              </h3>
              <p className="text-xs text-slate-400 sm:text-sm">
                Sem cadastros longos. Você digita os valores e o cálculo é feito
                em tempo real.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2 sm:grid-cols-5 sm:gap-3">
              {[
                {
                  icon: Wallet,
                  title: '1. Renda',
                  desc: 'Salário líquido mensal',
                  val: 'R$ 5.500,00',
                },
                {
                  icon: Coins,
                  title: '2. Despesas',
                  desc: 'Aluguel, contas e lazer',
                  val: 'R$ 3.800,00',
                },
                {
                  icon: Target,
                  title: '3. Meta',
                  desc: 'O que deseja conquistar',
                  val: 'Reserva 20k',
                },
                {
                  icon: Clock,
                  title: '4. Prazo',
                  desc: 'Tempo estipulado',
                  val: '12 meses',
                },
                {
                  icon: Brain,
                  title: '5. Diagnóstico',
                  desc: 'Análise por IA',
                  val: 'Viável ★',
                },
              ].map((step, idx) => {
                const Icon = step.icon
                return (
                  <div
                    key={idx}
                    className="flex flex-col justify-between rounded-lg border border-slate-800 bg-slate-900/80 p-3 transition hover:border-emerald-500/40"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex h-7 w-7 items-center justify-center rounded-md bg-emerald-500/10 text-emerald-400">
                        <Icon size={16} />
                      </div>
                      <span className="text-[10px] font-semibold text-slate-500">
                        0{idx + 1}
                      </span>
                    </div>
                    <div className="my-2">
                      <div className="text-xs font-bold text-slate-200">
                        {step.title}
                      </div>
                      <div className="text-[11px] text-slate-400">
                        {step.desc}
                      </div>
                    </div>
                    <div className="rounded bg-slate-950/70 py-1 text-center text-xs font-semibold text-emerald-300">
                      {step.val}
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-900/60 px-4 py-2 text-xs text-slate-300">
              <span className="flex items-center gap-2">
                <ShieldCheck size={16} className="text-emerald-400" />
                Validação de campos e formatação monetária automática
              </span>
              <span className="font-semibold text-emerald-400">
                100% Intuitivo
              </span>
            </div>
          </div>
        )}

        {/* Slide 4: AI Engine (Gemini) */}
        {chapter.id === 4 && (
          <div className="grid gap-4 md:grid-cols-12 md:items-center">
            <div className="space-y-3 md:col-span-5">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-teal-500/30 bg-teal-500/10 px-2.5 py-0.5 text-xs font-medium text-teal-300">
                <Cpu size={14} /> Powered by Gemini 3.7
              </div>
              <h3 className="text-xl leading-snug font-bold sm:text-2xl">
                Diagnósticos profundos e acionáveis
              </h3>
              <p className="text-xs leading-relaxed text-slate-300 sm:text-sm">
                Ao contrário de calculadoras estáticas, a IA interpreta o
                contexto do seu saldo e gera recomendações personalizadas.
              </p>
              <div className="flex items-center gap-2 rounded-lg border border-emerald-500/20 bg-emerald-950/30 p-2 text-xs text-emerald-300">
                <span className="flex h-5 w-5 items-center justify-center rounded bg-emerald-500/20 font-bold">
                  ✓
                </span>
                Classificação de Viabilidade em 3 Níveis
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5 md:col-span-7">
              <div className="rounded-lg border border-slate-800 bg-slate-900/90 p-3">
                <div className="mb-1 flex items-center gap-2 text-xs font-bold text-emerald-400">
                  <TrendingUp size={14} /> Cortes Estratégicos
                </div>
                <p className="text-[11px] text-slate-400">
                  Reduções inteligentes em assinaturas, delivery e taxas
                  desnecessárias.
                </p>
              </div>

              <div className="rounded-lg border border-slate-800 bg-slate-900/90 p-3">
                <div className="mb-1 flex items-center gap-2 text-xs font-bold text-teal-400">
                  <Coins size={14} /> Renda Extra
                </div>
                <p className="text-[11px] text-slate-400">
                  Ideias práticas para acelerar o alcance da sua meta em menos
                  meses.
                </p>
              </div>

              <div className="rounded-lg border border-slate-800 bg-slate-900/90 p-3">
                <div className="mb-1 flex items-center gap-2 text-xs font-bold text-amber-400">
                  <PieChart size={14} /> Investimentos
                </div>
                <p className="text-[11px] text-slate-400">
                  Sugestões de liquidez diária (CDB, Tesouro Selic) adequadas ao
                  seu prazo.
                </p>
              </div>

              <div className="rounded-lg border border-slate-800 bg-slate-900/90 p-3">
                <div className="mb-1 flex items-center gap-2 text-xs font-bold text-indigo-400">
                  <Sparkles size={14} /> Motivação Realista
                </div>
                <p className="text-[11px] text-slate-400">
                  Mensagem personalizada para manter a disciplina sem ansiedade.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Slide 5: History & Privacy */}
        {chapter.id === 5 && (
          <div className="grid gap-4 md:grid-cols-2 md:items-center">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-slate-700 bg-slate-800/80 px-2.5 py-0.5 text-xs text-slate-300">
                <Lock size={12} className="text-emerald-400" /> Privacidade em
                1º Lugar
              </div>
              <h3 className="text-xl font-bold sm:text-2xl">
                Suas simulações salvas no seu próprio navegador
              </h3>
              <p className="text-xs leading-relaxed text-slate-300 sm:text-sm">
                Seus dados financeiros não são vendidos e ficam salvos no seu
                armazenamento local (LocalStorage). Você pode voltar, comparar e
                revisar simulações passadas.
              </p>
              <div className="space-y-1.5 text-xs text-slate-400">
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={14} className="text-emerald-400" /> Sem
                  necessidade de senha ou cadastro
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={14} className="text-emerald-400" /> Acesso
                  offline a diagnósticos anteriores
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-4 shadow-xl">
              <div className="mb-3 flex items-center justify-between border-b border-slate-800 pb-2">
                <span className="flex items-center gap-1.5 text-xs font-bold text-slate-300">
                  <History size={14} className="text-emerald-400" /> Histórico
                  Recente (Exemplo)
                </span>
                <span className="text-[10px] text-slate-500">LocalStorage</span>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between rounded-lg border border-slate-800/70 bg-slate-950/60 p-2.5 text-xs">
                  <div>
                    <div className="font-semibold text-slate-200">
                      Reserva de Emergência
                    </div>
                    <div className="text-[10px] text-slate-400">
                      R$ 15.000 em 10 meses
                    </div>
                  </div>
                  <span className="rounded bg-emerald-500/20 px-2 py-0.5 text-[11px] font-bold text-emerald-400">
                    Viável
                  </span>
                </div>
                <div className="flex items-center justify-between rounded-lg border border-slate-800/70 bg-slate-950/60 p-2.5 text-xs">
                  <div>
                    <div className="font-semibold text-slate-200">
                      Entrada Carro Novo
                    </div>
                    <div className="text-[10px] text-slate-400">
                      R$ 25.000 em 18 meses
                    </div>
                  </div>
                  <span className="rounded bg-amber-500/20 px-2 py-0.5 text-[11px] font-bold text-amber-400">
                    Ajuste
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Slide 6: Call To Action */}
        {chapter.id === 6 && (
          <div className="mx-auto max-w-xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-300">
              <Sparkles size={14} /> Pronto para planejar?
            </div>
            <h2 className="mt-3 text-2xl leading-tight font-bold sm:text-3xl">
              Transforme seus sonhos em metas possíveis hoje mesmo!
            </h2>
            <p className="mt-2 text-xs text-slate-300 sm:text-sm">
              Faça sua simulação gratuita agora no FinAI. Leva menos de 2
              minutos e você terá um diagnóstico completo gerado por IA.
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={handleStartSim}
                className="flex items-center gap-2 rounded-lg bg-emerald-500 px-6 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-emerald-500/25 transition hover:bg-emerald-400 active:scale-95"
              >
                <Play size={16} fill="currentColor" /> Fazer Simulação Agora
                <ArrowRight size={16} />
              </button>
            </div>

            <div className="mt-4 flex items-center justify-center gap-4 text-[11px] text-slate-400">
              <span className="flex items-center gap-1">
                <CheckCircle2 size={12} className="text-emerald-400" /> 100%
                Gratuito
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <CheckCircle2 size={12} className="text-emerald-400" /> Sem
                Cadastro
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <CheckCircle2 size={12} className="text-emerald-400" /> Resposta
                Imediata
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Slide Bottom Bar with Key Highlights / Mini Ticker */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/80 pt-3 text-[11px] text-slate-400">
        <div className="flex items-center gap-2">
          <Layers size={13} className="text-emerald-400" />
          <span>{chapter.subtitle}</span>
        </div>
        <div className="hidden items-center gap-3 sm:flex">
          <span className="text-slate-500">
            Capítulo {chapter.id} de {PRESENTATION_CHAPTERS.length}
          </span>
        </div>
      </div>
    </div>
  )
}
