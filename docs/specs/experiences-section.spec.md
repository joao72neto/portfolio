# Spec: experiences-section

## 1. Visão Geral

- **Objetivo:** Desacoplar a seção de experiências de `src/pages/Home.tsx` para um componente dedicado `Experiences.tsx` em `src/components/sections/Experiences/Experiences.tsx`, estruturando uma linha do tempo (timeline) vertical alinhada a cards de experiência profissional com dados mockados. A especificação prioriza o layout, a hierarquia visual e a progressão cronológica da timeline, preparando a base para futuras expansões de detalhamento.
- **Público/Atores:** Visitantes do portfólio (recrutadores, desenvolvedores e potenciais clientes/parceiros) que desejam visualizar rapidamente a trajetória profissional em ordem cronológica, e o proprietário do portfólio que mantém os dados das experiências.

## 2. Requisitos Funcionais (RF)

- **RF-01: Desacoplamento e Organização de Pastas:** A renderização do conteúdo da seção de experiências (`#experience`) em `src/pages/Home.tsx` deve ser delegada a um componente dedicado `Experiences.tsx` localizado em `src/components/sections/Experiences/Experiences.tsx`, agrupando eventuais subcomponentes (como card de experiência e componente da timeline), hooks ou utilitários específicos dentro da pasta `src/components/sections/Experiences/`.
- **RF-02: Estrutura de Timeline Vertical:** A seção deve apresentar uma linha do tempo vertical contínua posicionada à esquerda da lista de cards (tanto em desktop quanto em mobile), com marcadores (nós/pontos) alinhados verticalmente a cada card para representar a progressão das experiências.
- **RF-03: Ordenação e Destaque do Item Mais Recente:** As experiências devem ser exibidas em ordem cronológica decrescente (mais recente no topo), podendo o marcador/item mais recente receber um destaque visual diferenciado na timeline em relação aos anteriores.
- **RF-04: Conteúdo do Card de Experiência:** Cada card da timeline deve exibir:
  - Logo da empresa (com fallback para um ícone genérico de empresa enquanto as imagens reais das logos não estiverem disponíveis).
  - Cargo ocupado como título principal do card.
  - Nome da empresa.
  - Período de atuação (ex.: `04/2025 - 04/2026`).
  - Exibição parcial da descrição da experiência, controlada por limite visual de linhas (truncamento visual), sem poluir o layout do card.
- **RF-05: Dados Mockados e Internacionalização:** O conteúdo dos cards pode permanecer mockado, mantendo compatibilidade com o sistema de internacionalização existente (`LanguageContext` / `t()`) para títulos, descrições e rótulos da seção.
- **RF-06: Integração Visual com o Design System:** A seção, a linha do tempo e os cards devem respeitar os tokens de cor, tipografia, espaçamento e suporte aos temas (`light` e `dark`) já utilizados na aplicação, mantendo o cabeçalho da seção (`SectionHeader`) e animações de entrada (`RevealBlock`) coerentes com as demais seções.

## 3. Regras de Negócio e Casos de Borda (Edge Cases)

### Regras de Negócio

- **RN-01: Escopo da Tela/Modal de Detalhes:** A expansão do card ou abertura de tela/modal para visualizar descrição completa, tecnologias utilizadas e informações adicionais **não** faz parte do escopo desta especificação. Os cards devem focar exclusivamente na apresentação resumida dentro da timeline.
- **RN-02: Foco na Timeline:** A linha do tempo vertical e seu alinhamento com os cards são os elementos centrais da seção, devendo manter clareza visual da progressão entre as experiências.
- **RN-03: Fallback de Logo:** Enquanto não houver imagem/logo cadastrada para uma empresa, o card deve renderizar automaticamente o ícone de fallback de empresa no espaço destinado à logo, sem quebrar o alinhamento do cabeçalho do card.

### Casos de Borda & Tratamento de Erros

- **EC-01: Falha ou Ausência de Imagem de Logo:** Caso a URL/asset da logo da empresa não exista ou falhe ao carregar, o componente deve exibir o ícone de fallback de empresa mantendo as mesmas dimensões e proporções reservadas para a logo.
- **EC-02: Descrições Longas:** Caso o texto de descrição de uma experiência ultrapasse o limite visual definido no card, o texto deve ser truncado visualmente com reticências de forma limpa, preservando o texto integral nos dados para uso futuro, a altura equilibrada dos cards e o alinhamento com a timeline.
- **EC-03: Responsividade (Mobile vs. Desktop):** Em telas menores (mobile), a linha do tempo vertical permanece posicionada à esquerda dos cards com espaçamento adaptado para evitar overflow horizontal, mantendo a legibilidade de período, cargo, empresa, logo/fallback e descrição parcial.
- **EC-04: Lista com Apenas Uma ou Nenhuma Experiência:** Caso haja apenas uma experiência na lista, a timeline deve manter o marcador alinhado ao card sem sobras visuais quebradas; caso a lista esteja vazia, a seção não deve quebrar a renderização da página.
- **EC-05: Preferência de Movimento Reduzido (`prefers-reduced-motion`):** As animações de revelação ou transição da timeline e dos cards devem respeitar a preferência de movimento reduzido do sistema.

## 4. Critérios de Aceite (Definition of Done)

- [ ] O componente `Experiences.tsx` está criado em `src/components/sections/Experiences/Experiences.tsx` (com eventuais subcomponentes/hooks na mesma pasta) e integrado à seção `#experience` em `src/pages/Home.tsx`.
- [ ] Uma linha do tempo vertical é exibida à esquerda dos cards (em desktop e mobile), com marcadores visualmente alinhados a cada card de experiência.
- [ ] As experiências são exibidas em ordem cronológica decrescente, com destaque visual no marcador/item mais recente.
- [ ] Cada card exibe logo da empresa (ou fallback com ícone de empresa), cargo como título, nome da empresa, período e descrição limitada visualmente por número de linhas.
- [ ] Não há implementação de modal/tela de expansão ou detalhes completos nos cards (fora de escopo).
- [ ] O layout funciona corretamente nos temas `light` e `dark` e em resoluções mobile e desktop sem overflow horizontal.
- [ ] A aplicação compila sem erros de TypeScript (`npm run build`) e passa na verificação do linter (`npm run lint`).

## 5. Perguntas Adicionais / Pontos em Aberto

- **N/A:** Todas as definições de organização de arquivos, ordenação, responsividade da timeline e truncamento visual da descrição foram alinhadas e incorporadas aos requisitos.
