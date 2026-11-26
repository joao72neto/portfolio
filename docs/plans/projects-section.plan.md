# Plano de Implementação: Estrutura Oficial da Seção de Projetos

Este plano estabelece a estratégia técnica para implementar a estrutura oficial da seção de projetos do portfólio, em conformidade com a especificação [docs/specs/projects-section.spec.md](file:///home/joao72neto/coding/portfolio/docs/specs/projects-section.spec.md). A seção será extraída de `Home.tsx` para um novo componente de página `src/pages/Projects.tsx`, incorporando um card de destaque em largura total com layout dividido e carrossel dinâmico com autoplay, além de um container de carrossel por drag/swipe exibindo 3 cards padrão simultâneos em desktop com miniaturas interativas baseadas no componente React Bits Carousel (`aspectRatio={16/9}`).

---

## 1. Abordagem e Decisões Técnicas

### 1.1 Desacoplamento da Seção (`src/pages/Projects.tsx`)
- **Motivação:** Seguir o padrão já consolidado em `About.tsx`, mantendo `Home.tsx` como orquestrador de alto nível com seções limpas.
- **Estrutura:** `src/pages/Projects.tsx` encapsula o `<Card>` principal da seção, o cabeçalho `<SectionHeader number="02" ... />`, o Card de Destaque e o Carrossel dos Cards Padrão.

### 1.2 Componente React Bits Carousel (TS-CSS)
- **Localização:** `src/components/ui/Carousel/Carousel.tsx` e `src/components/ui/Carousel/Carousel.css`.
- **Dependências:** O componente oficial do React Bits utiliza `@hugeicons/react` e `@hugeicons/core-free-icons`. Instalaremos ambos via `npm install @hugeicons/react @hugeicons/core-free-icons`.
- **Proporção (Aspect Ratio):** Fixada em 16:9 (`aspectRatio={16/9}`) tanto no card de destaque quanto nos cards padrão, ideal para mockups e capturas de telas de sistemas.
- **Sincronização de Tema:** O tema resolvido (`light` ou `dark`) será obtido do hook `useTheme()` do `ThemeContext` e repassado para a propriedade `theme` do Carousel, garantindo alternância consistente em tempo real.

### 1.3 Card de Destaque (Featured Project)
- **Componente:** `src/components/sections/FeaturedProjectCard.tsx`.
- **Layout:**
  - Em telas grandes (`lg:grid lg:grid-cols-2 lg:gap-8 items-center`): Lado esquerdo com badge "Destaque" (`bg-primary/10 text-primary`), título em destaque (`text-2xl sm:text-3xl font-bold text-foreground`), descrição aprofundada e badges de tecnologias (`TechBadge`); lado direito com `<Carousel />` operando com `autoplay={true}`, `autoplayDelay={3500}`, `loop={true}`, `pauseOnHover={true}` e `indicator="bars"`.
  - Em telas menores (`flex flex-col gap-6`): Layout empilhado verticalmente, garantindo proporção e legibilidade.

### 1.4 Container de Carrossel de Cards Padrão (Drag/Swipe)
- **Componente:** `src/components/sections/ProjectsCardsCarousel.tsx`.
- **Navegação:** Implementado com gestos de arraste (drag com mouse no desktop) e deslizamento (swipe touch em dispositivos móveis) utilizando eventos de ponteiro nativos (`pointerdown`, `pointermove`, `pointerup`), sem dependência de bibliotecas externas pesadas.
- **Largura Responsiva dos Cards (3 em Desktop):**
  - Desktop (`lg` >= 1024px): 3 cards visíveis simultâneos (`w-[calc((100%-2rem)/3)]`).
  - Tablet (`sm` >= 640px): 2 cards visíveis (`w-[calc((100%-1rem)/2)]`).
  - Mobile: 1 card com respiro lateral para visualização do fluxo (`w-[88%] sm:w-full`).
- **Isolamento de Eventos (RN-02):** A área de miniatura do `ProjectCard` intercepta eventos de ponteiro e clique para que a troca de imagens da miniatura não dispare o arraste do carrossel geral de cards padrão.

### 1.5 Internacionalização (i18n) e Mocks Realistas
- Atualização em `src/locales/types.ts`, `src/locales/pt.ts` e `src/locales/en.ts`.
- Mocks alinhados com a trajetória real de João Neto descrita em `About.tsx`:
  - **Destaque:** *Flowmodoro* (app de foco offline-first para web e Android).
  - **Padrão 1:** *Job Track* (PWA para gerenciamento de candidaturas a vagas).
  - **Padrão 2:** *E-Commerce Full Stack* (plataforma de e-commerce com testes automatizados e Spring Boot).
  - **Padrão 3:** *Freelance Platform PoC* (plataforma para contratação de designers freelancers).
- Cada projeto conterá uma galeria de imagens/mockups demonstrativos com textos alternativos (alt).

---

## 2. Passos de Implementação

### Passo 1: Instalação de Dependências e Integração do React Bits Carousel
- **Arquivos:**
  - `package.json`
  - `src/components/ui/Carousel/Carousel.tsx` (Novo)
  - `src/components/ui/Carousel/Carousel.css` (Novo)
- **Lógica:**
  - Executar `npm install @hugeicons/react @hugeicons/core-free-icons`.
  - Criar `Carousel.tsx` e `Carousel.css` com a implementação TypeScript TS-CSS fornecida na especificação.
- **Verificação:** Executar `npm run build` para garantir resolução de tipos do componente.

### Passo 2: Estrutura de Tipos e Dicionários de Internacionalização (i18n)
- **Arquivos:**
  - `src/locales/types.ts`
  - `src/locales/pt.ts`
  - `src/locales/en.ts`
- **Lógica:**
  - Definir interfaces `ProjectImageItem`, `ProjectItemData` e atualizar `ProjectsTexts`.
  - Adicionar dados mockados completos em português e inglês para o projeto em destaque e os 3 projetos padrão.
- **Verificação:** Executar `npm run build` para validar consistência dos tipos no dicionário.

### Passo 3: Criação do Card de Destaque (`FeaturedProjectCard.tsx`)
- **Arquivos:**
  - `src/components/sections/FeaturedProjectCard.tsx` (Novo)
- **Lógica:**
  - Criar card destacado com layout split de duas colunas em desktop e empilhado em mobile.
  - Integrar o carrossel React Bits com `aspectRatio={16/9}`, `autoplay={true}`, `loop={true}`, `pauseOnHover={true}`.
  - Exibir badge de destaque, título, descrição detalhada e tags de tecnologias.
- **Verificação:** Testar tipagem e checagem de linter.

### Passo 4: Refatoração do `ProjectCard.tsx` e Criação do Carrossel Horizontal
- **Arquivos:**
  - `src/components/sections/ProjectCard.tsx` (Modificado)
  - `src/components/sections/ProjectsCardsCarousel.tsx` (Novo)
- **Lógica:**
  - No `ProjectCard`: substituir a área cinza estática pelo componente `<Carousel />` com `aspectRatio={16/9}`, `autoplay={false}`, controles manuais ativados e isolamento de eventos de arraste.
  - No `ProjectsCardsCarousel`: criar o container com drag/swipe touch/mouse, distribuindo 3 cards por view em desktop, 2 em tablet e 1 em mobile.
- **Verificação:** Testar comportamento de arraste do container e interação individual das miniaturas sem interferência mútua.

### Passo 5: Criação de `src/pages/Projects.tsx` e Integração em `Home.tsx`
- **Arquivos:**
  - `src/pages/Projects.tsx` (Novo)
  - `src/pages/Home.tsx` (Modificado)
- **Lógica:**
  - Montar a página `Projects.tsx` integrando `SectionHeader`, `FeaturedProjectCard` e `ProjectsCardsCarousel`.
  - Atualizar `src/pages/Home.tsx` para importar `<Projects />` e renderizá-lo dentro de `<Section id="projects" nextSection="experience">`.
  - Remover código e imports mockados obsoletos de `Home.tsx`.
- **Verificação:** Executar `npm run build` e `npm run lint`.

---

## 3. Casos de Borda e Mitigação de Riscos

1. **Conflito de Eventos de Arraste (Nested Drag):**
   - *Risco:* O arraste da miniatura (React Bits Carousel) pode acionar acidentalmente o arraste do container geral de cards padrão.
   - *Mitigação:* Interceptar `onPointerDown` e `onPointerMove` no container da miniatura com `e.stopPropagation()`, garantindo que o gesto na imagem manipule apenas o carrossel interno.
2. **Prevenção de Quebra de Rolagem Vertical da Página:**
   - *Risco:* Um arraste na diagonal pode travar a rolagem vertical natural do portfólio.
   - *Mitigação:* Usar `touch-action: pan-y` no container horizontal e validar se o deslocamento horizontal `Math.abs(dx) > Math.abs(dy)` antes de iniciar o arraste do carrossel.
3. **Acessibilidade e Redução de Movimento:**
   - *Risco:* Usuários com sensibilidade a movimentos contínuos podem ser afetados pelo autoplay.
   - *Mitigação:* Respeitar a media query `(prefers-reduced-motion: reduce)`, desativando o autoplay do card de destaque nesses cenários.

---

## 4. Mapeamento dos Critérios de Aceite da Spec

| Critério de Aceite da Spec | Como será atendido |
| :--- | :--- |
| `Projects.tsx` criado em `src/pages/Projects.tsx` e incorporado a `Home.tsx` | Passo 5: Criação do componente e substituição do mock inline em `Home.tsx`. |
| Card de destaque ocupa 100% da largura do contêiner | Passo 3: `FeaturedProjectCard` estilizado com `w-full` no topo da seção. |
| Card de destaque com divisão texto/carrossel em desktop e empilhado em mobile | Passo 3: Grid de 2 colunas no desktop (`lg:grid-cols-2`) e flex col no mobile. |
| Carrossel do destaque com autoplay, loop e pausa sob hover/foco | Passos 1 e 3: Propriedades `autoplay`, `autoplayDelay={3500}`, `loop` e `pauseOnHover` configuradas no Carousel. |
| Cards padrão em estrutura de carrossel horizontal por drag/swipe | Passo 4: Implementação do `ProjectsCardsCarousel` com listeners de arraste por ponteiro. |
| Carrossel horizontal exibe 3 cards visíveis por vez em desktop (>= 1024px) | Passo 4: Classes de layout `lg:w-[calc((100%-2rem)/3)]` para visualização simultânea de 3 cards. |
| Cards padrão com miniatura interativa de carrossel na proporção 16:9 | Passo 4: `ProjectCard` atualizado com `<Carousel aspectRatio={16/9} />`. |
| Miniaturas utilizam React Bits Carousel integrado ao tema em `styles.css` | Passos 1 e 4: Tema dinâmico repassado ao componente Carousel via `ThemeContext`. |
| Textos tipados em `types.ts`, traduzidos em `pt.ts`/`en.ts` e consumidos via `t()` | Passo 2: Estruturação completa em `src/locales/`. |
| Interação com miniatura não interfere no carrossel de cards nem dispara navegação | Passo 4: Isolamento de propagação de eventos no `ProjectCard`. |
| Compilação limpa em `npm run build` e `npm run lint` | Validação contínua a cada passo do plano. |

---

## 5. Plano de Verificação

### Verificação Automatizada
```bash
npm run build
npm run lint
```

### Verificação Manual
1. Abrir o navegador em `http://localhost:3000/#projects`.
2. Validar que o Card de Destaque ocupa a largura total e apresenta texto à esquerda e carrossel de telas à direita.
3. Observar o autoplay contínuo do destaque e verificar que ele pausa ao passar o mouse por cima.
4. Validar que os cards padrão estão posicionados abaixo do destaque e mostram 3 cards em tela cheia (desktop).
5. Arrastar o carrossel de cards padrão para esquerda e direita, confirmando fluidez e snap.
6. Folhear as imagens dentro da miniatura de um card padrão, confirmando que a troca ocorre sem arrastar o container pai.
7. Alternar o idioma para Inglês e verificar a tradução de todos os textos.
8. Alternar para o tema Claro e verificar se as cores e contrastes dos carrosséis respondem adequadamente.
