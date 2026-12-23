
const { DatabaseSync } = require('node:sqlite');

// Cria ou abre o banco de dados
const db = new DatabaseSync('taskflow.db');

// Cria a tabela de tarefas, caso ainda não exista
db.exec(`
    CREATE TABLE IF NOT EXISTS tasks (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        deadline TEXT DEFAULT '',
        completed INTEGER DEFAULT 0
    )
`);

module.exports = db;
