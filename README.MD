# Connext

Um aplicativo de mensagens em tempo real inspirado no WhatsApp, desenvolvido com **React.js** e **Firebase**.

O projeto permite autenticação de usuários, criação de conversas, gerenciamento de contatos e troca de mensagens em tempo real através do **Cloud Firestore**.

## Sobre o projeto

O **Connext** foi desenvolvido como um projeto prático para explorar a construção de uma aplicação de comunicação em tempo real utilizando React e os serviços do Firebase.

A aplicação possui uma interface inspirada em aplicativos modernos de mensagens, com uma barra lateral para gerenciamento das conversas e uma área principal para visualização e envio de mensagens.

O projeto utiliza o Firebase para autenticação e persistência dos dados, permitindo que as conversas sejam atualizadas em tempo real.

## Funcionalidades

* Autenticação com Google
* Autenticação com GitHub
* Cadastro automático do usuário no Firestore
* Listagem de contatos
* Criação de novas conversas
* Lista de conversas do usuário
* Atualização das conversas em tempo real
* Envio de mensagens
* Recebimento de mensagens em tempo real
* Exibição de avatar dos usuários
* Interface inspirada no WhatsApp
* Busca para iniciar ou localizar conversas
* Seleção de uma conversa para visualizar seu conteúdo

As funcionalidades de autenticação utilizam o Firebase Authentication, enquanto usuários, conversas e mensagens são armazenados no Firestore.

## Tecnologias utilizadas

### Front-end

* React.js
* JavaScript
* HTML5
* CSS3

### Interface

* Material UI
* MUI Icons

### Backend / Serviços

* Firebase Authentication
* Firebase Cloud Firestore

### Bibliotecas adicionais

* Emoji Picker React
* Emotion
* React Testing Library

O `package.json` do projeto utiliza React 19, React DOM 19, Firebase 12, Material UI 7 e React Scripts 5.

## Estrutura do projeto

```text
Connext/
├── public/
│
├── src/
│   ├── components/
│   │   ├── ChatIntro.js
│   │   ├── ChatIntro.css
│   │   ├── ChatListItem.js
│   │   ├── ChatListItem.css
│   │   ├── ChatWindow.js
│   │   ├── ChatWindow.css
│   │   ├── Login.js
│   │   ├── Login.css
│   │   ├── MessageItem.js
│   │   ├── MessageItem.css
│   │   ├── NewChat.js
│   │   └── NewChat.css
│   │
│   ├── imgs/
│   │
│   ├── Api.js
│   ├── App.js
│   ├── App.css
│   └── index.js
│
├── package.json
├── package-lock.json
└── .gitignore
```

A aplicação está organizada em componentes independentes para login, lista de conversas, janela de chat, mensagens e criação de novas conversas.

## Como executar o projeto

### 1. Clone o repositório

```bash
git clone https://github.com/DevSampaio/Connext.git
```

Entre na pasta:

```bash
cd Connext
```

### 2. Instale as dependências

```bash
npm install
```

### 3. Configure o Firebase

Crie um projeto no Firebase e habilite:

* Authentication
* Google Authentication
* GitHub Authentication
* Cloud Firestore

Depois, configure as credenciais do Firebase no projeto.

> **Importante:** não publique suas credenciais privadas ou arquivos contendo informações sensíveis no GitHub.

### 4. Execute o projeto

```bash
npm start
```

A aplicação será executada localmente através do servidor de desenvolvimento do React.

## Scripts disponíveis

### Desenvolvimento

```bash
npm start
```

Inicia a aplicação em modo de desenvolvimento.

### Build

```bash
npm run build
```

Gera uma versão otimizada para produção.

### Testes

```bash
npm test
```

Executa os testes configurados no projeto.

Esses scripts estão definidos diretamente no `package.json`.

## Arquitetura

O funcionamento principal da aplicação pode ser resumido da seguinte forma:

```text
                    ┌──────────────────┐
                    │      React       │
                    │   Application    │
                    └────────┬─────────┘
                             │
              ┌──────────────┴──────────────┐
              │                             │
      ┌───────▼────────┐           ┌────────▼────────┐
      │    Firebase    │           │    Firestore    │
      │ Authentication │           │    Database     │
      └───────┬────────┘           └────────┬─────────┘
              │                             │
      ┌───────▼────────┐           ┌────────▼─────────┐
      │ Google / GitHub│           │ Users / Chats /  │
      │     Login      │           │     Messages     │
      └────────────────┘           └──────────────────┘
```

O componente principal controla o usuário autenticado, a lista de conversas e a conversa atualmente selecionada. As alterações no Firestore são acompanhadas através de listeners em tempo real.

## Fluxo da aplicação

```text
Usuário
   │
   ▼
Login com Google/GitHub
   │
   ▼
Firebase Authentication
   │
   ▼
Cadastro/atualização do usuário
   │
   ▼
Lista de conversas
   │
   ├── Nova conversa
   │
   └── Conversa existente
            │
            ▼
        Chat em tempo real
            │
            ▼
         Firestore
```

## Principais componentes

### `Login`

Responsável pelo processo de autenticação do usuário através das contas disponíveis.

### `NewChat`

Permite localizar usuários e iniciar uma nova conversa.

### `ChatListItem`

Representa uma conversa individual na lista lateral.

### `ChatWindow`

Responsável pela exibição da conversa selecionada e pelo envio de novas mensagens.

### `MessageItem`

Representa individualmente uma mensagem dentro da conversa.

### `ChatIntro`

Tela inicial exibida quando nenhuma conversa está selecionada.

Esses componentes estão separados dentro de `src/components`, facilitando a organização e manutenção da aplicação.

## Firebase

O Firebase é utilizado como infraestrutura da aplicação.

### Authentication

Responsável pela autenticação através de provedores externos.

### Firestore

Responsável pelo armazenamento de:

* Usuários
* Conversas
* Participantes
* Mensagens
* Informações das conversas

O projeto utiliza listeners do Firestore para acompanhar alterações nas conversas e mensagens em tempo real.

## Objetivos do projeto

Este projeto foi desenvolvido com o objetivo de praticar conceitos importantes do desenvolvimento Front-end e aplicações em tempo real, incluindo:

* Desenvolvimento de interfaces com React
* Componentização
* Hooks do React
* Autenticação de usuários
* Integração com serviços externos
* Banco de dados NoSQL
* Comunicação em tempo real
* Gerenciamento de estado
* Organização de componentes
* Construção de interfaces inspiradas em aplicações reais

## Melhorias futuras

Algumas funcionalidades que podem ser adicionadas futuramente:

* [ ] Envio de imagens
* [ ] Envio de arquivos
* [ ] Áudios e mensagens de voz
* [ ] Indicador de usuário online
* [ ] Indicador de "digitando..."
* [ ] Confirmação de leitura das mensagens
* [ ] Exclusão de mensagens
* [ ] Edição de mensagens
* [ ] Notificações
* [ ] Grupos
* [ ] Pesquisa de mensagens
* [ ] Responsividade aprimorada para dispositivos móveis
* [ ] Melhorias de segurança nas regras do Firestore

## Aprendizados

O desenvolvimento do Connext proporcionou experiência prática com a construção de uma aplicação de comunicação em tempo real, principalmente na integração entre React, Firebase Authentication e Cloud Firestore.

O projeto também demonstra como uma aplicação Front-end pode utilizar serviços gerenciados para autenticação e persistência de dados sem a necessidade de construir uma API própria para essas funcionalidades.

## Autor

Desenvolvido por **João Vitor Sampaio**.

GitHub: [DevSampaio](https://github.com/DevSampaio)

---

## Licença

Este projeto foi desenvolvido para fins educacionais e de portfólio.
