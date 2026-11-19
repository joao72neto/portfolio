import { clsx } from 'clsx'

export interface SectionSubtitleProps {
  children: React.ReactNode
  size?: 'sm' | 'md' | 'lg'
  icon?: React.ReactNode
  className?: string
}

export function SectionSubtitle({
  children,
  size = 'lg',
  icon,
  className,
}: SectionSubtitleProps) {
  const sizeClasses = {
    sm: 'text-base sm:text-lg',
    md: 'text-lg sm:text-xl',
    lg: 'text-xl sm:text-2xl',
  }

  return (
    <h3
      className={clsx(
        'flex items-center gap-2',
        'font-bold tracking-tight text-foreground',
        sizeClasses[size],
        className,
      )}
    >
      {icon && <span className="text-primary">{icon}</span>}
      <span>{children}</span>
    </h3>
  )
}

export default SectionSubtitle
