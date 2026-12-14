# Plano: Sincronização e Limpeza do Hash da URL por Seção

## 1. Objetivo e Contexto

Atualmente, ao retornar de páginas de detalhes (`ExperienceDetails` e `ProjectDetails`) para a Home, a navegação utiliza um hash de seção:
- [ExperienceDetails.tsx](file:///home/joao72neto/coding/portfolio/src/pages/ExperienceDetails.tsx#L41-L43): `void navigate({ to: '/', hash: 'experience' })`
- [ProjectDetails.tsx](file:///home/joao72neto/coding/portfolio/src/pages/ProjectDetails.tsx#L37-L39): `void navigate({ to: '/', hash: 'projects' })`

Na montagem de [Home.tsx](file:///home/joao72neto/coding/portfolio/src/pages/Home.tsx#L16-L25), o hash é lido e `scrollToSection(hash)` rola até a seção correspondente. Porém, o hash permanece na URL mesmo depois de o usuário rolar para outra seção (como `hero` ou `about`) ou clicar nos links de navegação do [Header.tsx](file:///home/joao72neto/coding/portfolio/src/components/layout/Header.tsx) e nos indicadores do [SectionDots.tsx](file:///home/joao72neto/coding/portfolio/src/components/layout/SectionDots.tsx). Se o usuário copiar a URL nesse momento, o link continuará apontando para `#experience` ou `#projects`.

Com este ajuste, a URL passará a refletir a seção ativa na Home:
- Na seção `hero` (topo), o hash é removido da URL (`/`).
- Nas seções `about`, `projects` e `experience`, o hash é atualizado para `#about`, `#projects` e `#experience` — tanto ao clicar nos links/dots de navegação quanto ao mudar de seção via scroll.

---

## 2. Abordagem Técnica e Decisões

1. **Centralização no `ActiveSectionContext.tsx`:**
   - Tanto `Header` (botão Home, menu desktop e menu mobile) quanto `SectionDots` já utilizam `scrollToSection` do [ActiveSectionContext.tsx](file:///home/joao72neto/coding/portfolio/src/contexts/ActiveSectionContext.tsx).
   - O `IntersectionObserver` responsável por detectar a mudança de seção via scroll também reside exclusivamente em `ActiveSectionContext.tsx`.
   - Portanto, centralizar a atualização do hash nesse contexto evita duplicação entre `Header`, `SectionDots` e `Home`.

2. **Uso de `window.history.replaceState` em vez de `window.location.hash` ou `navigate`:**
   - **Por que não `window.location.hash = ...`?**
     - Atribuir `""` deixa um `#` sobrando na URL (`/#`).
     - Alterar `location.hash` cria novas entradas no histórico do navegador (quebrando o botão Voltar) e dispara o salto nativo instantâneo do navegador para a âncora, conflitando com `scrollIntoView({ behavior: 'smooth' })`.
   - **Por que não `navigate({ hash, replace: true })` do TanStack Router?**
     - Chamar `navigate` a cada interseção de scroll pode disparar ciclos desnecessários do roteador e do `scrollRestoration`.
   - **Por que `window.history.replaceState(window.history.state, '', nextUrl)`?**
     - Atualiza a barra de endereços sem poluir o histórico do navegador.
     - Preserva `window.history.state` (evitando interferência no estado interno do TanStack Router).
     - Permite remover o `#` completamente quando a seção ativa for `'hero'` (`pathname + search`).
     - Só executa quando o hash desejado for diferente de `window.location.hash`, evitando chamadas redundantes.

3. **Prevenção de Race Condition na montagem inicial com hash:**
   - Quando a Home abre diretamente em `/#experience` (por exemplo, após recarregar `/experiences/$id` e clicar em voltar), `activeSection` inicializa como `'hero'`, enquanto `Home.tsx` agenda `scrollToSection('experience')` via `requestAnimationFrame`.
   - Se a sincronização fosse feita em um `useEffect` reagindo a `[activeSection]`, o valor inicial `'hero'` apagaria `#experience` antes de `Home.tsx` conseguir ler o hash.
   - **Decisão:** atualizar o hash diretamente nos dois pontos de transição real — dentro de `scrollToSection(sectionId)` e dentro do callback do `IntersectionObserver` (quando `isAutoScrolling.current` for `false`) — em vez de usar um `useEffect` reativo na montagem.

4. **Guarda de rota (`pathname === '/'`):**
   - Garantir que `syncUrlHash` só altere a URL quando `window.location.pathname === '/'`, evitando qualquer efeito colateral caso alguma chamada ocorra fora da Home.

---

## 3. Passos de Implementação (Ordenados)

### Passo 1 — Criar helper `syncUrlHash` em `src/contexts/ActiveSectionContext.tsx`
- **Arquivo:** [ActiveSectionContext.tsx](file:///home/joao72neto/coding/portfolio/src/contexts/ActiveSectionContext.tsx)
- **Lógica:**
  - Adicionar uma função auxiliar pura (fora ou dentro do provider, usando `window`):
    ```ts
    const syncUrlHash = (sectionId: SectionId) => {
      if (typeof window === 'undefined' || window.location.pathname !== '/') {
        return
      }

      const targetHash = sectionId === 'hero' ? '' : `#${sectionId}`
      if (window.location.hash === targetHash) return

      const nextUrl = `${window.location.pathname}${window.location.search}${targetHash}`
      window.history.replaceState(window.history.state, '', nextUrl)
    }
    ```
- **Verificação:** conferir que `targetHash` fica vazio para `'hero'` (sem `#` residual) e `#<id>` para as demais seções, preservando `pathname`, `search` e `window.history.state`.

### Passo 2 — Chamar `syncUrlHash` em `scrollToSection` e no `IntersectionObserver`
- **Arquivo:** [ActiveSectionContext.tsx](file:///home/joao72neto/coding/portfolio/src/contexts/ActiveSectionContext.tsx)
- **Lógica:**
  - Em `scrollToSection(sectionId)` (após validar que `element` existe quando `sectionId !== 'hero'`):
    ```ts
    isAutoScrolling.current = true
    setActiveSection(sectionId)
    syncUrlHash(sectionId)
    unlockSoon(200)
    ```
  - No `handleIntersect` do `IntersectionObserver`:
    ```ts
    const id = visibleEntries[0].target.id as SectionId
    if (SECTION_IDS.includes(id)) {
      setActiveSection(id)
      syncUrlHash(id)
    }
    ```
- **Verificação:** garantir que durante o scroll programático (`isAutoScrolling.current === true`), o `IntersectionObserver` continua ignorado e não sobrescreve o hash intermediário até o scroll concluir.

### Passo 3 — Validar build e lint
- **Comandos:**
  - `npm run lint`
  - `npm run build`
- **Verificação:** confirmar ausência de erros de TypeScript e ESLint.

---

## 4. Riscos e Casos de Borda

1. **Voltar de `ExperienceDetails` / `ProjectDetails` para `/#experience` ou `/#projects`:**
   - `Home.tsx` lê `window.location.hash` na montagem e chama `scrollToSection(hash)`. `syncUrlHash(hash)` mantém `#experience`/`#projects` enquanto o usuário estiver nessa seção. Ao rolar para cima (`projects`, `about`, `hero`) ou clicar no botão Home, o hash é atualizado e finalmente limpo em `hero`.
2. **Scroll rápido atravessando seções durante `scrollToSection`:**
   - `isAutoScrolling.current` impede que seções intermediárias (`projects`, `about`) sobrescrevam o hash de destino durante a animação de scroll suave.
3. **Botão Voltar do navegador:**
   - Como usamos `replaceState` em vez de `pushState`, o histórico do navegador não é preenchido com dezenas de entradas de scroll; clicar em Voltar retorna normalmente para a página anterior (ex.: `/experiences/$id`).
4. **Atualização da URL em subrotas:**
   - A guarda `window.location.pathname !== '/'` garante que o hash nunca seja manipulado em `/projects/$id` ou `/experiences/$id`.

---

## 5. Plano de Verificação Manual

1. Iniciar o servidor com `npm run dev`.
2. Acessar a Home (`/`), clicar em uma experiência para ir para `/experiences/$id` e clicar no botão de voltar:
   - Verificar que a página volta para `/#experience` e rola até a seção de experiências.
3. Rolar manualmente para cima até `projects`, `about` e `hero`:
   - Verificar que a URL muda para `/#projects`, `/#about` e, ao chegar no topo (`hero`), volta para `/` (sem `#`).
4. Clicar nos links do `Header` (desktop e mobile) e nos pontos do `SectionDots`:
   - Verificar que o hash acompanha o destino clicado e desaparece ao clicar no ícone Home / dot de Início.
5. Repetir o fluxo a partir de `ProjectDetails` (`/projects/$id` → voltar para `/#projects`).
6. Testar o botão Voltar do navegador após rolar por várias seções para confirmar que o histórico não foi poluído.
