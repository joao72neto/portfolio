# Spec: projects-section

## 1. Visão Geral

- **Objetivo:** Estabelecer a estrutura oficial da seção de projetos do portfólio por meio de um componente dedicado (`src/pages/Projects.tsx`), destacando um projeto principal com carrossel dinâmico e autoplay no topo, seguido por um carrossel de projetos padrão cujas miniaturas utilizam carrosséis de imagens interativos (React Bits Carousel), com suporte completo a internacionalização (i18n) e alinhamento visual aos temas da aplicação.
- **Público/Atores:** Visitantes do portfólio (recrutadores, desenvolvedores e potenciais parceiros) que desejam explorar os projetos e suas telas de forma dinâmica e interativa sem sair da página principal, e o proprietário do portfólio que gerencia a exibição e os dados dos projetos.

## 2. Requisitos Funcionais (RF)

- **RF-01: Desacoplamento da Seção:** A seção de projetos em `Home.tsx` deve ser desacoplada, delegando sua renderização a um componente dedicado denominado `Projects.tsx` localizado em `src/pages/Projects.tsx`, mantendo a página `Home.tsx` enxuta e organizada.
- **RF-02: Card de Destaque (Featured Project):** O topo da seção deve exibir um card de destaque fixado ocupando toda a largura disponível do contêiner pai (`w-full`), composto por layout dividido em duas áreas principais:
  - Lado esquerdo: título do projeto, badge identificadora de destaque e descrição textual do projeto.
  - Lado direito: carrossel dinâmico de pré-visualização de imagens do projeto.
- **RF-03: Carrossel Dinâmico do Card de Destaque:** O carrossel do card de destaque deve avançar as imagens automaticamente (autoplay) em intervalos regulares, sem depender exclusivamente da intervenção do usuário, mantendo suporte a repetição contínua (loop).
- **RF-04: Carrossel de Projetos Padrão (Container):** Diretamente abaixo do card de destaque, o sistema deve apresentar uma estrutura de carrossel horizontal contendo os cards dos projetos padrão, com navegação primária via gestos de arraste e deslizamento (drag/swipe), exibindo 3 cards visíveis simultaneamente em telas desktop (resoluções a partir de 1024px) e adaptando-se proporcionalmente em tablets e smartphones.
- **RF-05: Estrutura dos Cards Padrão:** Cada card padrão exibido no carrossel inferior deve conter:
  - Área superior de miniatura composta por um carrossel interativo de imagens daquele projeto em proporção 16:9.
  - Título do projeto.
  - Descrição resumida do projeto.
- **RF-06: Miniatura com Carrossel Interativo (React Bits Carousel):** A área de thumbnail de cada projeto (no card de destaque e nos cards padrão) deve utilizar o componente React Bits Carousel (TS-CSS) configurado na proporção de aspecto 16:9 (`aspectRatio={16/9}`), permitindo ao visitante navegar pelas telas e capturas do projeto diretamente no card sem abrir uma nova página.
- **RF-07: Comportamento dos Carrosséis de Miniatura nos Cards Padrão:** Os carrosséis de imagens contidos nas miniaturas dos cards padrão devem ser interativos (via arraste/swipe ou controles de navegação), permanecendo estáticos por padrão (sem autoplay) para evitar múltiplos elementos competindo visualmente na tela.
- **RF-08: Internacionalização Completa (i18n):** Todos os textos exibidos na seção (título da seção, descrição da seção, títulos dos projetos, descrições, rótulos de destaque e textos de acessibilidade dos carrosséis) devem estar devidamente tipados em `src/locales/types.ts` e traduzidos em `src/locales/pt.ts` e `src/locales/en.ts`, consumidos através da função `t()` do `LanguageContext.tsx`.
- **RF-09: Integração com o Tema da Aplicação:** Os carrosséis e cards devem integrar-se às variáveis e tokens de cores da aplicação definidos em `src/styles.css` (suporte consistente aos modos `light` e `dark`).

## 3. Regras de Negócio e Casos de Borda (Edge Cases)

### Regras de Negócio

- **RN-01: Não Redirecionamento Inicial (Fora de Escopo):** O clique nos cards para transição rumo a telas de detalhamento com informações aprofundadas (código fonte, downloads, tecnologias detalhadas) não integra o escopo desta especificação e não deve disparar rotas inexistentes ou quebrar o fluxo de navegação.
- **RN-02: Isolamento de Eventos (Event Bubbling):** Interações nos carrosséis de miniaturas (clique em setas de navegação, arraste/drag de slides, clique em indicadores) não devem propagar eventos de clique que possam acionar a ação do card pai ou interferir no arraste do carrossel pai de projetos.
- **RN-03: Autoplay Restrito ao Card de Destaque:** Apenas o carrossel do card principal possui avanço automático de imagens ativo por padrão; os carrosséis de miniaturas dos cards secundários operam exclusivamente sob demanda do usuário.
- **RN-04: Estrutura de Dados Mockados:** Os dados dos projetos e de suas respectivas galerias de imagens devem ser organizados em estruturas tipadas no código, facilitando futuras conexões com APIs ou arquivos estáticos de produção.
- **RN-05: Responsividade do Layout Dividido:** No card de destaque, o layout lado a lado deve reorganizar-se em coluna vertical empilhada em dispositivos móveis e telas menores, assegurando legibilidade dos textos e proporção das imagens.
- **RN-06: Distribuição Visual dos Cards Padrão:** O carrossel container dos cards padrão deve acomodar 3 cards em desktop com espaçamento uniforme (gap), permitindo rolagem fluida e snap alinhado ao fluxo de drag/swipe do usuário.

### Casos de Borda & Tratamento de Erros

- **EC-01: Galeria com Apenas uma Imagem:** Se um projeto possuir somente uma imagem cadastrada em sua galeria de miniaturas, o carrossel deve se comportar como uma imagem estática convencional, desabilitando autoplay e ocultando setas e indicadores de navegação.
- **EC-02: Preferência de Movimento Reduzido (`prefers-reduced-motion`):** Quando a configuração do sistema do usuário exigir redução de movimento, o autoplay do card de destaque deve ser suspenso e as transições entre slides devem ocorrer sem animações bruscas de aceleração.
- **EC-03: Pausa do Autoplay em Interação:** O carrossel automático do card de destaque deve pausar sua rotação quando o usuário posicionar o cursor sobre ele (hover), durante o arraste manual (drag/touch) ou quando receber foco via teclado, retomando suavemente após o término da interação.
- **EC-04: Conflito de Rolagem em Dispositivos de Toque:** O gesto de arraste horizontal no carrossel de projetos padrão ou nas miniaturas não deve bloquear a rolagem vertical natural da página quando o usuário estiver rolando o conteúdo do portfólio.
- **EC-05: Falha no Carregamento de Imagens:** Caso uma imagem da galeria não possa ser carregada, deve ser renderizado um placeholder sutil baseado no design system, mantendo a integridade visual do card.

## 4. Critérios de Aceite (Definition of Done)

- [ ] O componente `Projects.tsx` é criado em `src/pages/Projects.tsx` e incorporado à seção `#projects` em `src/pages/Home.tsx`.
- [ ] O card de destaque ocupa toda a largura disponível no topo da seção de projetos.
- [ ] O card de destaque exibe título e descrição à esquerda e o carrossel de imagens à direita em telas desktop, adaptando-se para disposição vertical em telas mobile.
- [ ] O carrossel do card de destaque possui transição automática de slides (autoplay), pausa em hover/foco e suporte a loop contínuo.
- [ ] Os cards padrão são dispostos em uma estrutura de carrossel horizontal por arraste/swipe logo abaixo do card principal.
- [ ] O carrossel horizontal de cards padrão exibe 3 cards visíveis por vez em telas desktop (>= 1024px).
- [ ] Cada card padrão possui título, descrição resumida e um carrossel interativo de imagens na área de miniatura com proporção 16:9, navegável pelo usuário.
- [ ] As miniaturas utilizam a biblioteca/componente React Bits Carousel (`@react-bits/Carousel-TS-CSS`) adaptada às variáveis de tema da aplicação em `styles.css`.
- [ ] Todas as chaves textuais da seção de projetos estão tipadas em `src/locales/types.ts`, preenchidas em `src/locales/pt.ts` e `src/locales/en.ts`, e consumidas via hook `useLanguage` / função `t()`.
- [ ] A interação com o carrossel de miniaturas não interfere no arraste do carrossel de cards padrão nem dispara navegação prematura para páginas de detalhe.
- [ ] A aplicação compila sem erros de TypeScript (`npm run build`) e passa na verificação do linter (`npm run lint`).

## 5. Perguntas Adicionais / Pontos em Aberto

- **N/A:** Todas as definições de controle e layout foram alinhadas e incorporadas aos requisitos:
  - Navegação do carrossel de cards padrão definida como drag/swipe (arraste/deslize).
  - Capacidade do viewport em telas desktop fixada em 3 cards padrão visíveis simultaneamente.
  - Proporção (aspect ratio) das miniaturas de carrossel definida em 16:9.
