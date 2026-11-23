import { clsx } from 'clsx'

interface CardProps {
  children: React.ReactNode
  className?: string
  variant?: 'section' | 'item'
  interactive?: boolean
  onClick?: () => void
}

export function Card({
  children,
  className,
  variant = 'section',
  interactive = false,
  onClick,
}: CardProps) {
  return (
    <div
      onClick={onClick}
      className={clsx(
        variant === 'section' && [
          'rounded-2xl border border-border/50 bg-card/90 backdrop-blur-md',
          'p-6 sm:p-8 md:p-12',
          'shadow-sm transition-colors',
        ],
        variant === 'item' && [
          'p-6 rounded-xl',
          'border border-border/60 bg-background/50',
          interactive && 'transition-all hover:border-border hover:shadow-md',
        ],
        className,
      )}
    >
      {children}
    </div>
  )
}

export default Card
