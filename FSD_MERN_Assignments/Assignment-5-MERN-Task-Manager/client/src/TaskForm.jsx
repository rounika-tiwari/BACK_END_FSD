import { useState } from 'react';

const emptyTask = { title: '', subject: '', dueDate: '', priority: 'Medium' };

function TaskForm({ task, onSave, onCancel }) {
  const [form, setForm] = useState(
    task
      ? { title: task.title, subject: task.subject, dueDate: task.dueDate.slice(0, 10), priority: task.priority }
      : emptyTask
  );

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    const saved = await onSave(form);
    if (saved) setForm(emptyTask);
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <label>Title
        <input name="title" value={form.title} onChange={handleChange} maxLength={100} required />
      </label>
      <label>Subject
        <input name="subject" value={form.subject} onChange={handleChange} maxLength={50} required />
      </label>
      <label>Due date
        <input type="date" name="dueDate" value={form.dueDate} onChange={handleChange} required />
      </label>
      <label>Priority
        <select name="priority" value={form.priority} onChange={handleChange}>
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>
      </label>
      <div className="actions">
        <button type="submit">{task ? 'Update task' : 'Add task'}</button>
        {task && <button type="button" className="secondary" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  );
}

export default TaskForm;
