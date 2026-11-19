import type { Dictionary } from './types'

export const pt: Dictionary = {
  nav: {
    home: 'Início',
    about: 'Sobre',
    projects: 'Projetos',
    experience: 'Experiência',
  },
  theme: {
    light: 'Claro',
    dark: 'Escuro',
    system: 'Sistema',
  },
  hero: {
    badge: 'Desenvolvedor Full Stack',
    title: 'João Salvador Neto',
    subtitle:
      'React, TypeScript e Java Spring Boot. Especifico antes de implementar e valido no uso real.',
  },
  about: {
    title: 'Sobre Mim',
    description:
      'Trajetória profissional, formação acadêmica e competências técnicas.',
    paragraph1:
      'Olá! Sou um desenvolvedor focado em criar aplicações web escaláveis, robustas e intuitivas. Tenho sólida experiência no ecossistema JavaScript/TypeScript, construindo soluções completas de ponta a ponta.',
    paragraph2:
      'Minha atuação abrange desde interfaces dinâmicas e reativas com React e TypeScript até serviços de backend resilientes com Java Spring Boot, priorizando boas práticas de engenharia, arquitetura limpa e testes automatizados.',
    paragraph3:
      'Acredito na abordagem de especificar com clareza antes de implementar e validar em uso real, gerando valor consistente e sustentável para o produto e para o negócio.',
    skillsTitle: 'Principais Tecnologias',
    educationTitle: 'Formação Acadêmica',
    certificatesTitle: 'Certificados & Qualificações',
    education: {
      fatec: {
        institution: 'Fatec Mogi das Cruzes',
        degree: 'Análise e Desenvolvimento de Sistemas',
        period: '02/2022 - 07/2026',
        status: 'Graduação Tecnológica em Andamento',
      },
      senai: {
        institution: 'SENAI',
        degree: 'Técnico em Desenvolvimento de Sistemas',
        period: '2021 - 2022',
        status: 'Formação Técnica Concluída',
      },
    },
    certificates: {
      toeic: {
        title: 'TOEIC® Listening and Reading',
        issuer: 'Educational Testing Service (ETS)',
        date: '2026',
        score: '920/990',
        level: 'CEFR C1',
      },
    },
  },
  projects: {
    title: 'Projetos',
    description:
      'Uma amostra dos projetos desenvolvidos e iniciativas em destaque.',
    cardPreview: 'Preview do Projeto {{number}}',
    cardTitle: 'Projeto em Destaque {{number}}',
    cardDescription:
      'Descrição mockada do projeto contendo detalhes arquiteturais, tecnologias utilizadas e impacto gerado no negócio.',
  },
  experience: {
    title: 'Experiência',
    description:
      'Trajetória profissional e histórico de atuação na área de tecnologia.',
    items: {
      senior: {
        role: 'Engenheiro de Software Sênior',
        period: '2024 - Presente',
        description:
          'Atuação no desenvolvimento de arquiteturas web resilientes, testes automatizados, otimização de performance e liderança técnica de squads.',
      },
      fullstack: {
        role: 'Desenvolvedor Full Stack',
        period: '2022 - 2024',
        description:
          'Atuação no desenvolvimento de arquiteturas web resilientes, testes automatizados, otimização de performance e liderança técnica de squads.',
      },
      frontend: {
        role: 'Desenvolvedor Frontend',
        period: '2020 - 2022',
        description:
          'Atuação no desenvolvimento de arquiteturas web resilientes, testes automatizados, otimização de performance e liderança técnica de squads.',
      },
    },
  },
  footer: {
    allRightsReserved: 'Todos os direitos reservados.',
  },
  aria: {
    backToTop: 'Voltar ao topo',
    mainNav: 'Navegação principal',
    mobileNav: 'Navegação mobile',
    selectTheme: 'Selecionar tema',
    selectLanguage: 'Selecionar idioma',
    openMenu: 'Abrir menu',
    closeMenu: 'Fechar menu',
    scrollNext: 'Avançar para a próxima seção',
    sectionIndicator: 'Indicador de seções',
    scrollToSection: 'Ir para seção {{section}}',
  },
}
