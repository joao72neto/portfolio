export interface ExperienceModalContentProps {
  title: string
  description: string
}

export function ExperienceModalContent({
  title,
  description,
}: ExperienceModalContentProps) {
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
      <p className="text-sm sm:text-base text-muted-foreground leading-relaxed text-justify whitespace-pre-line">
        {description}
      </p>
    </div>
  )
}

export default ExperienceModalContent
