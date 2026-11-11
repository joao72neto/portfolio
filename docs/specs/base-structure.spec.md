# Spec: base-structure

## 1. Visão Geral

- **Objetivo:** Estabelecer a estrutura base e o layout principal do portfólio (Header sticky com backdrop-blur, Main com seções e Footer), garantindo navegação em página única (single page) com rolagem suave entre seções, menu responsivo (desktop e mobile) e estruturação de contextos (Tema e Idioma) com dropdowns de seleção para suportar futuras expansões.
- **Público/Atores:** Visitantes do portfólio (recrutadores, desenvolvedores e potenciais clientes/parceiros) e o proprietário do portfólio (desenvolvedor responsável pela manutenção e expansão do projeto).

## 2. Requisitos Funcionais (RF)

- **RF-01:** O sistema deve apresentar um layout estruturado contendo cabeçalho (`<header>`), corpo principal (`<main>`) e rodapé (`<footer>`).
- **RF-02:** O Header deve possuir comportamento fixo no topo (`sticky`) com efeito translúcido e desfoque de fundo (`backdrop-blur`).
- **RF-03:** O Header deve conter, posicionado no lado esquerdo, um botão "Home" com o ícone `GoHomeFill` da biblioteca `react-icons/go` que realiza o scroll suave (smooth scroll) até o topo da página.
- **RF-04:** Em visualização desktop, o Header deve conter centralizados três links de navegação: "About", "Projects" e "Experience".
- **RF-05:** Quando o usuário clicar em um dos links do menu central ("About", "Projects" ou "Experience"), o sistema deve rolar suavemente a visualização até a respectiva seção dentro da página principal, sem navegar para outra rota nem recarregar a página.
- **RF-06:** Em visualização mobile (telas menores), os três links centrais ("About", "Projects" e "Experience") devem colapsar em um menu hambúrguer, mantendo o botão Home visível à esquerda e os controles de tema e idioma à direita. Ao selecionar um item no menu hambúrguer, o sistema deve rolar até a seção e fechar o menu.
- **RF-07:** O Header deve conter, posicionados no lado direito, dois controles com dropdown:
  - Dropdown para alternância de tema: opções "Claro", "Escuro" e "Sistema".
  - Dropdown para alternância de idioma: opções "Inglês" e "Português".
- **RF-08:** O sistema deve disponibilizar a configuração de contextos (Context API) para Tema e Idioma envolvendo a aplicação, inicializados com os valores padrão:
  - Tema padrão: Escuro (`dark`), com arquitetura preparada para suportar detecção da preferência do sistema.
  - Idioma padrão: Inglês (`en`), com arquitetura preparada para suportar detecção do idioma do navegador.
- **RF-09:** O Main deve conter seções dedicadas com identificadores únicos para "About", "Projects" e "Experience", preenchidas com conteúdo placeholder (Lorem Ipsum) em altura suficiente para validar o scroll.
- **RF-10:** O Footer deve exibir uma mensagem de copyright ("© 2026 João Salvador Neto") e uma área para informações de contato mockadas (LinkedIn, telefone e e-mail).
- **RF-11:** O projeto deve incluir a dependência `react-icons` para renderização do ícone da Home e suporte a futuros ícones.

## 3. Regras de Negócio e Casos de Borda (Edge Cases)

### Regras de Negócio

- **RN-01:** A navegação inicial entre as seções "About", "Projects" e "Experience" deve ocorrer exclusivamente por âncora/rolagem na página principal (`/`), reservando novas rotas para futuras páginas de detalhes.
- **RN-02:** A rolagem ao acionar qualquer item de navegação ou botão Home deve utilizar comportamento suave (`smooth scroll`).
- **RN-03:** O Header deve permanecer visível no topo da janela durante toda a rolagem da página (`position: sticky`), aplicando o desfoque visual sobre o conteúdo que passa por baixo.
- **RN-04:** Os dropdowns de Tema e Idioma devem permitir a seleção dos estados mesmo antes da implementação completa de internacionalização e alternância dinâmica de estilos globais.

### Casos de Borda & Tratamento de Erros

- **EC-01:** Compensação de altura do Header sticky: cada seção do Main deve possuir espaçamento de rolagem superior (`scroll-margin-top`) equivalente ou superior à altura do Header, evitando que títulos fiquem ocultos sob a barra superior ao navegar.
- **EC-02:** Menu mobile aberto: deve fechar automaticamente quando o usuário clica em um dos links de navegação ou clica fora da área do menu (backdrop/click outside).
- **EC-03:** Clique repetido: clicar no botão Home estando já no topo ou no link de uma seção que já está em foco não deve causar solavancos ou quebras de tela.
- **EC-04:** Acessibilidade de movimento reduzido: quando o usuário possuir a configuração do sistema operacional `prefers-reduced-motion: reduce`, a rolagem deve ocorrer de forma imediata (sem animação de scroll).

## 4. Critérios de Aceite (Definition of Done)

- [ ] A rota principal (`/`) renderiza a estrutura completa com Header, Main e Footer.
- [ ] O Header possui posicionamento `sticky` e efeito `backdrop-blur`.
- [ ] O botão Home à esquerda exibe o ícone `GoHomeFill` (`react-icons/go`) e rola suavemente para o início da página ao ser clicado.
- [ ] Em desktop, os links "About", "Projects" e "Experience" são exibidos centralizados no Header e realizam a rolagem suave para as respectivas seções.
- [ ] Em mobile, os itens do menu central colapsam em um menu hambúrguer funcional, mantendo o botão Home à esquerda e os controles à direita.
- [ ] O lado direito do Header exibe dropdowns para seleção de Tema (Claro, Escuro, Sistema) e Idioma (Inglês, Português).
- [ ] Os Providers de contexto de Tema (com default `dark`) e Idioma (com default `en`) envolvem a aplicação.
- [ ] As seções "About", "Projects" e "Experience" possuem IDs correspondentes aos links, compensação `scroll-margin-top` e conteúdo placeholder mockado.
- [ ] O Footer exibe o copyright "@2026 João Salvador Neto" / "© 2026 João Salvador Neto" e os placeholders de contato (LinkedIn, telefone e e-mail).
- [ ] A biblioteca `react-icons` está instalada e configurada sem conflitos.
- [ ] A aplicação compila sem erros de TypeScript (`npm run build`) e passa nas verificações de linter (`npm run lint`).

## 5. Perguntas Adicionais / Pontos em Aberto

- **N/A:** Todas as dúvidas técnicas, de layout e arquitetura (posicionamento sticky do Header com backdrop-blur, colapso responsivo para menu hambúrguer no mobile, ícone `GoHomeFill` da `react-icons`, dropdowns com opções Claro/Escuro/Sistema e Inglês/Português com defaults Dark/EN, e a normalização da pasta `docs/`) foram esclarecidas e incorporadas aos requisitos e critérios de aceite da especificação.
