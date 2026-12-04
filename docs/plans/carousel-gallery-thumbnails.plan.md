# Plano: Modo Galeria no `Carousel` (`indicator="thumbnail"` e Expansão de Imagem)

## Contexto e Objetivo

Transformar a experiência do carrossel na página [src/pages/ProjectDetails.tsx](file:///home/joao72neto/coding/portfolio/src/pages/ProjectDetails.tsx) em uma galeria interativa, modificando o componente [src/components/ui/Carousel/Carousel.tsx](file:///home/joao72neto/coding/portfolio/src/components/ui/Carousel/Carousel.tsx) e seus estilos em [src/components/ui/Carousel/Carousel.css](file:///home/joao72neto/coding/portfolio/src/components/ui/Carousel/Carousel.css):

1. Adicionar a nova opção `'thumbnail'` na prop `indicator` do `Carousel`, exibindo miniaturas clicáveis das imagens na parte inferior no lugar dos `'dots'`.
2. Permitir expandir a imagem ativa atual ao clicar sobre ela, abrindo uma visualização ampliada (lightbox) utilizando o componente [Modal.tsx](file:///home/joao72neto/coding/portfolio/src/components/ui/Modal.tsx) já existente no projeto.

---

## Abordagem e Decisões Técnicas

1. **Novo indicador `'thumbnail'` no `Carousel`**:
   - Estender `CarouselProps['indicator']` para `'dots' | 'bars' | 'counter' | 'thumbnail' | 'none'`.
   - Renderizar uma faixa horizontal `.carousel-thumbnails` entre as setas (`arrows`) quando `indicator === 'thumbnail'`.
   - Cada item renderiza um `<button>` com a miniatura (`<img>` quando o item possui `image`, ou fallback neutro caso seja um item customizado sem imagem).
   - A lista de miniaturas terá scroll horizontal discreto (`overflow-x: auto`, sem scrollbar visível) para suportar projetos com muitas imagens (ex.: `ecommerce` com 7 ou `freelance` com 8) sem quebrar o layout no mobile ou desktop.
   - Ao mudar o slide ativo, centralizar suavemente a miniatura ativa dentro do container `.carousel-thumbnails` via cálculo de `scrollLeft` (evitando `scrollIntoView`, que pode causar scroll vertical indesejado na página).

2. **Clique na imagem ativa para expandir (`onActiveSlideClick`)**:
   - O `Carousel` já possui `onClickCapture` no `viewport` que suprime cliques quando houve arraste (`state.suppress`), garantindo que arrastar o slide não dispare o clique acidentalmente.
   - Atualmente, o `onClick` do `.carousel-slide` faz `if (index !== active) engineRef.current?.goTo(index)`.
   - Adicionar a prop opcional `onActiveSlideClick?: (item: CarouselEntry, index: number) => void` em `CarouselProps`:
     - Quando `index === active` e `onActiveSlideClick` estiver definido, chamar `onActiveSlideClick(item, index)`.
     - Adicionar `data-expandable="true"` no slide ativo quando `onActiveSlideClick` for passado, aplicando `cursor: zoom-in` em `Carousel.css` para dar feedback visual ao usuário.
   - Manter o `Carousel` desacoplado do `Modal`, preservando sua reutilização em outros contextos (como `ProjectCard` e `FeaturedProjectCard`, que continuam com `indicator="dots"` e sem `onActiveSlideClick`).

3. **Lightbox com `Modal` em `ProjectDetails.tsx`**:
   - Em `ProjectDetails.tsx`, passar `indicator="thumbnail"` e `onActiveSlideClick={(_, index) => setExpandedIndex(index)}` para o `Carousel`.
   - Reutilizar [Modal.tsx](file:///home/joao72neto/coding/portfolio/src/components/ui/Modal.tsx) diretamente (com `className="max-w-5xl p-3 sm:p-4"`) para exibir a imagem ampliada em alta resolução (`max-h-[82vh] w-full object-contain rounded-lg`), aproveitando o suporte nativo a portal, tecla `ESC`, clique no backdrop e bloqueio de scroll do body.
   - Incluir controles discretos de navegação anterior/próximo dentro do modal (e suporte às setas `ArrowLeft`/`ArrowRight` do teclado enquanto aberto) caso o projeto tenha mais de uma imagem, além da legenda (`alt`) se disponível.

---

## Passos de Implementação

### Passo 1: Adicionar suporte a `indicator="thumbnail"` e `onActiveSlideClick` em `Carousel.tsx`
- **Arquivo**: [src/components/ui/Carousel/Carousel.tsx](file:///home/joao72neto/coding/portfolio/src/components/ui/Carousel/Carousel.tsx)
- **Lógica**:
  - Atualizar `indicator?: 'dots' | 'bars' | 'counter' | 'thumbnail' | 'none'` e adicionar `onActiveSlideClick?: (item: CarouselEntry, index: number) => void` em `CarouselProps`.
  - Criar refs para o container `.carousel-thumbnails` e para os botões das miniaturas (`thumbnailRefs`), atualizando o `scrollLeft` do container quando `active` mudar.
  - Em `controlsNode`, adicionar o bloco `{indicator === 'thumbnail' && (...)}` renderizando os botões com `<img src={...} alt={...} />` para itens com `image`.
  - No `onClick` de `.carousel-slide`, tratar `index === active` chamando `onActiveSlideClick?.(item, index)` e definir `data-expandable={index === active && onActiveSlideClick ? 'true' : undefined}`.
- **Verificação**: Conferir que o uso atual em `ProjectCard` e `FeaturedProjectCard` permanece inalterado.

### Passo 2: Estilizar `.carousel-thumbnails` e `zoom-in` em `Carousel.css`
- **Arquivo**: [src/components/ui/Carousel/Carousel.css](file:///home/joao72neto/coding/portfolio/src/components/ui/Carousel/Carousel.css)
- **Lógica**:
  - Adicionar `.carousel-slide[data-current='true'][data-expandable='true'] { cursor: zoom-in; }`.
  - Adicionar estilos para `.carousel-thumbnails` (flex horizontal, `gap: 8px`, `overflow-x: auto`, `padding: 4px`, scrollbar oculta, `max-width: 100%`).
  - Adicionar estilos para `.carousel-thumbnail` (largura/altura fixa em proporção 16:10, ex. `width: 56px; height: 36px; flex: none; border-radius: 6px; overflow: hidden; opacity: 0.55; transition: opacity 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease`), `.carousel-thumbnail.is-active` (`opacity: 1; box-shadow: 0 0 0 2px var(--carousel-ink);`), hover e `:focus-visible`.
  - Adicionar `.carousel-thumbnail-img` (`width: 100%; height: 100%; object-fit: cover; display: block;`).
- **Verificação**: Garantir que os controles com setas + miniaturas fiquem centralizados e responsivos em telas pequenas.

### Passo 3: Integrar galeria e modal de expansão em `ProjectDetails.tsx`
- **Arquivo**: [src/pages/ProjectDetails.tsx](file:///home/joao72neto/coding/portfolio/src/pages/ProjectDetails.tsx)
- **Lógica**:
  - Adicionar estado `const [expandedIndex, setExpandedIndex] = useState<number | null>(null)` (e resetar para `null` quando `projectId` mudar).
  - Atualizar o `<Carousel>` para usar `indicator="thumbnail"` e `onActiveSlideClick={(_, index) => setExpandedIndex(index)}`.
  - Adicionar `useEffect` para navegação via teclado (`ArrowLeft` / `ArrowRight`) quando `expandedIndex !== null` e `project.images.length > 1`.
  - Renderizar `<Modal isOpen={expandedIndex !== null} onClose={() => setExpandedIndex(null)} className="max-w-5xl p-3 sm:p-5">` exibindo a imagem selecionada (`project.images[expandedIndex]`) e botões laterais de anterior/próximo quando houver mais de 1 imagem.
- **Verificação**:
  - Rodar `npm run build`, `npm run lint` e `npx tsc --noEmit`.
  - Testar no navegador em `/projects/jobtrack` e `/projects/freelance`:
    - Miniaturas aparecem no lugar dos dots e sincronizam ao navegar por setas, arraste ou clique na miniatura.
    - Arrastar o slide não abre o modal; clicar no slide ativo abre o modal ampliado.
    - Fechar modal com `ESC`, botão `X` ou clique fora funciona normalmente.

---

## Riscos e Casos de Borda

- **Clique vs. Arraste no Carousel**: Garantir que `onClickCapture` continue bloqueando o `onClick` do slide após arraste, evitando abertura acidental do modal ao deslizar imagens.
- **Projeto com 1 única imagem**: Quando `count === 1`, `controls` no `Carousel` é `null` (não mostra miniaturas desnecessárias), mas o clique na imagem ativa ainda deve expandir o modal normalmente.
- **Acessibilidade**: Botões de miniatura com `aria-label` e `aria-current`, e modal com `aria-modal="true"` e suporte a teclado (`ESC`, `ArrowLeft`, `ArrowRight`).
