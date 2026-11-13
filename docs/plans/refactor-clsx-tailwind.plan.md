# Plano de Implementação: Refatoração com `clsx` para Classes Tailwind (refactor-clsx-tailwind)

Este documento detalha o plano para adequação do código às diretrizes de estilo definidas em `AGENTS.md`, introduzindo o uso sistemático de `clsx` para organização de classes Tailwind e eliminação de template literals em `className`.

---

## 1. Abordagem e Decisões Técnicas

1. **Eliminação de Template Literals em `className`:**
   - Proibir construções com interpolação de strings como `` className={`btn ${active ? "btn-active" : ""}`} ``.
   - Adotar `clsx` com argumentos condicionais e lógicos, facilitando a leitura de estados e classes variantes.

2. **Divisão de Classes Longas em Grupos Lógicos:**
   - Para qualquer `className` extenso, separar os utilitários Tailwind em argumentos distintos no `clsx`, seguindo a seguinte ordem de agrupamento:
     1. **Layout & Box Model:** `flex`, `grid`, `relative`, `sticky`, `w-*`, `h-*`, `z-*`
     2. **Espaçamento:** `p-*`, `px-*`, `py-*`, `m-*`, `gap-*`
     3. **Tipografia:** `text-*`, `font-*`, `leading-*`, `tracking-*`
     4. **Visual & Cores:** `bg-*`, `border-*`, `rounded-*`, `shadow-*`
     5. **Interação, Transições & Estados:** `transition-*`, `hover:*`, `focus-visible:*`, condicionais booleanos

3. **Mesclagem Segura de Props `className`:**
   - Componentes que aceitam `className?: string` externa (como `RevealBlock` e `ScrollDownButton`) usarão o argumento final do `clsx(..., className)` garantindo composição limpa sem concatenações manuais de string.

4. **Preservação Visual e Funcional 100%:**
   - Trata-se de uma refatoração pura de código (arquitetura e estilo). Nenhuma classe funcional será removida ou alterada em comportamento.

---

## 2. Passos de Execução

### Passo 1: Refatoração dos Componentes de UI (`src/components/ui/`) [Concluído]

- [x] **Arquivos:**
  - `src/components/ui/Dropdown.tsx`
  - `src/components/ui/RevealBlock.tsx`
- [x] **Ações:**
  - Importar `clsx` de `'clsx'`.
  - Em `Dropdown.tsx`:
    - Refatorar o botão trigger dividindo a string longa em grupos lógicos (layout, espaçamento, tipografia, cores/bordas, hover/focus).
    - Refatorar o popover/menu suspenso dividindo posicionamento, dimensões, visual e animação.
    - Substituir interpolação condicional `${isSelected ? ... : ...}` das opções por argumentos de condição no `clsx`.
  - Em `RevealBlock.tsx`:
    - Eliminar interpolação aninhada `` `transition-all duration-700 ease-out ${...} ${className}` ``.
    - Utilizar `clsx` para aplicar transição base, classes de estado (`isVisible`) e prop `className` recebida.
- [x] **Verificação:** Executar `npm run build` e inspecionar visualmente os dropdowns e animações de scroll.

### Passo 2: Refatoração dos Componentes de Layout (`src/components/layout/`) [Concluído]

- [x] **Arquivos:**
  - `src/components/layout/Header.tsx`
  - `src/components/layout/ScrollDownButton.tsx`
  - `src/components/layout/SectionDots.tsx`
  - `src/components/layout/Footer.tsx`
- [x] **Ações:**
  - Importar `clsx` de `'clsx'`.
  - Em `Header.tsx`:
    - Refatorar o `<header>` fixo no topo.
    - Substituir interpolação do botão Home (`activeSection === 'hero'`) por `clsx`.
    - Substituir interpolações dos links de navegação desktop e mobile por `clsx`.
    - Quebrar as classes do botão hambúrguer mobile e do drawer de navegação em argumentos lógicos.
  - Em `ScrollDownButton.tsx`:
    - Substituir a interpolação `` `${className}` `` por `clsx`.
    - Quebrar a classe do círculo indicador em grupos lógicos.
  - Em `SectionDots.tsx`:
    - Quebrar a classe da barra flutuante lateral `<nav>`.
    - Quebrar a classe do tooltip flutuante.
    - Substituir a interpolação condicional `${isActive ? ... : ...}` do dot por `clsx`.
  - Em `Footer.tsx`:
    - Quebrar classes longas de layout responsivo do footer e links de contato.
- [x] **Verificação:** Executar `npm run build` e verificar no navegador a navegação do header, botões de scroll e os dots laterais.

### Passo 3: Refatoração da Página Principal e Raiz (`src/pages/Home.tsx` e `src/routes/__root.tsx`) [Concluído]

- [x] **Arquivos:**
  - `src/pages/Home.tsx`
  - `src/routes/__root.tsx`
- [x] **Ações:**
  - Importar `clsx` de `'clsx'`.
  - Em `Home.tsx`:
    - Quebrar as classes das seções (`#hero`, `#about`, `#projects`, `#experience`) agrupando flex, padding responsivo e scroll snap.
    - Quebrar as classes dos cartões de apresentação (About, Projects, Experience) em argumentos de borda, padding (`p-8 sm:p-12`), sombra e transição.
    - Organizar as classes dos cards de projetos e itens da lista de experiência.
    - Organizar badges numéricas (`01`, `02`, `03`) e badge de status do Hero.
  - Em `__root.tsx`:
    - Organizar classes globais do `<body>` e `<main>` com `clsx`.
- [x] **Verificação:** Executar `npm run build` e testar a rolagem completa da página inicial.

### Passo 4: Validação e Linting [Concluído]

- [x] **Ações:**
  - Executar `npm run lint` para garantir conformidade estrita com o linter.
  - Executar `npm run build` para validação de tipos do TypeScript e empacotamento Nitro/Vite.
  - Testar manualmente em resoluções desktop e mobile.

---

## 3. Critérios de Aceitação

- [x] Todos os arquivos em `src/components` e `src/pages/Home.tsx` utilizam `clsx` para classes compostas ou longas.
- [x] Nenhuma string de `className` utiliza template literals com `${}` ou concatenação manual.
- [x] Classes extensas estão segmentadas em grupos lógicos por argumento de função.
- [x] `npm run build` conclui com sucesso (código 0).
- [x] `npm run lint` conclui com sucesso sem advertências ou erros.
