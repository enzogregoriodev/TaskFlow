const express = require('express');
const cors = require('cors');
const db = require('./database');

const app = express();
app.use(cors());
const PORT = 3000;

// Permite que o servidor receba dados em JSON
app.use(express.json());

// Rota inicial
app.get('/tasks', (req, res) => {
    const tasks = db.prepare(`
        SELECT
            id,
            title,
            deadline,
            completed
        FROM tasks
    `).all();

    res.json(tasks.map(task => ({
        ...task,
        completed: Boolean(task.completed)
    })));
});

// Cadastrar uma nova tarefa
app.post('/tasks', (req, res) => {
    const { title, deadline } = req.body;

    if (!title || !title.trim()) {
        return res.status(400).json({
            message: 'O título da tarefa é obrigatório.'
        });
    }

    const result = db.prepare(`
        INSERT INTO tasks (title, deadline, completed)
        VALUES (?, ?, ?)
    `).run(title.trim(), deadline || '', 0);

    const newTask = db.prepare(`
        SELECT * FROM tasks WHERE id = ?
    `).get(result.lastInsertRowid);

    res.status(201).json({
        ...newTask,
        completed: Boolean(newTask.completed)
    });
});

// Editar uma tarefa
app.put('/tasks/:id', (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
        message: 'ID da tarefa inválido.'
    });
    }

    const task = db.prepare(
        'SELECT * FROM tasks WHERE id = ?'
    ).get(id);

    if (!task) {
        return res.status(404).json({
            message: 'Tarefa não encontrada.'
        });
    }

    const { title, completed, deadline } = req.body;

    if (
    deadline !== undefined &&
    deadline !== '' &&
    (typeof deadline !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(deadline))
    ) {
    return res.status(400).json({
        message: 'O prazo deve estar no formato AAAA-MM-DD.'
    });
    }

    if (title !== undefined) {
        if (typeof title !== 'string' || !title.trim()) {
            return res.status(400).json({
                message: 'O título deve ser válido.'
            });
        }

        task.title = title.trim();
    }

    if (deadline && !/^\d{4}-\d{2}-\d{2}$/.test(deadline)) {
    return res.status(400).json({
        message: 'O prazo deve estar no formato AAAA-MM-DD.'
    });
    }

    if (completed !== undefined) {
        if (typeof completed !== 'boolean') {
            return res.status(400).json({
                message: 'O status deve ser verdadeiro ou falso.'
            });
        }

        task.completed = completed ? 1 : 0;
    }

    if (deadline !== undefined) {
        task.deadline = deadline;
    }

    db.prepare(`
        UPDATE tasks
        SET title = ?, deadline = ?, completed = ?
        WHERE id = ?
    `).run(
        task.title,
        task.deadline || '',
        task.completed,
        id
    );

    const updatedTask = db.prepare(
        'SELECT * FROM tasks WHERE id = ?'
    ).get(id);

    res.json({
        ...updatedTask,
        completed: Boolean(updatedTask.completed)
    });
});

// Excluir uma tarefa
app.delete('/tasks/:id', (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
        message: 'ID da tarefa inválido.'
    });
    }

    const result = db.prepare(
        'DELETE FROM tasks WHERE id = ?'
    ).run(id);

    if (result.changes === 0) {
        return res.status(404).json({
            message: 'Tarefa não encontrada.'
        });
    }

    res.json({
        message: 'Tarefa excluída com sucesso!'
    });
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});