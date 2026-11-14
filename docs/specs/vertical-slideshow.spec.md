# Spec: vertical-slideshow

## 1. Visão Geral

- **Objetivo:** Transformar a navegação da página principal em uma experiência de apresentação vertical (slideshow/snap scroll por seções em desktop e rolagem fluida enriquecida no mobile), dividindo claramente as seções (Hero, About, Projects e Experience), com animações graduais de revelação de conteúdo, botões direcionais de avanço, indicadores laterais de progresso (dots) e sincronização do item ativo tanto no Header quanto nos dots.
- **Público/Atores:** Visitantes do portfólio (recrutadores, desenvolvedores e clientes) navegando em desktop, tablets ou dispositivos móveis, e o proprietário do portfólio.

## 2. Requisitos Funcionais (RF)

- **RF-01:** O sistema deve estruturar a visualização em desktop e dispositivos móveis de modo que cada seção principal (Hero/Home, About me, Projects e Experience) funcione como um slide independente com altura mínima de 100% da altura útil da tela (`min-h-[calc(100dvh-4rem)]`), utilizando CSS Scroll Snap nativo (`scroll-snap-type: y mandatory` e `scroll-snap-align: start`).
- **RF-02:** Ao carregar a página inicialmente, a visualização deve apresentar com exclusividade a seção inicial (Hero/Home), sem cortes visuais das seções seguintes.
- **RF-03:** Ao acionar a rolagem (roda do mouse, trackpad ou teclado) em desktop, o sistema deve transicionar suavemente e alinhar a tela na seção subsequente ou anterior.
- **RF-04:** As seções Hero, About e Projects devem exibir, na parte inferior centralizada da tela, um botão interativo contendo um ícone de seta apontando para baixo.
- **RF-05:** Quando o usuário clicar no botão com a seta para baixo, o sistema deve rolar suavemente a visualização até o início da próxima seção correspondente.
- **RF-06:** O sistema deve implementar indicadores laterais de navegação (dots / bullets verticais), fixos na lateral da tela:
  - Cada ponto deve representar uma seção (Hero, About, Projects, Experience).
  - O ponto correspondente à seção ativa no viewport deve receber destaque visual.
  - Ao clicar em um dos pontos, o sistema deve realizar a rolagem suave até a respectiva seção.
- **RF-07:** O sistema deve sincronizar o Header de navegação para refletir ativamente a seção visível no momento (Home, About, Projects ou Experience), aplicando destaque visual (estilo ativo) no link correspondente além do estado de hover existente.
- **RF-08:** O sistema deve utilizar `IntersectionObserver` para monitorar a visibilidade de cada seção e disparar animações de entrada gradual (fade-in e deslocamento suave dos elementos e cartões internos).
- **RF-09:** A última seção (Experience) deve acomodar o rodapé (Footer) integrado ao final do seu conteúdo, permitindo que o usuário visualize os créditos e links de contato ao rolar até o fim desse bloco.
- **RF-10:** Em dispositivos móveis (telas menores), o sistema deve estender a experiência de apresentação vertical em slides (`scroll-snap-type: y mandatory`), permitindo que os botões `ScrollDownButton` conduzam o usuário claramente entre os slides, garantindo que seções com conteúdo extenso cresçam sem truncar informações.

## 3. Regras de Negócio e Casos de Borda (Edge Cases)

### Regras de Negócio

- **RN-01:** Sequência das seções: 1. Hero (Home) -> 2. Sobre Mim (About) -> 3. Projetos (Projects) -> 4. Experiência e Rodapé (Experience + Footer).
- **RN-02:** O botão com seta de rolagem não deve ser renderizado no bloco final (Experience + Footer), pois não há próxima seção a ser apresentada.
- **RN-03:** Em telas onde o snap scroll estiver ativo (desktop e mobile), a transição deve ocorrer de forma fluida sem bloqueio desnecessário de eventos do usuário (utilizando scroll suave e nativo do navegador).
- **RN-04:** Destaque ativo simultâneo: a detecção da seção atual via `IntersectionObserver` deve atualizar concomitantemente o link ativo no Header e o dot ativo na barra lateral.
- **RN-05:** Comportamento no Mobile: telas com largura inferior a `md` mantêm o snap scroll vertical por seção e o uso do `ScrollDownButton`, garantindo que seções com conteúdo maior que o viewport (ex: múltiplos projetos empilhados) expandam a altura mantendo a legibilidade integral.

### Casos de Borda & Tratamento de Erros

- **EC-01:** Conteúdo da seção maior que a altura da tela (ex: múltiplos projetos ou histórico extenso de experiências em resoluções com menor altura vertical): a seção deve permitir rolagem interna sem prender ou pular prematuramente o conteúdo antes que o usuário atinja a base da seção.
- **EC-02:** Acessibilidade e `prefers-reduced-motion`: se o usuário possuir a configuração de redução de movimento habilitada no sistema operacional, o scroll snapping pode ser suavizado e as animações graduais (fade/transform) devem ser desativadas, apresentando o conteúdo imediatamente de forma estática.
- **EC-03:** Redimensionamento de janela (resize): ao alterar as dimensões da janela ou alternar a orientação da tela, o alinhamento da seção ativa deve ser recalculado ou preservado sem gerar estados visuais intermediários desajustados.
- **EC-04:** Indicadores laterais (dots) e acessibilidade: cada dot de navegação deve possuir rótulo acessível (`aria-label`) indicando a seção de destino (ex: "Ir para seção Sobre Mim"), e o dot ativo deve conter atributo `aria-current="true"`.
- **EC-05:** Menu Mobile (Hambúrguer): quando o usuário estiver em dispositivo móvel e abrir o menu hambúrguer, o link da seção atualmente visível deve igualmente refletir o estado ativo.

## 4. Critérios de Aceite (Definition of Done)

- [ ] Em desktop e dispositivos móveis, as seções Hero, About, Projects e Experience estruturam-se como slides verticais individuais com CSS Scroll Snap nativo (`scroll-snap-type: y mandatory`).
- [ ] Na primeira carga da página inicial, apenas a seção Hero preenche a área visível do navegador.
- [ ] As seções Hero, About e Projects exibem um botão clicável com ícone de seta para baixo que realiza a rolagem suave até a próxima seção.
- [ ] O Footer é exibido de forma harmoniosa com `snap-end` ao final da página.
- [ ] Uma barra lateral de indicadores (dots) é visível em desktop, indicando a seção em foco e permitindo navegação direta por clique.
- [ ] O Header atualiza dinamicamente o destaque visual do item de navegação ativo de acordo com a seção em visualização (Home, About, Projects ou Experience).
- [ ] O menu mobile (hambúrguer) possui fundo e desfoque (`backdrop-blur`) idênticos à barra do Header, flutuando sobre o conteúdo sem empurrar a tela para baixo.
- [ ] Cada seção executa uma transição gradual e fluida de revelação de seus blocos internos ao entrar no campo de visão, orquestrada por `IntersectionObserver`.
- [ ] Seções com altura superior ao viewport em telas menores permitem a leitura completa de todos os cartões e informações sem cortes.
- [ ] A diretiva `prefers-reduced-motion` é respeitada, desativando animações e transições quando solicitada pelo sistema.
- [ ] A aplicação compila sem erros de TypeScript (`npm run build`) e passa com sucesso nas verificações de linter (`npm run lint`).

## 5. Perguntas Adicionais / Pontos em Aberto

- **N/A:** Todas as dúvidas de comportamento, posicionamento do Footer (integrado ao bloco de Experiência), mecanismo de snap (CSS Scroll Snap nativo combinado com `IntersectionObserver`), inclusão e comportamento dos indicadores laterais (dots), destaque do item ativo no Header e flexibilização da rolagem contínua no mobile foram esclarecidas pelo usuário e consolidadas nesta especificação.
