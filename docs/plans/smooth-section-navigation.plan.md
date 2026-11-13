# Plano de Implementação: Correção da Navegação e Foco Entre Seções (smooth-section-navigation)

Este documento descreve o plano detalhado para corrigir a alternância (flicker) e a passagem por seções intermediárias no Header e no Section Dots durante a transição suave entre seções.

---

## 1. Descrição do Problema e Causa Raiz

### Problema
1. **Alternância / Flicker de Foco:** Ao clicar em um link de navegação (ex.: de *About* para *Projects* ou *About* para *Experience*), o indicador de seção ativa no Header e nos Section Dots alterna repetidamente entre a seção de origem e a de destino durante a animação de rolagem.
2. **Passagem por Seções Intermediárias:** Ao navegar entre seções não consecutivas (ex.: de *About* para *Experience*), o foco passa visualmente por todos os itens intermediários (*About* → *Projects* → *Experience*).
3. **Experiência Desejada:** O foco deve transicionar imediatamente e diretamente da seção de origem para a seção de destino, permanecendo travado na seção de destino enquanto a rolagem suave é executada, sem piscar e sem destacar seções intermediárias.

### Causa Raiz
No arquivo `src/contexts/ActiveSectionContext.tsx`:
- A função `scrollToSection(targetId)` chama `setActiveSection(targetId)` e dispara `element.scrollIntoView({ behavior: 'smooth' })`.
- Enquanto o navegador executa o scroll suave, a página ainda está fisicamente na seção de origem e percorre as seções intermediárias.
- O `IntersectionObserver` continua ativo durante essa rolagem, disparando callbacks para cada threshold cruzado.
- Como o callback `handleIntersect` avalia os elementos em tela a cada tick de rolagem, ele detecta a seção de origem (ainda visível) e depois cada seção intermediária, chamando `setActiveSection(...)` repetidamente e sobrescrevendo o destino.
- Além disso, o callback do `IntersectionObserver` recebe apenas as `entries` que cruzaram thresholds no tick específico (e não todas as seções observadas), causando disputas de foco caso uma seção intermediária cruze um threshold enquanto a seção principal ainda tem maior área visível.

---

## 2. Abordagem e Decisões Técnicas

1. **Bloqueio de Atualização por Rolagem Programática (`isProgrammaticScrollRef`):**
   - Utilizaremos uma referência (`isProgrammaticScrollRef`) no `ActiveSectionContext` para sinalizar quando uma rolagem foi iniciada pelo usuário via clique (Header, SectionDots, ScrollDownButton ou Menu Mobile).
   - Ao chamar `scrollToSection(targetId)`:
     - O estado `activeSection` é atualizado imediatamente para `targetId`.
     - `isProgrammaticScrollRef.current` é marcado como `true`.
     - No callback do `IntersectionObserver`, as atualizações para `setActiveSection` são suprimidas enquanto `isProgrammaticScrollRef.current === true`.

2. **Mecanismo de Desbloqueio Confiável (Evento `scrollend` + Timeout de Segurança + Interrupção Manual):**
   - **Evento `scrollend`:** Padrão web moderno suportado nativamente pelos navegadores. Quando a animação de scroll finaliza, o evento `scrollend` dispara no `window` e libera o bloqueio.
   - **Timeout de Segurança (Fallback):** Caso o navegador não dispare `scrollend` (ou em caso de distâncias nulas/já alinhadas), um timeout de segurança (1000ms para scroll suave, 50ms para reduced motion ou se já estiver no alvo) restaura o controle.
   - **Interrupção do Usuário (`wheel`, `touchstart`, `touchmove`):** Se o usuário interagir manualmente com o mouse ou tela sensível ao toque enquanto a rolagem programática ocorre, o bloqueio é imediatamente liberado e a detecção de scroll volta a responder aos gestos do usuário.

3. **Mapeamento Persistente de Visibilidade (`entriesMapRef`):**
   - Manteremos um `Map<SectionId, IntersectionObserverEntry>` no contexto para armazenar o estado mais recente de cada seção observada.
   - O callback atualizará o mapa com os eventos recebidos e determinará a seção ativa considerando o panorama geral das seções monitoradas, eliminando alternâncias espúrias mesmo durante a rolagem manual contínua.

4. **Tratamento de Limites (Topo e Rodapé):**
   - Quando `window.scrollY === 0`, garante que `hero` seja a seção ativa.
   - Quando o scroll atingir o final da página (`window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 50`), mantém `experience` ativa mesmo com a presença do `Footer`.

---

## 3. Passos de Execução

### Passo 1: Atualização do `ActiveSectionContext.tsx`
- **Arquivo:** `src/contexts/ActiveSectionContext.tsx`
- **Ações:**
  - Adicionar referências de controle: `isProgrammaticScrollRef`, `unlockTimeoutRef`, `entriesMapRef`.
  - Criar função utilitária `unlockProgrammaticScroll` para limpar listeners temporários (`scrollend`, `wheel`, `touchstart`) e timeouts.
  - Atualizar `scrollToSection`:
    - Validar se o elemento já está na posição desejada (se sim, evitar bloqueios desnecessários).
    - Definir `setActiveSection(sectionId)` de imediato.
    - Ativar `isProgrammaticScrollRef.current = true`.
    - Registrar listener único para `scrollend`.
    - Registrar listeners passivos únicos para interrupção de scroll manual (`wheel`, `touchstart`).
    - Configurar timer de segurança para desbloqueio automático.
  - Atualizar `handleIntersect`:
    - Atualizar o `entriesMapRef` com as entradas notificadas.
    - Se `isProgrammaticScrollRef.current` estiver ativo, abortar a chamada para `setActiveSection`.
    - Caso contrário, identificar a seção mais visível a partir das entradas registradas e definir como `activeSection`.
  - Garantir limpeza de todos os timers e event listeners no `return () => ...` do hook de efeito.
- **Verificação:** Executar `npm run build` para validação de tipos e integridade do TypeScript.

### Passo 2: Verificação do Header e SectionDots
- **Arquivos:**
  - `src/components/layout/Header.tsx`
  - `src/components/layout/SectionDots.tsx`
- **Ações:**
  - Verificar se os componentes já consomem `activeSection` e `scrollToSection` sem mutações locais conflitantes.
  - Confirmar que as classes de transição (`transition-all duration-300`) nos dots e sublinhados do Header reagem de forma limpa à mudança direta de estado.
- **Verificação:** Inspeção de código e análise estática.

### Passo 3: Verificação de Build e Linter
- **Comandos:**
  - `npm run lint` — garantir conformidade total com ESLint e regras do projeto.
  - `npm run build` — garantir compilação do Vite e tipos TanStack Router/Nitro sem advertências.

---

## 4. Casos de Borda e Mitigações

| Cenário | Comportamento Esperado | Mitigação |
|---|---|---|
| **Clique na seção atual** (já visível) | Foco permanece inalterado, não trava o observador. | Detecta se `sectionId === activeSection` e delta de scroll insignificante, desbloqueando imediatamente. |
| **Cliques rápidos sucessivos** (ex.: clica em About e logo em Experience) | Cancela a rolagem anterior, redefine o foco para a última seção clicada e renova os listeners de desbloqueio. | `scrollToSection` invoca a limpeza do timeout e listeners anteriores antes de iniciar novo ciclo. |
| **Usuário interrompe a rolagem manual no meio do caminho** | Controle manual devolvido sem atraso perceptível. | Eventos `wheel` e `touchstart` quebram o lock programático imediatamente. |
| **Preferencia de movimento reduzido (`prefers-reduced-motion`)** | Scroll é instantâneo (`behavior: 'auto'`). | Timeout reduzido (50ms) ou desbloqueio imediato. |
| **Rolagem até o final da página (Footer visível)** | A seção Experience deve permanecer ativa. | Verificação de limite inferior da página para manter a última seção ativa. |

---

## 5. Plano de Validação Manual

1. **Navegação direta consecutiva:**
   - Estando em *Hero*, clicar em *About* → O foco no Header e Dots deve ir imediatamente para *About* sem oscilar.
   - Estando em *About*, clicar em *Projects* → O foco deve ir diretamente para *Projects* sem oscilar de volta para *About*.
2. **Navegação saltando seções (Long Jump):**
   - Estando em *About*, clicar em *Experience* → O foco deve pular diretamente para *Experience*, sem acender ou piscar o indicador de *Projects*.
   - Estando em *Experience*, clicar no botão *Home* (topo) → O foco deve pular diretamente para *Home*, sem acender as seções intermediárias.
3. **Rolagem Manual contínua:**
   - Rolar com a roda do mouse / trackpad da seção *Hero* até *Experience* e vice-versa → O foco deve acompanhar dinamicamente a seção que ocupa o centro da tela.
4. **Botão de seta para baixo (`ScrollDownButton`):**
   - Clicar nas setas para baixo nas seções *Hero*, *About* e *Projects* → O foco deve avançar diretamente para o próximo slide sem oscilação.
