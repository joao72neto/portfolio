import { clsx } from 'clsx'
import { useLanguage } from '#/contexts/LanguageContext'
import { SectionDots } from '#/components/layout/SectionDots'
import { RevealBlock } from '#/components/ui/RevealBlock'
import Section from '#/components/ui/Section'
import Card from '#/components/ui/Card'
import SectionHeader from '#/components/ui/SectionHeader'
import ProjectCard from '#/components/sections/ProjectCard'
import ExperienceCard from '#/components/sections/ExperienceCard'

const experiences = [
  {
    roleEn: 'Senior Software Engineer',
    rolePt: 'Engenheiro de Software Sênior',
    company: 'Tech Solutions Inc.',
    period: '2024 - Present',
  },
  {
    roleEn: 'Full Stack Developer',
    rolePt: 'Desenvolvedor Full Stack',
    company: 'Digital Innovation Lab',
    period: '2022 - 2024',
  },
  {
    roleEn: 'Frontend Developer',
    rolePt: 'Desenvolvedor Frontend',
    company: 'Startup Studio',
    period: '2020 - 2022',
  },
]

export default function Home() {
  const { language } = useLanguage()

  const isPt = language === 'pt'

  return (
    <div className="flex flex-col">
      {/* Lateral navigation dots (desktop) */}
      <SectionDots />

      {/* Hero Section */}
      <Section id="hero" nextSection="about" centralized>
        <div
          className={clsx(
            'py-6 px-1 w-full sm:px-6 rounded-4xl backdrop-blur-xs',
          )}
        >
          <span
            className={clsx(
              'mb-4 inline-block',
              'px-3 py-1',
              'text-xs font-semibold tracking-wide text-primary',
              'rounded-full bg-primary/10',
            )}
          >
            {isPt ? 'Portfólio em Construção' : 'Portfolio in Progress'}
          </span>
          <h1
            className={clsx(
              'text-4xl sm:text-5xl md:text-6xl',
              'font-extrabold tracking-tight text-foreground',
            )}
          >
            João Salvador Neto
          </h1>
          <p
            className={clsx(
              'mx-auto mt-4 max-w-2xl',
              'text-[14px] sm:text-lg text-foreground/80 leading-relaxed',
            )}
          >
            {isPt
              ? 'Engenheiro de Software & Desenvolvedor Full Stack apaixonado por arquitetura limpa, performance e interfaces modernas.'
              : 'Software Engineer & Full Stack Developer passionate about clean architecture, performance, and modern user experiences.'}
          </p>
        </div>
      </Section>

      {/* About Section */}
      <Section id="about" nextSection="projects">
        <Card>
          <SectionHeader number="01" title={isPt ? 'Sobre Mim' : 'About Me'} />
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              {isPt
                ? 'Olá! Sou um desenvolvedor focado em criar aplicações web escaláveis, robustas e intuitivas. Tenho sólida experiência no ecossistema JavaScript/TypeScript, construindo soluções completas de ponta a ponta.'
                : 'Hello! I am a software engineer dedicated to building scalable, robust, and intuitive web applications. I have solid experience across the JavaScript/TypeScript ecosystem, delivering end-to-end solutions.'}
            </p>
            <p>
              {isPt
                ? 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.'
                : 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.'}
            </p>
            <p>
              {isPt
                ? 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.'
                : 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.'}
            </p>
          </div>
        </Card>
      </Section>

      {/* Projects Section */}
      <Section id="projects" nextSection="experience">
        <Card>
          <SectionHeader
            number="02"
            title={isPt ? 'Projetos' : 'Projects'}
            description={
              isPt
                ? 'Uma amostra dos projetos desenvolvidos e iniciativas em destaque.'
                : 'A showcase of recent projects, architectures, and featured initiatives.'
            }
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[1, 2, 3, 4].map((item, idx) => (
              <RevealBlock key={item} delay={150 + idx * 75}>
                <ProjectCard
                  previewText={
                    isPt
                      ? `Preview do Projeto 0${item}`
                      : `Project 0${item} Preview`
                  }
                  title={
                    isPt
                      ? `Projeto em Destaque ${item}`
                      : `Featured Project ${item}`
                  }
                  description={
                    isPt
                      ? 'Descrição mockada do projeto contendo detalhes arquiteturais, tecnologias utilizadas e impacto gerado no negócio.'
                      : 'Mock description of the project detailing architectural decisions, tech stack involved, and business impact.'
                  }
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
            title={isPt ? 'Experiência' : 'Experience'}
            description={
              isPt
                ? 'Trajetória profissional e histórico de atuação na área de tecnologia.'
                : 'Professional trajectory and technology leadership history.'
            }
          />

          <div className="space-y-6">
            {experiences.map((exp, index) => (
              <RevealBlock key={index} delay={150 + index * 75}>
                <ExperienceCard
                  role={isPt ? exp.rolePt : exp.roleEn}
                  company={exp.company}
                  period={exp.period}
                  description={
                    isPt
                      ? 'Atuação no desenvolvimento de arquiteturas web resilientes, testes automatizados, otimização de performance e liderança técnica de squads.'
                      : 'Delivered resilient web architectures, automated tests, performance optimizations, and technical squad leadership.'
                  }
                />
              </RevealBlock>
            ))}
          </div>
        </Card>
      </Section>
    </div>
  )
}
