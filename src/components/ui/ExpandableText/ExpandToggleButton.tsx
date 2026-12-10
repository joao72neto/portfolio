import { clsx } from 'clsx'
import { ChevronDown } from 'lucide-react'

interface ExpandToggleButtonProps {
  expanded: boolean
  onToggle: () => void
  moreLabel?: string
  lessLabel?: string
  className?: string
}

export function ExpandToggleButton({
  expanded,
  onToggle,
  moreLabel = 'See more',
  lessLabel = 'See less',
  className,
}: ExpandToggleButtonProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={expanded}
      className={clsx(
        'mt-3 inline-flex items-center gap-1.5',
        'px-2.5 py-1',
        'text-xs font-medium text-foreground',
        'rounded-md border border-border/60 bg-muted/40',
        'transition-colors hover:bg-accent hover:text-accent-foreground',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
        className,
      )}
    >
      <span>{expanded ? lessLabel : moreLabel}</span>
      <ChevronDown
        className={clsx(
          'h-3.5 w-3.5 text-muted-foreground transition-transform duration-200',
          expanded && 'rotate-180',
        )}
        aria-hidden="true"
      />
    </button>
  )
}
