# Plano de Implementação: Apresentação por Seções em Slideshow Vertical (vertical-slideshow)

Este documento detalha o plano de implementação técnica da especificação aprovada em `docs/specs/vertical-slideshow.spec.md`.

---

## 1. Abordagem e Decisões Técnicas

1. **CSS Scroll Snap Nativo no Desktop (`md:snap-y md:snap-mandatory`):**
   - Utilizaremos o comportamento de CSS Scroll Snap padrão da especificação web no container principal, ativado a partir de `md` (768px).
   - O container raiz terá `scroll-padding-top: 4rem` (compensando a altura de 64px do Header sticky).
   - Cada slide terá classes `md:snap-start md:min-h-[calc(100dvh-4rem)]`, garantindo que no desktop a seção ocupe a altura útil total da janela sem cortes e encaixe perfeitamente no scroll.
   - Em dispositivos móveis (`< md`), o snap é desativado em favor da rolagem fluida nativa contínua, prevenindo qualquer corte de conteúdo em telas pequenas.

2. **Detecção da Seção Ativa (`useActiveSection` Hook):**
   - Criação de um hook modular em `src/hooks/useActiveSection.ts` utilizando `IntersectionObserver`.
   - Monitora os elementos `#hero`, `#about`, `#projects` e `#experience`.
   - Identifica a seção predominante no viewport e expõe `activeSection` e função de rolagem suave.
   - Sincroniza em tempo real tanto o `Header` quanto a nova barra lateral de `SectionDots`.

3. **Animações de Revelação Gradual (`useScrollReveal` / `RevealBlock`):**
   - Implementação de revelação progressiva (fade-in com leve translação vertical) via `IntersectionObserver`.
   - Suporte nativo a acessibilidade: respeita a media query `prefers-reduced-motion`, eliminando atrasos e transições quando a preferência de movimento reduzido estiver ativada.
   - Permite escalonar animações (stagger) para o cabeçalho da seção, descrição e cartões internos.

4. **Botão de Avanço com Seta para Baixo (`ScrollDownButton`):**
   - Componente reutilizável com ícone de seta (`LuChevronDown` ou equivalente), posicionado na parte inferior central de cada slide (`Hero`, `About`, `Projects`).
   - Efeito visual pulsante/bounce sutil para guiar o usuário.
   - Acessibilidade garantida com `aria-label` descritivo e navegação por teclado.

5. **Indicadores Laterais Flutuantes (`SectionDots`):**
   - Barra vertical de navegação (`fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col gap-3`).
   - Apresenta 4 bullets (Hero, About, Projects, Experience).
   - O dot ativo recebe realce com a cor primária e tamanho expandido.
   - Ao clicar em qualquer dot, navega suavemente para a seção correspondente.

6. **Destaque Dinâmico no Header (`Header.tsx`):**
   - O Header passa a refletir visualmente a seção ativa:
     - Botão Home realçado quando no topo (`hero`).
     - Links de navegação (`About`, `Projects`, `Experience`) com classe de texto ativo e indicador visual sutil quando a respectiva seção estiver visível.
     - Suporte ao mesmo realce dentro do menu hambúrguer mobile.

7. **Integração do Rodapé (`Footer.tsx`):**
   - O `Footer` é incorporado no final do quarto slide (`Experience`), permitindo que a rolagem chegue até ele naturalmente na última etapa sem criar um slide vazio ou fragmentado.

8. **Ajuste de ESLint (`eslint.config.js`):**
   - Adicionar os diretórios de saída e geração (`.content-collections/**`, `.output/**`) na lista de `ignores` para garantir que `npm run lint` execute com sucesso sem falsos positivos de arquivos gerados pelo build.

---

## 2. Passos de Execução

### Passo 1: Configuração do ESLint e Utilitários de Ignore [Concluído]

- [x] **Arquivos:** `eslint.config.js`
- [x] **Ação:** Incluir `.output/**` e `.content-collections/**` em `ignores`.
- [x] **Verificação:** Rodar `npm run lint` e garantir que não aponte erros em bundles gerados.

### Passo 2: Hooks de Observabilidade (`useActiveSection` e `useScrollReveal`) [Concluído]

- [x] **Arquivos:**
  - `src/hooks/useActiveSection.ts`
  - `src/hooks/useScrollReveal.ts`
  - `src/contexts/ActiveSectionContext.tsx`
- [x] **Lógica:**
  - `useActiveSection`: Registrar observador para as 4 seções, manter estado de seção ativa (`'hero' | 'about' | 'projects' | 'experience'`) e prover utilitário de scroll suave.
  - `useScrollReveal`: Registrar observador com disparador de visibilidade e suporte a `prefers-reduced-motion`.
- [x] **Verificação:** Checagem de tipagem com `npm run build`.

### Passo 3: Componentes de Interação (`ScrollDownButton` e `SectionDots`) [Concluído]

- [x] **Arquivos:**
  - `src/components/layout/ScrollDownButton.tsx`
  - `src/components/layout/SectionDots.tsx`
- [x] **Lógica:**
  - `ScrollDownButton`: Botão acessível de avanço de slide com animação suave e ícone de seta para baixo.
  - `SectionDots`: Barra lateral de navegação com 4 bullets, tooltips informativos e destaque ativo.
- [x] **Verificação:** Renderização dos componentes sem erros de compilação.

### Passo 4: Atualização do Header com Indicador de Seção Ativa [Concluído]

- [x] **Arquivos:** `src/components/layout/Header.tsx`
- [x] **Lógica:**
  - Conectar ao `activeSection`.
  - Aplicar classes de destaque no botão Home quando `hero` estiver ativo.
  - Aplicar classes de destaque nos links centrais e mobile quando a respectiva seção estiver ativa.
- [x] **Verificação:** Verificar sincronização dos itens do menu conforme a seção em tela muda.

### Passo 5: Componente `RevealBlock` e Reestruturação da `Home.tsx` [Concluído]

- [x] **Arquivos:**
  - `src/components/ui/RevealBlock.tsx`
  - `src/pages/Home.tsx`
- [x] **Lógica:**
  - Definir seções com `id="hero"`, `id="about"`, `id="projects"` e `id="experience"`.
  - Aplicar `md:snap-start md:min-h-[calc(100dvh-4rem)]` em cada seção.
  - Inserir `ScrollDownButton` em Hero, About e Projects.
  - Anexar `<Footer />` na base da seção de Experiência.
  - Inserir `<SectionDots />` no container principal.
  - Envolver elementos e cards em `RevealBlock` para a revelação progressiva.
- [x] **Verificação:** Testar o visual e rolagem em ambiente de desenvolvimento.

### Passo 6: Integração no Layout Raiz (`__root.tsx`) [Concluído]

- [x] **Arquivos:** `src/routes/__root.tsx`
- [x] **Lógica:**
  - Configurar classes de snap no container (`md:snap-y md:snap-mandatory`).
  - Remover a duplicidade do `<Footer />` solto na raiz.
  - Ajustar `scroll-padding-top: 4rem` para alinhamento compensado do Header.
- [x] **Verificação:** Testar a navegação completa com `npm run build` e no navegador com `npm run dev`.

---

## 3. Casos de Borda e Riscos

- **Conteúdo extenso em telas de menor altura:** Uso de `min-h-[calc(100dvh-4rem)]` em vez de `h-[calc(100dvh-4rem)]` para permitir rolagem natural caso o conteúdo exceda a altura da tela, evitando truncamentos de texto ou cards.
- **Prevenção de conflito no mobile:** Snap desativado abaixo de `768px` para evitar sensação de travamento em telas de toque menores.
- **Acessibilidade:** Suporte total a `prefers-reduced-motion` para que usuários com sensibilidade a movimento vejam o conteúdo sem animações de transição forçadas.

---

## 4. Conformidade com os Critérios de Aceite da Spec

- [x] Slides verticais individuais em desktop com CSS Scroll Snap nativo (`md:snap-y md:snap-mandatory md:snap-start`).
- [x] Seção Hero ocupando com exclusividade a primeira tela ao carregar.
- [x] Botões com seta para baixo nas seções Hero, About e Projects realizando scroll suave para a próxima seção.
- [x] Footer harmoniosamente integrado na base da seção de Experiência.
- [x] Barra lateral de dots com indicação da seção em foco e clique navegável.
- [x] Header sincronizado com destaque visual dinâmico da seção ativa.
- [x] Transições graduais escalonadas de revelação de blocos via `IntersectionObserver`.
- [x] Rolagem fluida contínua mantida no mobile com animações ativas.
- [x] Respeito rigoroso a `prefers-reduced-motion`.
- [x] Build TypeScript e ESLint sem erros.
