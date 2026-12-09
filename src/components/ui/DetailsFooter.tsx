import type { ReactNode } from 'react'
import { clsx } from 'clsx'

export interface DetailsFooterAction {
  key: string
  href: string
  label: string
  icon: ReactNode
  primary?: boolean
}

export interface DetailsFooterProps {
  actions: DetailsFooterAction[]
  className?: string
}

export function DetailsFooter({ actions, className }: DetailsFooterProps) {
  if (actions.length === 0) return null

  return (
    <footer
      className={clsx(
        'flex flex-wrap items-center gap-3',
        'border-t border-border/50 pt-5 sm:pt-6',
        className,
      )}
    >
      {actions.map((action) => (
        <a
          key={action.key}
          href={action.href}
          target="_blank"
          rel="noopener noreferrer"
          className={clsx(
            'inline-flex items-center gap-2',
            'px-4 py-2 rounded-lg',
            'text-sm font-medium transition-colors',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
            action.primary
              ? 'bg-primary text-primary-foreground hover:bg-primary/90'
              : 'border border-border/60 bg-background/60 text-foreground hover:bg-accent hover:text-accent-foreground',
          )}
        >
          {action.icon}
          <span>{action.label}</span>
        </a>
      ))}
    </footer>
  )
}

export default DetailsFooter
