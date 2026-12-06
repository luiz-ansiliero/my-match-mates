# MyMatchMates — Duo & Team Finder

**Autor:** Luiz Eduardo Ferreira Ansiliero  
**Curso:** Tecnologia em Sistemas para Internet — UTFPR  
**Disciplina:** Desenvolvimento de Páginas Web com Framework e CSS

---

Este projeto tem como objetivo implementar progressivamente e de forma didática uma aplicação web voltada para a conexão de jogadores e formação de times no cenário de eSports (iniciando com suporte ao jogo Valorant). O sistema permite a autenticação de usuários, cadastro de perfil tático via formulário multi-etapas com seleção de preferências (Elo, Sub-divisão, Funções, Pool de Agentes, Disponibilidade e Comunicação), exibição de feed interativo e matchmaking instantâneo.

O frontend da aplicação foi desenvolvido utilizando HTML5, Bootstrap CSS com Sass/SCSS e typescript (+ jQuery) compilado com vite, consumindo a API pública **Valorant-API** para mídias oficiais do jogo e o **JSON Server** para a simulação de persistência das contas e preferências dos usuários.

---

## 📚 Documentação do Projeto

Para entender as regras de negócio, o escopo e a arquitetura técnica da aplicação, consulte os documentos abaixo:

- 📄 [Product Requirements Document (PRD)](docs/prd.md) — Visão geral, atores e histórias de usuário.
- 🛠️ [Especificação Técnica (Tech Spec)](docs/architecture.md) — Diagrama de banco de dados (DER em Mermaid), stack tecnológica e rotas da API.

---

## 🎨 Design

- 🎨 [**Design System**](https://www.figma.com/design/qw56msjB6Fe8T174nsssLw/My-match-mates?node-id=0-1)
- 🖼️ [**Protótipo no Figma**](https://www.figma.com/design/qw56msjB6Fe8T174nsssLw/My-match-mates?node-id=46-3707&t=DkWPPn1sw6QDnwZH-1)
- 🌐 [**Site em Produção**](https://github.com/luiz-ansiliero/my-match-mates.git)

---

## 💻 Tecnologias e Dependências

- **Framework CSS:** Bootstrap v5.3.9 — Adotado pelo sistema de grid responsivo, utilitários de layout e componentes interativos nativos, acelerando a estruturação das telas.
- **Pré-processador CSS:** Sass/SCSS (`sass-embedded`) — Escolhido para modularizar os estilos e sobrescrever as variáveis nativas do Bootstrap, aplicando fielmente a identidade visual projetada no Figma.
- **Linguagem e Manipulação de DOM:** TypeScript v7.0.2 (compilado para ES6+ JS) + jQuery v4.1.0 — Utilizados em conjunto para garantir tipagem estática nas entidades do sistema, controle de fluxo do formulário multi-etapas, gerenciamento de modais e requisições assíncronas.
- **Bundler e Ambiente de Build:** Vite v11.19.0 + Concurrently v10.1.0 — Empregados para compilar o TypeScript e o SCSS em tempo real, gerenciar múltiplas páginas HTML e executar simultaneamente o front-end e o servidor local durante o desenvolvimento.
- **Notificações de Interface:** jQuery Toast Plugin v1.3.2 — Utilizado para exibir alertas visuais não intrusivos de validação, erros de autenticação e confirmações de salvamento no perfil.
- **API Fake Local:** JSON Server v1.0.0-beta.15 — Empregado como back-end simulado para persistir e consultar os cadastros de usuários e suas preferências táticas na coleção `users`.
- **API Pública Externa:** Valorant-API (`valorant-api.com`) — Consumida para carregar dinamicamente os dados e mídias oficiais atualizadas do jogo, como ícones de agentes e emblemas de patentes (elos).

---

## ✅ Checklist | Indicadores de Desempenho (ID) dos Resultados de Aprendizagem (RA)

### RA1 - Utilizar Frameworks CSS para estilização de elementos HTML e criação de layouts responsivos.

- [x] **ID 01** - Prototipa interfaces adaptáveis para no mínimo os tamanhos de tela mobile e desktop, usando ferramentas de design tradicionais (Figma, Quant UX ou Sketch) ou IA (Stitch).
- [x] **ID 02** - Implementa layout responsivo com Framework CSS (Bootstrap, Materialize, Tailwind + DaisyUI) usando Flexbox ou Grid do próprio framework.
- [x] **ID 03** - Implementa layout responsivo com CSS puro, usando Flexbox ou Grid Layout.
- [x] **ID 04** - Utiliza componentes prontos de um Framework CSS (ex.: card, button) e componentes JavaScript do framework (ex.: modal, carousel).
- [x] **ID 05** - Cria layout fluido usando unidades relativas (vw, vh, %, em, rem) no lugar de unidades fixas (px).
- [x] **ID 06** - Aplica um Design System consistente (cores, tipografia, padrões de componentes) em toda a aplicação.
- [x] **ID 07** - Utiliza Sass (SCSS) com ou sem framework, aplicando variáveis, mixins e funções para modularizar o código.
- [x] **ID 08** - Aplica tipografia responsiva (media queries mobile first) ou tipografia fluida (função clamp() + unidades relativas).
- [x] **ID 09** - Aplica técnicas de responsividade de imagens usando CSS (object-fit, containers com unidades relativas).
- [x] **ID 10** - Otimiza imagens usando formatos modernos (WebP) e carregamento adaptativo (srcset, picture, ou parâmetros do Cloudinary).

### RA2 - Realizar tratamento de formulários e aplicar validações customizadas no lado cliente.

- [x] **ID 11** - Implementa validação HTML nativa (campos obrigatórios, tipos, limites de caracteres) com mensagens de erro/sucesso no lado cliente.
- [x] **ID 12** - Aplica expressões regulares (REGEX) para validações customizadas (e-mail, telefone, datas, etc.)
- [x] **ID 13** - Utiliza elementos de seleção em formulários (checkbox, radio, select) para coleta de dados.
- [x] **ID 14** - Implementa leitura e escrita no Web Storage (localStorage/sessionStorage) para persistir dados localmente.

### RA3 - Aplicar ferramentas para otimização do processo de desenvolvimento web.

- [x] **ID 15** - Configura ambiente com Node.js e NPM para gerenciamento de pacotes e dependências.
- [x] **ID 16** - Utiliza boas práticas de versionamento no Git/GitHub (branch main ou branches específicos, uso de .gitignore).
- [x] **ID 17** - Mantém um README.md padronizado, conforme template da disciplina, com checklist preenchido.
- [x] **ID 18** - Organiza arquivos do projeto de forma modular, seguindo padrão de exemplo fornecido.
- [x] **ID 19** - Configura linters e formatadores (ESLint, Prettier) para manter qualidade e padronização do código.

### RA4 - Aplicar bibliotecas de funções e componentes em JavaScript para aprimorar a interatividade de páginas web.

- [x] **ID 20** - Utiliza jQuery para manipulação do DOM e interatividade (eventos, animações, manipulação de elementos).
- [x] **ID 21** - Integra e configura um plugin jQuery relevante (ex.: jQuery Mask Plugin).

### RA5 - Efetuar requisições assíncronas para uma API fake e APIs públicas, permitindo a obtenção e manipulação de dados dinamicamente.

- [x] **ID 22** - Realiza requisições assíncronas para uma API fake (ex.: JSON Server) para persistir dados de um formulário.
- [x] **ID 23** - Realiza requisições assíncronas para uma API fake para exibir dados na página.
- [x] **ID 24** - Realiza requisições assíncronas para APIs públicas reais (Valorant-API), exibindo os dados e tratando erros.

## Checklist da Atividade 06

- [x] Configurei minha identidade no Git
- [x] Clonei o repositório do meu projeto
- [x] Inicializei o NPM (package.json)
- [x] Criei o .gitignore ignorando node_modules e .env
- [x] Instalei jquery e uuid como dependências de produção
- [x] Instalei gh-pages como dependência de desenvolvimento
- [x] Fiz commit e push para a branch main

## 🚀 Manual de Execução

1. Clonar o repositório:
   ```bash
   git clone [https://github.com/luiz-ansiliero/my-match-mates.git](https://github.com/luiz-ansiliero/my-match-mates.git)
   ```
