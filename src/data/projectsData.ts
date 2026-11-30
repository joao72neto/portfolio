import type { CarouselItem } from '#/components/ui/Carousel/Carousel'
import type { TranslationKey } from '#/contexts/LanguageContext'

export interface ProjectConfig {
  id: string
  titleKey: TranslationKey
  descriptionKey: TranslationKey
  tagKey: TranslationKey
  technologies: string[]
  images: CarouselItem[]
}

export const featuredProject: ProjectConfig = {
  id: 'flowmodoro',
  titleKey: 'projects.featured.title',
  descriptionKey: 'projects.featured.description',
  tagKey: 'projects.featured.tag',
  technologies: ['React', 'TypeScript', 'PWA', 'Tailwind CSS'],
  images: [
    {
      id: 'flowmodoro-1',
      title: 'Flowmodoro - Focus Timer',
      description: 'Pomodoro timer with adaptive intervals',
      image: '/projects/flowmodoro-1.png',
      alt: 'Flowmodoro Focus Timer interface',
    },
    {
      id: 'flowmodoro-2',
      title: 'Flowmodoro - Analytics',
      description: 'Productivity metrics and study streaks',
      image: '/projects/flowmodoro-2.png',
      alt: 'Flowmodoro study analytics view',
    },
    {
      id: 'flowmodoro-3',
      title: 'Flowmodoro - Offline Storage',
      description: 'Local on-device persistence with IndexedDB',
      image: '/projects/flowmodoro-3.png',
      alt: 'Flowmodoro offline storage dashboard',
    },
  ],
}

export const standardProjects: ProjectConfig[] = [
  {
    id: 'jobtrack',
    titleKey: 'projects.items.jobtrack.title',
    descriptionKey: 'projects.items.jobtrack.description',
    tagKey: 'projects.items.jobtrack.tag',
    technologies: ['React', 'TypeScript', 'Dexie.js', 'Tailwind'],
    images: [
      {
        id: 'jobtrack-1',
        image: '/projects/jobtrack/home.png',
        alt: 'Job Track home view',
      },
      {
        id: 'jobtrack-2',
        image: '/projects/jobtrack/home-authenticated.png',
        alt: 'Job Track application auth view',
      },
      {
        id: 'jobtrack-3',
        image: '/projects/jobtrack/home-populated.png',
        alt: 'Job Track populated view',
      },
      {
        id: 'jobtrack-4',
        image: '/projects/jobtrack/searchbar.png',
        alt: 'Job Track searchbar working',
      },
      {
        id: 'jobtrack-5',
        image: '/projects/jobtrack/create-modal.png',
        alt: 'Job Track create modal',
      },
      {
        id: 'jobtrack-6',
        image: '/projects/jobtrack/details-modal.png',
        alt: 'Job Track create modal',
      },
    ],
  },
  {
    id: 'ecommerce',
    titleKey: 'projects.items.ecommerce.title',
    descriptionKey: 'projects.items.ecommerce.description',
    tagKey: 'projects.items.ecommerce.tag',
    technologies: ['Spring Boot', 'React', 'MySQL', 'JWT'],
    images: [
      {
        id: 'ecommerce-1',
        image: '/projects/ecommerce-1.png',
        alt: 'E-Commerce catalog view',
      },
    ],
  },
  {
    id: 'freelance',
    titleKey: 'projects.items.freelance.title',
    descriptionKey: 'projects.items.freelance.description',
    tagKey: 'projects.items.freelance.tag',
    technologies: ['React', 'Java', 'Tailwind CSS', 'REST API'],
    images: [
      {
        id: 'freelance-1',
        image: '/projects/freelance-1.png',
        alt: 'Freelance platform marketplace preview',
      },
      {
        id: 'freelance-2',
        image: '/projects/freelance-2.png',
        alt: 'Freelance platform proposal workflow',
      },
    ],
  },
]
