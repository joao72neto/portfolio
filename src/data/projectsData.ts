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
      image: '/projects/flowmodoro-1.svg',
      alt: 'Flowmodoro Focus Timer interface',
    },
    {
      id: 'flowmodoro-2',
      title: 'Flowmodoro - Analytics',
      description: 'Productivity metrics and study streaks',
      image: '/projects/flowmodoro-2.svg',
      alt: 'Flowmodoro study analytics view',
    },
    {
      id: 'flowmodoro-3',
      title: 'Flowmodoro - Offline Storage',
      description: 'Local on-device persistence with IndexedDB',
      image: '/projects/flowmodoro-3.svg',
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
        title: 'Job Track - Pipeline',
        description: 'Visual Kanban board for application tracking',
        image: '/projects/jobtrack-1.svg',
        alt: 'Job Track Kanban board preview',
      },
      {
        id: 'jobtrack-2',
        title: 'Job Track - Application Details',
        description: 'Structured notes, salary and interview notes',
        image: '/projects/jobtrack-2.svg',
        alt: 'Job Track application details view',
      },
      {
        id: 'jobtrack-3',
        title: 'Job Track - Statistics',
        description: 'Conversion rates and response analysis',
        image: '/projects/jobtrack-3.svg',
        alt: 'Job Track statistics dashboard',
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
        title: 'E-Commerce - Catalog',
        description: 'Product search, filtering, and real-time stock',
        image: '/projects/ecommerce-1.svg',
        alt: 'E-Commerce catalog view',
      },
      {
        id: 'ecommerce-2',
        title: 'E-Commerce - Checkout',
        description: 'Reactive shopping cart and order confirmation',
        image: '/projects/ecommerce-2.svg',
        alt: 'E-Commerce checkout flow preview',
      },
      {
        id: 'ecommerce-3',
        title: 'E-Commerce - Admin API',
        description: 'RESTful endpoints with Spring Boot and automated tests',
        image: '/projects/ecommerce-3.svg',
        alt: 'E-Commerce backend architecture overview',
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
        title: 'Freelance Platform - Marketplace',
        description: 'Curated directory of freelance designers',
        image: '/projects/freelance-1.svg',
        alt: 'Freelance platform marketplace preview',
      },
      {
        id: 'freelance-2',
        title: 'Freelance Platform - Proposals',
        description: 'Deliverables timeline and contract milestones',
        image: '/projects/freelance-2.svg',
        alt: 'Freelance platform proposal workflow',
      },
      {
        id: 'freelance-3',
        title: 'Freelance Platform - Dashboard',
        description: 'Project delivery monitoring and review approval',
        image: '/projects/freelance-3.svg',
        alt: 'Freelance platform client dashboard',
      },
    ],
  },
]
