import { clsx } from 'clsx'
import { Card } from '#/components/ui/Card'
import { LuAward } from 'react-icons/lu'
import { useIsDesktop } from '#/hooks/useIsDesktop'

export interface CertificateCardProps {
  title: string
  issuer: string
  date: string
  score?: string
  level?: string
  className?: string
  onClick?: () => void
}

export function CertificateCard({
  title,
  issuer,
  date,
  score,
  level,
  className,
  onClick,
}: CertificateCardProps) {
  const isDesktop = useIsDesktop()

  return (
    <Card interactive onClick={onClick} variant="item" className={className}>
      <div
        className={clsx(isDesktop ? 'flex items-start gap-3.5' : 'flow-root')}
      >
        <div
          className={clsx(
            'flex h-10 w-10 shrink-0 items-center justify-center',
            'rounded-xl bg-primary/10 text-primary',
            !isDesktop && 'float-left mr-3.5 mb-2',
          )}
        >
          <LuAward className="h-5 w-5" />
        </div>

        <div className={clsx(isDesktop && 'flex-1 min-w-0')}>
          <div
            className={clsx(
              'mb-1 flex flex-col sm:flex-row',
              'sm:items-center sm:justify-between gap-1',
            )}
          >
            <h4 className="text-base sm:text-lg font-bold text-foreground">
              {title}
            </h4>
            <span className="text-xs font-mono text-muted-foreground whitespace-nowrap">
              {date}
            </span>
          </div>

          <p
            className={clsx(
              'text-xs sm:text-sm text-muted-foreground',
              !isDesktop && 'clear-left pt-1',
            )}
          >
            {issuer}
          </p>

          {(score || level) && (
            <div className="mt-2.5 flex flex-wrap items-center gap-2">
              {score && (
                <span
                  className={clsx(
                    'px-2 py-0.5 rounded-md',
                    'text-xs font-mono font-medium',
                    'bg-primary/10 text-primary border border-primary/20',
                  )}
                >
                  Score: {score}
                </span>
              )}
              {level && (
                <span
                  className={clsx(
                    'px-2 py-0.5 rounded-md',
                    'text-xs font-semibold',
                    'bg-muted/60 text-muted-foreground border border-border/50',
                  )}
                >
                  {level}
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    </Card>
  )
}

export default CertificateCard
