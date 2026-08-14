import { CalendarClock, Eye, Goal, PiggyBank, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { Button } from '@/components/shared/Button'
import { PageHero } from '@/components/shared/PageHero'
import type { SimulationRecord } from '@/data/simulation'
import { useSimulationStorage } from '@/hooks/useSimulationStorage'
import { calcMonthlySavings } from '@/utils/simulation'

function formatDate(value?: string) {
  if (!value) {
    return 'Data não registrada'
  }

  const date = new Date(value)

  if (Number.isNaN(date.getTime())) {
    return 'Data inválida'
  }

  return new Intl.DateTimeFormat('pt-BR', {
    dateStyle: 'short',
    timeStyle: 'short',
  }).format(date)
}

function formatCurrency(value: number) {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
}

function HistoryCard({
  simulation,
  onDelete,
}: {
  simulation: SimulationRecord
  onDelete: (id: string) => void
}) {
  const navigate = useNavigate()
  const monthlySavings = calcMonthlySavings(simulation)

  return (
    <article className="bg-card border-border rounded-lg border p-5 shadow-[0_10px_24px_rgba(15,23,42,0.08)]">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <div className="mb-2 flex items-center gap-2">
            <Goal size={18} className="text-primary shrink-0" />
            <h2 className="truncate text-lg font-semibold">
              {simulation.goalName}
            </h2>
          </div>
          <p className="text-muted-foreground flex items-center gap-2 text-sm">
            <CalendarClock size={16} className="shrink-0" />
            {formatDate(simulation.createdAt)}
          </p>
        </div>

        <div className="flex gap-2">
          <Button
            variant="secondary"
            icon={Eye}
            onClick={() => void navigate(`/resultado/${simulation.id}`)}
          >
            Ver detalhes
          </Button>
          <Button
            aria-label={`Excluir simulação ${simulation.goalName}`}
            variant="ghost"
            icon={Trash2}
            onClick={() => onDelete(simulation.id)}
          />
        </div>
      </div>

      <dl className="mt-5 grid gap-3 sm:grid-cols-3">
        <div className="bg-background rounded-lg p-4">
          <dt className="text-muted-foreground text-xs font-semibold tracking-widest uppercase">
            Meta
          </dt>
          <dd className="mt-1 text-base font-semibold">
            {formatCurrency(
              Number(simulation.goalAmount.replace(/\\D/g, '')) / 100,
            )}
          </dd>
        </div>
        <div className="bg-background rounded-lg p-4">
          <dt className="text-muted-foreground text-xs font-semibold tracking-widest uppercase">
            Prazo
          </dt>
          <dd className="mt-1 text-base font-semibold">
            {simulation.goalDeadline} meses
          </dd>
        </div>
        <div className="bg-background rounded-lg p-4">
          <dt className="text-muted-foreground flex items-center gap-1 text-xs font-semibold tracking-widest uppercase">
            <PiggyBank size={14} />
            Saldo mensal
          </dt>
          <dd
            className={[
              'mt-1 text-base font-semibold',
              monthlySavings >= 0 ? 'text-primary' : 'text-red-500',
            ].join(' ')}
          >
            {formatCurrency(monthlySavings)}
          </dd>
        </div>
      </dl>
    </article>
  )
}

export function HistoryPage() {
  const { deleteSimulation, listSimulations } = useSimulationStorage()
  const [simulations, setSimulations] = useState(() => listSimulations())

  const handleDelete = (id: string) => {
    const shouldDelete = window.confirm(
      'Deseja excluir esta simulação do histórico?',
    )

    if (!shouldDelete) {
      return
    }

    deleteSimulation(id)
    setSimulations(listSimulations())
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
      <PageHero
        title="Histórico de simulações"
        subtitle="Revise simulações anteriores, retome os detalhes e mantenha seu planejamento organizado."
      />

      {simulations.length === 0 ? (
        <section className="bg-card border-border rounded-lg border p-8 text-center shadow-[0_10px_24px_rgba(15,23,42,0.08)]">
          <h2 className="text-xl font-semibold">Nenhuma simulação salva</h2>
          <p className="text-muted-foreground mx-auto mt-2 max-w-md text-sm">
            Preencha o formulário principal para gerar sua primeira simulação
            financeira com insights personalizados.
          </p>
        </section>
      ) : (
        <section className="grid gap-4">
          {simulations.map((simulation) => (
            <HistoryCard
              key={simulation.id}
              simulation={simulation}
              onDelete={handleDelete}
            />
          ))}
        </section>
      )}
    </main>
  )
}
