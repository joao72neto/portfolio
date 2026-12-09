import { ChevronLeft } from 'lucide-react'
import { clsx } from 'clsx'

export interface BackButtonProps {
  onClick: () => void
  ariaLabel: string
  className?: string
}

export function BackButton({ onClick, ariaLabel, className }: BackButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      className={clsx(
        'flex h-9 w-9 shrink-0 items-center justify-center',
        'rounded-lg border border-border/60 bg-background/60',
        'text-muted-foreground transition-colors',
        'hover:bg-accent hover:text-foreground',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
        className,
      )}
    >
      <ChevronLeft className="h-5 w-5" />
    </button>
  )
}

export default BackButton
