import { SimulationForm } from '@/components/features/Simulation/Form'
import { SimulationHero } from '@/components/features/Simulation/Hero'

export function SimulationFormPage() {
  return (
    <main className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:py-14 lg:grid-cols-[1fr_440px] lg:items-center">
      <SimulationHero />
      <SimulationForm />
    </main>
  )
}
