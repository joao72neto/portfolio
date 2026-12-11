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
      spinly: {
        title: 'Spinly',
        description:
          'A mobile app built with React Native, TypeScript, and Expo to help with decision-making in a dynamic and interactive way. It lets you create, edit, and organize multiple custom wheels, add items with individual weights to influence the odds of each draw, and set a color for each option. While spinning, you can also enable or disable specific options and temporarily hide items that have already been picked. The app also features smooth animations, haptic feedback during the spin, and local data persistence on the device.',
        tag: 'React Native · TypeScript · Expo',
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
          "I worked as a front-end developer, responsible for the user interfaces of the company's projects. I used Next.js, with Tailwind CSS or Styled Components for styling, TanStack Query for REST API integration, and React Hook Form for building forms.\n\nI contributed to 5 projects. In 3 of them, I was involved from the initial setup and built the entire interface; in one of these, I also handled the full API integration, while in the other two the integration was partial. In another, I joined mid-development, refactoring existing flows and continuing the interface work. On Protecin, a legacy system in production, I implemented new features while preserving existing functionality.\n\nI worked closely with the QA and development teams, helping clarify flows and catch bugs before they reached the client. The process followed Kanban, with tasks managed in Asana.",
        projects: {
          project1: {
            title: 'GTI Express - Distribution Center',
            description:
              "An application designed to manage packages within an e-commerce distribution center. The system allows users to register and scan packages, apply filters, perform searches, integrate with other modules, and authenticate users.\n\nI was responsible for implementing the distribution center module's user interfaces from the ground up, developing its screens and workflows. I subsequently integrated the module with the API, preparing it for future deployment.\n\nThe main technologies used were Next.js, Tailwind CSS, Styled Components, and TanStack Query.",
          },
          project2: {
            title: 'S4Y (Stay for You) - Guest Web App',
            description:
              "A booking application for accommodations, with a concept similar to Airbnb. Its features included map-based accommodation browsing, price and location filters, a payment checkout flow, photo galleries, multi-user authentication, and accommodation previews for unauthenticated users.\n\nI participated in the application's development from the beginning, implementing its user interfaces and workflows. The API integration was not fully completed because I was reassigned to another project during development.\n\nThe main technologies used were Next.js, Tailwind CSS, TanStack Query, Context API, and React Hook Form.",
          },
          project3: {
            title: 'Conectpront',
            description:
              "A system for medical follow-ups and appointment management. I worked on the administrative module, which was responsible for configuring features that were reflected across the system's other modules. Its functionalities included appointment management, chatbot workflow configuration, report generation, and user authentication.\n\nI participated in building the user interfaces using Next.js and Tailwind CSS from the beginning of the project, completing the implementation of its screens and workflows. API integration was partially completed, covering the authentication flows.\n\nThe main technologies used were Next.js, Tailwind CSS, and TanStack Query.",
          },
          project4: {
            title: 'Krros',
            description:
              "An application focused on automotive sales, which was already under development when I joined the project.\n\nMy work focused primarily on code refactoring and organization, extracting reusable components from existing screens, standardizing the application's theme colors, and addressing several code quality and maintainability issues.",
          },
          project5: {
            title: 'Protecin',
            description:
              'A legacy system developed by the company, in which I participated in implementing new screens and features for registering and managing equipment, such as fire hydrants and fire doors.\n\nAfter implementing the interfaces and functionalities, I also integrated them with the API and participated in validating the deliverables alongside the QA team.',
          },
        },
      },
      muralis: {
        role: 'Full Stack Development Intern',
        period: '07/2025 - 10/2025',
        description:
          "During the internship program, I worked on the full lifecycle of a personal finance management application, from defining the MVP through to production deployment. This included back-end and front-end development, writing the documentation, and delivering the final presentation to the company.\n\nThe product's key differentiator was its geographic spending analysis: each financial entry was recorded along with its location, allowing users to identify which regions their expenses were concentrated in.\n\nOn the technical side, the back-end was built with Spring Boot and PostgreSQL, and the front-end with React. I used ArcGIS for the spatial processing of location data. Deployment was done on AWS with Nginx. Documentation and presentation followed the company's templates, and the entire process was run with Scrum, managed in Azure DevOps.",
        projects: {
          project1: {
            title: 'Minhas Finanças (My Finances)',
            description:
              "A full-stack personal finance management application developed as part of Muralis' internship program. The system allows users to register and manage financial transactions, visualize data geographically, import and export information for backup purposes, and authenticate multiple users.\n\nI contributed to the development of the application using React, Java Spring, PostgreSQL, and ArcGIS. The project was deployed on AWS for its final presentation to the company.",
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
    switchToLight: 'Switch to light mode',
    switchToDark: 'Switch to dark mode',
    switchToPortuguese: 'Switch language to Portuguese',
    switchToEnglish: 'Switch language to English',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    scrollNext: 'Scroll to next section',
    sectionIndicator: 'Section indicator',
    scrollToSection: 'Scroll to {{section}} section',
    previousSlide: 'Previous slide',
    nextSlide: 'Next slide',
    seeMore: 'See more',
    seeLess: 'See less',
  },
}
