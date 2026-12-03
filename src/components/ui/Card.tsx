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
          'rounded-2xl border border-border/50 bg-card',
          'p-6 sm:p-8 md:p-12',
          'shadow-sm transition-colors',
        ],
        variant === 'item' && [
          'p-6 rounded-xl',
          'border border-border/50 dark:border-white/[0.08]',
          'bg-linear-to-br from-white/50 to-white/15',
          'dark:from-white/[0.03] dark:to-white/[0.01]',
          'shadow-[inset_0_1px_0_0_rgba(255,255,255,0.4),0_1px_8px_-4px_rgba(0,0,0,0.05)]',
          'dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06),0_2px_10px_-4px_rgba(0,0,0,0.25)]',
          interactive && [
            'transition-[border-color,box-shadow] duration-200',
            'hover:border-border hover:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.55),0_4px_14px_-6px_rgba(0,0,0,0.1)]',
            'dark:hover:border-white/15 dark:hover:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.09),0_4px_14px_-6px_rgba(0,0,0,0.35)]',
          ],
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
