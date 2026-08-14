import { CheckCircle2, ListChecks, Sparkles } from 'lucide-react'

export function SimulationHero() {
  return (
    <aside className="flex flex-col justify-center">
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
