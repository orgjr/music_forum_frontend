# Music Forum Frontend

Frontend do Music Forum, uma aplicação web para discussão de música. Desenvolvido em React e integrado a uma API REST construída com Django REST Framework.

## Tecnologias

### Frontend

- React 19
- Vite
- React Router DOM
- Tailwind CSS
- ESLint

### Backend

- Django REST Framework
- Autenticação JWT com cookies HTTP-only
- API REST

## Estrutura do Projeto

```text
music_forum_frontend/
├── src/
│   ├── components/
│   │   ├── layout/
│   │   ├── groups/
│   │   ├── topics/
│   │   └── ui/
│   ├── pages/
│   ├── services/
│   ├── hooks/
│   ├── routes/
│   ├── helpers/
│   ├── assets/
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── public/
├── index.html
├── vite.config.js
├── eslint.config.js
├── package.json
└── README.md
```

## Instalação

### Pré-requisitos

- Node.js 18+
- npm
- Backend em execução

Instale as dependências:

```bash
npm install
```

Inicie o ambiente de desenvolvimento:

```bash
npm run dev
```

A aplicação ficará disponível em:

```text
http://localhost:5173
```

## Scripts

```bash
npm run dev      # Ambiente de desenvolvimento
npm run build    # Build de produção
npm run preview  # Visualizar build
npm run lint     # Executar ESLint
```

## Integração com o Backend

O frontend consome uma API Django REST Framework através do proxy configurado no Vite.

### Autenticação

- Login
- Logout
- Verificação de sessão
- Renovação automática de token
- Cadastro de usuários

### Recursos

- Listagem de grupos
- Listagem de tópicos
- Busca de conteúdo
- Criação de tópicos
- Cadastro e autenticação de usuários

## Organização do Código

### components

Componentes reutilizáveis da interface.

### pages

Páginas da aplicação.

### services

Camada responsável pela comunicação com a API.

### hooks

Hooks customizados para encapsular lógica de negócio e estado.

### routes

Configuração das rotas da aplicação.

## Observações

- A interface está em português (pt-BR).
- A autenticação utiliza JWT armazenado em cookies HTTP-only.
- O projeto depende da [API](https://github.com/orgjr/music_forum_api) backend para funcionar corretamente.
