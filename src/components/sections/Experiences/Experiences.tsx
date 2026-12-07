import Card from '#/components/ui/Card'
import SectionHeader from '#/components/ui/SectionHeader'
import ExperienceTimeline from '#/components/sections/Experiences/ExperienceTimeline'
import type { ExperienceTimelineItem } from '#/components/sections/Experiences/ExperienceTimeline'
import { useLanguage } from '#/contexts/LanguageContext'

interface ExperienceItemConfig {
  id: 'senior' | 'fullstack' | 'frontend'
  company: string
  logoUrl?: string
}

// Ordered from most recent to oldest
const EXPERIENCE_ITEMS: ExperienceItemConfig[] = [
  {
    id: 'senior',
    company: 'Tech Solutions Inc.',
  },
  {
    id: 'fullstack',
    company: 'Digital Innovation Lab',
  },
  {
    id: 'frontend',
    company: 'Startup Studio',
  },
]

export function Experiences() {
  const { t } = useLanguage()

  const timelineItems: ExperienceTimelineItem[] = EXPERIENCE_ITEMS.map(
    (item) => ({
      id: item.id,
      role: t(`experience.items.${item.id}.role`),
      company: item.company,
      period: t(`experience.items.${item.id}.period`),
      description: t(`experience.items.${item.id}.description`),
      logoUrl: item.logoUrl,
    }),
  )

  return (
    <Card>
      <SectionHeader
        number="03"
        title={t('experience.title')}
        description={t('experience.description')}
      />

      <ExperienceTimeline items={timelineItems} />
    </Card>
  )
}

export default Experiences
