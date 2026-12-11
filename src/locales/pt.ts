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
      spinly: {
        title: 'Spinly',
        description:
          'Aplicação desenvolvida com React Native, TypeScript e Expo para auxiliar na tomada de decisões de forma dinâmica e interativa. Permite criar, editar e organizar múltiplas roletas personalizadas, adicionar itens com pesos individuais para influenciar as probabilidades de sorteio e configurar cores para cada opção. Durante a execução, também é possível ativar ou desativar determinadas opções e ocultar temporariamente itens já sorteados. Conta ainda com animações fluidas, feedback tátil durante a rotação e persistência local dos dados no dispositivo.',
        tag: 'React Native · TypeScript · Expo',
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
          'Atuei como desenvolvedor front-end, responsável pelas interfaces dos projetos da empresa. Utilizei Next.js, com Tailwind CSS ou Styled Components na estilização, TanStack Query na integração com APIs REST e React Hook Form na construção dos formulários.\n\nContribuí em 5 projetos. Em 3 deles, participei desde a estruturação inicial e implementei toda a interface; em um desses projetos, também realizei a integração completa com a API, enquanto nos outros dois a integração foi parcial. Em outro, entrei com o desenvolvimento já em andamento, refatorando fluxos existentes e dando continuidade à interface. No Protecin, um sistema legado em produção, implementei novas funcionalidades preservando o que já estava em funcionamento.\n\nTrabalhei em proximidade com os times de QA e desenvolvimento, ajudando a esclarecer fluxos e a identificar bugs antes que chegassem ao cliente. O processo seguia Kanban, com as atividades gerenciadas no Asana.',
        projects: {
          project1: {
            title: 'GTI Express - Centro de Distribuição',
            description:
              'Aplicação voltada ao gerenciamento de pacotes em um centro de distribuição de e-commerce. O sistema permite o cadastro e escaneamento de pacotes, aplicação de filtros, realização de buscas, integração com outros módulos e autenticação de usuários.\n\nFui responsável pela implementação das interfaces do módulo de centro de distribuição desde a sua base, desenvolvendo as telas e seus fluxos. Posteriormente, realizei a integração com a API, preparando o módulo para uma futura implantação.\n\nAs principais tecnologias utilizadas foram Next.js, Tailwind CSS, Styled-components e TanStack Query.',
          },
          project2: {
            title: 'S4Y (Stay for You) - Web Hóspede',
            description:
              'Aplicação para reserva de hospedagens, com proposta semelhante à do Airbnb. Entre suas funcionalidades estavam a visualização de acomodações em um mapa, filtros por preço e localização, fluxo de checkout para pagamentos, galeria de fotos das hospedagens, autenticação para múltiplos usuários e visualização de prévias das acomodações por usuários não autenticados.\n\nParticipei do desenvolvimento da aplicação desde o início, implementando suas interfaces e fluxos. A integração com a API não foi totalmente concluída, pois fui remanejado para outro projeto durante o desenvolvimento.\n\nForam utilizadas tecnologias como Next.js, Tailwind CSS, TanStack Query, Context API e React Hook Form.',
          },
          project3: {
            title: 'Conectpront',
            description:
              'Sistema para acompanhamento médico e gerenciamento de consultas. Atuei no módulo administrativo, responsável por configurar funcionalidades que se refletem nos demais módulos do sistema. Entre os recursos disponíveis estavam o gerenciamento de consultas, a configuração de fluxos de chatbot, a geração de relatórios e a autenticação de usuários.\n\nParticipei da construção das interfaces utilizando Next.js e Tailwind CSS desde o início do projeto, concluindo a implementação das telas e dos fluxos da aplicação. A integração com a API foi realizada parcialmente, contemplando os fluxos de autenticação.\n\nAs principais tecnologias utilizadas foram Next.js, Tailwind CSS e TanStack Query.',
          },
          project4: {
            title: 'Krros',
            description:
              'Sistema voltado à venda de automóveis, que já estava em andamento quando entrei no projeto.\n\nMinha atuação foi concentrada principalmente na refatoração e organização do código, extraindo componentes reutilizáveis das telas, padronizando as cores do tema e resolvendo diversas pendências relacionadas à qualidade e manutenção da aplicação.',
          },
          project5: {
            title: 'Protecin',
            description:
              'Sistema legado da empresa, no qual participei da implementação de novas telas e funcionalidades para o cadastro e gerenciamento de equipamentos, como hidrantes e portas corta-fogo.\n\nApós a implementação das interfaces e funcionalidades, também realizei a integração com a API e participei da validação das entregas junto à equipe de QA.',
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
            title: 'Minhas Finanças',
            description:
              'Aplicação fullstack para controle de finanças pessoais, desenvolvida como parte do programa de estágio da empresa Muralis. O sistema permite o cadastro e gerenciamento de lançamentos financeiros, visualização geográfica dos dados, importação e exportação de informações para backup e autenticação para múltiplos usuários.\n\nAtuei no desenvolvimento da aplicação utilizando React, Java Spring, PostgreSQL e ArcGIS. O projeto foi implantado na AWS para a apresentação final à empresa.',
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
    switchToLight: 'Mudar para modo claro',
    switchToDark: 'Mudar para modo escuro',
    switchToPortuguese: 'Mudar idioma para Português',
    switchToEnglish: 'Mudar idioma para Inglês',
    openMenu: 'Abrir menu',
    closeMenu: 'Fechar menu',
    scrollNext: 'Avançar para a próxima seção',
    sectionIndicator: 'Indicador de seções',
    scrollToSection: 'Ir para seção {{section}}',
    previousSlide: 'Slide anterior',
    nextSlide: 'Próximo slide',
    seeMore: 'Ver mais',
    seeLess: 'Ver menos',
  },
}
