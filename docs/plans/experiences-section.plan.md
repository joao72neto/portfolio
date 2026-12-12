# Plan: experiences-section

Baseado na especificação [experiences-section.spec.md](file:///home/joao72neto/coding/portfolio/docs/specs/experiences-section.spec.md).

## 1. Abordagem e Decisões Técnicas

1. **Organização em `src/components/sections/Experiences/`:**
   - Seguir o padrão de subpastas já adotado em `src/components/sections/About/` e `src/components/sections/Projects/`.
   - Criar `Experiences.tsx` como ponto de entrada da seção (renderizando `Card`, `SectionHeader` `"03"` e a lista de experiências), `ExperienceTimeline.tsx` para encapsular a estrutura da linha do tempo vertical e `ExperienceCard.tsx` para o card individual.
   - Remover `src/components/sections/About/ExperienceCard.tsx` após migrar o uso em `src/pages/Home.tsx`, pois uma busca no projeto confirmou que `Home.tsx` é seu único consumidor e o componente pertence semanticamente à seção de experiências.

2. **Estrutura da Timeline Vertical (Foco Principal):**
   - Utilizar uma lista semântica (`<ol>`) com posicionamento relativo para a linha vertical contínua à esquerda (`left-3` / `left-4` em mobile e desktop, mantendo o trilho visível em todas as resoluções sem causar overflow horizontal).
   - Cada item da timeline renderiza:
     - Um marcador (nó circular) alinhado verticalmente ao topo/cabeçalho do card.
     - Destaque visual no primeiro item (experiência mais recente, dado que a lista é ordenada de forma decrescente): nó preenchido com `bg-primary`, anel externo sutil (`ring-4 ring-primary/20`) e transição suave (respeitando `motion-reduce:animate-none`). Itens anteriores usam nó mais discreto (`bg-card border-2 border-primary/50` ou `border-border`).
     - Linha conectora vertical contínua entre os nós, evitando sobras quebradas quando houver apenas 1 item.

3. **Estrutura do Card de Experiência e Fallback de Logo:**
   - Reutilizar `Card` (`variant="item"`) de `#/components/ui/Card`.
   - Cabeçalho do card com área reservada para logo da empresa (`h-10 w-10 sm:h-11 sm:w-11 shrink-0 rounded-xl`):
     - Se `logoUrl` for fornecida e carregar sem erro, renderiza `<img>` com `object-contain`/`object-cover` e `alt` acessível.
     - Se `logoUrl` estiver ausente ou disparar `onError` (estado local `hasLogoError`), renderiza o ícone de fallback (`LuBuilding2` de `react-icons/lu`, mantendo consistência com `EducationCard.tsx` que também usa `react-icons/lu`) centralizado em `bg-primary/10 text-primary`.
   - Metadados exibidos:
     - **Cargo** como título principal (`<h3>`).
     - **Período** (ex.: `04/2025 - 04/2026`) alinhado no cabeçalho em desktop e empilhado de forma limpa em mobile.
     - **Nome da empresa** logo abaixo do cargo, em destaque sutil (`text-primary`).
     - **Descrição parcial** controlada por limite visual (`line-clamp-2` ou `line-clamp-3`), preservando o texto completo nas traduções para futura tela/modal de expansão (fora do escopo atual).

4. **Dados Mockados e Internacionalização (i18n):**
   - Manter a compatibilidade com `LanguageContext` (`t()`) e as chaves `experience.*` em `src/locales/types.ts`, `src/locales/pt.ts` e `src/locales/en.ts`.
   - Manter a lista tipada de experiências em ordem cronológica decrescente (mais recente no topo), permitindo futura substituição por dados reais ou adição de `logoUrl` sem alterar os componentes visuais.

5. **Estilo e Regras do Projeto:**
   - Compor todas as classes com `clsx` dividido em grupos lógicos (sem template strings em `className`).
   - Utilizar `RevealBlock` por item com `delay` escalonado, mantendo consistência com as demais seções.
   - Não implementar cliques de expansão, modais ou rotas de detalhes (RN-01).

---

## 2. Passos de Implementação

### Passo 1: Criar o componente `ExperienceCard.tsx`

- **Arquivo:** `src/components/sections/Experiences/ExperienceCard.tsx` (novo)
- **Lógica:**
  - Definir `ExperienceCardProps`: `role`, `company`, `period`, `description`, `logoUrl?`, `className?`.
  - Gerenciar estado `hasLogoError` para fallback automático caso `logoUrl` falhe ao carregar.
  - Renderizar `Card variant="item"` com:
    - Container fixo da logo/fallback (`LuBuilding2` quando sem logo ou em erro).
    - Bloco de cabeçalho responsivo com cargo (`<h3>`), período (`<span>`) e nome da empresa (`<p>`).
    - Parágrafo de descrição com `line-clamp-2` (ou `line-clamp-3`) e `text-muted-foreground`.
- **Verificação:** Conferir tipagem TypeScript e ausência de strings concatenadas em `className`.

### Passo 2: Criar o componente `ExperienceTimeline.tsx`

- **Arquivo:** `src/components/sections/Experiences/ExperienceTimeline.tsx` (novo)
- **Lógica:**
  - Receber a lista de itens já ordenada (mais recente primeiro) e renderizar uma `<ol>` com linha vertical contínua à esquerda.
  - Para cada item, renderizar o marcador alinhado ao card (com destaque visual para `index === 0`) e envolver o `ExperienceCard` em `RevealBlock` com `delay={150 + index * 75}`.
  - Tratar graciosamente lista vazia (retornar `null` ou não quebrar layout) e item único (sem linha excedente além do marcador).
- **Verificação:** Verificar alinhamento do marcador com o card, responsividade da margem esquerda em mobile e suporte a `light`/`dark`.

### Passo 3: Criar o componente `Experiences.tsx` e dados mockados

- **Arquivo:** `src/components/sections/Experiences/Experiences.tsx` (novo)
- **Lógica:**
  - Consumir `useLanguage()` (`t`).
  - Renderizar `<Card>` (seção) com `<SectionHeader number="03" title={t('experience.title')} description={t('experience.description')} />`.
  - Definir/mapear os itens mockados em ordem decrescente (`senior`, `fullstack`, `frontend`) passando `role`, `company`, `period`, `description` (e `logoUrl` opcional) para `ExperienceTimeline`.
- **Verificação:** Conferir se os textos continuam vindo de `t('experience...')` e se o cabeçalho `"03"` mantém o padrão visual de `About` e `Projects`.

### Passo 4: Integrar `Experiences.tsx` em `Home.tsx` e limpar legado

- **Arquivos:**
  - `src/pages/Home.tsx` (modificar)
  - `src/components/sections/About/ExperienceCard.tsx` (remover)
- **Lógica:**
  - Substituir o bloco inline da seção `#experience` e a constante mockada `experiences` em `Home.tsx` pela importação e renderização de `<Experiences />` dentro de `<Section id="experience">`.
  - Remover o import antigo e o arquivo `src/components/sections/About/ExperienceCard.tsx`.
- **Verificação:** Confirmar que não restam referências quebradas ao arquivo removido.

### Passo 5: Validação de Build, Lint e Responsividade

- **Comandos:**
  - `npm run build` (validação de tipos TypeScript e bundle de produção).
  - `npm run lint` (validação de regras ESLint).
- **Verificação visual/manual (se aplicável via `npm run dev`):**
  - Checar temas `light` e `dark`, alinhamento da timeline à esquerda em desktop e mobile, truncamento visual da descrição e ausência de overflow horizontal.

---

## 3. Casos de Borda e Riscos

- **Alinhamento do marcador em diferentes alturas de card:** Alinhar o marcador em relação ao topo do card (altura fixa/previsível próxima ao cabeçalho com logo + título) em vez do centro vertical evita que variações de altura no texto desalinhem visualmente o nó.
- **Overflow horizontal em mobile:** Manter o recuo da timeline enxuto em telas pequenas (ex.: `pl-7 sm:pl-10`) e usar `min-w-0` nos containers flex do card para garantir que textos longos quebrem ou trunquem corretamente.
- **Falha de carregamento de logo futura:** O `onError` + `useEffect` (resetando erro caso `logoUrl` mude) garante que o ícone de fallback apareça imediatamente sem ícone quebrado do navegador.
- **Preferência de movimento reduzido:** Evitar animações contínuas obrigatórias no marcador ativo sem `motion-reduce:animate-none`.

---

## 4. Mapeamento dos Critérios de Aceite (Spec → Plano)

- **CA-01 (`Experiences.tsx` em `src/components/sections/Experiences/` e integrado em `Home.tsx`):** Atendido nos Passos 1, 2, 3 e 4.
- **CA-02 (Timeline vertical à esquerda em desktop e mobile com marcadores alinhados):** Atendido no Passo 2 (`ExperienceTimeline.tsx`).
- **CA-03 (Ordem decrescente e destaque visual no item mais recente):** Atendido nos Passos 2 e 3 (`index === 0` com nó destacado).
- **CA-04 (Logo/fallback, cargo como título, empresa, período e descrição limitada visualmente):** Atendido no Passo 1 (`ExperienceCard.tsx` com `LuBuilding2` e `line-clamp`).
- **CA-05 (Sem modal/tela de expansão):** Garantido pela ausência de handlers/modais de detalhe em todos os passos.
- **CA-06 (Suporte a `light`/`dark`, mobile e desktop sem overflow):** Atendido nos Passos 1 e 2 com tokens do tema e `min-w-0`.
- **CA-07 (`npm run build` e `npm run lint` sem erros):** Verificado no Passo 5.
