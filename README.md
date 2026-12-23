# TaskFlow

Aplicação web de gerenciamento de tarefas desenvolvida para praticar conceitos de desenvolvimento Frontend e Backend, integração com API REST e persistência de dados.

O TaskFlow permite cadastrar, organizar e acompanhar tarefas, com controle de prazos e gerenciamento de atividades pendentes e concluídas.

## Funcionalidades

- Cadastro de tarefas com título e prazo.
- Edição de tarefas existentes.
- Exclusão de tarefas.
- Marcação de tarefas como concluídas.
- Reabertura de tarefas concluídas.
- Separação entre tarefas pendentes e concluídas.
- Indicadores de prazo: atrasada, vence hoje e no prazo.
- Persistência dos dados com SQLite.
- Validação de dados e tratamento de erros.

## Tecnologias utilizadas

**Frontend**
- React
- JavaScript
- HTML5
- CSS3
- Vite

**Backend**
- Node.js
- Express
- SQLite
- API REST

**Ferramentas**
- Git
- GitHub
- Visual Studio Code

## Estrutura do projeto

```text
TaskFlow/
├── backend/
│   ├── database.js
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   └── index.css
│   └── package.json
│
├── .gitignore
└── README.md
```

## API REST

O backend disponibiliza as seguintes rotas:

| Método | Endpoint | Descrição |
|---|---|---|
| GET | `/tasks` | Listar tarefas |
| POST | `/tasks` | Criar tarefa |
| PUT | `/tasks/:id` | Atualizar tarefa |
| DELETE | `/tasks/:id` | Excluir tarefa |

## Como executar o projeto

### Pré-requisitos

- Node.js
- npm
- Git

### 1. Clonar o repositório

```bash
git clone https://github.com/enzogregoriodev/TaskFlow.git
cd TaskFlow
```

### 2. Configurar e iniciar o backend

```bash
cd backend
npm install
npm run dev
```

O backend será executado em:

`http://localhost:3000`

### 3. Configurar e iniciar o frontend

Abra outro terminal na pasta raiz do projeto e execute:

```bash
cd frontend
npm install
npm run dev
```

Acesse a aplicação em:

`http://localhost:5173`

## Banco de dados

O projeto utiliza SQLite para armazenar as tarefas localmente, preservando os dados mesmo após atualizar a página ou reiniciar o servidor.

O banco de dados é criado automaticamente quando o backend é iniciado.

## Autor

**Enzo Gregorio Soares Costa**

Projeto desenvolvido como parte dos estudos práticos em desenvolvimento web, com foco em React, Node.js, integração entre frontend e backend e persistência de dados.

## Capturas de tela

![TaskFlow - Dashboard](screenshots/taskflow-dashboard.png)