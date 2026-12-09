import { useEffect } from 'react'
import { clsx } from 'clsx'
import { useLanguage } from '#/contexts/LanguageContext'
import {
  SECTION_IDS,
  useActiveSection,
} from '#/contexts/ActiveSectionContext'
import type { SectionId } from '#/contexts/ActiveSectionContext'
import { SectionDots } from '#/components/layout/SectionDots'
import Section from '#/components/ui/Section'
import Experiences from '#/components/sections/Experiences/Experiences'
import About from '../components/sections/About/About'
import Projects from '../components/sections/Projects/Projects'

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
    <div className="flex flex-col" data-snap-page>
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
        <Experiences />
      </Section>
    </div>
  )
}
