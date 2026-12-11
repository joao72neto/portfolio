export interface NavTexts {
  home: string
  about: string
  projects: string
  experience: string
}

export interface ThemeTexts {
  light: string
  dark: string
}

export interface HeroTexts {
  badge: string
  title: string
  subtitle: string
}

export interface EducationItemTexts {
  institution: string
  degree: string
  period: string
  status: string
  paragraph1: string
  paragraph2: string
  technologiesTitle: string
}

export interface CertificateItemTexts {
  title: string
  issuer: string
  date: string
  score: string
  level: string
  description: string
  imageAlt: string
  imageCaption: string
}

export interface AboutTexts {
  title: string
  description: string
  paragraph1: string
  paragraph2: string
  paragraph3: string
  skillsTitle: string
  educationTitle: string
  certificatesTitle: string
  education: {
    fatec: EducationItemTexts
    senai: EducationItemTexts
  }
  certificates: {
    toeic: CertificateItemTexts
  }
}

export interface ProjectItemTexts {
  title: string
  description: string
  tag: string
}

export interface ProjectsTexts {
  title: string
  description: string
  featuredBadge: string
  featured: {
    title: string
    description: string
    tag: string
  }
  items: {
    jobtrack: ProjectItemTexts
    ecommerce: ProjectItemTexts
    freelance: ProjectItemTexts
    spinly: ProjectItemTexts
  }
  cardPreview: string
  cardTitle: string
  cardDescription: string
  details: {
    backToProjects: string
    technologiesTitle: string
    notFoundTitle: string
    notFoundDescription: string
    visitDeploy: string
    viewSource: string
    downloadAndroid: string
  }
}

export interface ExperienceProjectTexts {
  title: string
  description: string
}

export interface ExperienceItemTexts {
  role: string
  period: string
  description: string
  projects: Record<string, ExperienceProjectTexts>
}

export interface ExperienceDetailsTexts {
  backToExperiences: string
  technologiesTitle: string
  projectsTitle: string
  visitCompany: string
  notFoundTitle: string
  notFoundDescription: string
}

export interface ExperienceTexts {
  title: string
  description: string
  items: {
    mestresDaWeb: ExperienceItemTexts
    muralis: ExperienceItemTexts
  }
  details: ExperienceDetailsTexts
}

export interface FooterTexts {
  allRightsReserved: string
}

export interface AriaTexts {
  backToTop: string
  mainNav: string
  mobileNav: string
  switchToLight: string
  switchToDark: string
  switchToPortuguese: string
  switchToEnglish: string
  openMenu: string
  closeMenu: string
  scrollNext: string
  sectionIndicator: string
  scrollToSection: string
  previousSlide: string
  nextSlide: string
  seeMore: string
  seeLess: string
}

export interface Dictionary {
  nav: NavTexts
  theme: ThemeTexts
  hero: HeroTexts
  about: AboutTexts
  projects: ProjectsTexts
  experience: ExperienceTexts
  footer: FooterTexts
  aria: AriaTexts
}
