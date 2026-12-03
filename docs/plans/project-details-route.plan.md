# Plano de Implementação: Rota e Página de Detalhes do Projeto (`/projects/:id`)

Este plano detalha a estruturação da rota dinâmica `/projects/:id` no TanStack Router, a passagem e busca do projeto pelo parâmetro `projectId`, a exibição dos dados em `src/pages/ProjectDetails.tsx`, e o ajuste da interação de clique no `ProjectCard` para redirecionar apenas quando o clique ocorrer fora do carrossel de imagens e da lista de tecnologias.

---

## 1. Abordagem e Decisões Técnicas

### 1.1 Rota dinâmica com TanStack Router (`/projects/:id`)
- **Problema atual:** `src/routes/project-details.tsx` define uma rota estática (`/project-details`) sem parâmetros, e `ProjectsCardsCarousel.tsx` usa `<Link to="/project-details">` sem passar nenhum identificador do projeto.
- **Solução:**
  - Substituir `src/routes/project-details.tsx` por `src/routes/projects.$id.tsx` (convenção de file-based routing do TanStack Router para gerar a rota `/projects/:id`).
  - No componente da rota (`RouteComponent`), extrair `const { id } = Route.useParams()` e repassar para `<ProjectDetails projectId={id} />`.
  - Executar o build/dev do Vite para regenerar automaticamente `src/routeTree.gen.ts` com a nova rota tipada `/projects/$id`.

### 1.2 Busca de dados do projeto (`projectsData.ts`)
- **Problema atual:** `src/data/projectsData.ts` exporta `featuredProject` e `standardProjects` separadamente, sem uma função utilitária de busca por `id`.
- **Solução:**
  - Adicionar `export const allProjects: ProjectConfig[] = [featuredProject, ...standardProjects]` e `export function getProjectById(id: string): ProjectConfig | undefined`.
  - Isso centraliza a busca de projetos em um único ponto, permitindo que `ProjectDetails` encontre tanto projetos padrão quanto o projeto em destaque caso seja acessado diretamente pela URL `/projects/flowmodoro`.

### 1.3 Redirecionamento seletivo no `ProjectCard` (fora de tecnologias e carrossel de imagens)
- **Problema atual:**
  1. Em `ProjectsCardsCarousel.tsx`, `<Link to="/project-details">` envolve o `<ProjectCard />` inteiro. Como elementos interativos (carrossel de imagens e barra de tecnologias com scroll horizontal) estão dentro do `<Link>`, isso gera HTML inválido (`<a>` contendo controles interativos) e faz com que cliques ou arrastos na área de tecnologias disparem o redirecionamento.
  2. Em carrosséis com drag (mouse no Embla/Desktop ou `useDragScroll`), soltar o mouse após arrastar pode disparar um evento `click` indesejado.
- **Solução:**
  - Remover o `<Link>` que envolve `<ProjectCard />` em `ProjectsCardsCarousel.tsx`.
  - Passar o controle de navegação para o `ProjectCard` usando `useNavigate()` do `@tanstack/react-router` (ou via prop opcional `onNavigate` / link semântico no título):
    - O título (`<h3>`) do card pode conter um `<Link to="/projects/$id" params={{ id: project.id }}>` para manter acessibilidade semântica (navegação por teclado, leitores de tela e abrir em nova aba).
    - No `<Card>` raiz do `ProjectCard`, adicionar um handler `onClick` que navega para `/projects/$id` com `params: { id: project.id }` **somente se**:
      1. O clique **não** tiver ocorrido dentro de um elemento marcado com `[data-nested-carousel]` (`!(e.target as HTMLElement).closest('[data-nested-carousel]')`), cobrindo tanto o carrossel de imagens quanto o container de tecnologias (ambos já possuem `data-nested-carousel`).
      2. O clique **não** for resultado de um arrasto (drag) no container pai.
    - Garantir também `onClick={(e) => e.stopPropagation()}` e `onPointerDown={(e) => e.stopPropagation()}` no container de tecnologias em `ProjectCard.tsx` (assim como já existe no carrossel de imagens), evitando que o drag das tecnologias propague para o carrossel externo.
    - Aplicar `cursor-pointer` apenas nas áreas clicáveis (ou no card, mantendo `cursor-default` / `cursor-grab` nas áreas de mídia e tecnologias) para feedback visual claro ao usuário.

### 1.4 Estrutura da página `src/pages/ProjectDetails.tsx`
- Recebe `{ projectId: string }` via props (vindo de `src/routes/projects.$id.tsx`).
- Busca o projeto com `getProjectById(projectId)`.
- **Caso encontrado:** exibe uma estrutura consistente com o design system do portfólio (`Card`, `Carousel`, `TechBadge`, `useLanguage()`, `useTheme()`):
  - Botão/Link de voltar para a página inicial (`/`).
  - Tag/categoria do projeto (`t(project.tagKey)`), título (`t(project.titleKey)`) e descrição completa (`t(project.descriptionKey)`, sem `line-clamp-3`).
  - Carrossel interativo com as imagens do projeto (`project.images`).
  - Lista completa de tecnologias (`project.technologies`) usando `TechBadge`.
- **Caso não encontrado** (ex.: URL `/projects/inexistente`): exibe um estado amigável e traduzido ("Projeto não encontrado" / "Project not found") com botão para retornar à página inicial (`/`).
- Ao montar a página, garantir scroll para o topo (`window.scrollTo(0, 0)`) para que o usuário não chegue na página de detalhes com o scroll preservado da seção de projetos.

### 1.5 Internacionalização (i18n)
- Adicionar chaves de tradução necessárias para a página de detalhes em `src/locales/types.ts`, `src/locales/pt.ts` e `src/locales/en.ts` (ex.: botão de voltar, rótulo da seção de tecnologias, mensagem de projeto não encontrado).

---

## 2. Passos Ordenados de Implementação

### Passo 1: Atualizar `src/data/projectsData.ts`
- **Arquivo:** `src/data/projectsData.ts`
- **Lógica:**
  - Exportar `allProjects` combinando `featuredProject` e `standardProjects`.
  - Exportar `getProjectById(id: string): ProjectConfig | undefined` usando `.find((project) => project.id === id)`.
- **Verificação:** `npx tsc --noEmit`.

### Passo 2: Adicionar chaves i18n para a página de detalhes
- **Arquivos:** `src/locales/types.ts`, `src/locales/pt.ts`, `src/locales/en.ts`
- **Lógica:**
  - Adicionar chaves para: voltar aos projetos/início, tecnologias utilizadas e estado de projeto não encontrado.
- **Verificação:** `npx tsc --noEmit` para garantir paridade entre `pt.ts`, `en.ts` e a tipagem `TranslationKey`.

### Passo 3: Criar a rota dinâmica `src/routes/projects.$id.tsx` e remover `src/routes/project-details.tsx`
- **Arquivos:**
  - `[NEW] src/routes/projects.$id.tsx`
  - `[DELETE] src/routes/project-details.tsx`
- **Lógica:**
  - Definir `createFileRoute('/projects/$id')` em `src/routes/projects.$id.tsx`.
  - Ler `const { id } = Route.useParams()` e renderizar `<ProjectDetails projectId={id} />`.
  - Rodar `npm run build` (ou `npx vite build`) para atualizar `src/routeTree.gen.ts`.
- **Verificação:** Confirmar que `src/routeTree.gen.ts` passa a expor `/projects/$id` e remove `/project-details`.

### Passo 4: Ajustar `ProjectCard.tsx` e `ProjectsCardsCarousel.tsx` para navegação seletiva
- **Arquivos:**
  - `src/components/sections/Projects/ProjectCard.tsx`
  - `src/components/sections/Projects/ProjectsCardsCarousel/ProjectsCardsCarousel.tsx`
- **Lógica:**
  - Em `ProjectsCardsCarousel.tsx`: remover o `<Link to="/project-details">` que envolve `<ProjectCard project={project} />`.
  - Em `ProjectCard.tsx`:
    - Usar `useNavigate()` do `@tanstack/react-router`.
    - No container de tecnologias (`data-nested-carousel`), adicionar `onPointerDown={(e) => e.stopPropagation()}` e `onClick={(e) => e.stopPropagation()}`.
    - No `<Card>`, adicionar `onClick` que verifica se `!project?.id` ou se o alvo está dentro de `[data-nested-carousel]` (`closest('[data-nested-carousel]')`) e, caso contrário, navega para `/projects/$id` com `params: { id: project.id }`.
    - Tornar o título `<h3>` um `<Link to="/projects/$id" params={{ id: project.id }}>` (com `onClick={(e) => e.stopPropagation()}` para não disparar navegação dupla) garantindo acessibilidade por teclado.
    - Utilizar `clsx` seguindo as regras de estilo do projeto (`AGENTS.md`).
- **Verificação:** Testar clique no título/descrição/card (redireciona), clique e arrasto nas imagens (não redireciona) e clique/scroll nas tecnologias (não redireciona).

### Passo 5: Implementar `src/pages/ProjectDetails.tsx`
- **Arquivo:** `src/pages/ProjectDetails.tsx`
- **Lógica:**
  - Receber `{ projectId }: ProjectDetailsProps`.
  - Buscar projeto via `getProjectById(projectId)`.
  - Executar `window.scrollTo({ top: 0, behavior: 'auto' })` em `useEffect` quando `projectId` mudar.
  - Renderizar layout responsivo com botão de voltar (`<Link to="/">`), badge de categoria, título, descrição completa, `Carousel` com imagens do projeto e `TechBadge` para tecnologias, além do fallback caso `project` seja `undefined`.
- **Verificação:** Acessar `/projects/jobtrack`, `/projects/ecommerce`, `/projects/freelance`, `/projects/flowmodoro` e `/projects/invalido`.

### Passo 6: Verificação Final
- **Comandos:** `npm run lint`, `npx tsc --noEmit` e `npm run build`.
- **Verificação manual:** Testar fluxo completo no desktop (Embla) e mobile (`useDragScroll`), validando que arrastar o carrossel ou interagir com imagens/tecnologias não dispara navegação acidental.

---

## 3. Riscos e Casos de Borda

1. **Clique vs. Arrasto (Drag) no carrossel:**
   - Ao arrastar o carrossel de cards no desktop (Embla) ou no mobile/mouse (`useDragScroll`), o evento `click` pode ser disparado ao soltar o botão do mouse. Caso aconteça durante testes, será necessário checar uma flag de movimento (`moved` / distância do ponteiro > 5px) antes de chamar `navigate`.
2. **Navegação no `Header` estando em `/projects/:id`:**
   - Atualmente, `Header.tsx` usa `scrollToSection` do `ActiveSectionContext`, que procura elementos `#about`, `#projects`, `#experience` na página atual. Estando em `/projects/:id`, esses IDs não existem no DOM. O botão de voltar dentro de `ProjectDetails.tsx` garante o retorno para `/`, e caso seja desejado futuramente, o `Header` pode ser adaptado para navegar para `/` antes de rolar até a seção.
3. **Recarregamento direto (SSR / Deep Link):**
   - Ao acessar `/projects/jobtrack` diretamente ou recarregar a página, o TanStack Start renderiza no servidor e hidrata no cliente; como `projectsData.ts` é estático e `getProjectById` é síncrono, a página será renderizada corretamente tanto no SSR quanto no cliente.
