# Plano de Implementação: experience-details

Baseado na especificação [experience-details.spec.md](file:///home/joao72neto/coding/portfolio/docs/specs/experience-details.spec.md).

---

## 1. Abordagem e Decisões Técnicas

### Fonte única de dados (`src/data/experiencesData.ts`)
- Atualmente, `EXPERIENCE_ITEMS` reside dentro de `src/components/sections/Experiences/Experiences.tsx`. Para evitar duplicação entre a listagem da timeline e a página de detalhes, os metadados estáticos das experiências serão extraídos para `src/data/experiencesData.ts` (seguindo o padrão de `src/data/projectsData.ts`), incluindo `id`, `company`, `logoUrl`, `websiteUrl`, `technologies`, `projects` e o helper `getExperienceById(id)`.

### Componentes compartilhados (`BackButton` e `DetailsFooter`)
- O repositório já possui `src/components/layout/Footer.tsx` para o rodapé global da aplicação. Para evitar colisão de nomes e responsabilidades, o rodapé interno do card de detalhes extraído de `ProjectDetails.tsx` será nomeado `DetailsFooter` em `src/components/ui/DetailsFooter.tsx`, e o botão de retorno ficará em `src/components/ui/BackButton.tsx`.
- Ambos serão reutilizados por `ProjectDetails.tsx` e `ExperienceDetails.tsx`, mantendo exatamente o estilo visual e comportamento de acessibilidade já existentes.

### Internacionalização tipada (`src/locales/types.ts`, `pt.ts`, `en.ts`)
- O hook `useLanguage()` (`src/contexts/LanguageContext.tsx`) infere `TranslationKey` via `Paths<Dictionary>`, exigindo que todas as folhas sejam `string`.
- Para manter a tipagem estrita sem `any`, `ExperienceItemTexts` receberá `projects: Record<string, ExperienceProjectTexts>` (onde `ExperienceProjectTexts` tem `title: string` e `description: string`), e `ExperienceTexts` receberá o objeto `details` (`backToExperiences`, `technologiesTitle`, `projectsTitle`, `visitCompany`, `notFoundTitle`, `notFoundDescription`).
- Em `experiencesData.ts`, cada projeto da empresa referenciará `titleKey` e `descriptionKey` do tipo `TranslationKey`, exatamente como em `projectsData.ts`.

### Roteamento e Navegação (`/experiences/$id`)
- O projeto utiliza TanStack Router com roteamento baseado em arquivos (`src/routes/`). Será criada a rota `src/routes/experiences.$id.tsx` espelhando `src/routes/projects.$id.tsx`.
- Em `ExperienceCard.tsx`, o card passará a aceitar `onClick?: () => void`, delegando ao componente `Card` (que já aplica `interactive`, `role="button"`, `tabIndex={0}`, suporte a Enter/Space e foco visível).
- Como `ExperienceCard.tsx` possui uma faixa horizontal de `TechBadge` com `useDragScroll`, será adicionado controle de clique/arrasto (similar a `useProjectCardNavigation.ts`) para que arrastar a lista de tecnologias não dispare navegação acidental.

### Layout de `ExperienceDetails.tsx`
- Espelhará a estrutura de `ProjectDetails.tsx` (`Card variant="item"` com grid responsivo de duas colunas):
  - **Coluna esquerda:** Cabeçalho com `BackButton` + título do cargo (`h1`); abaixo, bloco com logo da empresa (com fallback `LuBuilding2`, igual ao `ExperienceCard`), nome da empresa e período; em seguida, descrição completa preservando quebras de parágrafo (`whitespace-pre-line`).
  - **Coluna direita:** Título da seção de tecnologias + lista de `TechBadge`.
  - **Área inferior (largura total):** Seção com título dos projetos realizados na empresa e grade de cards (`Card variant="item" interactive`) exibindo título e descrição com `line-clamp-2`.
  - **Rodapé (`DetailsFooter`):** Exibindo exclusivamente o link para o site da empresa (`websiteUrl`) quando configurado.

---

## 2. Etapas de Implementação

### Etapa 1: Extrair componentes compartilhados `BackButton` e `DetailsFooter`
- **Arquivos:**
  - Criar `src/components/ui/BackButton.tsx`
  - Criar `src/components/ui/DetailsFooter.tsx`
  - Atualizar `src/pages/ProjectDetails.tsx`
- **Lógica:**
  - `BackButton`: aceita `onClick: () => void`, `ariaLabel: string` e `className?: string`, renderizando o botão com `ChevronLeft` e as classes atuais de `ProjectDetails.tsx`.
  - `DetailsFooter`: exporta `DetailsFooterAction` (`key`, `href`, `label`, `icon`, `primary?`) e aceita `actions: DetailsFooterAction[]` e `className?: string`. Retorna `null` se `actions.length === 0`. Renderiza os links com `target="_blank"` e `rel="noopener noreferrer"`.
  - Substituir o `backButton` inline e o `<footer>` inline em `ProjectDetails.tsx` pelos novos componentes.
- **Verificação:** Executar `npm run build` e `npm run lint`; conferir visualmente `/projects/$id` para garantir ausência de regressão.

### Etapa 2: Atualizar tipos e arquivos de tradução (`types.ts`, `pt.ts`, `en.ts`)
- **Arquivos:**
  - Atualizar `src/locales/types.ts`
  - Atualizar `src/locales/pt.ts`
  - Atualizar `src/locales/en.ts`
- **Lógica:**
  - Em `types.ts`: adicionar `ExperienceProjectTexts` (`title`, `description`), incluir `projects: Record<string, ExperienceProjectTexts>` em `ExperienceItemTexts` e adicionar `details: ExperienceDetailsTexts` (`backToExperiences`, `technologiesTitle`, `projectsTitle`, `visitCompany`, `notFoundTitle`, `notFoundDescription`) em `ExperienceTexts`.
  - Em `pt.ts` e `en.ts`: preencher `experience.details` nos dois idiomas e adicionar os projetos mockados em `experience.items.mestresDaWeb.projects` (`project1` a `project5`) e `experience.items.muralis.projects` (`project1`).
- **Verificação:** Executar `npm run build` para validar a tipagem de `Dictionary` e `TranslationKey`.

### Etapa 3: Centralizar dados das experiências em `src/data/experiencesData.ts`
- **Arquivos:**
  - Criar `src/data/experiencesData.ts`
  - Atualizar `src/components/sections/Experiences/Experiences.tsx`
- **Lógica:**
  - Definir `ExperienceProjectConfig` (`id`, `titleKey`, `descriptionKey`) e `ExperienceConfig` (`id`, `company`, `logoUrl?`, `websiteUrl?`, `technologies`, `projects`).
  - Preencher `EXPERIENCE_ITEMS` com `mestresDaWeb` (`websiteUrl: 'https://www.mestresdaweb.com.br/'`, 5 projetos) e `muralis` (`websiteUrl: 'https://www.muralis.com.br/'`, 1 projeto).
  - Exportar `getExperienceById(id: string): ExperienceConfig | undefined`.
  - Atualizar `Experiences.tsx` para importar `EXPERIENCE_ITEMS` de `src/data/experiencesData.ts`.
- **Verificação:** Executar `npm run build` e `npm run lint`.

### Etapa 4: Criar a página `ExperienceDetails.tsx` e a rota `/experiences/$id`
- **Arquivos:**
  - Criar `src/pages/ExperienceDetails.tsx`
  - Criar `src/routes/experiences.$id.tsx`
- **Lógica:**
  - `src/routes/experiences.$id.tsx`: definir a rota `/experiences/$id` com `createFileRoute('/experiences/$id')` passando `id` para `<ExperienceDetails experienceId={id} />`.
  - `src/pages/ExperienceDetails.tsx`:
    - Usar `useEffect` com `window.scrollTo({ top: 0, behavior: 'auto' })` quando `experienceId` mudar.
    - Tratar estado não encontrado com `Card variant="item"`, `BackButton` (navegando para `{ to: '/', hash: 'experience' }`) e textos de `experience.details.notFound*`.
    - Renderizar coluna esquerda (cargo + `BackButton`, logo com fallback `LuBuilding2` + empresa + período, descrição com `whitespace-pre-line`), coluna direita (tecnologias com `TechBadge`), seção inferior em largura total (lista de projetos com `Card variant="item" interactive`, título e descrição com `line-clamp-2`) e `DetailsFooter` com o link `websiteUrl` quando presente.
    - Omitir seções de tecnologias, projetos ou `DetailsFooter` de forma limpa caso suas respectivas listas estejam vazias.
- **Verificação:** Executar `npm run build` (para gerar `routeTree.gen.ts` via Vite/TanStack Router plugin e checar tipos) e `npm run lint`.

### Etapa 5: Tornar os cards de `Experiences` clicáveis para `/experiences/$id`
- **Arquivos:**
  - Atualizar `src/components/sections/Experiences/ExperienceCard.tsx`
  - Atualizar `src/components/sections/Experiences/ExperienceTimeline.tsx`
  - Atualizar `src/components/sections/Experiences/Experiences.tsx`
- **Lógica:**
  - Adicionar `onClick?: () => void` em `ExperienceCardProps` e repassar ao `Card`.
  - Proteger contra disparo acidental de `onClick` durante arrasto horizontal na faixa de tecnologias (`useDragScroll`) usando controle de posição do ponteiro (`dx > 5 || dy > 5`).
  - Em `ExperienceTimeline`, repassar `onItemClick?: (id: string) => void` ou `onClick={() => onItemClick?.(item.id)}` para cada `ExperienceCard`.
  - Em `Experiences.tsx`, usar `useNavigate()` para navegar para `{ to: '/experiences/$id', params: { id } }`.
- **Verificação:** Rodar `npm run build` e `npm run lint`, e validar o fluxo completo no navegador (`npm run dev`).

---

## 3. Casos de Borda e Riscos

- **Geração automática da árvore de rotas (`routeTree.gen.ts`):** Ao criar `src/routes/experiences.$id.tsx`, o plugin do TanStack Router precisa regenerar `src/routeTree.gen.ts` (o que ocorre ao rodar `npm run dev` ou `npm run build`). O `npm run build` deve ser executado após criar a rota para evitar erros de tipo em `navigate({ to: '/experiences/$id' })`.
- **Arrasto na lista de tecnologias em `ExperienceCard`:** Sem checagem de deslocamento do ponteiro (`dx > 5 || dy > 5`), o usuário pode disparar a navegação ao tentar rolar horizontalmente os `TechBadge`s com o mouse.
- **Quebras de parágrafo na descrição:** Os textos atuais de `experience.items.*.description` usam `\n\n`. Sem `whitespace-pre-line`, todos os parágrafos colapsariam em um único bloco de texto.
- **Fallback de logo e ausência de dados:** Caso `logoUrl` falhe ao carregar ou não exista, deve exibir `LuBuilding2` (com reset de erro quando `experienceId` mudar). Caso `websiteUrl`, `technologies` ou `projects` estejam ausentes/vazios, não deixar bordas ou títulos órfãos.

---

## 4. Atendimento aos Critérios de Aceite da Spec

| Critério (Spec) | Como será atendido |
| --- | --- |
| Clique no card de `Experiences` navega para detalhes | Etapa 5 conecta `ExperienceCard` + `ExperienceTimeline` + `Experiences` ao `navigate({ to: '/experiences/$id', params: { id } })`. |
| Extração e reuso de `BackButton` e `Footer` sem regressão | Etapa 1 extrai `BackButton.tsx` e `DetailsFooter.tsx` e atualiza `ProjectDetails.tsx` para consumi-los. |
| Coluna esquerda com título + `BackButton`, empresa/logo + período e descrição completa | Etapa 4 implementa a coluna esquerda de `ExperienceDetails.tsx` com `whitespace-pre-line` e fallback de logo. |
| Coluna direita com tecnologias usando `TechBadge` | Etapa 4 renderiza `experience.technologies` exclusivamente com `TechBadge`. |
| Largura total abaixo com 5 projetos (Mestres) e 1 (Muralis) em cards `interactive` e `line-clamp-2` | Etapas 2, 3 e 4 estruturam os projetos em `pt.ts`/`en.ts`/`experiencesData.ts` e os renderizam em `Card variant="item" interactive` com `line-clamp-2`. |
| `Footer` exclusivo para o site da empresa em nova aba | Etapa 4 passa apenas a ação `visitCompany` para `DetailsFooter` com `target="_blank"` e `rel="noopener noreferrer"`. |
| Paridade completa de textos e `aria-labels` em `pt.ts` e `en.ts` | Etapa 2 atualiza `types.ts`, `pt.ts` e `en.ts` garantindo verificação em tempo de compilação. |
| Rota com ID inexistente exibe estado não encontrado com retorno | Etapa 4 verifica `getExperienceById` e renderiza estado amigável com `BackButton` para `/#experience`. |
| Temas `light`/`dark` e responsividade sem overflow horizontal | Etapa 4 reutiliza tokens de tema (`border-border/70`, `bg-card`, `text-foreground`, `text-muted-foreground`) e grid responsivo `grid-cols-1 lg:grid-cols-2`. |
| `npm run build` e `npm run lint` sem erros | Verificado ao final de cada etapa e na validação final antes da entrega. |
