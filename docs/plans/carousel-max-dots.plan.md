# Plano de Implementação: Limite máximo de 4 dots no Carousel

Este plano detalha o ajuste no componente `src/components/ui/Carousel/Carousel.tsx` (e seus estilos em `src/components/ui/Carousel/Carousel.css`), utilizado por `src/components/sections/projects/ProjectCard.tsx`, para limitar a exibição dos indicadores do tipo `dots` a no máximo **4 dots** simultâneos utilizando uma janela deslizante (*sliding window*), evitando quebra de layout em telas menores e cards estreitos quando houver 5 ou mais imagens.

---

## 1. Abordagem e Decisões Técnicas

### 1.1 Janela Deslizante (*Sliding Window*) para os Dots
- **Problema atual:** Em `Carousel.tsx`, quando `indicator === 'dots'`, todos os `items` são mapeados diretamente dentro de `.carousel-dots`. Com 5 ou mais imagens, a largura somada das setas (`.carousel-arrow`: `32px` cada + `gap: 12px`) e dos dots (`20px` cada) pode exceder ou comprimir o espaço disponível em `.carousel-controls` em telas pequenas ou dentro de cards estreitos como o `ProjectCard`.
- **Solução escolhida:** Exibir uma janela deslizante de no máximo `maxDots` (padrão `4`) indicadores quando `count > maxDots`.
  - Se `count <= maxDots` (1 a 4 imagens): exibe todos os `count` dots normalmente, sem alteração visual.
  - Se `count > maxDots` (5 ou mais imagens): calcula o índice inicial `start` da janela de 4 dots centrada/limitada ao redor do slide `active`:
    ```ts
    const visibleCount = Math.min(count, maxDots)
    const start =
      count > visibleCount
        ? Math.max(0, Math.min(active - Math.floor(visibleCount / 2), count - visibleCount))
        : 0
    ```
  - Exemplo com `count = 6` e `maxDots = 4`:
    - `active = 0` → janela `[0, 1, 2, 3]` (1º dot ativo)
    - `active = 1` → janela `[0, 1, 2, 3]` (2º dot ativo)
    - `active = 2` → janela `[0, 1, 2, 3]` (3º dot ativo)
    - `active = 3` → janela `[1, 2, 3, 4]` (3º dot ativo)
    - `active = 4` → janela `[2, 3, 4, 5]` (3º dot ativo)
    - `active = 5` → janela `[2, 3, 4, 5]` (4º dot ativo)
- **Vantagens:**
  - Cada dot visível continua correspondendo a um slide real (`slideIndex = start + i`), mantendo `onClick={() => engineRef.current?.goTo(slideIndex)}` e `aria-label={`Go to slide ${slideIndex + 1}`}` precisos.
  - Não exige alteração nas chamadas existentes em `ProjectCard.tsx` se o padrão de `maxDots` for `4` (embora a prop `maxDots?: number` permita customização futura).

### 1.2 Pista Visual de Continuidade (*Edge Dots*) e Estilização CSS
- Quando houver slides ocultos antes (`start > 0`) ou depois (`start + visibleCount < count`) da janela visível, o dot da extremidade correspondente pode receber uma classe modificadora (ex.: `is-edge`) com escala levemente reduzida (`transform: scale(0.72)`) e opacidade suave, dando ao usuário uma pista visual discreta de que existem mais imagens naquela direção (padrão similar ao de carrosséis mobile modernos).
- Em `Carousel.css`, garantir que `.carousel-dots` mantenha `flex-wrap: nowrap` e `flex-shrink: 0` (com `min-width: 0` nas regras de controle quando necessário) para impedir que os dots quebrem de linha ou deformem os botões de seta.

### 1.3 Uso de `ProjectCard.tsx` e `FeaturedProjectCard.tsx`
- `ProjectCard.tsx` utiliza `<Carousel ... indicator="dots" arrows={true} />` e será beneficiado automaticamente pelo padrão `maxDots = 4`.
- `FeaturedProjectCard.tsx` utiliza `indicator="bars"`, portanto não é afetado.

---

## 2. Passos Ordenados de Implementação

### Passo 1: Adicionar prop `maxDots` e lógica de janela deslizante em `Carousel.tsx`
- **Arquivo:** `src/components/ui/Carousel/Carousel.tsx`
- **Lógica:**
  - Adicionar `maxDots?: number` em `CarouselProps` com valor padrão `4` na desestruturação do componente `Carousel`.
  - Criar função auxiliar pura (ou cálculo local antes do JSX de `controlsNode`) para determinar o intervalo visível `[start, end)` com base em `count`, `active` e `maxDots` (garantindo `maxDots >= 1`).
  - No bloco `{indicator === 'dots' && (...)}`, iterar apenas sobre os índices da janela `[start, start + visibleCount)` usando `slideIndex` como `key` (ou índice relativo, mantendo `aria-label` e `goTo(slideIndex)` com `slideIndex`).
  - Aplicar classe `is-edge` no primeiro dot da janela se `start > 0` e no último dot da janela se `start + visibleCount < count` (desde que não seja o dot ativo).
- **Verificação:** Conferir que `count <= 4` renderiza todos os dots sem `is-edge` e `count >= 5` renderiza exatamente 4 dots acompanhando o slide ativo.

### Passo 2: Ajustar estilos em `Carousel.css`
- **Arquivo:** `src/components/ui/Carousel/Carousel.css`
- **Lógica:**
  - Garantir em `.carousel-dots` que `flex-wrap: nowrap;` esteja explícito para nunca quebrar linha.
  - Adicionar estilo para `.carousel-dot.is-edge .carousel-dot-mark` com `transform: scale(0.72);` e transição suave (já coberta por `transition: background-color 0.2s ease, transform 0.2s ease;`).
- **Verificação:** Inspecionar visualmente em viewport mobile (ex.: 320px–375px) e desktop no `ProjectCard` com 5+ imagens.

### Passo 3: Verificação de Build e Lint
- **Comandos:**
  - `npm run lint`
  - `npm run build`
- **Verificação:** Garantir zero erros de TypeScript, zero warnings/erros de ESLint e build de produção limpo.

---

## 3. Riscos e Casos de Borda
- **`maxDots` inválido (0 ou negativo):** Proteger com `Math.max(1, maxDots)` para nunca renderizar 0 dots quando `count > 1`.
- **Carrossel com `loop={true}` e `indicator="dots"`:** A fórmula de janela deslizante funciona normalmente para índices `0..count-1`, acompanhando o salto do último para o primeiro slide (e vice-versa).
- **Acessibilidade:** Leitores de tela continuarão recebendo `aria-label="Go to slide X"` e `aria-current="true"` corretos para cada dot visível, enquanto as setas (`Previous slide` / `Next slide`) garantem navegação sequencial completa.
