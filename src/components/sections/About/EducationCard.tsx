import { useEffect, useState } from 'react'
import { clsx } from 'clsx'
import { Card } from '#/components/ui/Card'
import { LuGraduationCap } from 'react-icons/lu'
import { useIsDesktop } from '#/hooks/useIsDesktop'

export interface EducationCardProps {
  institution: string
  degree: string
  period: string
  status?: string
  logoUrl?: string
  className?: string
  onClick?: () => void
}

export function EducationCard({
  institution,
  degree,
  period,
  status,
  logoUrl,
  className,
  onClick,
}: EducationCardProps) {
  const [hasLogoError, setHasLogoError] = useState(false)

  useEffect(() => {
    setHasLogoError(false)
  }, [logoUrl])

  const showLogoImage = Boolean(logoUrl) && !hasLogoError
  const isDesktop = useIsDesktop()

  return (
    <Card interactive onClick={onClick} variant="item" className={className}>
      <div
        className={clsx(isDesktop ? 'flex items-start gap-3.5' : 'flow-root')}
      >
        <div
          className={clsx(
            'flex h-10 w-10 shrink-0 items-center justify-center',
            'overflow-hidden rounded-xl',
            'bg-primary/10 text-primary',
            !isDesktop && 'float-left mr-3.5 mb-2',
          )}
        >
          {showLogoImage ? (
            <img
              src={logoUrl}
              alt={`${institution} logo`}
              onError={() => setHasLogoError(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <LuGraduationCap className="h-5 w-5" aria-hidden="true" />
          )}
        </div>

        <div className={clsx(isDesktop && 'flex-1 min-w-0')}>
          <div
            className={clsx(
              'mb-1 flex flex-col sm:flex-row',
              'sm:items-center sm:justify-between gap-1',
            )}
          >
            <h4 className="text-base sm:text-lg font-bold text-foreground truncate">
              {institution}
            </h4>
            <span className="text-xs font-mono text-muted-foreground whitespace-nowrap">
              {period}
            </span>
          </div>

          <p
            className={clsx(
              'text-sm font-medium text-muted-foreground',
              !isDesktop && 'clear-left pt-1',
            )}
          >
            {degree}
          </p>

          {status && (
            <span
              className={clsx(
                'mt-2.5 inline-block',
                'px-2 py-0.5 rounded-md',
                'text-[11px] font-medium text-muted-foreground',
                'bg-muted/50 border border-border/40',
              )}
            >
              {status}
            </span>
          )}
        </div>
      </div>
    </Card>
  )
}

export default EducationCard
