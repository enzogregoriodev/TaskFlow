
import { useState, useEffect } from 'react';

function App() {
  
  const [task, setTask] = useState('');
  const [deadline, setDeadline] = useState('');
  const [tasks, setTasks] = useState([]);
  
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editDeadline, setEditDeadline] = useState('');

  useEffect(() => {
    async function loadTasks() {
        try {
            const response = await fetch('http://localhost:3000/tasks');

            if (!response.ok) {
                throw new Error('Não foi possível carregar as tarefas.');
            }

            const data = await response.json();
            setTasks(data);

        } catch (error) {
            console.error('Erro ao carregar tarefas:', error);
            alert('Não foi possível carregar as tarefas. Verifique se o servidor está funcionando.');
        }
    }

    loadTasks();
  }, []);

  async function addTask() {
    if (task.trim() === '') {
        alert('Digite o título da tarefa.');
        return;
    }

    try {
        const response = await fetch('http://localhost:3000/tasks', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                title: task,
                deadline: deadline,
                completed: false
            })
        });

        if (!response.ok) {
            throw new Error('Não foi possível criar a tarefa.');
        }

        const newTask = await response.json();

        setTasks((currentTasks) => [...currentTasks, newTask]);

        setTask('');
        setDeadline('');

    } catch (error) {
        console.error('Erro ao criar tarefa:', error);
        alert('Erro ao criar tarefa. Verifique se o servidor está funcionando.');
    }
  }

  async function toggleTask(id) {
    const task = tasks.find((item) => item.id === id);

    if (!task) {
        return;
    }

    try {
        const response = await fetch(`http://localhost:3000/tasks/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                completed: !task.completed
            })
        });

        if (!response.ok) {
            throw new Error('Não foi possível alterar o status da tarefa.');
        }

        const updatedTask = await response.json();

        setTasks((currentTasks) =>
            currentTasks.map((item) =>
                item.id === id ? updatedTask : item
            )
        );

    } catch (error) {
        console.error('Erro ao alterar tarefa:', error);
        alert('Não foi possível alterar a tarefa. Verifique se o servidor está funcionando.');
    }
  }

  function startEdit(item) {
    setEditingId(item.id);
    setEditTitle(item.title);
    setEditDeadline(item.deadline);
  }

  async function saveEdit(id) {
    if (editTitle.trim() === '') {
        alert('O título da tarefa não pode ficar vazio.');
        return;
    }

    try {
        const response = await fetch(`http://localhost:3000/tasks/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                title: editTitle,
                deadline: editDeadline
            })
        });

        if (!response.ok) {
            throw new Error('Não foi possível atualizar a tarefa.');
        }

        const updatedTask = await response.json();

        setTasks((currentTasks) =>
            currentTasks.map((item) =>
                item.id === id ? updatedTask : item
            )
        );

        cancelEdit();

    } catch (error) {
        console.error('Erro ao editar tarefa:', error);
        alert('Não foi possível salvar as alterações.');
    }
  }

  async function deleteTask(id) {
    try {
        const response = await fetch(`http://localhost:3000/tasks/${id}`, {
            method: 'DELETE'
        });

        if (!response.ok) {
            throw new Error('Não foi possível excluir a tarefa.');
        }

        setTasks((currentTasks) =>
            currentTasks.filter((item) => item.id !== id)
        );

        if (editingId === id) {
            cancelEdit();
        }

    } catch (error) {
        console.error('Erro ao excluir tarefa:', error);
        alert('Erro ao excluir tarefa. Verifique se o servidor está funcionando.');
    }
}

  function cancelEdit() {
    setEditingId(null);
    setEditTitle('');
    setEditDeadline('');
  }

  const today = new Date();

const todayString = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

function getDeadlineStatus(deadline, completed) {
  if (completed || !deadline) {
    return '';
  }

  if (deadline < todayString) {
    return 'Atrasada';
  }

  if (deadline === todayString) {
    return 'Vence hoje';
  }

  return 'No prazo';
}

  const pendingTasks = tasks.filter((item) => !item.completed);
  const completedTasks = tasks.filter((item) => item.completed);

  return (
    <div className="container">
      <h1>TaskFlow</h1>

      <p>
        Organize suas tarefas e aumente sua produtividade.
      </p>

      <div className="input-area">
        <input
          type="text"
          placeholder="Digite uma nova tarefa..."
          value={task}
          onChange={(event) => setTask(event.target.value)}
        />

        <input
          type="date"
          value={deadline}
          onChange={(event) => setDeadline(event.target.value)}
        />

        <button onClick={addTask}>
          Adicionar tarefa
        </button>
      </div>

      <h2>A concluir ({pendingTasks.length})</h2>

      <ul>

        {pendingTasks.length === 0 && (
          <p className="empty-message">
            Nenhuma tarefa pendente. Tudo em dia!
          </p>
        )}

        {pendingTasks.map((item) => (
          <li key={item.id}>
            {editingId === item.id ? (
              <>
                <input
                  type="text"
                  value={editTitle}
                  onChange={(event) => setEditTitle(event.target.value)}
                />

                <input
                  type="date"
                  value={editDeadline}
                  onChange={(event) => setEditDeadline(event.target.value)}
                />

                <button onClick={() => saveEdit(item.id)}>
                  Salvar
                </button>

                <button onClick={cancelEdit}>
                  Cancelar
                </button>
              </>
            ) : (
              <>
                {item.title}
                {item.deadline && ` - Prazo: ${item.deadline}`}
                {getDeadlineStatus(item.deadline, item.completed) && (
  <span
    className={`deadline-status ${
      getDeadlineStatus(item.deadline, item.completed) === 'Atrasada'
        ? 'overdue'
        : getDeadlineStatus(item.deadline, item.completed) === 'Vence hoje'
        ? 'today'
        : 'ontime'
    }`}
  >
    {getDeadlineStatus(item.deadline, item.completed)}
  </span>
)}

                <button className="btn-complete" onClick={() => toggleTask(item.id)}>
                  Concluir
                </button>

                <button onClick={() => startEdit(item)}>
                  Editar
                </button>

                <button onClick={() => deleteTask(item.id)}>
                  Excluir
                </button>
              </>
            )}
          </li>
        ))}
      </ul>

      <h2>Concluídas ({completedTasks.length})</h2>

      <ul>

        {completedTasks.length === 0 && (
          <p className="empty-message">
            Nenhuma tarefa concluída ainda.
          </p>
        )}
        {completedTasks.map((item) => (
          <li key={item.id}>
            {editingId === item.id ? (
              <>
                <input
                  type="text"
                  value={editTitle}
                  onChange={(event) => setEditTitle(event.target.value)}
                />

                <input
                  type="date"
                  value={editDeadline}
                  onChange={(event) => setEditDeadline(event.target.value)}
                />

                <button onClick={() => saveEdit(item.id)}>
                  Salvar
                </button>

                <button onClick={cancelEdit}>
                  Cancelar
                </button>
              </>
            ) : (
              <>
                {item.title}
                {item.deadline && ` - Prazo: ${item.deadline}`}

                <button className="btn-complete" onClick={() => toggleTask(item.id)}>
                  Reabrir
                </button>

                <button className="btn-edit" onClick={() => startEdit(item)}>
                  Editar
                </button>

                <button className="btn-delete" onClick={() => deleteTask(item.id)}>
                  Excluir
                </button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );

}
export default App;
