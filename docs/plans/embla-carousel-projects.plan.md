# Plano de Implementação: Embla Carousel em ProjectsCardsCarousel

Este plano detalha a substituição da lógica manual de scroll/drag no componente `src/components/sections/projects/ProjectsCardsCarousel.tsx` pela biblioteca `embla-carousel-react`, adicionando botões de navegação lateral (setas) alinhados à identidade visual e paleta de cores do tema do projeto.

---

## 1. Abordagem e Decisões Técnicas

### 1.1 Adoção da biblioteca `embla-carousel-react`
- **Motivação:** Substituir o controle manual com `useRef` e eventos de ponteiro (`pointerdown`, `pointermove`, `pointerup`, manipulação de `scrollLeft`), que pode sofrer com descontinuidades de inércia, travamento de seleção ou divergências entre mouse e touch.
- **Vantagens:** O Embla oferece suporte nativo e performático a física de arrasto (drag/swipe), inércia suave, tratamento de acessibilidade, APIs reativas (`canScrollPrev()`, `canScrollNext()`, `scrollPrev()`, `scrollNext()`, eventos `select` e `reInit`), e compatibilidade com React 19.
- **Configuração do Carrossel:**
  - `align: 'start'`: alinha o primeiro card ao início do container.
  - `containScroll: 'trimSnaps'`: evita rolagem vazia além dos limites do primeiro e último slides.
  - `loop: false`: fluxo linear de navegação com paradas claras no início e fim.

### 1.2 Estrutura e Responsividade dos Cards
- No Embla Carousel, a estrutura padrão consiste em:
  1. **Container raiz (`relative`):** abriga o viewport e os botões de navegação posicionados nas laterais.
  2. **Viewport (`ref={emblaRef} overflow-hidden`):** máscara que esconde os slides fora de vista.
  3. **Container flexível (`flex gap-4 sm:gap-6 py-2`):** trilho horizontal dos slides.
  4. **Slides individuais (`min-w-0 shrink-0 grow-0`):** mantém as larguras responsivas atuais:
     - Mobile: `basis-[88%]` (vislumbre do próximo card convidando ao swipe);
     - Tablet: `basis-[calc((100%-1.5rem)/2)]` (2 cards visíveis simultaneamente);
     - Desktop: `lg:basis-[calc((100%-3rem)/3)]` (3 cards visíveis simultaneamente).

### 1.3 Estilização e Posicionamento das Setas de Navegação
- **Ícones:** Uso de `ChevronLeft` e `ChevronRight` da biblioteca `lucide-react` (já instalada e utilizada no `Header.tsx`), garantindo consistência visual.
- **Cores do Tema:**
  - Alinhamento total com as variáveis OKLCH do design system (`styles.css`):
    - Fundo: `bg-background/80` com `backdrop-blur-md` e borda `border border-border/70`.
    - Ícone e texto: `text-foreground`.
    - Hover: `hover:bg-accent hover:text-accent-foreground hover:border-primary/50 hover:scale-105`.
    - Foco acessível: `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring`.
    - Estado desabilitado: `disabled:opacity-0 sm:disabled:opacity-25 disabled:pointer-events-none transition-opacity`.
- **Posicionamento:**
  - Botões circulares posicionados nas laterais verticais (`absolute top-1/2 -translate-y-1/2 z-10`).
  - No desktop: ligeiramente recuados nas margens do carrossel (`-left-3 lg:-left-5` e `-right-3 lg:-right-5`), aproveitando o padding interno do `<Card>` da seção `Projects`.
  - No mobile: posicionados de forma sutil (`left-1` e `right-1`) ou desativados quando inativos, garantindo que o gesto por toque continue natural.

### 1.4 Acessibilidade e Internacionalização (i18n)
- Suporte a `aria-label` localizado nos botões de navegação utilizando o hook `useLanguage()`:
  - Chaves: `aria.previousSlide` e `aria.nextSlide`.
  - Traduções adicionadas a `src/locales/pt.ts` e `src/locales/en.ts` com tipagem em `src/locales/types.ts`.

### 1.5 Conformidade com as Regras de Código (`AGENTS.md`)
- Utilização rigorosa de `clsx` com argumentos agrupados por responsabilidade (layout, espaçamento, tipografia/cores, estados).
- Proibição de interpolação em template strings para classes Tailwind.
- TypeScript estrito, sem uso de `any`.

---

## 2. Passos Ordenados de Implementação

### Passo 1: Instalação da Dependência `embla-carousel-react`
- **Comando:** `npm i embla-carousel-react`
- **Verificação:** Checar `package.json` e garantir que a instalação conclua com sucesso sem conflitos com React 19.

### Passo 2: Adição das Chaves de Tradução (i18n)
- **Arquivos:**
  - `src/locales/types.ts`
  - `src/locales/pt.ts`
  - `src/locales/en.ts`
- **Lógica:**
  - Adicionar `previousSlide` e `nextSlide` na seção `aria` dos dicionários:
    - Português: `"Slide anterior"` e `"Próximo slide"`.
    - Inglês: `"Previous slide"` e `"Next slide"`.
- **Verificação:** Executar `npm run build` para garantir validação de tipos do dicionário.

### Passo 3: Refatoração do `ProjectsCardsCarousel.tsx`
- **Arquivos:**
  - `src/components/sections/projects/ProjectsCardsCarousel.tsx`
- **Lógica:**
  - Importar `useEmblaCarousel` de `embla-carousel-react`.
  - Importar `ChevronLeft` e `ChevronRight` de `lucide-react`.
  - Importar `useLanguage` de `#/contexts/LanguageContext`.
  - Inicializar `useEmblaCarousel({ align: 'start', containScroll: 'trimSnaps', loop: false })`.
  - Configurar estados `canPrev` e `canNext` com `useCallback` e listeners dos eventos `select` e `reInit`.
  - Substituir os handlers de mouse/pointer manuais pela ref do Embla e renderizar a estrutura com viewport e trilho flex.
  - Implementar os botões de seta anterior e próximo estilizados com as cores do tema e classes `clsx` organizadas.
- **Verificação:** Checar sintaxe e tipagem.

### Passo 4: Validação e Testes
- **Comandos:**
  - `npm run build` — validar se todo o código TypeScript compila sem erros.
  - `npm run lint` — validar regras de linting e formatação.
- **Verificação Visual/Interativa:**
  - Deslizamento por swipe/drag funcionando fluidamente no carrossel.
  - Setas avançando e retrocedendo adequadamente.
  - Setas desabilitadas de forma reativa no início (`canPrev === false`) e no fim (`canNext === false`).
  - Cores consistentes tanto no tema claro quanto no tema escuro.

---

## 3. Casos de Borda e Mitigação de Riscos

1. **Interferência com o carrossel de imagens interno do `ProjectCard`:**
   - *Cenário:* Cada `ProjectCard` possui um carrossel interno de screenshots com gestos próprios.
   - *Mitigação:* O `ProjectCard` já possui `onPointerDown={(e) => e.stopPropagation()}` e `onClick={(e) => e.stopPropagation()}` em sua miniatura, impedindo que eventos na miniatura acionem o Embla principal.
2. **Carrossel totalmente visível (todos os cards cabem na tela):**
   - *Cenário:* Em resoluções muito amplas ou com poucos projetos (ex.: exatamente 3 cards em desktop), não há para onde rolar.
   - *Mitigação:* `canScrollPrev()` e `canScrollNext()` retornarão `false`. Os botões ficarão ocultos/desabilitados sem quebrar o layout.
3. **Redimensionamento de tela (Resize/Orientation Change):**
   - *Cenário:* O usuário redimensiona a janela de tablet para desktop.
   - *Mitigação:* O listener de `reInit` do Embla recalcula automaticamente as posições dos snaps e o estado dos botões.
