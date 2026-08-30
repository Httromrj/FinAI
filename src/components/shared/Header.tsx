import {
  Calculator,
  Clock,
  Moon,
  PlayCircle,
  PlusCircle,
  Sun,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'

import { useTheme } from '@/hooks/useTheme'

import { Button } from './Button'
import { Divider } from './Divider'

export function Header() {
  const navigate = useNavigate()
  const { theme, toggleTheme } = useTheme()

  return (
    <header className="border-border bg-card/80 border-b px-4 py-3 backdrop-blur sm:px-6">
      <nav className="mx-auto flex max-w-6xl items-center justify-between">
        <div
          className="flex cursor-pointer items-center gap-2"
          onClick={() => void navigate('/')}
        >
          <div className="border-primary bg-muted-primary flex h-10 w-10 items-center justify-center rounded-lg border">
            <Calculator size={21} className="text-primary" />
          </div>
          <div className="leading-tight">
            <span className="block text-base font-bold">Meu Plano</span>
            <span className="text-muted-foreground hidden text-xs sm:block">
              finanças sem complicar
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            icon={PlayCircle}
            onClick={() => void navigate('/apresentacao')}
          >
            <span className="hidden sm:inline">Vídeo de Apresentação</span>
          </Button>
          <Button
            variant="secondary"
            icon={PlusCircle}
            onClick={() => void navigate('/')}
          >
            <span className="hidden sm:inline">Nova simulação</span>
          </Button>
          <Button
            variant="ghost"
            icon={Clock}
            onClick={() => void navigate('/historico')}
          >
            <span className="hidden sm:inline">Histórico</span>
          </Button>
          <Divider orientation="vertical" />
          <Button
            aria-label={`Mudar para tema ${theme === 'light' ? 'escuro' : 'claro'}`}
            variant="ghost"
            icon={theme === 'light' ? Moon : Sun}
            onClick={toggleTheme}
          />
        </div>
      </nav>
    </header>
  )
}
