import { ArrowLeft, ArrowRight, type LucideIcon } from 'lucide-react'
import { type SyntheticEvent, useState, useEffect } from 'react'

import { Button } from '@/components/shared/Button'
import { Input, type InputProps } from '@/components/shared/Input'
import { formatCurrencyMask } from '@/utils/currency'

export interface FormStepProps {
  id: string
  icon: LucideIcon
  title: string
  question: string
  inputProps: InputProps
  submitButtonProps?: {
    label: string
    emojiIcon?: string
  }
}

interface ActionsButtonsProps {
  onBack: () => void
  onNext: (value: string) => void
  hideBackButton?: boolean
}

export function FormStep({
  icon: Icon,
  title,
  question,
  inputProps,
  submitButtonProps,
  hideBackButton,
  onBack,
  onNext,
}: FormStepProps & ActionsButtonsProps) {
  const [inputValue, setInputValue] = useState('')

  // Garante que o input comece limpo caso mude de passo
  useEffect(() => {
    setInputValue('')
  }, [title])

  const handleSubmit = (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (!inputValue) {
      return
    }

    onNext(inputValue)
  }

  // Remove autoFocus das props caso venha do arquivo de dados para não rolar a tela
  const { autoFocus, ...restInputProps } = inputProps

  return (
    <div className="bg-card border-border rounded-lg border p-6 shadow-[0_12px_30px_rgba(15,23,42,0.08)] sm:p-8">
      <div className="bg-muted-primary border-border mb-4 flex h-14 w-14 items-center justify-center rounded-lg border">
        <Icon size={30} className="text-primary" />
      </div>
      <h2 className="text-primary mb-1 text-xs font-semibold tracking-widest uppercase">
        {title}
      </h2>
      <h3 className="text-foreground mb-6 text-xl leading-snug font-semibold sm:text-2xl">
        {question}
      </h3>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Input
          {...restInputProps}
          autoFocus={false}
          value={inputValue}
          onChange={(e) =>
            setInputValue(
              inputProps.prefix === 'R$'
                ? formatCurrencyMask(e.target.value)
                : e.target.value,
            )
          }
        />
        <div className="flex flex-col gap-3 sm:flex-row sm:gap-6">
          {!hideBackButton && (
            <Button
              type="button"
              onClick={onBack}
              variant="ghost"
              icon={ArrowLeft}
              className="order-2 flex-1 justify-center py-3 sm:order-1"
            >
              Voltar
            </Button>
          )}
          <Button
            type="submit"
            variant="primary"
            icon={!submitButtonProps ? ArrowRight : undefined}
            disabled={!inputValue}
            className="order-1 flex-1 sm:order-2"
          >
            {submitButtonProps?.label ?? 'Próximo'}
            {submitButtonProps?.emojiIcon}
          </Button>
        </div>
      </form>
    </div>
  )
}