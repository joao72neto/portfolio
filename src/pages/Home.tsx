import { useEffect } from 'react'
import { clsx } from 'clsx'
import { useLanguage } from '#/contexts/LanguageContext'
import {
  SECTION_IDS,
  useActiveSection,
} from '#/contexts/ActiveSectionContext'
import type { SectionId } from '#/contexts/ActiveSectionContext'
import { SectionDots } from '#/components/layout/SectionDots'
import { RevealBlock } from '#/components/ui/RevealBlock'
import Section from '#/components/ui/Section'
import Card from '#/components/ui/Card'
import SectionHeader from '#/components/ui/SectionHeader'
import ExperienceCard from '#/components/sections/About/ExperienceCard'
import About from '../components/sections/About/About'
import Projects from '../components/sections/Projects/Projects'

interface ExperienceItemConfig {
  id: 'senior' | 'fullstack' | 'frontend'
  company: string
}

const experiences: ExperienceItemConfig[] = [
  {
    id: 'senior',
    company: 'Tech Solutions Inc.',
  },
  {
    id: 'fullstack',
    company: 'Digital Innovation Lab',
  },
  {
    id: 'frontend',
    company: 'Startup Studio',
  },
]

export default function Home() {
  const { t } = useLanguage()
  const { scrollToSection } = useActiveSection()

  useEffect(() => {
    const hash = window.location.hash.replace('#', '') as SectionId
    if (!SECTION_IDS.includes(hash)) return

    const frameId = window.requestAnimationFrame(() => {
      scrollToSection(hash)
    })

    return () => window.cancelAnimationFrame(frameId)
  }, [])

  return (
    <div className="flex flex-col">
      {/* Lateral navigation dots (desktop) */}
      <SectionDots />

      {/* Hero Section */}
      <Section id="hero" nextSection="about" centralized>
        <span
          className={clsx(
            'mb-4 inline-block',
            'px-3 py-1',
            'text-xs font-semibold tracking-wide text-primary',
            'rounded-full bg-primary/10',
          )}
        >
          {t('hero.badge')}
        </span>
        <h1
          className={clsx(
            'text-4xl sm:text-5xl md:text-6xl',
            'font-extrabold tracking-tight text-foreground',
          )}
        >
          {t('hero.title')}
        </h1>
        <p
          className={clsx(
            'mx-auto mt-4 max-w-2xl',
            'text-[14px] sm:text-lg text-foreground/80 leading-relaxed',
          )}
        >
          {t('hero.subtitle')}
        </p>
      </Section>

      {/* About Section */}
      <Section id="about" nextSection="projects">
        <About />
      </Section>

      {/* Projects Section */}
      <Section id="projects" nextSection="experience">
        <Projects />
      </Section>

      {/* Experience Section */}
      <Section id="experience">
        <Card>
          <SectionHeader
            number="03"
            title={t('experience.title')}
            description={t('experience.description')}
          />

          <div className="space-y-6">
            {experiences.map((exp, index) => (
              <RevealBlock key={exp.id} delay={150 + index * 75}>
                <ExperienceCard
                  role={t(`experience.items.${exp.id}.role`)}
                  company={exp.company}
                  period={t(`experience.items.${exp.id}.period`)}
                  description={t(`experience.items.${exp.id}.description`)}
                />
              </RevealBlock>
            ))}
          </div>
        </Card>
      </Section>
    </div>
  )
}
