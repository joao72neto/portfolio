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
        paragraph1:
          'During my degree, I worked with several programming languages and learned core software engineering concepts and processes. One of my main academic projects was in data: we normalized data from a car dealership, modeled the database in Oracle, and collaborated with a class from Pennsylvania. We delivered a data audit, strategic queries, procedures to automate database routines, and a Power BI dashboard to generate insights.',
        paragraph2:
          'I also built a full stack e-commerce app in the Software Engineering Lab course, with requirements gathering, documentation, and automated tests, with the professor acting as the client. For my capstone project, two classmates and I developed a full stack PoC of a freelance platform for designers, deployed on free-tier infrastructure. Before building it, we interviewed a designer to understand the pain points in the field and define the requirements.',
        technologiesTitle: 'Core Technologies & Tools',
      },
      senai: {
        institution: 'SENAI',
        degree: 'Technical Degree in Systems Development',
        period: '2021 - 2022',
        status: 'Completed',
        paragraph1:
          'Technical program focused on programming fundamentals, development logic, algorithms, and relational databases. Throughout the course, I solved a variety of programming logic exercises in Portugol and Python.',
        paragraph2:
          'After building that foundation, I worked on data persistence with relational databases (MySQL), from modeling through integration with the application. The final project was a web application with CRUD operations, built with Java and JSP, using HTML, CSS, and JavaScript for page structure, styling, and logic.',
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
        imageAlt:
          'Official TOEIC® Listening and Reading certificate of João Salvador Neto',
        imageCaption: 'Click on the image to view in high resolution',
      },
    },
  },
  projects: {
    title: 'Projects',
    description:
      'A showcase of recent projects, architectures, and featured initiatives.',
    featuredBadge: 'Featured Project',
    featured: {
      title: 'Flowmodoro',
      description:
        "Full stack productivity app (web and Android) that balances focus and rest by calculating break intervals from each session's length. It's offline-first: it works without internet and syncs when the connection is back. On Android, the timer runs in the background with a notification when the break ends.",
      tag: 'React · TypeScript · Tailwind CSS · Spring Boot · PostgreSQL · Dexie.js · Kotlin',
    },
    items: {
      jobtrack: {
        title: 'Job Track',
        description:
          'PWA built to keep track of my job applications during my job search. It lets me add job listings, filter them by status (Applied, Interview, Approved, Rejected...) and sync the data with Google Drive via OAuth.',
        tag: 'Next.js · TypeScript · Tailwind CSS · Google OAuth 2.0',
      },
      ecommerce: {
        title: 'WebLibrary',
        description:
          "WebLibrary is a book e-commerce platform built for the Software Engineering Lab course at Fatec Mogi das Cruzes. It lets users manage books, customers, and sales, and features an AI chatbot (Gemini) that recommends books based on the system's own data.",
        tag: 'JavaScript · Node.js · MySQL',
      },
      freelance: {
        title: 'QuickDraft',
        description:
          'QuickDraft is a freelance platform built as my graduation project at Fatec Mogi das Cruzes. It brings together profiles and portfolios, proposals, reviews, and chat between clients and freelancers.',
        tag: 'React · ASP.NET · TypeScript · PostgreSQL · Tailwind CSS',
      },
    },
    cardPreview: 'Project {{number}} Preview',
    cardTitle: 'Featured Project {{number}}',
    cardDescription:
      'Mock description of the project detailing architectural decisions, tech stack involved, and business impact.',
    details: {
      backToProjects: 'Back to projects',
      technologiesTitle: 'Technologies Used',
      notFoundTitle: 'Project not found',
      notFoundDescription:
        'The requested project could not be found or is no longer available.',
      visitDeploy: 'Visit live app',
      viewSource: 'Source code',
      downloadAndroid: 'Download for Android',
    },
  },
  experience: {
    title: 'Experience',
    description: 'Professional trajectory and technology leadership history.',
    items: {
      mestresDaWeb: {
        role: 'Front-end Development Intern',
        period: '10/2025 - 04/2026',
        description:
          'I worked as a front-end developer, responsible for the user interfaces of the company\'s projects. I used Next.js, with Tailwind CSS or Styled Components for styling, TanStack Query for REST API integration, and React Hook Form for building forms.\n\nI contributed to 5 projects. On 3 of them, I was involved from the initial setup through to full integration. On another, I joined when development was already underway, refactoring existing flows and continuing the interface work. On Protecin, a legacy system in production, I implemented new features while preserving existing functionality.\n\nI worked closely with the QA and development teams, helping clarify flows and catch bugs before they reached the client. The process followed Kanban, with tasks managed in Asana.',
        projects: {
          project1: {
            title: 'Corporate Project 1',
            description:
              'Mock description of project 1 developed at Mestres da Web, detailing front-end responsibilities, REST API integration, and UI flow organization.',
          },
          project2: {
            title: 'Corporate Project 2',
            description:
              'Mock description of project 2 developed at Mestres da Web, focused on initial application setup, responsive styling, and form validation.',
          },
          project3: {
            title: 'Corporate Project 3',
            description:
              'Mock description of project 3 developed at Mestres da Web, covering full screen implementation, async state management, and QA alignment.',
          },
          project4: {
            title: 'Corporate Project 4',
            description:
              'Mock description of project 4 at Mestres da Web, where I refactored existing flows and continued the visual and functional evolution of the interface.',
          },
          project5: {
            title: 'Protecin (Legacy System)',
            description:
              'Mock description of work on the Protecin legacy production system, implementing new features while preserving stability across existing modules.',
          },
        },
      },
      muralis: {
        role: 'Full Stack Development Intern',
        period: '07/2025 - 10/2025',
        description:
          'During the internship program, I worked on the full lifecycle of a personal finance management application, from defining the MVP through to production deployment. This included back-end and front-end development, writing the documentation, and delivering the final presentation to the company.\n\nThe product\'s key differentiator was its geographic spending analysis: each financial entry was recorded along with its location, allowing users to identify which regions their expenses were concentrated in.\n\nOn the technical side, the back-end was built with Spring Boot and PostgreSQL, and the front-end with React. I used ArcGIS for the spatial processing of location data. Deployment was done on AWS with Nginx. Documentation and presentation followed the company\'s templates, and the entire process was run with Scrum, managed in Azure DevOps.',
        projects: {
          project1: {
            title: 'Personal Finance App with Geographic Analysis',
            description:
              'Mock description of the full stack project developed at Muralis, integrating financial entries with spatial data via ArcGIS, Spring Boot, PostgreSQL, and React.',
          },
        },
      },
    },
    details: {
      backToExperiences: 'Back to experiences',
      technologiesTitle: 'Technologies Used',
      projectsTitle: 'Projects at the Company',
      visitCompany: 'Visit company website',
      notFoundTitle: 'Experience not found',
      notFoundDescription:
        'The requested experience could not be found or is no longer available.',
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
    previousSlide: 'Previous slide',
    nextSlide: 'Next slide',
  },
}
