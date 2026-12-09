# Spec: experience-details

## 1. Visão Geral

- **Objetivo:** Criar a página de detalhes de uma experiência profissional (`ExperienceDetails`), acessível ao clicar em um card da linha do tempo na seção de experiências (`Experiences`), seguindo a mesma linguagem visual e estrutura base de `ProjectDetails`. A especificação também contempla a extração de componentes compartilhados (`BackButton` e `Footer` interno de card de detalhes), a exibição dos projetos realizados em cada empresa (inicialmente com dados mockados) e o mapeamento completo dos textos e rótulos para português e inglês.
- **Público/Atores:** Visitantes do portfólio (recrutadores, desenvolvedores e potenciais clientes/parceiros) que desejam explorar em profundidade as atividades, tecnologias e projetos de cada experiência profissional, além do proprietário do portfólio que manterá os textos e dados nos arquivos de idioma.

## 2. Requisitos Funcionais (RF)

- **RF-01: Navegação a partir da Seção de Experiências:** Cada card da linha do tempo em `Experiences` deve ser interativo e direcionar o visitante para a rota dedicada de detalhes da respectiva experiência ao ser acionado.
- **RF-02: Extração de Componentes Compartilhados (`BackButton` e `Footer`):**
  - O botão de retorno utilizado em `ProjectDetails` deve ser extraído para um componente reutilizável (`BackButton`), permitindo configurar a ação/destino de retorno e o rótulo de acessibilidade.
  - O rodapé interno do card de detalhes utilizado em `ProjectDetails` deve ser extraído para um componente reutilizável (`Footer`), capaz de renderizar uma lista de links de ação externos mantendo o estilo visual e comportamento consistentes entre `ProjectDetails` e `ExperienceDetails`.
- **RF-03: Estrutura de Layout da Página de Detalhes da Experiência:** A página deve apresentar um card principal organizado em:
  - **Coluna esquerda:** Título com o cargo/nome da experiência acompanhado do `BackButton` ao lado; logo abaixo, o nome (e logo, quando disponível) da empresa junto ao período de atuação; e em seguida a descrição completa da experiência (respeitando quebras de parágrafo existentes nos textos).
  - **Coluna direita:** Seção de tecnologias utilizadas na experiência, renderizadas obrigatoriamente com o componente `TechBadge`.
  - **Área inferior (largura total):** Seção dedicada à listagem dos projetos dos quais o autor participou durante a atuação na empresa.
  - **Rodapé interno (`Footer`):** Exibição exclusiva do link de ação para visitar o site da empresa (Mestres da Web: `https://www.mestresdaweb.com.br/`, Muralis: `https://www.muralis.com.br/`), quando disponível.
- **RF-04: Listagem de Projetos da Empresa:** Cada item da lista de projetos vinculada à experiência deve utilizar o componente `Card` com estado interativo (`interactive`) habilitado para preparar a abertura futura de um modal com detalhes completos, exibindo um título e uma descrição resumida com truncamento visual por limite de linhas (ex.: duas linhas com reticências), utilizando inicialmente dados mockados (5 projetos para Mestres da Web e 1 projeto para Muralis).
- **RF-05: Estrutura de Internacionalização (`pt.ts` e `en.ts`):**
  - Os arquivos de idioma em português e inglês devem passar a conter a estrutura de dados para os projetos vinculados a cada experiência (título e descrição mockados), de modo que a página consuma esses conteúdos diretamente do sistema de tradução e permita substituição futura pelos textos oficiais sem alterações estruturais na página.
  - Todos os demais elementos textuais e rótulos de acessibilidade da página de detalhes (título da seção de tecnologias, título da seção de projetos na empresa, rótulo do botão de voltar, rótulo do botão de visitar site da empresa, títulos e mensagens de experiência não encontrada) devem estar mapeados tanto em português quanto em inglês.
- **RF-06: Comportamento de Entrada e Estado Não Encontrado:** Ao acessar a página de detalhes de uma experiência, a rolagem da janela deve ser posicionada no topo. Caso o identificador informado na rota não corresponda a nenhuma experiência cadastrada, a página deve exibir um estado amigável de "experiência não encontrada" contendo o `BackButton` para retorno à seção de experiências.

## 3. Regras de Negócio e Casos de Borda (Edge Cases)

### Regras de Negócio

- **RN-01: Paridade Visual com `ProjectDetails`:** A página `ExperienceDetails` deve preservar os mesmos padrões visuais de espaçamento, tipografia, bordas, tokens de tema (`light` e `dark`) e comportamento responsivo adotados em `ProjectDetails`.
- **RN-02: Uso Obrigatório de `TechBadge`:** Todas as tecnologias listadas na coluna direita de `ExperienceDetails` devem ser renderizadas utilizando o componente `TechBadge` existente, sem duplicação de estilos de badge.
- **RN-03: Escopo do `Footer` em `ExperienceDetails`:** Diferentemente de `ProjectDetails` (que pode exibir links de deploy, código-fonte e Android), o rodapé de `ExperienceDetails` deve conter apenas o link externo para o site oficial da empresa.
- **RN-04: Origem dos Textos de Projetos:** Os textos mockados dos projetos realizados na empresa devem residir nos arquivos de idioma (`pt.ts` e `en.ts`) dentro da estrutura de cada experiência, garantindo paridade de chaves entre os dois idiomas.
- **RN-05: Retorno à Seção Correta:** O `BackButton` da página `ExperienceDetails` deve redirecionar o usuário de volta para a página inicial posicionado na seção de experiências (`#experience`).
- **RN-06: Escopo do Modal de Projetos da Empresa:** A abertura do modal com a descrição completa e tecnologias de cada projeto listado **não** faz parte do escopo desta especificação, porém os cards dos projetos devem manter o comportamento visual interativo (`interactive`) preparado para essa expansão futura.

### Casos de Borda & Tratamento de Erros

- **EC-01: Identificador de Experiência Inválido ou Inexistente:** Se o parâmetro da URL não corresponder a nenhuma experiência conhecida, a aplicação não deve quebrar; deve renderizar o card de estado não encontrado com título, descrição explicativa traduzida e o `BackButton` funcional.
- **EC-02: Ausência de Link do Site da Empresa:** Caso uma experiência não possua URL de site da empresa configurada, o componente `Footer` não deve renderizar área vazia ou borda superior residual.
- **EC-03: Ausência de Tecnologias ou Projetos:** Caso a lista de tecnologias ou a lista de projetos vinculados a uma experiência esteja vazia, a respectiva seção deve ser omitida de forma limpa sem deixar títulos órfãos ou espaçamentos quebrados.
- **EC-04: Descrições Longas nos Projetos da Empresa:** Caso a descrição de um projeto listado ultrapasse o limite visual de linhas definido, o texto deve ser truncado com reticências sem comprometer o alinhamento entre os cards/itens da lista.
- **EC-05: Responsividade (Mobile vs. Desktop):** Em telas menores (mobile/tablet), as colunas esquerda (título/período/descrição) e direita (tecnologias) devem empilhar verticalmente de forma legível, mantendo a seção de projetos em largura total e sem causar overflow horizontal.
- **EC-06: Navegação por Teclado e Acessibilidade:** O `BackButton`, os cards de experiência na página inicial e o link do site da empresa no `Footer` devem ser acessíveis via teclado, possuir indicadores de foco visíveis e atributos de acessibilidade (`aria-label` traduzido quando aplicável). Links externos devem abrir em nova aba com segurança (`noopener noreferrer`).

## 4. Critérios de Aceite (Definition of Done)

- [ ] Clicar em qualquer card de experiência na seção `Experiences` navega para a página de detalhes correspondente.
- [ ] Os componentes `BackButton` e `Footer` estão extraídos, reutilizados em `ProjectDetails` e utilizados em `ExperienceDetails` sem regressão visual ou funcional em `ProjectDetails`.
- [ ] A página `ExperienceDetails` exibe na coluna esquerda o título da experiência com o `BackButton` ao lado, o nome/logo da empresa junto ao período trabalhado e a descrição completa em seguida.
- [ ] A coluna direita exibe todas as tecnologias da experiência utilizando o componente `TechBadge`.
- [ ] Abaixo das colunas, ocupando a largura total do container, é exibida a lista de projetos da empresa (5 mockados para Mestres da Web e 1 para Muralis) em cards interativos (`interactive`), com título e descrição truncada visualmente (ex.: `line-clamp-2`), consumindo dados de `pt.ts` e `en.ts`.
- [ ] O `Footer` da página `ExperienceDetails` exibe exclusivamente o link para visitar o site da empresa (`https://www.mestresdaweb.com.br/` ou `https://www.muralis.com.br/`), abrindo em nova aba.
- [ ] Todos os textos, rótulos e `aria-labels` da nova página e dos projetos mockados estão mapeados em `pt.ts` e `en.ts` com paridade de estrutura/tipos.
- [ ] Acessar uma rota com ID inexistente exibe a mensagem amigável de experiência não encontrada com opção de retorno.
- [ ] O layout funciona corretamente nos temas `light` e `dark` e em resoluções mobile e desktop sem overflow horizontal.
- [ ] A aplicação compila sem erros de TypeScript (`npm run build`) e passa na verificação do linter (`npm run lint`).

## 5. Perguntas Adicionais / Pontos em Aberto

- **N/A:** Todas as definições sobre exibição da empresa/logo, URLs oficiais, quantidade de projetos mockados por experiência e comportamento interativo dos cards de projeto foram alinhadas e incorporadas aos requisitos.
