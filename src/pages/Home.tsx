import { useLanguage } from '#/contexts/LanguageContext'

export default function Home() {
  const { language } = useLanguage()

  const isPt = language === 'pt'

  return (
    <div className="flex flex-col gap-24 py-12">
      {/* Intro Hero Preview */}
      <section className="text-center py-16 px-4">
        <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold tracking-wide text-primary mb-4">
          {isPt ? 'Portfólio em Construção' : 'Portfolio in Progress'}
        </span>
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl text-foreground">
          João Salvador Neto
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base sm:text-lg text-muted-foreground">
          {isPt
            ? 'Engenheiro de Software & Desenvolvedor Full Stack apaixonado por arquitetura limpa, performance e interfaces modernas.'
            : 'Software Engineer & Full Stack Developer passionate about clean architecture, performance, and modern user experiences.'}
        </p>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="scroll-mt-20 rounded-2xl border border-border/50 bg-card/50 p-8 sm:p-12 shadow-sm transition-colors"
      >
        <div className="flex items-center gap-3 mb-6">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary font-bold text-sm">
            01
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-card-foreground">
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
      </section>

      {/* Projects Section */}
      <section
        id="projects"
        className="scroll-mt-20 rounded-2xl border border-border/50 bg-card/50 p-8 sm:p-12 shadow-sm transition-colors"
      >
        <div className="flex items-center gap-3 mb-6">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary font-bold text-sm">
            02
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-card-foreground">
            {isPt ? 'Projetos' : 'Projects'}
          </h2>
        </div>
        <p className="text-muted-foreground mb-8">
          {isPt
            ? 'Uma amostra dos projetos desenvolvidos e iniciativas em destaque.'
            : 'A showcase of recent projects, architectures, and featured initiatives.'}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="rounded-xl border border-border/60 bg-background/50 p-6 transition-all hover:border-border hover:shadow-md"
            >
              <div className="h-40 w-full rounded-lg bg-muted/60 mb-4 flex items-center justify-center text-xs text-muted-foreground font-mono">
                {isPt
                  ? `Preview do Projeto 0${item}`
                  : `Project 0${item} Preview`}
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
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
          ))}
        </div>
      </section>

      {/* Experience Section */}
      <section
        id="experience"
        className="scroll-mt-20 rounded-2xl border border-border/50 bg-card/50 p-8 sm:p-12 shadow-sm transition-colors"
      >
        <div className="flex items-center gap-3 mb-6">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary font-bold text-sm">
            03
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-card-foreground">
            {isPt ? 'Experiência' : 'Experience'}
          </h2>
        </div>
        <p className="text-muted-foreground mb-8">
          {isPt
            ? 'Trajetória profissional e histórico de atuação na área de tecnologia.'
            : 'Professional trajectory and technology leadership history.'}
        </p>

        <div className="space-y-6">
          {[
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
          ].map((exp, index) => (
            <div
              key={index}
              className="rounded-xl border border-border/60 bg-background/50 p-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-2">
                <h3 className="text-lg font-semibold text-foreground">
                  {isPt ? exp.rolePt : exp.roleEn}
                </h3>
                <span className="text-xs font-mono text-muted-foreground">
                  {exp.period}
                </span>
              </div>
              <p className="text-sm font-medium text-primary mb-3">
                {exp.company}
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {isPt
                  ? 'Atuação no desenvolvimento de arquiteturas web resilientes, testes automatizados, otimização de performance e liderança técnica de squads.'
                  : 'Delivered resilient web architectures, automated tests, performance optimizations, and technical squad leadership.'}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
