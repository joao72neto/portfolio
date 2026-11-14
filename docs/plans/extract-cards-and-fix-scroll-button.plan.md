# Plano de Implementação: Ajuste do ScrollDownButton e Extração de Componentes de Card (extract-cards-and-fix-scroll-button)

Este plano aborda a correção do problema ocorrido ao mover o `ScrollDownButton` para dentro do `Section.tsx` e apresenta uma análise estruturada para extrair componentes de card reutilizáveis a partir da página `Home.tsx`.

---

## 1. Diagnóstico do Problema com `ScrollDownButton`

Ao inspecionar `src/components/ui/Section.tsx`, identificamos o motivo dos problemas relatados:

1. **Destino Fixo (`targetSection="about"`):**
   - O componente `Section` fixou `<ScrollDownButton targetSection="about" />` no rodapé de toda e qualquer seção.
   - Como resultado:
     - `#hero`: rola para `#about` (correto).
     - `#about`: rola para `#about` (comportamento quebrado / loop sobre si mesmo).
     - `#projects`: rola para `#about` (deveria rolar para `#experience`).
     - `#experience`: exibe o botão apontando para `#about` (não deveria existir botão, pois é a última seção).

2. **Acoplamento e Rigidez:**
   - Nem toda seção precisa obrigatoriamente de um botão de rolagem (ex: a última seção `#experience`).
   - `Section` é um componente genérico de layout (`src/components/ui/`), logo ele deve aceitar dinamicamente o destino da próxima seção ou ser opcional.

### Solução Proposta para o `ScrollDownButton`

- Adicionar a propriedade opcional `nextSection?: SectionId` na interface `SectionProps`.
- Renderizar condicionalmente o botão apenas quando `nextSection` for fornecido:
  ```tsx
  {nextSection && (
    <div className="flex justify-center pb-4 pt-2">
      <ScrollDownButton targetSection={nextSection} />
    </div>
  )}
  ```
- Em `src/pages/Home.tsx`:
  - `<Section id="hero" nextSection="about" centralized>`
  - `<Section id="about" nextSection="projects">`
  - `<Section id="projects" nextSection="experience">`
  - `<Section id="experience">` (sem `nextSection`, portanto sem botão).

---

## 2. Análise da Página `Home.tsx` e Extração de Cards Reutilizáveis

Ao analisar `src/pages/Home.tsx`, observamos três níveis de componentes de card e repetição de interface:

### Nível 1: Cabeçalho das Seções de Card (`SectionHeader`)
Nas seções `#about`, `#projects` e `#experience`, repete-se exatamente a mesma estrutura de cabeçalho:
- Badge numérico (`01`, `02`, `03`): `flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-sm font-bold text-primary`
- Título principal (`h2`): `text-2xl sm:text-3xl font-bold tracking-tight text-card-foreground`
- Descrição opcional (`p`): `mb-8 text-muted-foreground`

**Componente a extrair:** `src/components/ui/SectionHeader.tsx`
- Propriedades: `number: string`, `title: string`, `description?: string`, `className?: string`.

### Nível 2: Primitiva de Card com Variantes (`Card.tsx`)
Atualmente, `src/components/ui/Card.tsx` suporta apenas o card principal da seção (`p-8 sm:p-12 rounded-2xl border-border/50 bg-card/80 backdrop-blur-md`).
No entanto, os itens internos de projetos e experiências compartilham uma estrutura comum de card secundário:
- Estilo base dos itens: `p-6 rounded-xl border border-border/60 bg-background/50`
- Variante interativa (hover): `transition-all hover:border-border hover:shadow-md`

**Evolução do componente `src/components/ui/Card.tsx`:**
- Suportar prop `variant?: 'section' | 'item'` (padrão `'section'`).
- Suportar prop `interactive?: boolean` (adiciona transições e sombras de hover).

### Nível 3: Cards de Domínio Específicos
1. **`ProjectCard` (`src/components/sections/ProjectCard.tsx`):**
   - Encapsula o thumbnail/placeholder de preview (`h-40 bg-muted/60 font-mono text-xs`), o título do projeto e a descrição resumida.
   - Recebe dados do projeto (`title`, `description`, `previewText`) de forma tipada e clara.
2. **`ExperienceCard` (`src/components/sections/ExperienceCard.tsx`):**
   - Encapsula o título do cargo (`role`), o período (`period`), o nome da empresa (`company` com destaque em cor primária) e o texto de descrição das responsabilidades.
   - Trata o layout responsivo do cabeçalho (`flex flex-col sm:flex-row sm:items-center sm:justify-between`).

---

## 3. Decisões Técnicas e Estrutura de Arquivos

1. **Localização dos Componentes:**
   - Componentes genéricos de UI: `src/components/ui/` (`Section.tsx`, `SectionHeader.tsx`, `Card.tsx`).
   - Componentes de domínio de conteúdo: `src/components/sections/` (`ProjectCard.tsx`, `ExperienceCard.tsx`).
2. **Regras de Estilo e Classes:**
   - Utilizar exclusivamente `clsx` para combinar classes Tailwind, respeitando as regras do projeto (sem template literals com interpolação e agrupando classes por responsabilidade: layout, espaçamento, tipografia, estado).
   - Componentes funcionais e TypeScript estrito (sem uso de `any`).

---

## 4. Passos Ordenados de Execução

### Passo 1: Ajustar `src/components/ui/Section.tsx` [Concluído]
- [x] Adicionar `nextSection?: SectionId` nas propriedades do `Section`.
- [x] Importar o tipo `SectionId` de `#/contexts/ActiveSectionContext`.
- [x] Renderizar o `ScrollDownButton` condicionalmente quando `nextSection` for definido.
- [x] **Verificação:** Executar `npm run build` para garantir conformidade de tipos.

### Passo 2: Criar `SectionHeader` (`src/components/ui/SectionHeader.tsx`) [Concluído]
- [x] Implementar o componente que renderiza o badge com número, título `h2` e descrição opcional.
- [x] Compor classes com `clsx` seguindo o guia de estilo.
- [x] **Verificação:** Testar tipagem com TypeScript.

### Passo 3: Atualizar `Card.tsx` (`src/components/ui/Card.tsx`) [Concluído]
- [x] Adicionar variantes `'section'` e `'item'` e propriedade `interactive?: boolean`.
- [x] Manter compatibilidade com os usos atuais como default.
- [x] **Verificação:** Executar `npm run build`.

### Passo 4: Criar `ProjectCard` e `ExperienceCard` em `src/components/sections/` [Concluído]
- [x] Criar `src/components/sections/ProjectCard.tsx`.
- [x] Criar `src/components/sections/ExperienceCard.tsx`.
- [x] Definir interfaces TypeScript limpas para os dados de cada card.
- [x] **Verificação:** `npm run build` e verificação de tipagem.

### Passo 5: Refatorar `src/pages/Home.tsx` [Concluído]
- [x] Substituir a marcação inline em `Home.tsx` pelos novos componentes:
  - `<Section id="hero" nextSection="about" centralized>`
  - `<Section id="about" nextSection="projects">` com `<SectionHeader number="01" ... />`
  - `<Section id="projects" nextSection="experience">` com `<SectionHeader number="02" ... />` e `<ProjectCard />`
  - `<Section id="experience">` (sem `nextSection`) com `<SectionHeader number="03" ... />` e `<ExperienceCard />`
- [x] **Verificação:** `npm run lint` e `npm run build`.

---

## 5. Plano de Verificação

### Verificação Automatizada
- `npm run lint`: garantir que não há erros de lint ou violações de regras de estilo.
- `npm run build`: validar a compilação completa do Vite / TanStack Start.

### Verificação Manual
- Navegar pelo site e testar os botões de scroll down:
  - Hero -> rola para About.
  - About -> rola para Projects.
  - Projects -> rola para Experience.
  - Experience -> não exibe botão de rolagem.
- Verificar a responsividade visual dos cards de Projetos (grid de 1 a 2 colunas) e Experiência (espaçamento e layout do período).
