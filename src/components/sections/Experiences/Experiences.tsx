import Card from '#/components/ui/cards/Card'
import SectionHeader from '#/components/ui/SectionHeader'
import ExperienceTimeline from '#/components/sections/Experiences/ExperienceTimeline'
import type { ExperienceTimelineItem } from '#/components/sections/Experiences/ExperienceTimeline'
import { useLanguage } from '#/contexts/LanguageContext'

interface ExperienceItemConfig {
  id: 'mestresDaWeb' | 'muralis'
  company: string
  logoUrl?: string
  technologies: string[]
}

// Ordered from most recent to oldest
const EXPERIENCE_ITEMS: ExperienceItemConfig[] = [
  {
    id: 'mestresDaWeb',
    company: 'Mestres da Web',
    logoUrl: '/logos/mestresdaweb-logo.jpeg',
    technologies: [
      'Next.js (React)',
      'Tailwind CSS',
      'TanStack Query',
      'APIs REST',
    ],
  },
  {
    id: 'muralis',
    company: 'Muralis',
    logoUrl: '/logos/muralis-logo.jpeg',
    technologies: [
      'Spring Boot (Java)',
      'PostgreSQL',
      'React',
      'ArcGIS',
      'AWS',
      'Scrum',
    ],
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

      <ExperienceTimeline items={timelineItems} />
    </Card>
  )
}

export default Experiences
