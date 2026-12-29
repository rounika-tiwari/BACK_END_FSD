import { useState } from 'react';
import { COURSES } from '../courses.js';

const emptyStudent = { rollNo: '', name: '', email: '', course: 'CSE', semester: 1 };

function StudentForm({ student, onSave, onCancel }) {
  const [form, setForm] = useState(student ?? emptyStudent);
  const [saving, setSaving] = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setSaving(true);
    const saved = await onSave(form);
    setSaving(false);
    if (saved) setForm(emptyStudent);
  };

  return (
    <form className="student-form" onSubmit={handleSubmit}>
      <h2>{student ? 'Edit student' : 'Add student'}</h2>
      <label>Roll number
        <input name="rollNo" value={form.rollNo} onChange={handleChange} maxLength={20} required />
      </label>
      <label>Name
        <input name="name" value={form.name} onChange={handleChange} maxLength={80} required />
      </label>
      <label>Email
        <input type="email" name="email" value={form.email} onChange={handleChange} maxLength={120} required />
      </label>
      <label>Course
        <select name="course" value={form.course} onChange={handleChange}>
          {COURSES.map(course => <option key={course}>{course}</option>)}
        </select>
      </label>
      <label>Semester
        <input type="number" name="semester" min="1" max="8" value={form.semester} onChange={handleChange} required />
      </label>
      <div className="actions">
        <button type="submit" disabled={saving}>{student ? 'Save changes' : 'Add student'}</button>
        {student && <button type="button" className="secondary" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  );
}

export default StudentForm;
