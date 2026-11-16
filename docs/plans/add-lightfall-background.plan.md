# Plano de Implementação: Adição do Componente Lightfall como Background (add-lightfall-background)

Este documento detalha o plano de implementação técnica para integrar o componente `<Lightfall />` da biblioteca React Bits ao portfólio como background na raiz da aplicação (`src/routes/__root.tsx`).

---

## 1. Descrição do Objetivo e Abordagem

O componente `Lightfall` simula feixes de luz caindo por um túnel curvo com renderização acelerada por hardware via WebGL2 e shaders customizados (bloom, blur, downsample, reflexão de mouse e efeito de aceleração em hold).

A biblioteca React Bits fornece o componente no registro oficial com variante TypeScript (`Lightfall-TS-CSS.json`). Como o projeto é padronizado em TypeScript (`AGENTS.md`), utilizaremos essa variante tipada nativamente (sem dependências externas adicionais além de React).

### Integração no Layout Raiz (`src/routes/__root.tsx`)

- O componente será inserido dentro de `RootDocument` envolvido por um container posicionado em segundo plano:
  ```tsx
  <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
    <Lightfall
      colors={['#ffffff']}
      backgroundColor="#94a3b8"
      speed={0.3}
      streakCount={2}
      streakWidth={0.8}
      twinkle={0.3}
      backgroundGlow={0.1}
      headGlow={0.6}
      bloom={0.35}
      mouseInteraction
      holdToWarp
      intro
    />
  </div>
  ```
- **Por que `pointer-events-none` no wrapper?**
  Para permitir que todos os botões, links, dropdowns e textos da página recebam cliques e eventos normalmente sem nenhuma obstrução visual ou de interação. Ao mesmo tempo, como os listeners internos do `Lightfall` monitoram eventos na `window`, o efeito de `mouseInteraction` (feixes curvando em direção ao cursor) e `holdToWarp` (efeito warp ao segurar o clique) continuam operando normalmente por toda a tela!

---

## 2. Decisões Técnicas e Pontos de Revisão do Usuário

> [!IMPORTANT]
> **1. Escopo de Altura do Background (Viewport Completo vs. 600px):**
> O snippet fornecido pelo usuário trazia `height: 600px`, que é a configuração de demonstração do React Bits. Para atuar como background da aplicação em `__root.tsx`, o container deve cobrir toda a área visível (`fixed inset-0 w-full h-full`), garantindo que o efeito permaneça ativo durante a rolagem de todas as seções (Hero, About, Projects e Experience).

> [!NOTE]
> **2. Cor de Fundo (`backgroundColor`) e Temas (Dark / Light):**
> O snippet solicita `backgroundColor="#94a3b8"` (tom cinza-ardósia médio). O portfólio possui suporte a tema escuro (Dark) e claro (Light).
>
> - **Opção A (Padrão solicitado):** Usar fixamente `backgroundColor="#94a3b8"`.
> - **Opção B (Adaptável ao Tema):** Conectar ao `useTheme()` e utilizar uma cor mais escura no modo Dark (ex.: `#090d16` ou `#0f172a`) e `#94a3b8` (ou `#cbd5e1`) no modo Light, mantendo harmonia com a paleta de cores existente.

---

## 3. Passos de Execução

### Passo 1: Criação dos Arquivos do Componente `Lightfall`

- **Arquivos:**
  - `src/components/ui/Lightfall.css`
  - `src/components/ui/Lightfall.tsx`
- **Ações:**
  - Obter a definição completa do shader WebGL2 e lógica do componente do registro oficial `Lightfall-TS-CSS.json`.
  - Adaptar a composição de classes para o padrão do projeto com `clsx` (em conformidade com `AGENTS.md`).
  - Exportar tanto `export { Lightfall }` quanto `export default Lightfall`.
- **Verificação:** Executar `npm run build` para garantir ausência de erros de sintaxe ou tipagem no shader e no componente.

### Passo 2: Integração no Layout Raiz (`src/routes/__root.tsx`)

- **Arquivo:** `src/routes/__root.tsx`
- **Ações:**
  - Importar `Lightfall` de `#/components/ui/Lightfall`.
  - Posicionar o container de background logo abaixo da abertura de `<ThemeProvider>`, atrás de todo o conteúdo (`fixed inset-0 -z-10 pointer-events-none`).
  - Aplicar as propriedades solicitadas pelo usuário:
    - `colors={['#ffffff']}`
    - `backgroundColor="#94a3b8"` (ou dinâmica com `resolvedTheme`)
    - `speed={0.3}`
    - `streakCount={2}`
    - `streakWidth={0.8}`
    - `twinkle={0.3}`
    - `backgroundGlow={0.1}`
    - `headGlow={0.6}`
    - `bloom={0.35}`
    - `mouseInteraction`
    - `holdToWarp`
    - `intro`
- **Verificação:** Verificar renderização e comportamento do layout raiz.

### Passo 3: Verificação de Build e Linter

- **Comandos:**
  - `npm run lint` — garantir conformidade total com as regras de ESLint.
  - `npm run build` — garantir que o bundle client e SSR (Nitro) compilem perfeitamente sem falhas.

---

## 4. Casos de Borda e Mitigações

| Cenário                                                          | Comportamento Esperado                                               | Mitigação                                                                                                                                          |
| ---------------------------------------------------------------- | -------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Dispositivo sem suporte a WebGL2**                             | O canvas falha silenciosamente sem quebrar a renderização da página. | O componente já possui verificação interna: `if (!gl) return undefined;`. A página continuará exibindo a cor de fallback padrão do `body`.         |
| **Preferência de movimento reduzido (`prefers-reduced-motion`)** | Evitar efeitos visuais agressivos.                                   | O shader e componente já verificam `window.matchMedia('(prefers-reduced-motion: reduce)')` e desativam a animação de introdução e o warp.          |
| **Cliques em botões e navegação**                                | Não devem ser interceptados pelo canvas.                             | Container configurado com `pointer-events-none`. Os eventos na `window` continuam registrando o movimento e cliques livres para o efeito estético. |
| **Troca de contexto WebGL (`webglcontextlost`)**                 | Recuperar automaticamente o estado do canvas.                        | O componente já escuta `webglcontextlost` e `webglcontextrestored`, reiniciando a geração do shader sem travar a interface.                        |

---

## 5. Plano de Validação Manual

1. Abrir a aplicação com `npm run dev` e acessar `http://localhost:3000`.
2. Verificar a presença dos feixes de luz caindo suavemente no fundo da tela.
3. Mover o cursor do mouse pela tela e confirmar a curvatura/reação dos feixes de luz ao redor do ponteiro.
4. Pressionar e segurar o botão do mouse para testar o efeito de aceleração (`holdToWarp`).
5. Navegar pelas seções (Hero, About, Projects, Experience) e testar todos os botões e links para garantir que a interatividade da página não foi afetada.
