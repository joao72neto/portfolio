import { ExpandableText } from '#/components/ui/ExpandableText/ExpandableText'
import { useLanguage } from '#/contexts/LanguageContext'

export interface ExperienceModalContentProps {
  title: string
  description: string
}

export function ExperienceModalContent({
  title,
  description,
}: ExperienceModalContentProps) {
  const { t } = useLanguage()

  return (
    <div className="flex flex-col text-left">
      {/* Header */}
      <div className="flex flex-col gap-1.5 pr-8">
        <h3 className="text-xl sm:text-2xl font-bold text-foreground">
          {title}
        </h3>
      </div>

      {/* Divider */}
      <div className="my-5 border-b border-border/40" />

      {/* Description */}
      <ExpandableText
        lines={5}
        lessLabel={t('aria.seeLess')}
        moreLabel={t('aria.seeMore')}
      >
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed text-justify whitespace-pre-line">
          {description}
        </p>
      </ExpandableText>
    </div>
  )
}

export default ExperienceModalContent
