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
    badge: 'Full Stack Developer',
    title: 'João Salvador Neto',
    subtitle:
      'React, TypeScript and Java Spring Boot. I spec before I build and validate in real use.',
  },
  about: {
    title: 'About Me',
    description:
      'Professional trajectory, academic education, and technical expertise.',
    paragraph1:
      'Hello! I am a software engineer dedicated to building scalable, robust, and intuitive web applications. I have solid experience across the JavaScript/TypeScript ecosystem, delivering end-to-end solutions.',
    paragraph2:
      'My work spans from responsive, interactive interfaces with React and TypeScript to resilient backend architectures with Java Spring Boot, prioritizing software craftsmanship, clean architecture, and automated testing.',
    paragraph3:
      'I believe in specifying clearly before building and validating through real-world use, ensuring consistent and sustainable value delivery for the product and the business.',
    skillsTitle: 'Core Technologies',
    educationTitle: 'Education',
    certificatesTitle: 'Certificates & Qualifications',
    education: {
      fatec: {
        institution: 'Fatec Mogi das Cruzes',
        degree: 'Systems Analysis and Development',
        period: '02/2022 - 07/2026',
        status: 'Higher Education (In Progress)',
      },
      senai: {
        institution: 'SENAI',
        degree: 'Technical Degree in Systems Development',
        period: '2021 - 2022',
        status: 'Completed',
      },
    },
    certificates: {
      toeic: {
        title: 'TOEIC® Listening and Reading',
        issuer: 'Educational Testing Service (ETS)',
        date: '2026',
        score: '920/990',
        level: 'CEFR C1',
      },
    },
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
