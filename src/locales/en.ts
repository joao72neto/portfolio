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
      "I started in tech with a technical course at SENAI and built my foundation through hands-on practice. During my internships, I went through a product's full life cycle at Muralis, from MVP to deployment, and worked on the front end at Mestres da Web, using Next.js and maintaining a legacy system in production.",
    paragraph2:
      'I hold a degree in Systems Analysis and Development from Fatec Mogi das Cruzes (2026). I learn a lot on my own, which is how Flowmodoro, an offline-first focus app for web and Android, and Job Track, a PWA for organizing my job applications, came to life.',
    paragraph3:
      'I work with React, Next.js, and TypeScript on the front end and Java with Spring Boot on the back end. Before coding, I like to understand the problem, gather requirements, and model the flow, always validating in real use.',
    skillsTitle: 'Core Technologies',
    educationTitle: 'Education',
    certificatesTitle: 'Certificates & Qualifications',
    education: {
      fatec: {
        institution: 'Fatec Mogi das Cruzes',
        degree: 'Systems Analysis and Development',
        period: '02/2022 - 07/2026',
        status: 'Higher Education Completed',
        description:
          'Higher education degree in technology with a solid foundation in software engineering, database modeling, systems architecture, and full stack development. Throughout the program, hands-on projects were delivered applying design patterns, clean code principles, API integrations, and agile methodologies.',
        technologiesTitle: 'Core Technologies & Tools',
      },
      senai: {
        institution: 'SENAI',
        degree: 'Technical Degree in Systems Development',
        period: '2021 - 2022',
        status: 'Completed',
        description:
          'Technical education focused on core programming principles, logic, algorithms, data structures, and relational databases. Developed practical applications focusing on version control, engineering best practices, and problem solving.',
        technologiesTitle: 'Core Technologies & Tools',
      },
    },
    certificates: {
      toeic: {
        title: 'TOEIC® Listening and Reading',
        issuer: 'Educational Testing Service (ETS)',
        date: '2026',
        score: '920/990',
        level: 'CEFR B2',
        description:
          'The TOEIC® Listening and Reading is an international standardized certification by ETS that assesses English language proficiency in global corporate and professional environments. A score of 920 out of 990 demonstrates advanced listening and reading comprehension, enabling effective communication in meetings, technical writing, and collaboration in international teams.',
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
