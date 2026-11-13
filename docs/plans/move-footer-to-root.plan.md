# Plano de Implementação: Mover o Footer para o Layout Raiz (move-footer-to-root)

Este documento descreve o plano para mover o componente `Footer` de dentro da seção de experiência em `Home.tsx` para o componente raiz `src/routes/__root.tsx`, garantindo que o rodapé ocupe 100% da largura da janela sem ser restrito pela largura máxima e espaçamento do `<main>`.

---

## 1. Abordagem e Decisões Técnicas

1. **Desacoplamento do Rodapé em relação ao `<main>`:**
   - Em `src/routes/__root.tsx`, a tag `<main>` possui classes restritivas de largura: `max-w-6xl px-4 sm:px-6`.
   - Ao mover o `<Footer />` para ser um irmão direto do `<main>` (logo abaixo dele e dentro do container vertical raiz), o `Footer` recupera sua largura total (`w-full`), permitindo que a linha de borda superior (`border-t border-border/40`) e o fundo translúcido (`bg-background/50`) atravessem a tela de ponta a ponta.
   - O conteúdo interno do `Footer` já possui seu próprio container centralizado (`max-w-6xl px-4 sm:px-6 mx-auto`), mantendo o alinhamento perfeito com o restante do site.

2. **Compatibilidade com o Scroll Snap (`Footer.tsx`):**
   - O projeto utiliza CSS Scroll Snap nativo no desktop (`html { scroll-snap-type: y mandatory; }`).
   - Se o rodapé não possuir uma regra de snap e estiver após um slide de altura total (`md:min-h-[calc(100dvh-4rem)] md:snap-start`), o navegador poderia tentar forçar o snap de volta para o topo da seção anterior.
   - **Solução:** Adicionar `md:snap-end` ao `<footer>`. Assim, ao rolar até o final da página, o navegador encaixa suavemente o rodapé no final da tela (`snap-end`), permitindo visualização fluida e natural.

3. **Ajuste na Seção de Experiência (`Home.tsx`):**
   - Remover a importação e o uso de `<Footer />` em `src/pages/Home.tsx`.
   - Ajustar o container interno da seção `#experience` removendo a margem inferior residual (`mb-12`), permitindo que o cartão de experiência fique perfeitamente centralizado verticalmente no slide, mantendo a consistência visual com as seções About e Projects.

---

## 2. Passos de Execução

### Passo 1: Atualização do Layout Raiz (`src/routes/__root.tsx`) [Concluído]

- [x] **Arquivos:** `src/routes/__root.tsx`
- [x] **Ações:**
  - Importar `Footer` de `#/components/layout/Footer`.
  - Posicionar `<Footer />` após o fechamento da tag `</main>`.
- [x] **Verificação:** Executar `npm run build` para garantir ausência de erros de importação e renderização.

### Passo 2: Ajustes no Componente Footer (`src/components/layout/Footer.tsx`) [Concluído]

- [x] **Arquivos:** `src/components/layout/Footer.tsx`
- [x] **Ações:**
  - Adicionar a classe de alinhamento de snap `md:snap-end` no elemento `<footer>` via `clsx`.
- [x] **Verificação:** Testar a rolagem desktop e assegurar que o footer ocupa 100vw e encaixa no final da página.

### Passo 3: Limpeza da Seção de Experiência (`src/pages/Home.tsx`) [Concluído]

- [x] **Arquivos:** `src/pages/Home.tsx`
- [x] **Ações:**
  - Remover a importação de `Footer`.
  - Remover a tag `<Footer />` da seção `#experience`.
  - Remover `mb-12` da `div` interna da seção `#experience` (`flex flex-1 flex-col justify-center`).
- [x] **Verificação:** Executar `npm run build` e inspecionar visualmente a seção de experiência centralizada.

### Passo 4: Validação Automatizada e Linting [Concluído]

- [x] **Ações:**
  - Executar `npm run lint`.
  - Executar `npm run build`.

---

## 3. Critérios de Aceitação

- [x] O rodapé ocupa 100% da largura da tela (`w-full`), com a borda e o fundo preenchendo toda a extensão horizontal.
- [x] O conteúdo textual e links do rodapé permanecem alinhados com a grade central (`max-w-6xl`).
- [x] A seção `#experience` na Home fica perfeitamente centralizada sem elementos residuais.
- [x] O scroll snap no desktop permite alcançar e visualizar o rodapé suavemente (`md:snap-end`).
- [x] `npm run build` e `npm run lint` passam sem erros.
