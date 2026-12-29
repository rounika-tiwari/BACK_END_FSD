import { useEffect, useState } from 'react';
import TaskForm from './TaskForm.jsx';
import { getTasks, createTask, updateTask, deleteTask } from './api.js';

const byDueDate = (a, b) => new Date(a.dueDate) - new Date(b.dueDate);

function App() {
  const [tasks, setTasks] = useState([]);
  const [editing, setEditing] = useState(null);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getTasks()
      .then(setTasks)
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  // Runs an API call and shows its error, if any. Returns true on success.
  const run = async action => {
    try {
      setError('');
      await action();
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  };

  const applyUpdate = updated =>
    setTasks(current => current.map(t => (t._id === updated._id ? updated : t)).sort(byDueDate));

  const handleSave = form => run(async () => {
    if (editing) {
      applyUpdate(await updateTask(editing._id, form));
      setEditing(null);
    } else {
      const created = await createTask(form);
      setTasks(current => [...current, created].sort(byDueDate));
    }
  });

  const handleToggle = task => run(async () => {
    applyUpdate(await updateTask(task._id, { completed: !task.completed }));
  });

  const handleDelete = task => run(async () => {
    await deleteTask(task._id);
    setTasks(current => current.filter(t => t._id !== task._id));
    if (editing?._id === task._id) setEditing(null);
  });

  const query = search.trim().toLowerCase();
  const visibleTasks = tasks.filter(task => {
    const matchesText = `${task.title} ${task.subject}`.toLowerCase().includes(query);
    const matchesStatus = status === 'All' || task.completed === (status === 'Completed');
    return matchesText && matchesStatus;
  });

  return (
    <main>
      <h1>Student Task Manager</h1>
      <p>{tasks.filter(t => !t.completed).length} pending of {tasks.length} tasks</p>
      {error && <p className="error" role="alert">{error}</p>}

      <TaskForm
        key={editing?._id ?? 'new'}
        task={editing}
        onSave={handleSave}
        onCancel={() => setEditing(null)}
      />

      <div className="filters">
        <input
          placeholder="Search by title or subject"
          aria-label="Search tasks"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <select aria-label="Filter by status" value={status} onChange={e => setStatus(e.target.value)}>
          <option>All</option>
          <option>Pending</option>
          <option>Completed</option>
        </select>
      </div>

      {loading && <p>Loading tasks...</p>}
      {!loading && visibleTasks.length === 0 && <p>No tasks to show.</p>}

      <ul>
        {visibleTasks.map(task => (
          <li key={task._id} className={task.completed ? 'done' : ''}>
            <input
              type="checkbox"
              aria-label={`Mark ${task.title} as completed`}
              checked={task.completed}
              onChange={() => handleToggle(task)}
            />
            <div className="details">
              <strong>{task.title}</strong>
              <small>{task.subject} | Due {task.dueDate.slice(0, 10)} | {task.priority} priority</small>
            </div>
            <button className="secondary" onClick={() => setEditing(task)}>Edit</button>
            <button className="danger" onClick={() => handleDelete(task)}>Delete</button>
          </li>
        ))}
      </ul>
    </main>
  );
}

export default App;
