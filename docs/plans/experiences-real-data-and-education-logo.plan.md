# Plan: experiences-real-data-and-education-logo

## 1. Visão Geral e Decisões Técnicas

Este plano cobre três frentes integradas:
1. **Suporte a logo no `EducationCard.tsx`:** Adicionar suporte à prop opcional `logoUrl?: string` em `src/components/sections/About/EducationCard.tsx`, com fallback automático para o ícone `LuGraduationCap` quando não houver URL ou em caso de erro de carregamento (`onError`), e passar `/logos/fatec-mc-logo.jpeg` no card da Fatec em `src/components/sections/About/About.tsx` (mantendo o card do SENAI com o ícone padrão).
2. **Badges de tecnologias no `ExperienceCard.tsx`:** Adicionar suporte à prop opcional `technologies?: string[]` em `ExperienceCard.tsx` e `ExperienceTimeline.tsx`, renderizando cada tecnologia com o componente existente `TechBadge` (`src/components/ui/TechBadge.tsx`) abaixo da descrição truncada.
3. **Atualização dos dados oficiais e logos das experiências:** Substituir os dados mockados em `src/locales/types.ts`, `src/locales/pt.ts`, `src/locales/en.ts` e `src/components/sections/Experiences/Experiences.tsx` pelas experiências reais (**Mestres da Web** e **Muralis**), em ordem cronológica decrescente, com suas respectivas logos em `public/logos/` (`/logos/mestresdaweb-logo.jpeg` e `/logos/muralis-logo.jpeg`) e tecnologias.

### Decisões Técnicas
- **Consistência de fallback de logo:** Tanto `EducationCard` quanto `ExperienceCard` usarão o mesmo padrão de estado (`hasLogoError` + `useEffect` resetando quando `logoUrl` mudar) para garantir que falhas de imagem nunca exibam ícone quebrado do navegador.
- **Enquadramento das logos `.jpeg`:** Como as logos adicionadas em `public/logos/` são arquivos `.jpeg` quadrados, utilizar `object-cover` no `<img>` dentro do contêiner `rounded-xl overflow-hidden` evita bordas internas brancas indesejadas.
- **Preservação do texto completo nos locales:** Os textos completos em PT e EN fornecidos para Mestres da Web e Muralis serão armazenados integralmente em `pt.ts` e `en.ts`, mantendo o truncamento visual (`line-clamp-2`) no `ExperienceCard` conforme a spec da seção de experiências (preparando o terreno para futura tela de detalhes).

---

## 2. Passos de Implementação

### Passo 1: Adicionar suporte a `logoUrl` no `EducationCard.tsx` e usar em `About.tsx`
- **Arquivos:**
  - `src/components/sections/About/EducationCard.tsx` (modificar)
  - `src/components/sections/About/About.tsx` (modificar)
- **Lógica:**
  - Em `EducationCardProps`, adicionar `logoUrl?: string`.
  - Controlar `hasLogoError` via `useState(false)` e resetar em `useEffect` quando `logoUrl` mudar.
  - No contêiner do ícone (`h-10 w-10 shrink-0 overflow-hidden rounded-xl ...`), renderizar `<img src={logoUrl} alt={`${institution} logo`} onError={() => setHasLogoError(true)} className="h-full w-full object-cover" />` quando `Boolean(logoUrl) && !hasLogoError`, mantendo `<LuGraduationCap className="h-5 w-5" />` como fallback.
  - Em `About.tsx`, passar `logoUrl="/logos/fatec-mc-logo.jpeg"` para o `EducationCard` da Fatec.
- **Verificação:** Confirmar que Fatec exibe a logo e SENAI mantém o ícone `LuGraduationCap`.

### Passo 2: Adicionar `technologies` com `TechBadge` em `ExperienceCard.tsx` e `ExperienceTimeline.tsx`
- **Arquivos:**
  - `src/components/sections/Experiences/ExperienceCard.tsx` (modificar)
  - `src/components/sections/Experiences/ExperienceTimeline.tsx` (modificar)
- **Lógica:**
  - Em `ExperienceCardProps` e `ExperienceTimelineItem`, adicionar `technologies?: string[]`.
  - Ajustar a imagem da logo em `ExperienceCard.tsx` para `object-cover` (removendo padding interno) para melhor encaixe das logos `.jpeg`.
  - Abaixo da descrição (`<p className="... line-clamp-2">`), quando `technologies && technologies.length > 0`, renderizar uma lista flexível com wrap (`mt-3 flex flex-wrap gap-1.5`) usando `<TechBadge key={tech} className="text-xs px-2.5 py-1">{tech}</TechBadge>`.
  - Repassar `technologies={item.technologies}` em `ExperienceTimeline.tsx`.
- **Verificação:** Garantir que os badges quebrem linha corretamente em mobile sem gerar overflow horizontal.

### Passo 3: Atualizar tipagem e traduções (`types.ts`, `pt.ts`, `en.ts`)
- **Arquivos:**
  - `src/locales/types.ts` (modificar)
  - `src/locales/pt.ts` (modificar)
  - `src/locales/en.ts` (modificar)
- **Lógica:**
  - Atualizar `ExperienceTexts['items']` em `types.ts` de `senior` / `fullstack` / `frontend` para `mestresDaWeb` e `muralis`.
  - Preencher `pt.ts` e `en.ts` com os respectivos `role`, `period` (`10/2025 - 04/2026` e `07/2025 - 10/2025`) e `description` completos fornecidos para cada empresa.
- **Verificação:** Conferir correspondência exata entre as chaves de `types.ts`, `pt.ts` e `en.ts`.

### Passo 4: Atualizar `Experiences.tsx` com as empresas, logos e tecnologias oficiais
- **Arquivo:** `src/components/sections/Experiences/Experiences.tsx` (modificar)
- **Lógica:**
  - Atualizar `ExperienceItemConfig` (`id: 'mestresDaWeb' | 'muralis'`, `company`, `logoUrl`, `technologies: string[]`).
  - Definir `EXPERIENCE_ITEMS` em ordem decrescente:
    1. `mestresDaWeb` — `Mestres da Web`, `logoUrl: '/logos/mestresdaweb-logo.jpeg'`, `technologies: ['Next.js (React)', 'Tailwind CSS', 'TanStack Query', 'APIs REST']`.
    2. `muralis` — `Muralis`, `logoUrl: '/logos/muralis-logo.jpeg'`, `technologies: ['Spring Boot (Java)', 'PostgreSQL', 'React', 'ArcGIS', 'AWS', 'Scrum']`.
  - Mapear `technologies` para `timelineItems`.
- **Verificação:** Confirmar ordem decrescente (Mestres da Web no topo com destaque na timeline, seguida por Muralis).

### Passo 5: Validação de Build, Lint e Tipagem
- **Comandos:**
  - `npm run build`
  - `npm run lint`
  - `npx tsc --noEmit`

---

## 3. Casos de Borda e Riscos

- **Caminhos de assets em `public/logos/`:** Os arquivos existem exatamente como `fatec-mc-logo.jpeg`, `mestresdaweb-logo.jpeg` e `muralis-logo.jpeg`, servidos na raiz `/logos/...`. Caso algum falhe, o fallback por ícone (`LuGraduationCap` / `LuBuilding2`) entra em ação automaticamente.
- **Quebra de `TechBadge` em telas estreitas:** O uso de `flex-wrap` com `min-w-0` no contêiner de conteúdo do card evita que múltiplos badges causem overflow horizontal em mobile.
- **Chaves removidas em `locales`:** Uma busca no repositório confirmou que `experience.items` é consumido apenas por `Experiences.tsx`, portanto a troca de `senior`/`fullstack`/`frontend` para `mestresDaWeb`/`muralis` não quebra outros arquivos.
