import { useEffect, useState } from 'react';
import StudentForm from './components/StudentForm.jsx';
import StudentTable from './components/StudentTable.jsx';
import Filters from './components/Filters.jsx';
import Pagination from './components/Pagination.jsx';
import { getStudents, createStudent, updateStudent, deleteStudent } from './api.js';

function App() {
  const [result, setResult] = useState(null);
  const [query, setQuery] = useState({ search: '', course: '', page: 1 });
  const [refresh, setRefresh] = useState(0);
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let ignore = false;
    // Wait briefly so that typing does not send a request for every key
    const timer = setTimeout(async () => {
      try {
        const data = await getStudents(query);
        if (ignore) return;
        if (data.page > data.pages) {
          // The last student on this page was deleted
          setQuery(q => ({ ...q, page: data.pages }));
        } else {
          setResult(data);
        }
      } catch (err) {
        if (!ignore) setError(err.message);
      }
    }, 200);
    return () => {
      ignore = true;
      clearTimeout(timer);
    };
  }, [query, refresh]);

  // Runs a change, then reloads the list. Returns true on success.
  const run = async action => {
    try {
      setError('');
      await action();
      setRefresh(n => n + 1);
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  };

  const handleSave = async form => {
    const saved = await run(() => (editing ? updateStudent(editing._id, form) : createStudent(form)));
    if (saved) setEditing(null);
    return saved;
  };

  const handleDelete = student => {
    if (!window.confirm(`Delete ${student.name} (${student.rollNo})?`)) return;
    if (editing?._id === student._id) setEditing(null);
    run(() => deleteStudent(student._id));
  };

  return (
    <main>
      <h1>Student Management System</h1>
      {error && <p className="error" role="alert">{error}</p>}

      <StudentForm
        key={editing?._id ?? 'new'}
        student={editing}
        onSave={handleSave}
        onCancel={() => setEditing(null)}
      />

      <Filters
        search={query.search}
        course={query.course}
        onSearch={search => setQuery({ ...query, search, page: 1 })}
        onCourse={course => setQuery({ ...query, course, page: 1 })}
      />

      {!result && !error && <p>Loading students...</p>}
      {result && (
        <>
          <p>{result.total} {result.total === 1 ? 'student' : 'students'}</p>
          {result.students.length > 0
            ? <StudentTable students={result.students} onEdit={setEditing} onDelete={handleDelete} />
            : <p>No students found.</p>}
          <Pagination
            page={result.page}
            pages={result.pages}
            onChange={page => setQuery({ ...query, page })}
          />
        </>
      )}
    </main>
  );
}

export default App;
