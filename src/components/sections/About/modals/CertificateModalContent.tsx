import { clsx } from 'clsx'
import { ExpandableText } from '#/components/ui/ExpandableText/ExpandableText'
import { useLanguage } from '#/contexts/LanguageContext'

export interface CertificateModalContentProps {
  title: string
  issuer: string
  date: string
  score?: string
  level?: string
  description: string
  imageUrl?: string
  imageAlt?: string
  imageCaption?: string
}

export function CertificateModalContent({
  title,
  issuer,
  date,
  score,
  level,
  description,
  imageUrl,
  imageAlt,
  imageCaption,
}: CertificateModalContentProps) {
  const { t } = useLanguage()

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
        <ExpandableText
          lines={4}
          lessLabel={t('aria.seeLess')}
          moreLabel={t('aria.seeMore')}
        >
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed text-justify">
            {description}
          </p>
        </ExpandableText>
      </div>

      {/* Certificate Image */}
      {imageUrl && (
        <div className="mt-4 flex flex-col gap-2">
          <div className="overflow-hidden rounded-xl border border-border/60 bg-muted/20">
            <a
              href={imageUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block cursor-zoom-in"
              title={imageCaption ?? imageAlt ?? title}
            >
              <img
                src={imageUrl}
                alt={imageAlt ?? title}
                className="w-full h-auto object-contain rounded-lg hover:scale-[1.01] transition-transform duration-200"
                loading="lazy"
              />
            </a>
          </div>
          {imageCaption && (
            <span className="text-xs text-muted-foreground/70 italic text-center">
              {imageCaption}
            </span>
          )}
        </div>
      )}
    </div>
  )
}

export default CertificateModalContent
