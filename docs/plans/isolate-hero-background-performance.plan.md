# Plano de Implementação: Otimização de Performance e Isolamento do Background (LightTunnel & Particles)

Este documento estabelece o plano técnico para isolar a renderização e processamento do plano de fundo pesado (`LightTunnel`) exclusivamente para a seção **Hero** em dispositivos **Desktop**, alternando suavemente para o plano de fundo leve (`Particles`) nas demais seções (About, Projects, Experience), além de desativar os disparos de animação (`clickSurge` e `clickBurst`) acionados por cliques em elementos da interface.

---

## 1. Diagnóstico do Estado Atual

Atualmente, o componente `Background` (`src/components/ui/Background/Background.tsx`) é renderizado globalmente em `src/routes/__root.tsx` como uma camada fixa (`fixed inset-0 z-0`):

```tsx
const Background = ({ theme }: { theme: string }) => {
  const isDark = theme === 'dark'
  const isDesktop = useIsDesktop()

  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      {isDesktop ? (
        <LightTunnel clickSurge mouseInteraction ... />
      ) : (
        <Particles clickBurst moveParticlesOnHover ... />
      )}
    </div>
  )
}
```

### Problemas Identificados:
1. **Consumo Contínuo de GPU/CPU pelo `LightTunnel`:**
   - Em telas desktop, `LightTunnel` executa um loop contínuo de `requestAnimationFrame` que recalcula shaders WebGL de raymarching pesado a cada frame (60 a 120 FPS).
   - Como o container é `fixed inset-0`, o `IntersectionObserver` interno do canvas o considera permanentemente visível, mesmo quando o usuário já rolou até o fim da página.
2. **Cliques na Interface Disparando Efeitos no Fundo:**
   - Tanto `LightTunnel` quanto `Particles` adicionam ouvintes globais em `window` (`pointerdown`, `pointerup`).
   - Com as props `clickSurge` (em `LightTunnel`) e `clickBurst` (em `Particles`) ativadas, qualquer clique em botões, links, cards, modais ou menu mobile dispara ondas e explosões visuais no background, tornando a navegação poluída e visualmente instável.
3. **Ausência de Prop `paused` no `LightTunnel`:**
   - Enquanto `Particles` já suporta `paused?: boolean` para cancelar seu `requestAnimationFrame`, `LightTunnel` não possui essa propriedade, forçando o cálculo ininterrupto a menos que seja completamente desmontado.

---

## 2. Abordagem Técnica e Decisões de Design

### 2.1 Integração com `ActiveSectionContext`
A aplicação já possui o contexto `ActiveSectionProvider` em `src/routes/__root.tsx`, que rastreia dinamicamente a seção ativa (`'hero' | 'about' | 'projects' | 'experience'`).
- Utilizaremos `const { activeSection } = useActiveSection()` dentro de `Background.tsx` para detectar se o usuário está na seção `hero` (`const isHero = activeSection === 'hero'`).

### 2.2 Transição Suave (Crossfade) e Pausa de Execução
Para evitar cortes secos ou recriação custosa de contexto WebGL durante a rolagem:
- **Suporte a `paused` em `LightTunnel`:**
  - Adicionar a prop `paused?: boolean` ao `LightTunnelProps` e ao ciclo de vida de animação de `LightTunnel.tsx`.
  - Quando `paused === true`, cancelar o `requestAnimationFrame` (`cancelAnimationFrame(raf)`), zerar os cálculos e ignorar eventos de ponteiro. O shader e o buffer permanecem em memória GPU (~100 KB), garantindo retorno instantâneo a 60/120 FPS sem recriação de contexto nem congelamento de frames.
- **Crossfade com Temporização:**
  - Duração da transição CSS: `transition-opacity duration-700 ease-in-out`.
  - **Ao entrar no Hero (`isHero === true`):**
    - `LightTunnel` é despausado imediatamente (`paused = false`) e ganha `opacity-100`.
    - `Particles` inicia fade-out (`opacity-0`) e é pausado após 700ms.
  - **Ao sair do Hero (`isHero === false`):**
    - `Particles` é despausado imediatamente (`paused = false`) e ganha `opacity-100`.
    - `LightTunnel` inicia fade-out (`opacity-0`) e é pausado após 700ms (quando fica 100% invisível).
- **Em Mobile / Telas Menores (`!isDesktop`):**
  - `LightTunnel` sequer é renderizado no DOM (0 overhead). Apenas `Particles` permanece ativo para todas as seções.

### 2.3 Desativação de `clickSurge` e `clickBurst`
- No `Background.tsx`, desativar `clickSurge` no `LightTunnel` e `clickBurst` no `Particles`.
- As interações de hover/movimento suave do mouse (`mouseInteraction`, `moveParticlesOnHover`, `hoverEffect="parallax"`) continuam funcionando normalmente, mas cliques em botões, links, cards e modais não mais causarão perturbações visuais no fundo.

---

## 3. Passos de Implementação

### Passo 1: Adicionar Suporte a `paused` no `LightTunnel.tsx`
- Adicionar `paused?: boolean` em `LightTunnelProps` e no tipo interno `Settings`.
- No hook `useEffect`:
  - Se `s.paused` for verdadeiro, suspender o loop de RAF no `frame()` e não chamar `render()`.
  - No método `wake()`, verificar `if (!settingsRef.current.paused)` antes de solicitar novo frame.
  - No `onPointerMove` e `onPointerDown`, ignorar se `s.paused` for verdadeiro.
  - Atualizar o efeito de dependência para despertar (`wake()`) quando `paused` mudar de `true` para `false`.

### Passo 2: Refatorar `src/components/ui/Background/Background.tsx`
- Obter a seção ativa através de `useActiveSection()`.
- Criar estado de controle de transição (`isLightTunnelPaused`, `isParticlesPaused`) com temporizador de 700ms sincronizado à transição de opacidade.
- Remover `clickSurge` de `LightTunnel` e `clickBurst` de `Particles`.
- Estruturar a camada Desktop com crossfade visual entre `LightTunnel` e `Particles`:
  ```tsx
  {isDesktop ? (
    <>
      <div className={clsx(
        'absolute inset-0 transition-opacity duration-700 ease-in-out',
        isHero ? 'opacity-100' : 'opacity-0 pointer-events-none'
      )}>
        <LightTunnel paused={isLightTunnelPaused} ... />
      </div>
      <div className={clsx(
        'absolute inset-0 transition-opacity duration-700 ease-in-out',
        !isHero ? 'opacity-100' : 'opacity-0 pointer-events-none'
      )}>
        <Particles paused={isParticlesPaused} ... />
      </div>
    </>
  ) : (
    <Particles ... />
  )}
  ```

---

## 4. Verificação e Testes

1. **Build e Lint:**
   - `npm run lint` — validação de conformidade estática e regras de TypeScript.
   - `npm run build` — compilação do bundle de produção com Vite/TanStack Start.
2. **Validação Visual e de Performance:**
   - **Hero Section (Desktop):** Confirmar que o `LightTunnel` renderiza perfeitamente com animação fluida e interação de mouse.
   - **Rolagem para About / Projects / Experience:** Confirmar que ocorre um crossfade suave para o `Particles` e que o loop do `LightTunnel` é pausado (0% carga de raymarching na GPU).
   - **Retorno ao Hero:** Confirmar que o `LightTunnel` retorna imediatamente e sem engasgos de recompilação.
   - **Interação de Cliques:** Clicar repetidamente em cards, botões do header, tags e modais; garantir que o fundo permaneça inalterado sem ondas ou explosões.
   - **Mobile:** Confirmar que o `LightTunnel` não é instanciado e que apenas `Particles` é renderizado.
