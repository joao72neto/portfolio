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
  const isClickable = Boolean(onClick)

  return (
    <div
      onClick={onClick}
      role={isClickable ? 'button' : undefined}
      tabIndex={isClickable ? 0 : undefined}
      onKeyDown={
        isClickable
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                onClick?.()
              }
            }
          : undefined
      }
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
        isClickable &&
          'cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary',
        className,
      )}
    >
      {children}
    </div>
  )
}

export default Card
