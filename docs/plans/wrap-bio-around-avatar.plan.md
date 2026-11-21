# Plano de Implementação: Envolvimento de Texto da Biografia ao Redor do Avatar (wrap-bio-around-avatar)

Este plano detalha a reestruturação do layout da seção "Sobre" (`src/pages/About.tsx`) para fazer com que os parágrafos da biografia envolvam dinamicamente a foto de perfil a partir do breakpoint `sm`, eliminando o espaço vazio vertical deixado abaixo da imagem pelo layout atual baseado em Flexbox de colunas rígidas.

---

## 1. Diagnóstico do Estado Atual

Atualmente, o bloco do avatar e biografia em `src/pages/About.tsx` (linhas 60–120) está estruturado da seguinte forma:

```tsx
{/* Avatar and bio paragraphs */}
<div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
  {/* Coluna 1: Avatar */}
  <div className="relative flex h-28 w-28 sm:h-36 sm:w-36 md:h-40 md:w-40 shrink-0 ...">
    ...
  </div>

  {/* Coluna 2: Parágrafos */}
  <div className="flex flex-col gap-3 text-sm sm:text-base text-muted-foreground leading-relaxed text-left">
    <p>{t('about.paragraph1')}</p>
    <p>{t('about.paragraph2')}</p>
    <p>{t('about.paragraph3')}</p>
  </div>
</div>
```

### O Problema Identificado
1. **Colunas Rígidas no Flexbox (`sm:flex-row`):**
   - O elemento pai divide o avatar e o texto em **duas colunas irmãs e paralelas**.
   - A coluna da direita (texto) concentra os três parágrafos completos, enquanto a coluna da esquerda (avatar) tem uma altura fixa de apenas 144px (`sm:h-36`) ou 160px (`md:h-40`).
   - Como os parágrafos combinados possuem altura superior a 250px–300px, fica um **vazio vertical significativo** abaixo do avatar.
2. **Impossibilidade de Envolvimento (*Text Wrap*) com Flexbox:**
   - No modelo do Flexbox, o conteúdo de um filho não pode invadir o espaço geométrico de outro filho flexível. O texto da coluna 2 nunca poderá fluir para baixo da coluna 1 enquanto estiverem em contêineres flex separados.

---

## 2. Abordagem e Decisões Técnicas

Para que o texto envolva a imagem naturalmente (*drop cap / floated media layout*):

### 2.1 Uso de Float Responsivo com `flow-root`
- No CSS, o comportamento de envolver texto ao redor de um elemento gráfico é a finalidade primária da propriedade `float`.
- O contêiner pai deixará de ser `flex` e passará a ser um bloco com `flow-root` (Tailwind: `flow-root`). Isso cria um novo contexto de formatação de bloco (*Block Formatting Context - BFC*), garantindo que o float fique contido internamente e não "vaze" para as seções inferiores de Tecnologias ou Certificados.

### 2.2 Comportamento Responsivo
- **Mobile (`< sm`):**
  - O avatar deve permanecer centralizado acima do texto: `mx-auto mb-6 block` (ou `flex` interno centralizado).
- **Tablet e Desktop (`>= sm`):**
  - O avatar recebe `sm:float-left`, permitindo que o texto comece ao lado direito da imagem.
  - Margens defensivas à direita e abaixo: `sm:mr-6 sm:mb-3`.
  - Assim que a altura da foto (144px em `sm`, 160px em `md`) é superada pelas linhas de texto, os parágrafos subsequentes fluem naturalmente abaixo dela, ocupando 100% da largura útil da coluna esquerda do grid.

### 2.3 Espaçamento Entre Parágrafos
- No layout anterior, usava-se `flex-col gap-3` em uma `div` intermediária.
- Ao remover a `div` intermediária para permitir que os `<p>` sejam irmãos do float, o espaçamento vertical entre parágrafos será gerenciado diretamente com `mb-3` ou `space-y-3` nos parágrafos, assegurando que o primeiro parágrafo fique alinhado perfeitamente no topo com a foto (sem margem superior desnecessária).

---

## 3. Estrutura Proposta para `src/pages/About.tsx`

```tsx
{/* Avatar and bio paragraphs with text wrap */}
<div className="flow-root text-sm sm:text-base text-muted-foreground leading-relaxed text-left">
  {/* Avatar / Foto de perfil com float em sm */}
  <div
    className={clsx(
      // Mobile: centralizado em cima
      'relative mx-auto mb-6 flex h-28 w-28 shrink-0 items-center justify-center',
      // sm+: flutua à esquerda permitindo que o texto envolva a imagem
      'sm:float-left sm:mr-6 sm:mb-3 sm:h-36 sm:w-36 md:h-40 md:w-40',
      'overflow-hidden rounded-2xl border-2 border-border/80 bg-gradient-to-br from-secondary/80 to-secondary/30',
      'shadow-sm',
    )}
  >
    {/* Fallback mockado */}
    <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 via-transparent to-primary/5" />
    <LuUser
      className={clsx(
        'h-12 w-12 sm:h-16 sm:w-16',
        'text-muted-foreground/50 transition-transform duration-300 group-hover:scale-105',
        imageLoaded && !imageError && 'hidden',
      )}
      aria-hidden="true"
    />

    {!imageError && (
      <img
        ref={(node) => {
          imgRef.current = node
          if (node?.complete && node.naturalWidth > 0) {
            setImageLoaded(true)
          }
        }}
        src="/profile-photo.png"
        alt={t('hero.title')}
        onLoad={() => setImageLoaded(true)}
        onError={() => setImageError(true)}
        className={clsx(
          'absolute inset-0 h-full w-full object-cover',
          'transition-opacity duration-300',
          imageLoaded ? 'opacity-100' : 'opacity-0',
        )}
      />
    )}
  </div>

  {/* Parágrafos da bio */}
  <p className="mb-3">{t('about.paragraph1')}</p>
  <p className="mb-3">{t('about.paragraph2')}</p>
  <p>{t('about.paragraph3')}</p>
</div>
```

---

## 4. Etapas de Execução

- [x] **Passo 1: Atualização do Layout em `src/pages/About.tsx`**
  - Modificado o container externo de `flex flex-col sm:flex-row ...` para `flow-root ...`.
  - Adicionadas as classes de float e margens responsivas ao container da foto (`mx-auto mb-6 sm:float-left sm:mr-6 sm:mb-3 sm:h-36 sm:w-36 md:h-40 md:w-40`).
  - Aplicado `mb-3` aos parágrafos da biografia para manter ritmo vertical consistente sem quebrar o fluxo do float.

- [x] **Passo 2: Verificação Visual e Responsividade**
  - Executado o linter (`npm run lint`), validado com sucesso sem erros.
  - O layout com `flow-root` assegura contenção completa do float, evitando interferência nos blocos de Tecnologias e Certificados abaixo.

---

## 5. Riscos e Mitigações

| Risco | Impacto | Mitigação |
|---|---|---|
| Float vazar para as seções abaixo (Tecnologias / Certificados) | Layout quebrado com badges subindo ao lado da foto | Uso obrigatório de `flow-root` no container da biografia, garantindo que o float fique estritamente restrito a este bloco |
| Desalinhamento do topo do primeiro parágrafo com o topo do avatar | Linha inicial do texto mais baixa ou mais alta que a foto | Não aplicar margem superior ao primeiro parágrafo (`p:first-of-type`) |
| Telas muito estreitas (< 360px) com texto quebrado ao lado da imagem | Ilegibilidade em telas pequenas | O float só é ativado a partir de `sm` (640px). Em mobile, o avatar permanece em bloco centralizado acima do texto |
