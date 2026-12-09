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
        paragraph1:
          'Na minha formação, tive contato com diversas linguagens de programação, além de conceitos e processos de engenharia de software. Um dos principais projetos acadêmicos foi na área de dados: normalizamos dados de uma concessionária de veículos, modelamos o banco em Oracle e colaboramos com uma turma da Pensilvânia. Entregamos auditoria de dados, consultas estratégicas, procedimentos para automatizar rotinas do banco e um dashboard em Power BI para gerar insights.',
        paragraph2:
          'Também desenvolvi um e-commerce full stack na disciplina de Laboratório de Engenharia de Software, com requisitos, documentação e testes automatizados, tendo o professor como cliente. No trabalho de graduação, eu e dois colegas criamos uma PoC full stack de uma plataforma de freelancers para designers, publicada em infraestrutura gratuita. Antes de desenvolver, conversamos com um designer para entender as dores da área e definir os requisitos.',
        technologiesTitle: 'Principais Tecnologias & Ferramentas',
      },
      senai: {
        institution: 'SENAI',
        degree: 'Técnico em Desenvolvimento de Sistemas',
        period: '2021 - 2022',
        status: 'Formação Técnica Concluída',
        paragraph1:
          'Formação técnica voltada aos fundamentos de programação, lógica de desenvolvimento, algoritmos e bancos de dados relacionais. Durante o curso, resolvi diversos exercícios de lógica de programação em Portugol e Python.',
        paragraph2:
          'Depois dessa base, trabalhei com persistência de dados em bancos relacionais (MySQL), da modelagem até a integração com a aplicação. O trabalho final foi uma aplicação web com operações de CRUD, desenvolvida em Java com JSP, usando HTML, CSS e JavaScript para a estrutura, a estilização e a lógica das páginas.',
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
        imageAlt:
          'Certificado oficial TOEIC® Listening and Reading de João Salvador Neto',
        imageCaption: 'Clique na imagem para visualizar em alta resolução',
      },
    },
  },
  projects: {
    title: 'Projetos',
    description:
      'Uma amostra dos projetos desenvolvidos e iniciativas em destaque.',
    featuredBadge: 'Projeto em Destaque',
    featured: {
      title: 'Flowmodoro',
      description:
        'Aplicação full stack de produtividade (web e Android) que equilibra foco e descanso, calculando os intervalos a partir do tempo de cada sessão. É offline-first: funciona sem internet e sincroniza quando a conexão volta. No Android, o timer roda em segundo plano com notificação ao fim da pausa.',
      tag: 'React · TypeScript · Tailwind CSS · Spring Boot · PostgreSQL · Dexie.js · Kotlin',
    },
    items: {
      jobtrack: {
        title: 'Job Track',
        description:
          'PWA criado para organizar minhas candidaturas durante a busca de emprego. Permite cadastrar vagas, filtrar por status (Aplicado, Entrevista, Aprovado, Reprovado...) e sincronizar os dados com o Google Drive via OAuth.',
        tag: 'Next.js · TypeScript · Tailwind CSS · Google OAuth 2.0',
      },
      ecommerce: {
        title: 'WebLibrary',
        description:
          'WebLibrary é um e-commerce de livros feito na disciplina de Laboratório de Engenharia de Software da Fatec Mogi das Cruzes. Permite gerenciar livros, clientes e vendas, e conta com um chatbot de IA (Gemini) que recomenda livros com base nos dados do sistema.',
        tag: 'JavaScript · Node.js · MySQL',
      },
      freelance: {
        title: 'QuickDraft',
        description:
          'QuickDraft é uma plataforma de trabalho freelancer, feita como Trabalho de Graduação da Fatec Mogi das Cruzes. Reúne perfis e portfólios, propostas, avaliações e chat entre clientes e freelancers.',
        tag: 'React · ASP.NET · TypeScript · PostgreSQL · Tailwind CSS',
      },
    },
    cardPreview: 'Preview do Projeto {{number}}',
    cardTitle: 'Projeto em Destaque {{number}}',
    cardDescription:
      'Descrição mockada do projeto contendo detalhes arquiteturais, tecnologias utilizadas e impacto gerado no negócio.',
    details: {
      backToProjects: 'Voltar para projetos',
      technologiesTitle: 'Tecnologias Utilizadas',
      notFoundTitle: 'Projeto não encontrado',
      notFoundDescription:
        'O projeto solicitado não foi encontrado ou não está mais disponível.',
      visitDeploy: 'Visitar aplicação',
      viewSource: 'Código fonte',
      downloadAndroid: 'Baixar para Android',
    },
  },
  experience: {
    title: 'Experiência',
    description:
      'Trajetória profissional e histórico de atuação na área de tecnologia.',
    items: {
      mestresDaWeb: {
        role: 'Estagiário em Desenvolvimento Front-end',
        period: '10/2025 - 04/2026',
        description:
          'Atuei como desenvolvedor front-end, responsável pelas interfaces dos projetos da empresa. Utilizei Next.js, com Tailwind CSS ou Styled Components na estilização, TanStack Query na integração com APIs REST e React Hook Form na construção dos formulários.\n\nContribuí em 5 projetos. Em 3 deles, participei de todo o processo, da estruturação inicial à integração completa. Em outro, entrei com o desenvolvimento já em andamento, refatorando fluxos existentes e dando continuidade à interface. No Protecin, um sistema legado em produção, implementei novas funcionalidades preservando o que já estava em funcionamento.\n\nTrabalhei em proximidade com os times de QA e desenvolvimento, ajudando a esclarecer fluxos e a identificar bugs antes que chegassem ao cliente. O processo seguia Kanban, com as atividades gerenciadas no Asana.',
        projects: {
          project1: {
            title: 'Projeto Corporativo 1',
            description:
              'Descrição mockada do projeto 1 desenvolvido na Mestres da Web, detalhando responsabilidades de front-end, integração com APIs REST e organização de fluxos de interface.',
          },
          project2: {
            title: 'Projeto Corporativo 2',
            description:
              'Descrição mockada do projeto 2 desenvolvido na Mestres da Web, com foco na estruturação inicial da aplicação, estilização responsiva e validação de formulários.',
          },
          project3: {
            title: 'Projeto Corporativo 3',
            description:
              'Descrição mockada do projeto 3 desenvolvido na Mestres da Web, envolvendo implementação completa de telas, gerenciamento de estado assíncrono e alinhamento com QA.',
          },
          project4: {
            title: 'Projeto Corporativo 4',
            description:
              'Descrição mockada do projeto 4 na Mestres da Web, onde participei da refatoração de fluxos existentes e continuidade da evolução visual e funcional da interface.',
          },
          project5: {
            title: 'Protecin (Sistema Legado)',
            description:
              'Descrição mockada da atuação no sistema legado Protecin em produção, implementando novas funcionalidades e mantendo a estabilidade dos módulos já existentes.',
          },
        },
      },
      muralis: {
        role: 'Estagiário em Desenvolvimento Fullstack',
        period: '07/2025 - 10/2025',
        description:
          'Durante o programa de estágio, atuei no ciclo completo de uma aplicação de gerenciamento de finanças pessoais, desde a definição do MVP até o deploy em produção. Isso incluiu desenvolvimento de back-end e front-end, elaboração da documentação e apresentação final dos resultados para a empresa.\n\nO grande diferencial do produto era a análise geográfica de gastos: cada lançamento financeiro era registrado junto com sua localização, o que permitia ao usuário identificar em quais regiões suas despesas estavam concentradas.\n\nNa parte técnica, o back-end foi construído com Spring Boot e PostgreSQL, e o front-end com React. Para o processamento espacial dos dados de localização, utilizei ArcGIS. O deploy foi realizado na AWS com Nginx. A documentação e a apresentação seguiram os templates da empresa, e todo o processo foi conduzido com Scrum, gerenciado no Azure DevOps.',
        projects: {
          project1: {
            title: 'Aplicação de Finanças Pessoais com Análise Geográfica',
            description:
              'Descrição mockada do projeto fullstack desenvolvido na Muralis, integrando registro financeiro com dados espaciais via ArcGIS, Spring Boot, PostgreSQL e React.',
          },
        },
      },
    },
    details: {
      backToExperiences: 'Voltar para experiências',
      technologiesTitle: 'Tecnologias Utilizadas',
      projectsTitle: 'Projetos na Empresa',
      visitCompany: 'Visitar site da empresa',
      notFoundTitle: 'Experiência não encontrada',
      notFoundDescription:
        'A experiência solicitada não foi encontrada ou não está mais disponível.',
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
    previousSlide: 'Slide anterior',
    nextSlide: 'Próximo slide',
  },
}
