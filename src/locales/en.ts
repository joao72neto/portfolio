import type { Dictionary } from './types'

export const en: Dictionary = {
  nav: {
    home: 'Home',
    about: 'About',
    projects: 'Projects',
    experience: 'Experience',
  },
  theme: {
    light: 'Light',
    dark: 'Dark',
    system: 'System',
  },
  hero: {
    badge: 'Portfolio in Progress',
    title: 'João Salvador Neto',
    subtitle:
      'Software Engineer & Full Stack Developer passionate about clean architecture, performance, and modern user experiences.',
  },
  about: {
    title: 'About Me',
    paragraph1:
      'Hello! I am a software engineer dedicated to building scalable, robust, and intuitive web applications. I have solid experience across the JavaScript/TypeScript ecosystem, delivering end-to-end solutions.',
    paragraph2:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
    paragraph3:
      'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
  },
  projects: {
    title: 'Projects',
    description:
      'A showcase of recent projects, architectures, and featured initiatives.',
    cardPreview: 'Project {{number}} Preview',
    cardTitle: 'Featured Project {{number}}',
    cardDescription:
      'Mock description of the project detailing architectural decisions, tech stack involved, and business impact.',
  },
  experience: {
    title: 'Experience',
    description: 'Professional trajectory and technology leadership history.',
    items: {
      senior: {
        role: 'Senior Software Engineer',
        period: '2024 - Present',
        description:
          'Delivered resilient web architectures, automated tests, performance optimizations, and technical squad leadership.',
      },
      fullstack: {
        role: 'Full Stack Developer',
        period: '2022 - 2024',
        description:
          'Delivered resilient web architectures, automated tests, performance optimizations, and technical squad leadership.',
      },
      frontend: {
        role: 'Frontend Developer',
        period: '2020 - 2022',
        description:
          'Delivered resilient web architectures, automated tests, performance optimizations, and technical squad leadership.',
      },
    },
  },
  footer: {
    allRightsReserved: 'All rights reserved.',
  },
  aria: {
    backToTop: 'Back to top',
    mainNav: 'Main navigation',
    mobileNav: 'Mobile navigation',
    selectTheme: 'Select theme',
    selectLanguage: 'Select language',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    scrollNext: 'Scroll to next section',
    sectionIndicator: 'Section indicator',
    scrollToSection: 'Scroll to {{section}} section',
  },
}
