import type { CarouselItem } from '#/components/ui/Carousel/Carousel'
import type { TranslationKey } from '#/contexts/LanguageContext'

export interface ProjectLinks {
  deploy?: string
  source?: string
  android?: string
}

export interface ProjectConfig {
  id: string
  titleKey: TranslationKey
  descriptionKey: TranslationKey
  tagKey: TranslationKey
  technologies: string[]
  images: CarouselItem[]
  imageFit?: 'cover' | 'contain'
  links?: ProjectLinks
}

export const featuredProject: ProjectConfig = {
  id: 'flowmodoro',
  titleKey: 'projects.featured.title',
  descriptionKey: 'projects.featured.description',
  tagKey: 'projects.featured.tag',
  technologies: [
    'React',
    'TypeScript',
    'Tailwind CSS',
    'Spring Boot',
    'PostgreSQL',
    'Dexie.js',
    'Kotlin',
  ],
  links: {
    deploy: 'https://flowmodoro-jsn.vercel.app/',
    source: 'https://github.com/joao72neto/flowmodoro',
    android:
      'https://github.com/joao72neto/flowmodoro/releases/download/v1.7.2/flowmodoro-v1.7.2.apk',
  },
  images: [
    {
      id: 'flowmodoro-1',
      image: '/projects/flowmodoro/fld-home.png',
      alt: 'Flowmodoro - home view',
    },
    {
      id: 'flowmodoro-2',
      image: '/projects/flowmodoro/fld-timer-running.png',
      alt: 'Flowmodoro - Timer running',
    },
    {
      id: 'flowmodoro-4',
      image: '/projects/flowmodoro/fld-projects.png',
      alt: 'Flowmodoro - Home authenticated',
    },
    {
      id: 'flowmodoro-5',
      image: '/projects/flowmodoro/fld-sessions.png',
      alt: 'Flowmodoro - Sessions',
    },
    {
      id: 'flowmodoro-6',
      image: '/projects/flowmodoro/fld-home-light-theme.png',
      alt: 'Flowmodoro - Light theme',
    },
    {
      id: 'flowmodoro-7',
      image: '/projects/flowmodoro/fld-sidebar-light-theme.png',
      alt: 'Flowmodoro - Light theme',
    },
  ],
}

export const standardProjects: ProjectConfig[] = [
  {
    id: 'jobtrack',
    titleKey: 'projects.items.jobtrack.title',
    descriptionKey: 'projects.items.jobtrack.description',
    tagKey: 'projects.items.jobtrack.tag',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Google OAuth 2.0'],
    links: {
      deploy: 'https://job-track-jsn.vercel.app/',
      source: 'https://github.com/joao72neto/job-track',
    },
    images: [
      {
        id: 'jobtrack-1',
        image: '/projects/jobtrack/jbt-home.png',
        alt: 'Job Track home view',
      },
      {
        id: 'jobtrack-2',
        image: '/projects/jobtrack/jbt-home-authenticated.png',
        alt: 'Job Track application auth view',
      },
      {
        id: 'jobtrack-3',
        image: '/projects/jobtrack/jbt-home-populated.png',
        alt: 'Job Track populated view',
      },
      {
        id: 'jobtrack-4',
        image: '/projects/jobtrack/jbt-create-modal.png',
        alt: 'Job Track create modal',
      },
      {
        id: 'jobtrack-5',
        image: '/projects/jobtrack/jbt-details-modal.png',
        alt: 'Job Track create modal',
      },
    ],
  },
  {
    id: 'ecommerce',
    titleKey: 'projects.items.ecommerce.title',
    descriptionKey: 'projects.items.ecommerce.description',
    tagKey: 'projects.items.ecommerce.tag',
    technologies: ['JavaScript', 'Node.js', 'MySQL'],
    links: {
      source: 'https://github.com/joao72neto/e-commerce-livros',
    },
    images: [
      {
        id: 'ecommerce-1',
        image: '/projects/weblibrary/wbl-ai-assistent.png',
        alt: 'E-Commerce AI assistent chatbot',
      },
      {
        id: 'ecommerce-2',
        image: '/projects/weblibrary/wbl-book-details.png',
        alt: 'E-Commerce book details',
      },
      {
        id: 'ecommerce-3',
        image: '/projects/weblibrary/wbl-cart.png',
        alt: 'E-Commerce cart',
      },
      {
        id: 'ecommerce-4',
        image: '/projects/weblibrary/wbl-sidebar.png',
        alt: 'E-Commerce sidebar options',
      },
      {
        id: 'ecommerce-5',
        image: '/projects/weblibrary/wbl-client-profile.png',
        alt: 'E-Commerce client profile',
      },
      {
        id: 'ecommerce-6',
        image: '/projects/weblibrary/wbl-clients-management.png',
        alt: 'E-Commerce clients management',
      },
      {
        id: 'ecommerce-7',
        image: '/projects/weblibrary/wbl-sales-history.png',
        alt: 'E-Commerce sales history',
      },
    ],
  },
  {
    id: 'freelance',
    titleKey: 'projects.items.freelance.title',
    descriptionKey: 'projects.items.freelance.description',
    tagKey: 'projects.items.freelance.tag',
    technologies: [
      'React',
      'ASP.NET',
      'TypeScript',
      'PostgreSQL',
      'Tailwind CSS',
    ],
    links: {
      source: 'https://github.com/TG-QuickDraft/quick-draft',
    },
    images: [
      {
        id: 'freelance-1',
        image: '/projects/quickdraft/qdf-home.png',
        alt: 'Quick Draft - Home view',
      },
      {
        id: 'freelance-2',
        image: '/projects/quickdraft/qdf-freelancer-profile.png',
        alt: 'Quick Draft - Freelancer profile',
      },
      {
        id: 'freelance-3',
        image: '/projects/quickdraft/qdf-services.png',
        alt: 'Quick Draft - Services',
      },
      {
        id: 'freelance-4',
        image: '/projects/quickdraft/qdf-freelancer-service-details.png',
        alt: 'Quick Draft - Freelancer service details',
      },
      {
        id: 'freelance-5',
        image: '/projects/quickdraft/qdf-proposal.png',
        alt: 'Quick Draft - Freelancer proposal',
      },
      {
        id: 'freelance-6',
        image: '/projects/quickdraft/qdf-client-profile.png',
        alt: 'Quick Draft - Client profile',
      },
      {
        id: 'freelance-7',
        image: '/projects/quickdraft/qdf-client-service-details.png',
        alt: 'Quick Draft - Client - Service details',
      },
      {
        id: 'freelance-8',
        image: '/projects/quickdraft/qdf-chat.png',
        alt: 'Quick Draft - Chat',
      },
    ],
  },
  {
    id: 'spinly',
    titleKey: 'projects.items.spinly.title',
    descriptionKey: 'projects.items.spinly.description',
    tagKey: 'projects.items.spinly.tag',
    technologies: ['React Native', 'TypeScript', 'Expo'],
    imageFit: 'contain',
    links: {
      source: 'https://github.com/joao72neto/spinly',
      android:
        'https://github.com/joao72neto/spinly/releases/download/v0.1.0/spinly-v0.1.0.apk',
    },
    images: [
      {
        id: 'spinly-1',
        image: '/projects/spinly/spl-home.png',
        alt: 'Spinly - Home view',
      },
      {
        id: 'spinly-2',
        image: '/projects/spinly/spl-home-empy.png',
        alt: 'Spinly - Empty home view',
      },
      {
        id: 'spinly-3',
        image: '/projects/spinly/spl-new-roulette.png',
        alt: 'Spinly - Create new wheel',
      },
      {
        id: 'spinly-4',
        image: '/projects/spinly/spl-create-item.png',
        alt: 'Spinly - Create item',
      },
      {
        id: 'spinly-5',
        image: '/projects/spinly/spl-roulette-items.png',
        alt: 'Spinly - Wheel items',
      },
      {
        id: 'spinly-6',
        image: '/projects/spinly/spl-roulette.png',
        alt: 'Spinly - Roulette wheel',
      },
      {
        id: 'spinly-7',
        image: '/projects/spinly/spl-roulette-result.png',
        alt: 'Spinly - Spin result',
      },
    ],
  },
]

export const allProjects: ProjectConfig[] = [
  featuredProject,
  ...standardProjects,
]

export function getProjectById(id: string): ProjectConfig | undefined {
  return allProjects.find((project) => project.id === id)
}
