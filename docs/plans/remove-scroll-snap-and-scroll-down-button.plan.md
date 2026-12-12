# Plano: Remoção do Scroll Snap e do Componente `ScrollDownButton`

## Objetivo

Remover o comportamento de `scroll-snap` (`mandatory`) em desktop e todas as suas dependências ao longo da aplicação, bem como remover o componente `ScrollDownButton` e tudo que passou a existir exclusivamente para suportá-lo (props, chaves de tradução e hooks/imports não utilizados).

---

## Contexto e Análise de Dependências

A partir de `src/styles.css`, o comportamento de scroll snap e o botão de rolagem para a próxima seção estão distribuídos nos seguintes pontos:

1. **`src/styles.css`**
   - Bloco `@media (hover: hover) and (pointer: fine) and (min-width: 1024px)` aplicando `scroll-snap-type: y mandatory;` em `html:has([data-snap-page])`.
   - Bloco `@media (prefers-reduced-motion: reduce)` incluindo o seletor `html:has([data-snap-page])` e `scroll-snap-type: none;`.
   - *Nota:* `scroll-behavior: smooth;` e `scroll-padding-top: 4rem;` em `html`, bem como `scroll-behavior: auto;` em `prefers-reduced-motion: reduce`, continuam necessários para a navegação suave via `SectionDots` e âncoras/hash.
2. **`src/pages/Home.tsx`**
   - Atributo `data-snap-page` no container principal `<div className="flex flex-col" data-snap-page>`.
   - Props `nextSection="about"`, `nextSection="projects"` e `nextSection="experience"` passadas para `<Section>`, usadas exclusivamente para renderizar `ScrollDownButton`.
3. **`src/components/ui/Section.tsx`**
   - Classe condicional `isDesktop && 'snap-start'` no elemento `<section>`.
   - Prop `nextSection?: SectionId`, hook `useIsDesktop()` e renderização condicional de `<ScrollDownButton targetSection={nextSection} />`.
   - *Nota:* `lg:min-h-[calc(100dvh-4rem)]` será mantido para preservar o ritmo visual das seções e o funcionamento do `IntersectionObserver` em `SectionDots`.
4. **`src/components/layout/Footer.tsx`**
   - Classe condicional `isHome && isDesktop && isExperience && 'snap-end'` no `<footer>`.
   - Hooks `useLocation()`, `useActiveSection()` e `useIsDesktop()` (e variáveis `pathname`, `activeSection`, `isHome`, `isExperience`, `isDesktop`) que existem neste arquivo exclusivamente para essa classe `snap-end`.
5. **`src/components/layout/ScrollDownButton.tsx`**
   - Componente inteiro a ser removido.
6. **Locales (`src/locales/types.ts`, `src/locales/pt.ts`, `src/locales/en.ts`)**
   - A chave `aria.scrollNext` é utilizada apenas em `ScrollDownButton.tsx` e deve ser removida da interface `AriaTexts` e dos dicionários `pt` e `en`.
   - *Observação:* `scrollNext` em `src/hooks/useDragScroll.ts` e `src/components/sections/Projects/ProjectsCardsCarousel/ProjectsCardsCarousel.tsx` pertence ao carrossel horizontal de projetos e **não** tem relação com o scroll snap de página — deve permanecer intacto.

---

## Passos de Implementação (Ordenados)

### Passo 1 — Remover regras de `scroll-snap` em `src/styles.css`
- **Arquivo:** `src/styles.css` (modificar)
- **Alterações:**
  - Remover o bloco `@media (hover: hover) and (pointer: fine) and (min-width: 1024px)` que define `scroll-snap-type: y mandatory;` para `html:has([data-snap-page])`.
  - No bloco `@media (prefers-reduced-motion: reduce)`, remover o seletor `, html:has([data-snap-page])` e a propriedade `scroll-snap-type: none;`, mantendo apenas:
    ```css
    @media (prefers-reduced-motion: reduce) {
      html {
        scroll-behavior: auto;
      }
    }
    ```

### Passo 2 — Limpar `snap-end` e dependências ociosas em `src/components/layout/Footer.tsx`
- **Arquivo:** `src/components/layout/Footer.tsx` (modificar)
- **Alterações:**
  - Remover a expressão `isHome && isDesktop && isExperience && 'snap-end',` do `clsx` do `<footer>`.
  - Remover os imports agora não utilizados: `useLocation` (`@tanstack/react-router`), `useActiveSection` (`#/contexts/ActiveSectionContext`) e `useIsDesktop` (`#/hooks/useIsDesktop`).
  - Remover as variáveis `pathname`, `activeSection`, `isHome`, `isExperience` e `isDesktop`.

### Passo 3 — Remover `snap-start`, `nextSection` e `ScrollDownButton` de `src/components/ui/Section.tsx`
- **Arquivo:** `src/components/ui/Section.tsx` (modificar)
- **Alterações:**
  - Remover os imports de `ScrollDownButton`, `SectionId` e `useIsDesktop`.
  - Remover `nextSection?: SectionId` de `SectionProps` e da desestruturação dos props.
  - Remover `const isDesktop = useIsDesktop()`.
  - Remover `isDesktop && 'snap-start'` do `clsx` de `<section>`.
  - Remover o bloco `{nextSection && isDesktop && ( ... <ScrollDownButton targetSection={nextSection} /> ... )}`.

### Passo 4 — Remover `data-snap-page` e `nextSection` em `src/pages/Home.tsx`
- **Arquivo:** `src/pages/Home.tsx` (modificar)
- **Alterações:**
  - Remover o atributo `data-snap-page` da `<div className="flex flex-col">`.
  - Remover a prop `nextSection` das chamadas de `<Section>` (`hero`, `about` e `projects`).

### Passo 5 — Deletar `src/components/layout/ScrollDownButton.tsx`
- **Arquivo:** `src/components/layout/ScrollDownButton.tsx` (excluir)
- **Alterações:**
  - Excluir o arquivo após remover todas as suas referências nos passos anteriores.

### Passo 6 — Remover chave `aria.scrollNext` dos arquivos de tradução
- **Arquivos:** `src/locales/types.ts`, `src/locales/pt.ts`, `src/locales/en.ts` (modificar)
- **Alterações:**
  - Remover `scrollNext: string` de `AriaTexts` em `src/locales/types.ts`.
  - Remover `scrollNext: 'Avançar para a próxima seção',` de `src/locales/pt.ts`.
  - Remover `scrollNext: 'Scroll to next section',` de `src/locales/en.ts`.

---

## Riscos e Pontos de Atenção

- **Altura mínima das seções (`lg:min-h-[calc(100dvh-4rem)]`):** Mantida em `Section.tsx` para preservar o espaçamento visual e a precisão do `ActiveSectionContext` / `SectionDots` durante o scroll livre.
- **Imports/variáveis não utilizados:** O ESLint falhará se `useLocation`, `useActiveSection`, `useIsDesktop` ou `SectionId` permanecerem importados após a remoção das classes/props. Cada passo acima já contempla essa limpeza.
- **Carrossel de projetos (`scrollNext`):** Não confundir `aria.scrollNext` (do `ScrollDownButton`) com `scrollNext` de `useDragScroll` e `Embla`.

---

## Plano de Verificação

### Verificações Automatizadas
1. Buscar referências residuais no código-fonte:
   ```bash
   grep -rnE "snap-start|snap-end|data-snap-page|ScrollDownButton|aria\.scrollNext|nextSection" src/
   ```
   *(Deve retornar vazio.)*
2. Executar lint, type-check/build e formatação:
   ```bash
   npm run lint
   npm run build
   npm run check
   ```

### Verificação Manual
1. Iniciar o servidor local com `npm run dev`.
2. Em viewport desktop (`>= 1024px`) com mouse/trackpad:
   - Rolar a página inicial livremente e confirmar que não há travamento/snap forçado entre seções nem no footer.
   - Confirmar que nenhum botão `ScrollDownButton` aparece abaixo das seções `hero`, `about` e `projects`.
   - Confirmar que `SectionDots` continua destacando a seção ativa e rolando suavemente ao clicar.
