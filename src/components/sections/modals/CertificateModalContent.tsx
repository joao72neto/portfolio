import { clsx } from 'clsx'

export interface CertificateModalContentProps {
  title: string
  issuer: string
  date: string
  score?: string
  level?: string
  description: string
}

export function CertificateModalContent({
  title,
  issuer,
  date,
  score,
  level,
  description,
}: CertificateModalContentProps) {
  return (
    <div className="flex flex-col text-left">
      {/* Header */}
      <div className="flex flex-col gap-1.5 pr-8">
        <h3 className="text-xl sm:text-2xl font-bold text-foreground">
          {title}
        </h3>
        <p className="text-sm sm:text-base text-muted-foreground">
          {issuer} • {date}
        </p>
        {(score || level) && (
          <div className="mt-1 flex flex-wrap items-center gap-2">
            {score && (
              <span
                className={clsx(
                  'px-2.5 py-0.5 rounded-md',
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
                  'px-2.5 py-0.5 rounded-md',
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

      {/* Divider */}
      <div className="my-5 border-b border-border/40" />

      {/* Description */}
      <div className="flex flex-col gap-2">
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed text-justify">
          {description}
        </p>
      </div>
    </div>
  )
}

export default CertificateModalContent
