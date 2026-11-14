# Plano de Implementação: Slideshow Vertical no Mobile e Ajuste Visual do Menu Hambúrguer (mobile-slideshow-and-header-menu)

Este plano detalha as alterações necessárias para:
1. Corrigir o efeito de background e desfoque (`backdrop-blur`) do menu mobile (hambúrguer) no `Header`, garantindo identidade visual perfeita com a barra superior.
2. Expandir a experiência de apresentação vertical em slides (`vertical-slideshow`) para dispositivos móveis (`< 768px`), mantendo o contexto dos botões `ScrollDownButton` e o alinhamento de cada seção por tela.
3. Atualizar a especificação em `docs/specs/vertical-slideshow.spec.md` para formalizar a nova regra de negócio responsiva.

---

## 1. Diagnóstico dos Problemas

### 1.1 Inconsistência no Menu Hambúrguer (`Header.tsx`)
- **Causa raiz:** O drawer mobile está atualmente configurado com `bg-background/95 backdrop-blur-md`, enquanto o `<header>` utiliza `bg-background/80 backdrop-blur-md`.
- **Efeito visual:** 95% de opacidade é praticamente sólida, anulando visualmente o efeito de desfoque (`backdrop-filter`) e criando um contraste brusco entre a barra do topo (translúcida e suave) e a gaveta do menu (opaca e pesada).
- **Problema de fluxo:** O drawer é atualmente um elemento em fluxo (`in-flow`) dentro do `<header>`. Ao abrir, ele empurra o conteúdo da página para baixo, alterando os offsets de rolagem da página e quebrando o alinhamento dos slides.

### 1.2 Limitação do Slideshow Vertical apenas ao Desktop
- Em `src/styles.css`, o `scroll-snap-type: y mandatory` e `scroll-padding-top: 4rem` estão restritos a `@media (min-width: 768px)`.
- Em `src/components/ui/Section.tsx`, a altura mínima `min-h-[calc(100dvh-4rem)]` e o alinhamento de snap `snap-start` possuem o prefixo `md:`.
- Em `src/components/layout/Footer.tsx`, o alinhamento `snap-end` possui o prefixo `md:`.
- **Efeito:** Em telas mobile, as seções têm alturas variáveis e fluem continuamente, descontextualizando os botões `ScrollDownButton` que foram concebidos para conduzir o usuário slide a slide.

---

## 2. Abordagem Técnica e Decisões de Arquitetura

### 2.1 Gaveta Mobile Flutuante e Coesa no Header
- Posicionar o drawer mobile como overlay absoluto logo abaixo do header:
  `absolute top-full left-0 w-full md:hidden`
- Aplicar o mesmo estilo de fundo e desfoque do header:
  `border-b border-border/40 bg-background/80 backdrop-blur-md shadow-lg transition-colors`
- **Benefícios:**
  1. Identidade visual e nível de transparência/blur 100% idênticos ao `<header>`.
  2. Não empurra o conteúdo da página para baixo ao abrir, preservando a posição exata da seção ativa e os cálculos do scroll snap.
  3. Ao selecionar um item, o menu fecha imediatamente e a navegação suave rola até a seção escolhida.

### 2.2 Slideshow Vertical Universal (Mobile + Desktop)
- **`src/styles.css`:** Ativar `scroll-snap-type: y mandatory` e `scroll-padding-top: 4rem` globalmente no elemento `html`, mantendo a regra de desligamento quando `prefers-reduced-motion` for solicitada.
- **`src/components/ui/Section.tsx`:**
  - Remover o prefixo `md:` de `min-h-[calc(100dvh-4rem)]` e de `snap-start`.
  - Refinar o padding vertical para telas menores: `py-8 sm:py-12 md:py-16` para otimizar o espaço útil em viewports verticais de smartphones.
- **`src/components/layout/Footer.tsx`:**
  - Remover o prefixo `md:` de `snap-end`, permitindo que o rodapé se encaixe suavemente no final da página ao rolar a última seção.
- **`src/components/ui/Card.tsx`:**
  - Ajustar o padding responsivo do card de seção (`variant="section"`) para `p-6 sm:p-8 md:p-12` (atualmente fixo em `p-8 sm:p-12`), evitando que o espaçamento interno consuma espaço excessivo em telas de 360-400px.

---

## 3. Passos de Execução

### Passo 1: Atualização da Especificação (`docs/specs/vertical-slideshow.spec.md`) [Concluído]
- [x] Modificar RF-01, RF-10 e RN-05 para definir que o slideshow com snap scroll vertical e `ScrollDownButton` funciona de forma consistente em desktop e mobile.
- [x] Atualizar os Critérios de Aceite para abranger a experiência mobile.

### Passo 2: Ajuste Visual e Estrutural do Menu Hambúrguer (`src/components/layout/Header.tsx`) [Concluído]
- [x] Alterar o container do menu mobile para `absolute top-full left-0 w-full md:hidden`.
- [x] Substituir `bg-background/95` por `bg-background/80 backdrop-blur-md`.
- [x] Adicionar `shadow-lg` e garantir transições suaves.
- [x] **Verificação:** Abrir o menu hambúrguer no mobile e confirmar homogeneidade do background/blur em relação ao header.

### Passo 3: Ativação Global do Scroll Snap (`src/styles.css`) [Concluído]
- [x] Mover as diretivas de `scroll-snap-type: y mandatory` e `scroll-padding-top: 4rem` para a regra base do `html`.
- [x] Preservar a desativação em `prefers-reduced-motion`.
- [x] **Verificação:** Testar a rolagem em emulador mobile.

### Passo 4: Habilitação do Slideshow no `Section.tsx` e `Footer.tsx` [Concluído]
- [x] Em `src/components/ui/Section.tsx`, tornar `min-h-[calc(100dvh-4rem)]` e `snap-start` incondicionais em relação a breakpoints.
- [x] Em `src/components/layout/Footer.tsx`, tornar `snap-end` incondicional.
- [x] Em `src/components/ui/Card.tsx`, refinar padding para `p-6 sm:p-8 md:p-12`.
- [x] **Verificação:** Executar `npm run build` e inspecionar os slides no mobile.

### Passo 5: Validação Automatizada e Linting [Concluído]
- [x] Executar `npm run lint`.
- [x] Executar `npm run build`.

---

## 4. Casos de Borda e Mitigações

1. **Seções com conteúdo mais extenso que a tela mobile (ex: Projetos com 4 cards empilhados):**
   - O uso de `min-h-[calc(100dvh-4rem)]` (em vez de altura fixa `h-`) garante que a seção cresça livremente para acomodar todo o conteúdo.
   - De acordo com a especificação do CSS Scroll Snap, navegadores modernos permitem a rolagem interna livre ao longo de elementos que excedam o tamanho da viewport, alinhando ao início quando o usuário atinge o topo.
2. **Posição dos `SectionDots`:**
   - Os bullets laterais permanecem `hidden md:flex`, pois em telas estreitas de smartphones (360-400px) eles sobreporiam os textos e cards, além de atrapalhar a área de toque. No mobile, a navegação é feita pelo menu hambúrguer e pelos botões `ScrollDownButton`.
