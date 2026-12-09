import { useNavigate } from '@tanstack/react-router'
import Card from '#/components/ui/Card'
import SectionHeader from '#/components/ui/SectionHeader'
import ExperienceTimeline from '#/components/sections/Experiences/ExperienceTimeline'
import type { ExperienceTimelineItem } from '#/components/sections/Experiences/ExperienceTimeline'
import { useLanguage } from '#/contexts/LanguageContext'
import { EXPERIENCE_ITEMS } from '#/data/experiencesData'

export function Experiences() {
  const { t } = useLanguage()
  const navigate = useNavigate()

  const handleExperienceClick = (id: string) => {
    void navigate({ to: '/experiences/$id', params: { id } })
  }

  const timelineItems: ExperienceTimelineItem[] = EXPERIENCE_ITEMS.map(
    (item) => ({
      id: item.id,
      role: t(`experience.items.${item.id}.role`),
      company: item.company,
      period: t(`experience.items.${item.id}.period`),
      description: t(`experience.items.${item.id}.description`),
      logoUrl: item.logoUrl,
      technologies: item.technologies,
    }),
  )

  return (
    <Card>
      <SectionHeader
        number="03"
        title={t('experience.title')}
        description={t('experience.description')}
      />

      <ExperienceTimeline
        items={timelineItems}
        onItemClick={handleExperienceClick}
      />
    </Card>
  )
}

export default Experiences
