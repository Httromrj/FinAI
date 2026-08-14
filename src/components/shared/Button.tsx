import type { LucideIcon } from 'lucide-react'
import type { ButtonHTMLAttributes } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant: 'primary' | 'secondary' | 'ghost'
  icon?: LucideIcon
}

const baseClasses =
  'flex cursor-pointer items-center justify-center font-medium text-sm gap-2 px-4 py-3 transition-colors hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-70'

const variantClasses = {
  primary: 'bg-primary text-primary-foreground font-semibold rounded-lg',
  secondary: 'bg-secondary-button border border-border rounded-lg',
  ghost: 'rounded-lg text-foreground hover:bg-secondary-button',
}

export function Button({
  variant,
  icon: Icon,
  children,
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      className={[baseClasses, variantClasses[variant], className].join(' ')}
    >
      {Icon && <Icon size={20} />}
      {children}
    </button>
  )
}
