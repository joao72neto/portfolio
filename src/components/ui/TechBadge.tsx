import { clsx } from 'clsx'

export interface TechBadgeProps {
  children: React.ReactNode
  icon?: React.ReactNode
  className?: string
}

export function TechBadge({ children, icon, className }: TechBadgeProps) {
  return (
    <div
      className={clsx(
        'inline-flex items-center gap-2',
        'px-3.5 py-1.5 rounded-xl shrink-0',
        'border border-border/60 bg-secondary/70 backdrop-blur-xs',
        'text-xs sm:text-sm font-medium text-foreground/90',
        'transition-all duration-200 select-none',
        'hover:border-primary/40 hover:bg-secondary hover:scale-105 hover:shadow-xs',
        className,
      )}
    >
      {icon && <span className="text-base shrink-0">{icon}</span>}
      <span>{children}</span>
    </div>
  )
}

export default TechBadge
