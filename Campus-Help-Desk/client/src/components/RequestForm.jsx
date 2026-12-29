import { useState } from 'react';
import { CATEGORIES, PRIORITIES } from '../options.js';

const emptyRequest = { studentName: '', email: '', category: '', priority: 'Medium', problemDescription: '' };

// Status is left out: it is changed from the list, not from this form
const toForm = request =>
  Object.fromEntries(Object.keys(emptyRequest).map(key => [key, request[key]]));

function RequestForm({ request, onSave, onCancel }) {
  const [form, setForm] = useState(request ? toForm(request) : emptyRequest);
  const [saving, setSaving] = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setSaving(true);
    const saved = await onSave(form);
    setSaving(false);
    if (saved) setForm(emptyRequest);
  };

  return (
    <form className="request-form" onSubmit={handleSubmit}>
      <h2>{request ? 'Edit request' : 'Report a problem'}</h2>
      <label>Your name
        <input name="studentName" value={form.studentName} onChange={handleChange} maxLength={80} required />
      </label>
      <label>Email
        <input type="email" name="email" value={form.email} onChange={handleChange} maxLength={120} required />
      </label>
      <label>Category
        <select name="category" value={form.category} onChange={handleChange} required>
          <option value="" disabled>Select a category</option>
          {CATEGORIES.map(c => <option key={c}>{c}</option>)}
        </select>
      </label>
      <label>Priority
        <select name="priority" value={form.priority} onChange={handleChange}>
          {PRIORITIES.map(p => <option key={p}>{p}</option>)}
        </select>
      </label>
      <label>What is the problem?
        <textarea
          name="problemDescription"
          rows="4"
          placeholder="Include the location and when it started"
          value={form.problemDescription}
          onChange={handleChange}
          maxLength={1000}
          required
        />
      </label>
      <div className="actions">
        <button type="submit" disabled={saving}>{request ? 'Save changes' : 'Submit request'}</button>
        {request && <button type="button" className="plain" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  );
}

export default RequestForm;
