import { clsx } from 'clsx'

interface SectionHeaderProps {
  number: string
  title: string
  description?: string
  className?: string
}

export function SectionHeader({
  number,
  title,
  description,
  className,
}: SectionHeaderProps) {
  return (
    <div className={clsx(description ? 'mb-8' : 'mb-6', className)}>
      <div className="flex items-center gap-3">
        <span
          className={clsx(
            'flex h-8 w-8 items-center justify-center',
            'rounded-lg bg-primary/10',
            'text-sm font-bold text-primary',
          )}
        >
          {number}
        </span>
        <h2
          className={clsx(
            'text-2xl sm:text-3xl',
            'font-bold tracking-tight text-card-foreground',
          )}
        >
          {title}
        </h2>
      </div>
      {description && (
        <p className="mt-3 text-muted-foreground">{description}</p>
      )}
    </div>
  )
}

export default SectionHeader
