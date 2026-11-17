import { clsx } from 'clsx'
import { useLanguage } from '#/contexts/LanguageContext'
import { SectionDots } from '#/components/layout/SectionDots'
import { RevealBlock } from '#/components/ui/RevealBlock'
import Section from '#/components/ui/Section'
import Card from '#/components/ui/Card'
import SectionHeader from '#/components/ui/SectionHeader'
import ProjectCard from '#/components/sections/ProjectCard'
import ExperienceCard from '#/components/sections/ExperienceCard'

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
        <Card>
          <SectionHeader number="01" title={t('about.title')} />
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>{t('about.paragraph1')}</p>
            <p>{t('about.paragraph2')}</p>
            <p>{t('about.paragraph3')}</p>
          </div>
        </Card>
      </Section>

      {/* Projects Section */}
      <Section id="projects" nextSection="experience">
        <Card>
          <SectionHeader
            number="02"
            title={t('projects.title')}
            description={t('projects.description')}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[1, 2, 3, 4].map((item, idx) => (
              <RevealBlock key={item} delay={150 + idx * 75}>
                <ProjectCard
                  previewText={t('projects.cardPreview', {
                    number: `0${item}`,
                  })}
                  title={t('projects.cardTitle', { number: item })}
                  description={t('projects.cardDescription')}
                />
              </RevealBlock>
            ))}
          </div>
        </Card>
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
