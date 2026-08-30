import { CheckCircle2, ListChecks, Play, Sparkles } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export function SimulationHero() {
  const navigate = useNavigate()

  return (
    <aside className="flex flex-col justify-center">
      {/* Video Presentation Teaser Banner */}
      <div
        onClick={() => void navigate('/apresentacao')}
        className="group border-border bg-card/90 mb-6 flex cursor-pointer items-center justify-between gap-3 rounded-xl border p-3 shadow-xs transition-all hover:border-emerald-500/50 hover:shadow-md"
      >
        <div className="flex items-center gap-3">
          <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-emerald-500/40">
            <img
              src="/presenter.jpg"
              alt="Apresentador"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 transition group-hover:opacity-100">
              <Play size={14} fill="white" className="text-white" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-bold">Vídeo de Apresentação</span>
              <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 text-[9px] font-bold text-emerald-600 dark:text-emerald-400">
                Assistir
              </span>
            </div>
            <p className="text-muted-foreground text-[11px]">
              Apresentado por Romulo • Veja como funciona em 2 min
            </p>
          </div>
        </div>

        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600 transition group-hover:bg-emerald-500 group-hover:text-white dark:text-emerald-400">
          <Play size={14} fill="currentColor" />
        </div>
      </div>

      <p className="text-primary mb-3 text-xs font-bold tracking-widest uppercase">
        Planejamento financeiro
      </p>
      <h1 className="text-foreground max-w-md text-3xl leading-tight font-bold sm:text-4xl">
        Organize uma meta e veja se ela cabe no seu mês.
      </h1>
      <p className="text-muted-foreground mt-4 max-w-md text-sm leading-relaxed">
        Preencha os dados com calma. No final, o app calcula seu saldo e pede
        uma análise para a IA com sugestões simples de entender.
      </p>

      <div className="mt-8 grid max-w-md gap-3">
        <div className="border-border bg-card flex items-start gap-3 rounded-lg border p-4">
          <ListChecks size={20} className="text-primary mt-0.5 shrink-0" />
          <div>
            <strong className="text-sm">Passo a passo</strong>
            <p className="text-muted-foreground text-sm">
              Uma pergunta por vez para não ficar confuso.
            </p>
          </div>
        </div>
        <div className="border-border bg-card flex items-start gap-3 rounded-lg border p-4">
          <Sparkles size={20} className="text-primary mt-0.5 shrink-0" />
          <div>
            <strong className="text-sm">Diagnóstico com IA</strong>
            <p className="text-muted-foreground text-sm">
              O retorno usa os valores preenchidos na sua simulação.
            </p>
          </div>
        </div>
        <div className="border-border bg-card flex items-start gap-3 rounded-lg border p-4">
          <CheckCircle2 size={20} className="text-primary mt-0.5 shrink-0" />
          <div>
            <strong className="text-sm">Histórico salvo</strong>
            <p className="text-muted-foreground text-sm">
              Dá para voltar nas simulações depois pelo navegador.
            </p>
          </div>
        </div>
      </div>
    </aside>
  )
}
