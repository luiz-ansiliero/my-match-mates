# 🛠️ Especificação Técnica (Tech Spec) — My MatchMates

Este documento detalha a arquitetura técnica, a stack tecnológica, o modelo de dados e os contratos de API do sistema **My MatchMates**.

## 1. Stack Tecnológica e Versões

- **Framework CSS:** Bootstrap v5.3.9.
- **Pré-processador CSS:** Sass Embedded (`sass-embedded` via Vite) v1.108.2.
- **Linguagem e Manipulação de DOM:** TypeScript v7.0.2 (compilado para ES6 JS) + jQuery v4.1.0.
- **Bundler / Ferramenta de Build:** Vite v11.19.0.
- **Utilitário de Execução:** Concurrently v10.1.0.
- **Biblioteca de Notificações:** jQuery Toast Plugin v1.3.2.
- **API Fake Local:** JSON Server v1.0.0-beta.15.
- **API Pública Externa:** Valorant-API Build 11 | Versão v13.05.00.5350494 (`https://valorant-api.com/`).

---

### 2. Paleta de Cores (Customização)

As variáveis de cor do framework foram escolhidas para induzir o usuário ao erro ou alertá-lo (tarde demais) sobre as taxas:

- **Cor Primária (Botões/Seleções):** `#FF4654`
  - _Uso:_ Botões de formulários, seleções e opções interagíveis ao usuário.
- **Cor Secundária (Emphasis):** `#BA3B46`
  - _Uso:_ Pequenos títulos ou seleções já feitas.
- **Cor de destaque de texto (Contrast):** `#FFFFFF`
  - _Uso:_ Usado em textos explicativos e títulos.
- **Cor de Fundo (Background):** `#0D141E`
  - _Uso:_ Fundo de todas as páginas após o login.
- **Cor de destaque de fundo (Background Emphasis):** `#17212F`
  - _Uso:_ Usado em abas específicas para delimitar áreas, sobrepõe parcialmente o fundo.
- **Cor de espera: (Waiting)** `#585858`
  - _Uso:_ Usado em botões inativos e para acessar a aba de cadastro.

### 3. Tipografia

Importada via Google Fonts para substituir a fonte padrão do navegador e dar um ar mais moderno:

- **Títulos (H1 a H6) e subtítulos:** `Space Grotesk`.
- **Textos Corridos, Inputs e Tabelas de Extrato:** `Space Grotesk, Arial`.

## 4. Modelo de Dados (Diagrama ER)

```mermaid
erDiagram
    USER ||--o{ MATCH_PREFERENCE : configures
    USER {
        string id PK "Gerado pelo JSON Server"
        string username "Login do usuário"
        string password "Senha do usuário"
        string riotId "Nome de exibição no jogo (ex: ImpostoDeReyna#2204)"
        string elo "Patente atual (ex: Diamante)"
        string eloDivision "Sub-divisão do elo (I, II, III)"
        boolean activeLobby "Status de disponibilidade no feed"
    }

    MATCH_PREFERENCE {
        string id PK
        string userId FK "Vínculo com a conta do jogador"
        string preferredRoles "Funções selecionadas (Duelista, Controlador, etc.)"
        string favoriteAgent "Agente exibido como foto de perfil"
        string preferredAgents "Lista de até 2 agentes prioritários"
        string aptAgents "Lista de até 8 agentes conhecidos"
        string activeDays "Dias da semana ativos"
        string timeSlots "Faixas horárias disponíveis"
        string communication "Tipos de comunicação aceitos"
    }

```

## 5. Dicionário de Dados — Coleção `users`

A coleção `users` centraliza a conta e as preferências táticas de cada jogador em uma única estrutura no `db.json`.

### 1. Credenciais

- **`username`** _(string, Obrigatório)_ — Nome de usuário utilizado para login na aplicação.  
  _Exemplo:_ `"impostodereyna"`
- **`password`** _(string, Obrigatório)_ — Senha de acesso validada durante o fluxo de autenticação.  
  _Exemplo:_ `"Senha123@"`
- **`riotId`** _(string, Obrigatório)_ — Nickname e Tag oficiais do jogo exibidos no card e utilizados no botão "Copiar ID".  
  _Exemplo:_ `"ImpostoDeReyna#2204"`

### 2. Patente

- **`rank`** _(string, Obrigatório)_ — Patente atual do jogador no Valorant, utilizada no cruzamento de dados com a Valorant-API.  
  _Exemplo:_ `"DIAMANTE"`, `"RADIANTE"`, `"FERRO"`
- **`sRAnk`** _(string, Obrigatório)_ — Subdivisão da patente competitiva do usuário.  
  _Exemplo:_ `"I"`, `"II"`, `"III"`

### 3. Preferências Táticas e Pool de Agentes

- **`roles`** _(array de strings, Obrigatório)_ — Lista com até 2 funções táticas prioritárias no jogo.  
  _Exemplo:_ `["Controlador", "Duelista"]`
  - **`qAgent`** _(array de strings, Obrigatório)_ — Pool de até 8 agentes que o jogador domina e sabe jogar em partidas competitivas.  
    _Exemplo:_ `["Reyna", "Omen", "Jett", "Killjoy", "Sova", "Viper", "Fade", "Clove"]`
  - **`pAgent`** _(array de strings, Obrigatório)_ — Lista com até 2 agentes prioritários da escolha do jogador.  
    _Exemplo:_ `["Omen", "Reyna"]`
- **`fAgent`** _(string, Obrigatório)_ — Agente principal que fornece a imagem de avatar/foto de perfil no card.  
  _Exemplo:_ `"Reyna"`

### 4. Rotina e Comunicação

- **`activeDays`** _(array de strings, Obrigatório)_ — Dias da semana em que o usuário costuma jogar.  
  _Exemplo:_ `["Sex", "Sáb", "Dom"]`
- **`timeSlots`** _(array de strings, Obrigatório)_ — Turnos habituais de disponibilidade para partidas.  
  _Exemplo:_ `["Manhã", "Tarde", "Noite", "Madrugada"]`
- **`communication`** _(array de strings, Obrigatório)_ — Meios de comunicação aceitos pelo jogador durante a partida.  
  _Exemplo:_ `["Microfone", "Discord Call", "Chat/ping"]`

### 5. Disponibilidade em Tempo Real

- **`availabel`** _(boolean, Obrigatório)_ — Define se o jogador está visível no feed da aba "Explorar" procurando grupo no momento.  
  _Exemplo:_ `true` ou `false`

### 6. Identificação do Usuário

- **`id`** _(string, Obrigatório)_ — Identificador único da conta gerado automaticamente pelo JSON Server.  
  _Exemplo:_ `"1"`

## 6. Estrutura do Banco de Dados (db.json)

```
{
      "username": "Bia",
      "password": "1!aA",
      "riotID": "Bia#fer2",
      "rank": "FERRO",
      "sRank": "II",
      "roles": [
        "Sentinela",
        "Controlador"
      ],
      "qAgents": [
        "Sage",
        "Killjoy",
        "Cypher",
        "Omen",
        "Brimstone",
        "Clove",
        "Viper",
        "Deadlock"
      ],
      "pAgents": [
        "Sage",
        "Clove"
      ],
      "fAgent": "Sage",
      "aDays": [
        "Seg",
        "Qua",
        "Sex"
      ],
      "aTimes": [
        "Noi"
      ],
      "communication": [
        "Voip",
        "Chat"
      ],
      "available": true,
      "id": "uFeR02eFgH2"
    },
```
