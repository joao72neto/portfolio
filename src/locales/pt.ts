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
      'Comecei em tecnologia pelo curso técnico no SENAI e fui construindo minha base na prática. Nos estágios, vivi o ciclo completo de um produto na Muralis, do MVP ao deploy, e atuei no front-end da Mestres da Web, com Next.js e manutenção de um sistema legado em produção.',
    paragraph2:
      'Sou graduado em Análise e Desenvolvimento de Sistemas pela Fatec de Mogi das Cruzes (2026). Aprendo muito por conta própria, e foi assim que surgiram o Flowmodoro, um app de foco offline-first para web e Android, e o Job Track, um PWA para organizar minhas candidaturas.',
    paragraph3:
      'Trabalho com React, Next.js e TypeScript no front-end e Java com Spring Boot no back-end. Antes de codar, gosto de entender o problema, levantar requisitos e modelar o fluxo, sempre validando no uso real.',
    skillsTitle: 'Principais Tecnologias',
    educationTitle: 'Formação Acadêmica',
    certificatesTitle: 'Certificados & Qualificações',
    education: {
      fatec: {
        institution: 'Fatec Mogi das Cruzes',
        degree: 'Análise e Desenvolvimento de Sistemas',
        period: '02/2022 - 07/2026',
        status: 'Graduação Tecnológica Concluída',
        description:
          'Curso superior de tecnologia com sólida base em engenharia de software, modelagem de banco de dados, arquitetura de sistemas e desenvolvimento full stack. Ao longo da graduação, foram desenvolvidos projetos acadêmicos e aplicados padrões de projeto, princípios de clean code, integração de APIs e metodologias ágeis.',
        technologiesTitle: 'Principais Tecnologias & Ferramentas',
      },
      senai: {
        institution: 'SENAI',
        degree: 'Técnico em Desenvolvimento de Sistemas',
        period: '2021 - 2022',
        status: 'Formação Técnica Concluída',
        description:
          'Formação técnica voltada aos fundamentos de programação, lógica de desenvolvimento, algoritmos, estrutura de dados e bancos de dados relacionais. Desenvolvimento de aplicações práticas com foco em versionamento, boas práticas e resolução de problemas.',
        technologiesTitle: 'Principais Tecnologias & Ferramentas',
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
          'O TOEIC® Listening and Reading é uma certificação internacional padronizada pela ETS que avalia a proficiência em língua inglesa em contextos corporativos e profissionais globais. A pontuação de 920 em 990 pontos valida ampla compreensão auditiva e de leitura, capacidade de conduzir reuniões, redigir documentações técnicas e comunicar-se com desenvoltura no ambiente profissional internacional.',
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
