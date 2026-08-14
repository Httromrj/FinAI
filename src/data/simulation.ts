import {
  CalendarClock,
  CreditCard,
  Goal,
  Landmark,
  PiggyBank,
  Wallet,
} from 'lucide-react'

import type { InsightData } from '@/services/aiService'

import type { FormStepProps } from '../components/features/Simulation/FormStep'

export const simulationFormSteps = [
  {
    id: 'income',
    icon: PiggyBank,
    title: 'Renda do mês',
    question: 'Quanto você recebe por mês, somando todas as fontes de renda?',
    inputProps: {
      placeholder: 'ex: 5.000,00',
      prefix: 'R$',
      maxLength: 12,
    },
  },
  {
    id: 'expenses',
    icon: CreditCard,
    title: 'Gastos fixos',
    question: 'Quanto costuma sair por mês com aluguel, contas e mercado?',
    inputProps: {
      placeholder: 'ex: 2.000,00',
      prefix: 'R$',
      maxLength: 12,
    },
  },
  {
    id: 'debts',
    icon: Landmark,
    title: 'Dívidas e parcelas',
    question: 'Quanto do seu dinheiro já está comprometido com parcelas?',
    inputProps: {
      placeholder: 'ex: 500,00',
      prefix: 'R$',
      maxLength: 12,
    },
  },
  {
    id: 'goalName',
    icon: Goal,
    title: 'Sua meta',
    question: 'Qual objetivo você quer planejar primeiro?',
    inputProps: {
      placeholder: 'ex: Notebook novo',
      maxLength: 50,
    },
  },
  {
    id: 'goalAmount',
    icon: Wallet,
    title: 'Valor da meta',
    question: 'Quanto você precisa juntar para realizar essa meta?',
    inputProps: {
      placeholder: 'ex: 4.500,00',
      prefix: 'R$',
      maxLength: 12,
    },
  },
  {
    id: 'goalDeadline',
    icon: CalendarClock,
    title: 'Prazo',
    question: 'Em quantos meses você gostaria de chegar nesse valor?',
    inputProps: {
      type: 'number',
      placeholder: 'ex: 12',
      suffix: 'meses',
      min: 1,
      max: 120,
    },
    submitButtonProps: {
      label: 'Ver meu plano',
    },
  },
] satisfies FormStepProps[]

export type SimulationFormData = Record<
  (typeof simulationFormSteps)[number]['id'],
  string
>

export type SimulationRecord = SimulationFormData & {
  id: string
  createdAt?: string
  insight?: InsightData
}
