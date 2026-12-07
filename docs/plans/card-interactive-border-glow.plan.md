# Plan: card-interactive-border-glow

## 1. Visão Geral e Decisões Técnicas

Este plano descreve a integração do componente `BorderGlow` (React Bits) em `src/components/ui/cards/BorderGlow/` e sua adoção no componente `Card` (`src/components/ui/cards/Card.tsx`) para todos os cards com `interactive={true}`.

Atualmente, `interactive` é utilizado em 5 componentes:
- `src/components/sections/Experiences/ExperienceCard.tsx`
- `src/components/sections/About/EducationCard.tsx`
- `src/components/sections/About/CertificateCard.tsx`
- `src/components/sections/Projects/ProjectCard.tsx`
- `src/components/sections/Projects/FeaturedProjectCard.tsx`

### Decisões Técnicas

1. **Estrutura do `BorderGlow` (`BorderGlow.tsx` + `BorderGlow.css`):**
   - Criar `src/components/ui/cards/BorderGlow/BorderGlow.tsx` e `src/components/ui/cards/BorderGlow/BorderGlow.css` com a implementação fornecida, adaptada às convenções do projeto:
     - Usar `clsx` para compor classes no elemento raiz em vez de template literals.
     - Remover `'use client';` (não utilizado neste projeto Vite/TanStack).
     - Estender `BorderGlowProps` com atributos de interação (`onClick`, `onKeyDown`, `role`, `tabIndex`) para que `Card` mantenha acessibilidade por teclado (`Enter`/`Space`) e suporte a cliques.
     - Respeitar `prefers-reduced-motion: reduce` no CSS e no `useEffect` de `animated`.

2. **Integração com o tema (`light` / `dark`) no `Card.tsx`:**
   - Usar `useTheme()` (`src/contexts/ThemeContext.tsx`) para obter `resolvedTheme` (`'light' | 'dark'`) e definir `backgroundColor` dinamicamente:
     - `dark`: `'#141417'` (alinhado ao `--card` escuro `oklch(0.141 0.005 285.823)`).
     - `light`: `'#ffffff'` (alinhado ao `--card` claro `oklch(1 0 0)`), o que ativa automaticamente a classe `border-glow-card--light` via `isLightColor(backgroundColor)`.
   - Usar `borderRadius={12}` para preservar o raio `rounded-xl` atual dos cards `variant="item"`.

3. **Substituição do estilo CSS `interactive` no `Card.tsx`:**
   - Quando `interactive` for `true`, `Card` renderizará `<BorderGlow>` como contêiner externo, removendo as classes CSS de hover antigas (`transition-[border-color,box-shadow]`, `hover:border-border`, `hover:shadow-...`, `dark:hover:...`).
   - Quando `interactive` for `false` (como nos cards `variant="section"`), `Card` continuará renderizando a `<div>` padrão sem alteração.

4. **Compatibilidade com `ProjectCard` e `FeaturedProjectCard`:**
   - Em `ProjectCard.tsx` e `FeaturedProjectCard.tsx`, o `className` passado para `<Card interactive>` inclui `bg-card` e, no caso do `FeaturedProjectCard`, `overflow-hidden`.
   - Como `BorderGlow` depende de `overflow: visible` para exibir o brilho externo (`.edge-light`) e de `--card-bg` para compor a borda em gradiente (`::before` com `padding-box`), `bg-card` e `overflow-hidden` na raiz sobrescreveriam o efeito.
   - Ajustar esses dois componentes removendo `bg-card`, `hover:border-border` e `overflow-hidden` do `Card` raiz (mantendo `overflow-hidden rounded-xl` internamente onde necessário).

---

## 2. Passos de Implementação

### Passo 1: Criar `BorderGlow.css` e `BorderGlow.tsx`
- **Arquivos:**
  - `src/components/ui/cards/BorderGlow/BorderGlow.css` (criar)
  - `src/components/ui/cards/BorderGlow/BorderGlow.tsx` (criar)
- **Lógica:**
  - Salvar os estilos fornecidos em `BorderGlow.css`, garantindo que `.border-glow-inner` ocupe `height: 100%` quando o card estiver em grids/carrosséis (ex.: `ProjectCard`) e adicionando fallback para `@media (prefers-reduced-motion: reduce)`.
  - Criar `BorderGlow.tsx` com as props do componente (`edgeSensitivity`, `glowColor`, `backgroundColor`, `borderRadius`, `glowRadius`, `glowIntensity`, `coneSpread`, `animated`, `colors`, `fillOpacity`), além de `onClick`, `onKeyDown`, `role` e `tabIndex`, compondo `className` com `clsx`.
- **Verificação:** Confirmar tipagem TypeScript sem erros e uso de `clsx`.

### Passo 2: Atualizar `Card.tsx` para usar `BorderGlow` quando `interactive` for `true`
- **Arquivo:**
  - `src/components/ui/cards/Card.tsx` (modificar)
- **Lógica:**
  - Importar `BorderGlow` e `useTheme`.
  - Extrair `accessibilityProps` (`onClick`, `role`, `tabIndex`, `onKeyDown`) e `clickableClasses` para reutilização entre o modo padrão e o modo `interactive`.
  - Remover o bloco `interactive && [...]` dos estilos CSS antigos.
  - Quando `interactive` for `true`, retornar `<BorderGlow>` com:
    - `backgroundColor={resolvedTheme === 'light' ? '#ffffff' : '#141417'}`
    - `borderRadius={12}`
    - `edgeSensitivity={30}`, `glowColor="40 80 80"`, `glowRadius={40}`, `glowIntensity={1}`, `coneSpread={25}`, `animated={false}`, `colors={['#c084fc', '#f472b6', '#38bdf8']}`
    - `className` combinando `p-6` (padrão de `variant === 'item'`), `clickableClasses` e `className` externo.
- **Verificação:** Garantir que cards não interativos (`variant="section"`) permaneçam idênticos e cards `interactive` preservem clique, foco por teclado e cursor pointer.

### Passo 3: Ajustar classes conflitantes em `ProjectCard.tsx` e `FeaturedProjectCard.tsx`
- **Arquivos:**
  - `src/components/sections/Projects/ProjectCard.tsx` (modificar)
  - `src/components/sections/Projects/FeaturedProjectCard.tsx` (modificar)
- **Lógica:**
  - Remover `bg-card`, `border border-border/60` / `border-border/70`, `transition-all duration-200 hover:border-border` do `<Card interactive>` nesses dois arquivos, pois a borda e o fundo passam a ser controlados pelo `BorderGlow`.
  - Em `FeaturedProjectCard.tsx`, remover `overflow-hidden` do `<Card interactive>` para não cortar o brilho externo `.edge-light` (o conteúdo interno já respeita o layout e a imagem possui seu próprio `rounded-xl overflow-hidden`).
- **Verificação:** Confirmar que o glow externo aparece ao redor das bordas sem ser cortado em nenhum dos 5 cards interativos.

### Passo 4: Validação de Build, Lint e Tipagem
- **Comandos:**
  - `npm run build`
  - `npm run lint`
  - `npx tsc --noEmit`

---

## 3. Casos de Borda e Riscos

- **Clipping do brilho externo (`.edge-light`):** Contêineres pais com `overflow-hidden` ou `overflow-x-auto` (como o carrossel de projetos em `ProjectsCardsCarousel`) podem recortar parte do halo externo (`glowRadius={40}`) nas extremidades; se necessário após teste visual, pode-se ajustar `glowRadius` ou padding do viewport do carrossel.
- **Contraste em tema claro (`light`):** O `BorderGlow` aplica `.border-glow-card--light` automaticamente quando `isLightColor(backgroundColor)` retorna `true` (`#ffffff`). Caso a intensidade do glow pareça sutil ou forte demais no tema claro, `glowIntensity` e `fillOpacity` podem ser ajustados por tema no `Card.tsx`.
- **Acessibilidade e `prefers-reduced-motion`:** Em dispositivos sem hover fino (mobile) ou com redução de movimento ativada, o card continua totalmente clicável e acessível via teclado sem depender do efeito de ponteiro.
