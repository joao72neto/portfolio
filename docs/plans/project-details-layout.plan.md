# Plano: Reestruturação do Layout e Footer de Ações em `ProjectDetails`

## Contexto e Objetivo

Atualizar a página [src/pages/ProjectDetails.tsx](file:///home/joao72neto/coding/portfolio/src/pages/ProjectDetails.tsx) para:

1. Remover a duplicação de tecnologias no topo do card (a tag `project.tagKey` que já lista as tecnologias), mantendo apenas a seção inferior de tecnologias (`project.technologies` com `TechBadge`).
2. Dividir o conteúdo principal do card em duas colunas no desktop (`lg:grid-cols-2`):
   - **Esquerda**: Título do projeto com um botão `ChevronLeft` ao lado (substituindo o botão de retorno atual no topo da página), descrição e lista de tecnologias.
   - **Direita**: Carrossel de imagens do projeto.
3. Garantir que, ao clicar no `ChevronLeft` para retornar à Home (`/`), a página navegue para `/` com a seção `projects` ativa e visível.
4. Adicionar um **Footer interno** no card de detalhes com botões de ação (deploy, código-fonte, download Android), exibido apenas quando o projeto possuir links cadastrados em [src/data/projectsData.ts](file:///home/joao72neto/coding/portfolio/src/data/projectsData.ts). Inicialmente, configurar apenas o projeto `jobtrack` para teste.

---

## Abordagem e Decisões Técnicas

1. **Grid de 2 colunas alinhado ao padrão existente**:
   - Reutilizar o mesmo padrão de layout de [FeaturedProjectCard.tsx](file:///home/joao72neto/coding/portfolio/src/components/sections/Projects/FeaturedProjectCard.tsx): `grid grid-cols-1 lg:grid-cols-2 items-center gap-6 sm:gap-8 lg:gap-10`.
   - Em telas menores (`< lg`), empilha naturalmente em 1 coluna (informações em cima, carrossel abaixo).

2. **Navegação de retorno para `Home` com seção `projects` ativa**:
   - Atualmente, `backLink` usa `router.history.back()`, o que não garante retorno para a seção de projetos (e falha se a página for aberta diretamente em nova aba).
   - Além disso, o `ActiveSectionProvider` ([ActiveSectionContext.tsx](file:///home/joao72neto/coding/portfolio/src/contexts/ActiveSectionContext.tsx)) fica em [__root.tsx](file:///home/joao72neto/coding/portfolio/src/routes/__root.tsx) e inicializa o `IntersectionObserver` apenas no mount (`[]`). Se o usuário abrir `/projects/$id` diretamente e depois navegar para `/`, o observer não estará conectado às seções da `Home` e `document.getElementById('projects')` ainda não existirá antes da navegação concluir.
   - **Solução**:
     - Navegar explicitamente com `navigate({ to: '/', hash: 'projects' })` a partir do botão `ChevronLeft`.
     - Atualizar `ActiveSectionContext.tsx` para observar mudanças de rota (`useLocation().pathname` do `@tanstack/react-router`) e reconectar o `IntersectionObserver` quando estiver em `/`.
     - Quando a `Home` montar (ou detectar `hash === 'projects'`), chamar `scrollToSection('projects')` (ou `setActiveSection('projects')` + `scrollIntoView`), garantindo que tanto o scroll quanto o destaque no `Header`/`SectionDots` fiquem sincronizados em `projects`.

3. **Estrutura extensível de links em `projectsData.ts`**:
   - Adicionar uma interface opcional `ProjectLinks` em `ProjectConfig`:
     ```ts
     export interface ProjectLinks {
       deploy?: string
       source?: string
       android?: string
     }
     ```
   - Cada propriedade é opcional. O Footer interno do card só é renderizado se `project.links` existir e tiver ao menos uma URL preenchida (`Object.values(project.links).some(Boolean)`).
   - Os botões serão renderizados como links `<a>` com `target="_blank"` e `rel="noopener noreferrer"`, cada um com ícone ilustrativo (`lucide-react` / `react-icons` já presentes no projeto) ao lado do texto traduzido.

4. **Estado de projeto não encontrado (`!project`)**:
   - Como o `backLink` anterior será removido, manter o botão `ChevronLeft` ao lado do título `notFoundTitle` no card de erro para o usuário conseguir retornar à seção de projetos.

---

## Passos de Implementação

### Passo 1: Atualizar tipos e traduções (`types.ts`, `pt.ts`, `en.ts`)
- **Arquivos**:
  - [src/locales/types.ts](file:///home/joao72neto/coding/portfolio/src/locales/types.ts)
  - [src/locales/pt.ts](file:///home/joao72neto/coding/portfolio/src/locales/pt.ts)
  - [src/locales/en.ts](file:///home/joao72neto/coding/portfolio/src/locales/en.ts)
- **Lógica**:
  - Adicionar em `ProjectsTexts['details']`:
    - `visitDeploy`: `'Visitar aplicação'` (PT) / `'Visit live app'` (EN)
    - `viewSource`: `'Código fonte'` (PT) / `'Source code'` (EN)
    - `downloadAndroid`: `'Baixar para Android'` (PT) / `'Download for Android'` (EN)
  - Manter `backToProjects` (pode ser usado como `aria-label` do botão `ChevronLeft` para acessibilidade).
- **Verificação**: Conferir que `pt` e `en` satisfazem a interface `Dictionary` sem erros de TypeScript.

### Passo 2: Atualizar `ProjectConfig` e dados de `jobtrack` (`projectsData.ts`)
- **Arquivo**: [src/data/projectsData.ts](file:///home/joao72neto/coding/portfolio/src/data/projectsData.ts)
- **Lógica**:
  - Definir e exportar `ProjectLinks` (`deploy?`, `source?`, `android?`) e adicionar `links?: ProjectLinks` em `ProjectConfig`.
  - Adicionar no projeto `jobtrack`:
    ```ts
    links: {
      deploy: 'https://job-track-jsn.vercel.app/',
      source: 'https://github.com/joao72neto/job-track',
    },
    ```
  - Não adicionar `links` nos demais projetos (`flowmodoro`, `ecommerce`, `freelance`), garantindo que o Footer não apareça para eles.
- **Verificação**: Conferir tipagem de `allProjects`.

### Passo 3: Garantir retorno à Home com seção `projects` ativa (`ActiveSectionContext.tsx` e `Home.tsx`)
- **Arquivos**:
  - [src/contexts/ActiveSectionContext.tsx](file:///home/joao72neto/coding/portfolio/src/contexts/ActiveSectionContext.tsx)
  - [src/pages/Home.tsx](file:///home/joao72neto/coding/portfolio/src/pages/Home.tsx)
- **Lógica**:
  - Em `ActiveSectionContext.tsx`, usar `useLocation()` (de `@tanstack/react-router`) para que o `useEffect` do `IntersectionObserver` seja reexecutado quando `pathname === '/'`, conectando os elementos `#hero`, `#about`, `#projects`, `#experience` mesmo após navegar de `/projects/$id` para `/`.
  - Em `Home.tsx`, adicionar um `useEffect` na montagem que verifica se o hash atual é `#projects` (ou qualquer `SectionId` válido) e aciona `scrollToSection('projects')` (via `requestAnimationFrame` para garantir que o DOM da seção já esteja montado), definindo `activeSection` como `'projects'`.
- **Verificação**: Testar navegação direta para `/projects/jobtrack` e retorno via botão `ChevronLeft` para `/#projects`, confirmando scroll até Projetos e destaque ativo no `Header` e `SectionDots`.

### Passo 4: Reestruturar `ProjectDetails.tsx` (2 colunas, `ChevronLeft` e Footer do Card)
- **Arquivo**: [src/pages/ProjectDetails.tsx](file:///home/joao72neto/coding/portfolio/src/pages/ProjectDetails.tsx)
- **Lógica**:
  - Remover `backLink` do topo da página e remover o badge superior `t(project.tagKey)`.
  - Substituir `useRouter()` por `useNavigate()` (de `@tanstack/react-router`) para navegar com `void navigate({ to: '/', hash: 'projects' })`.
  - Criar um botão reutilizável para o `ChevronLeft` com `aria-label={t('projects.details.backToProjects')}` e usá-lo ao lado do `h1` tanto no estado principal quanto no estado `!project`.
  - Dentro do `Card` principal:
    - **Corpo em grid 2 colunas** (`grid grid-cols-1 lg:grid-cols-2 items-center gap-6 sm:gap-8 lg:gap-10`):
      - **Coluna esquerda** (`flex flex-col gap-5 sm:gap-6`):
        - Linha do título (`flex items-center gap-2 sm:gap-3`): botão `ChevronLeft` + `<h1>{t(project.titleKey)}</h1>`.
        - Descrição (`<p>{t(project.descriptionKey)}</p>`).
        - Seção de Tecnologias (`project.technologies.length > 0`) com título `technologiesTitle` e `TechBadge`s.
      - **Coluna direita**:
        - Carrossel de imagens (`project.images.length > 0`) com `Carousel`.
    - **Footer interno do Card**:
      - Montar a lista de ações disponíveis a partir de `project.links` (`deploy`, `source`, `android`), cada uma com chave de tradução, URL e ícone (`ExternalLink`, `FaGithub` ou `Github`, `Smartphone`).
      - Renderizar o bloco `<footer>` com `border-t border-border/50 pt-5 sm:pt-6 flex flex-wrap gap-3` **apenas se houver pelo menos 1 ação configurada**.
  - Seguir as regras de estilo do projeto: `clsx` para composição de classes em grupos lógicos, sem template strings em `className`.
- **Verificação**:
  - Rodar `npm run build` (type-check + build de produção) e `npm run lint`.
  - Verificar visualmente no dev server (`npm run dev`):
    - `/projects/jobtrack` exibe layout em 2 colunas, sem tecnologias no topo, `ChevronLeft` ao lado do título e Footer com botões "Visitar aplicação" e "Código fonte" com ícones.
    - Outros projetos (`/projects/flowmodoro`, `/projects/ecommerce`, `/projects/freelance`) não exibem o Footer.
    - Clicar no `ChevronLeft` retorna para `/` na seção `projects` com ela ativa no Header/SectionDots.

---

## Riscos e Casos de Borda

- **Abertura direta da URL `/projects/$id`**: Ao acessar `/projects/jobtrack` diretamente (sem passar pela Home antes), o `ActiveSectionProvider` não tinha observado os IDs da Home no mount inicial. O Passo 3 resolve isso reobservando quando `pathname === '/'`.
- **Projeto sem imagens**: Se `project.images.length === 0`, a coluna direita ficaria vazia; manter a verificação condicional e, se necessário, o conteúdo da esquerda continua bem alinhado no grid.
- **Ícone do GitHub no `lucide-react`**: Versões recentes do `lucide-react` podem deprecar ícones de marca como `Github`; caso ocorra aviso de depreciação ou ausência no tipo, usar `FaGithub` de `react-icons/fa` (já instalado em `package.json`).
