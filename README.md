# TaskFlow

Aplicação web de gerenciamento de tarefas desenvolvida com React, Node.js e SQLite.

O TaskFlow permite organizar atividades, acompanhar prazos e controlar tarefas pendentes e concluídas.

## Funcionalidades

- Cadastro de tarefas.
- Definição de prazos.
- Edição de tarefas.
- Exclusão de tarefas.
- Marcação de tarefas como concluídas.
- Reabertura de tarefas.
- Separação entre tarefas pendentes e concluídas.
- Indicadores de prazo: atrasada, vence hoje e no prazo.
- Armazenamento persistente com SQLite.
- Tratamento de erros nas operações.

## Tecnologias utilizadas

**Frontend**
- React
- JavaScript
- HTML
- CSS
- Vite

**Backend**
- Node.js
- Express
- SQLite
- API REST

## Como executar o projeto

### 1. Clonar o repositório

```bash
git clone https://github.com/enzogregoriodev/TaskFlow.git
cd TaskFlow
```

### 2. Iniciar o backend

```bash
cd backend
npm install
npm run dev
```

O backend será executado na porta 3000.

### 3. Iniciar o frontend

Em outro terminal, a partir da pasta TaskFlow:

```bash
cd frontend
npm install
npm run dev
```

Acesse: http://localhost:5173/
## Banco de dados

O projeto utiliza SQLite para armazenar as tarefas, preservando os dados mesmo após reiniciar o servidor.

## Autor

Enzo Gregorio Soares Costa

Desenvolvido como projeto prático de aprendizado em desenvolvimento web.
