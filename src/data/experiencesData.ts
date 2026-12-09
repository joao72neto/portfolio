import type { TranslationKey } from '#/contexts/LanguageContext'

export type ExperienceId = 'mestresDaWeb' | 'muralis'

export interface ExperienceProjectConfig {
  id: string
  titleKey: TranslationKey
  descriptionKey: TranslationKey
}

export interface ExperienceConfig {
  id: ExperienceId
  company: string
  logoUrl?: string
  websiteUrl?: string
  technologies: string[]
  projects: ExperienceProjectConfig[]
}

// Ordered from most recent to oldest
export const EXPERIENCE_ITEMS: ExperienceConfig[] = [
  {
    id: 'mestresDaWeb',
    company: 'Mestres da Web',
    logoUrl: '/logos/mestresdaweb-logo.jpeg',
    websiteUrl: 'https://www.mestresdaweb.com.br/',
    technologies: [
      'Next.js (React)',
      'Tailwind CSS',
      'TanStack Query',
      'APIs REST',
      'React Hook Form',
      'Styled Components',
    ],
    projects: [
      {
        id: 'project1',
        titleKey: 'experience.items.mestresDaWeb.projects.project1.title',
        descriptionKey:
          'experience.items.mestresDaWeb.projects.project1.description',
      },
      {
        id: 'project2',
        titleKey: 'experience.items.mestresDaWeb.projects.project2.title',
        descriptionKey:
          'experience.items.mestresDaWeb.projects.project2.description',
      },
      {
        id: 'project3',
        titleKey: 'experience.items.mestresDaWeb.projects.project3.title',
        descriptionKey:
          'experience.items.mestresDaWeb.projects.project3.description',
      },
      {
        id: 'project4',
        titleKey: 'experience.items.mestresDaWeb.projects.project4.title',
        descriptionKey:
          'experience.items.mestresDaWeb.projects.project4.description',
      },
      {
        id: 'project5',
        titleKey: 'experience.items.mestresDaWeb.projects.project5.title',
        descriptionKey:
          'experience.items.mestresDaWeb.projects.project5.description',
      },
    ],
  },
  {
    id: 'muralis',
    company: 'Muralis',
    logoUrl: '/logos/muralis-logo.jpeg',
    websiteUrl: 'https://www.muralis.com.br/',
    technologies: [
      'Spring Boot (Java)',
      'PostgreSQL',
      'React',
      'ArcGIS',
      'AWS',
      'Scrum',
    ],
    projects: [
      {
        id: 'project1',
        titleKey: 'experience.items.muralis.projects.project1.title',
        descriptionKey:
          'experience.items.muralis.projects.project1.description',
      },
    ],
  },
]

export function getExperienceById(id: string): ExperienceConfig | undefined {
  return EXPERIENCE_ITEMS.find((item) => item.id === id)
}
