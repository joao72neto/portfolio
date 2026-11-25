# Plano de Implementação: Animação de Entrada e Saída do Modal (Fade + Scale)

Este plano descreve a estratégia técnica para implementar animações suaves de abertura e fechamento no componente `Modal` (`src/components/ui/Modal.tsx`). A animação de entrada aplicará um efeito de escala reduzida com fade-in até o tamanho original, e a de fechamento fará o inverso (escala reduzindo com fade-out), tanto para o backdrop quanto para a janela de conteúdo do modal.

---

## 1. Diagnóstico do Estado Atual

Atualmente, `src/components/ui/Modal.tsx` apresenta a seguinte estrutura:

```tsx
if (!isOpen || typeof document === 'undefined') return null
```

### Limitações Identificadas:
1. **Desmontagem Imediata na Saída:**
   - Quando `isOpen` se torna `false`, o componente retorna imediatamente `null`. Isso impede que qualquer animação de saída (fade-out / scale-down) seja renderizada ou visível para o usuário.
2. **Ausência de Animação de Escala no Conteúdo:**
   - O backdrop possui apenas `animate-in fade-in duration-200`.
   - O contêiner de conteúdo possui apenas `transition-all duration-500` sem classes iniciais de escala ou fade (`zoom-in` / `zoom-out`), abrindo de forma estática ou abrupta.
3. **Gerenciamento do `body overflow`:**
   - O bloqueio de rolagem do `body` é removido imediatamente quando `isOpen` muda para `false`, o que pode causar saltos de layout na barra de rolagem antes da conclusão da animação se houver delay de saída.

---

## 2. Decisões Técnicas e Arquiteturais

### 2.1 Controle de Ciclo de Vida para Animação de Saída
Para permitir animações de fechamento antes de desmontar o componente da DOM:
- **Estados Internos:**
  - `isMounted`: controla se o `Modal` deve ser renderizado no `createPortal` (permanece `true` durante a animação de saída).
  - `isClosing`: flag booleana que indica se o modal está atualmente executando a transição de fechamento.
- **Sincronização com `isOpen`:**
  - Quando `isOpen` muda de `false` para `true`:
    - `isMounted` se torna `true`.
    - `isClosing` se torna `false`.
  - Quando `isOpen` muda de `true` para `false`:
    - `isClosing` se torna `true`.
    - Um temporizador (`setTimeout`) correspondente à duração da animação (200ms) aguarda a conclusão da transição antes de definir `isMounted = false` e resetar `isClosing = false`.
- **Limpeza e Casos de Borda:**
  - Se o usuário reabrir o modal antes do término da animação de saída, o timer pendente é cancelado imediatamente e `isClosing` volta a ser `false`.
  - O `cleanup` do `useEffect` garante que nenhum timer órfão cause atualizações de estado se o componente for desmontado.

### 2.2 Uso de Utilitários de Animação (`tailwindcss-animate`)
O projeto já conta com `@plugin "tailwindcss-animate"` configurado em `src/styles.css`. Utilizaremos suas classes dedicadas com duração de 200ms:

- **Backdrop:**
  - Entrada (`!isClosing`):
    `animate-in fade-in duration-200`
  - Saída (`isClosing`):
    `animate-out fade-out duration-200`
- **Janela de Conteúdo do Modal:**
  - Entrada (`!isClosing`):
    `animate-in fade-in zoom-in-95 duration-200 ease-out`
  - Saída (`isClosing`):
    `animate-out fade-out zoom-out-95 duration-200 ease-in`
  - Acessibilidade: suporte a `motion-reduce:animate-none` para respeitar preferências de acessibilidade do usuário.

### 2.3 Sincronização do Scroll do Body
- O `document.body.style.overflow = 'hidden'` será mantido enquanto `isMounted` for `true`, evitando que a barra de rolagem volte antes que o modal desapareça visualmente por completo.
- O listener de teclado (`Escape`) escutará apenas enquanto `isOpen && !isClosing`, impedindo múltiplos disparos enquanto o modal já está se fechando.

### 2.4 Conformidade com o Guia de Estilo (`AGENTS.md`)
- Uso obrigatório de `clsx` com argumentos agrupados logicamente (layout, espaçamento, aparência, estado de animação).
- Manter tipagem estrita no TypeScript.
- Comentários pontuais e em inglês, apenas onde a lógica de timing e limpeza de timers for necessária.

---

## 3. Passos de Implementação

### Passo 1: Atualizar o Gerenciamento de Estado em `src/components/ui/Modal.tsx`
- Adicionar estados `isMounted` e `isClosing`.
- Implementar `useEffect` para monitorar a prop `isOpen` e orquestrar a troca de classes e o timer de 200ms para desmontagem.
- Ajustar a verificação de renderização inicial:
  ```tsx
  if (!isMounted || typeof document === 'undefined') return null
  ```

### Passo 2: Atualizar o Efeito de `body overflow` e Tecla `Escape`
- Vincular o overflow do `document.body` ao ciclo de vida de montagem (`isMounted`).
- Manter o evento `keydown` (Escape) restrito a quando `isOpen` for verdadeiro e não estiver em processo de fechamento.

### Passo 3: Compor as Classes com `clsx` no Backdrop e Janela do Modal
- **Backdrop**:
  ```tsx
  className={clsx(
    'fixed inset-0 bg-background/80 backdrop-blur-sm',
    !isClosing
      ? 'animate-in fade-in duration-200'
      : 'animate-out fade-out duration-200 fill-mode-forwards',
  )}
  ```
- **Janela do Modal**:
  ```tsx
  className={clsx(
    'relative z-10 w-full max-w-lg',
    'rounded-2xl border border-border/80 bg-card p-6 shadow-xl',
    'text-card-foreground',
    'max-h-[85vh] overflow-y-auto',
    !isClosing
      ? 'animate-in fade-in zoom-in-95 duration-200 ease-out'
      : 'animate-out fade-out zoom-out-95 duration-200 ease-in fill-mode-forwards',
    className,
  )}
  ```

---

## 4. Verificação e Testes

1. **Build e Lint:**
   - Executar `npm run build` para validar compilação Vite/TypeScript sem erros.
   - Executar `npm run lint` para garantir aderência às regras do ESLint.
2. **Validação Visual e Interativa:**
   - Iniciar o servidor dev (`npm run dev`).
   - Abrir os modais existentes em `src/pages/About.tsx` (ex: cards de Formação da Fatec, SENAI e Certificação TOEIC).
   - Testar a animação de abertura: verificar se surge com `fade-in` e escala aumentando de 95% para 100%.
   - Testar o fechamento via:
     - Botão `X` (fechar);
     - Clique fora no Backdrop;
     - Tecla `Escape`.
   - Verificar se a saída ocorre suavemente com `fade-out` e escala reduzindo de 100% para 95% sem "cortes" bruscos.
   - Testar fechamento e reabertura rápida para confirmar ausência de inconsistências de estado ou bugs visuais.

---

## 5. Riscos e Mitigações

| Risco | Impacto | Mitigação |
|---|---|---|
| Flash de conteúdo ou corte antes de terminar a animação | Baixo | Sincronizar o timer JS (200ms) exatamente com a classe `duration-200`. |
| Concorrência ao abrir/fechar rápido em sequência | Médio | Cancelar qualquer `clearTimeout` ativo antes de atualizar estados no efeito. |
| Usuário com preferência de movimento reduzido | Baixo | Adicionar classes `motion-reduce:animate-none` para desativar a transição de escala quando aplicável. |
