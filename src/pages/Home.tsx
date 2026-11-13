import { clsx } from 'clsx'
import { useLanguage } from '#/contexts/LanguageContext'
import { ScrollDownButton } from '#/components/layout/ScrollDownButton'
import { SectionDots } from '#/components/layout/SectionDots'
import { RevealBlock } from '#/components/ui/RevealBlock'
import { Footer } from '#/components/layout/Footer'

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
      <section
        id="hero"
        className={clsx(
          'relative flex flex-col justify-between',
          'py-12 md:py-16 md:min-h-[calc(100dvh-4rem)]',
          'md:snap-start scroll-mt-16',
        )}
      >
        <div className="flex flex-1 flex-col items-center justify-center">
          <RevealBlock
            delay={100}
            className={clsx(
              'mx-auto max-w-3xl',
              'px-4 py-8',
              'text-center',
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
                'text-base sm:text-lg text-muted-foreground leading-relaxed',
              )}
            >
              {isPt
                ? 'Engenheiro de Software & Desenvolvedor Full Stack apaixonado por arquitetura limpa, performance e interfaces modernas.'
                : 'Software Engineer & Full Stack Developer passionate about clean architecture, performance, and modern user experiences.'}
            </p>
          </RevealBlock>
        </div>
        <div className="flex justify-center pb-4 pt-2">
          <ScrollDownButton targetSection="about" />
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className={clsx(
          'relative flex flex-col justify-between',
          'py-12 md:py-16 md:min-h-[calc(100dvh-4rem)]',
          'md:snap-start scroll-mt-16',
        )}
      >
        <div className="flex flex-1 flex-col justify-center">
          <RevealBlock delay={100}>
            <div
              className={clsx(
                'rounded-2xl border border-border/50 bg-card/50',
                'p-8 sm:p-12',
                'shadow-sm transition-colors',
              )}
            >
              <div className="mb-6 flex items-center gap-3">
                <span
                  className={clsx(
                    'flex h-8 w-8 items-center justify-center',
                    'rounded-lg bg-primary/10',
                    'text-sm font-bold text-primary',
                  )}
                >
                  01
                </span>
                <h2
                  className={clsx(
                    'text-2xl sm:text-3xl',
                    'font-bold tracking-tight text-card-foreground',
                  )}
                >
                  {isPt ? 'Sobre Mim' : 'About Me'}
                </h2>
              </div>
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
            </div>
          </RevealBlock>
        </div>
        <div className="flex justify-center pb-4 pt-4">
          <ScrollDownButton targetSection="projects" />
        </div>
      </section>

      {/* Projects Section */}
      <section
        id="projects"
        className={clsx(
          'relative flex flex-col justify-between',
          'py-12 md:py-16 md:min-h-[calc(100dvh-4rem)]',
          'md:snap-start scroll-mt-16',
        )}
      >
        <div className="flex flex-1 flex-col justify-center">
          <RevealBlock delay={100}>
            <div
              className={clsx(
                'rounded-2xl border border-border/50 bg-card/50',
                'p-8 sm:p-12',
                'shadow-sm transition-colors',
              )}
            >
              <div className="mb-6 flex items-center gap-3">
                <span
                  className={clsx(
                    'flex h-8 w-8 items-center justify-center',
                    'rounded-lg bg-primary/10',
                    'text-sm font-bold text-primary',
                  )}
                >
                  02
                </span>
                <h2
                  className={clsx(
                    'text-2xl sm:text-3xl',
                    'font-bold tracking-tight text-card-foreground',
                  )}
                >
                  {isPt ? 'Projetos' : 'Projects'}
                </h2>
              </div>
              <p className="mb-8 text-muted-foreground">
                {isPt
                  ? 'Uma amostra dos projetos desenvolvidos e iniciativas em destaque.'
                  : 'A showcase of recent projects, architectures, and featured initiatives.'}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[1, 2, 3, 4].map((item, idx) => (
                  <RevealBlock key={item} delay={150 + idx * 75}>
                    <div
                      className={clsx(
                        'p-6 rounded-xl',
                        'border border-border/60 bg-background/50',
                        'transition-all hover:border-border hover:shadow-md',
                      )}
                    >
                      <div
                        className={clsx(
                          'mb-4 flex h-40 w-full items-center justify-center',
                          'rounded-lg bg-muted/60',
                          'text-xs font-mono text-muted-foreground',
                        )}
                      >
                        {isPt
                          ? `Preview do Projeto 0${item}`
                          : `Project 0${item} Preview`}
                      </div>
                      <h3 className="mb-2 text-lg font-semibold text-foreground">
                        {isPt
                          ? `Projeto em Destaque ${item}`
                          : `Featured Project ${item}`}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {isPt
                          ? 'Descrição mockada do projeto contendo detalhes arquiteturais, tecnologias utilizadas e impacto gerado no negócio.'
                          : 'Mock description of the project detailing architectural decisions, tech stack involved, and business impact.'}
                      </p>
                    </div>
                  </RevealBlock>
                ))}
              </div>
            </div>
          </RevealBlock>
        </div>
        <div className="flex justify-center pb-4 pt-4">
          <ScrollDownButton targetSection="experience" />
        </div>
      </section>

      {/* Experience Section (+ Footer) */}
      <section
        id="experience"
        className={clsx(
          'relative flex flex-col justify-between',
          'py-12 md:py-16 md:min-h-[calc(100dvh-4rem)]',
          'md:snap-start scroll-mt-16',
        )}
      >
        <div className="mb-12 flex flex-1 flex-col justify-center">
          <RevealBlock delay={100}>
            <div
              className={clsx(
                'rounded-2xl border border-border/50 bg-card/50',
                'p-8 sm:p-12',
                'shadow-sm transition-colors',
              )}
            >
              <div className="mb-6 flex items-center gap-3">
                <span
                  className={clsx(
                    'flex h-8 w-8 items-center justify-center',
                    'rounded-lg bg-primary/10',
                    'text-sm font-bold text-primary',
                  )}
                >
                  03
                </span>
                <h2
                  className={clsx(
                    'text-2xl sm:text-3xl',
                    'font-bold tracking-tight text-card-foreground',
                  )}
                >
                  {isPt ? 'Experiência' : 'Experience'}
                </h2>
              </div>
              <p className="mb-8 text-muted-foreground">
                {isPt
                  ? 'Trajetória profissional e histórico de atuação na área de tecnologia.'
                  : 'Professional trajectory and technology leadership history.'}
              </p>

              <div className="space-y-6">
                {experiences.map((exp, index) => (
                  <RevealBlock key={index} delay={150 + index * 75}>
                    <div
                      className={clsx(
                        'p-6 rounded-xl',
                        'border border-border/60 bg-background/50',
                      )}
                    >
                      <div
                        className={clsx(
                          'mb-2 flex flex-col sm:flex-row',
                          'sm:items-center sm:justify-between gap-1',
                        )}
                      >
                        <h3 className="text-lg font-semibold text-foreground">
                          {isPt ? exp.rolePt : exp.roleEn}
                        </h3>
                        <span className="text-xs font-mono text-muted-foreground">
                          {exp.period}
                        </span>
                      </div>
                      <p className="mb-3 text-sm font-medium text-primary">
                        {exp.company}
                      </p>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {isPt
                          ? 'Atuação no desenvolvimento de arquiteturas web resilientes, testes automatizados, otimização de performance e liderança técnica de squads.'
                          : 'Delivered resilient web architectures, automated tests, performance optimizations, and technical squad leadership.'}
                      </p>
                    </div>
                  </RevealBlock>
                ))}
              </div>
            </div>
          </RevealBlock>
        </div>
        <Footer />
      </section>
    </div>
  )
}
