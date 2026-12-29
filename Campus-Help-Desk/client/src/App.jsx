import { useEffect, useState } from 'react';
import RequestForm from './components/RequestForm.jsx';
import RequestCard from './components/RequestCard.jsx';
import Filters from './components/Filters.jsx';
import { getRequests, createRequest, updateRequest, deleteRequest } from './api.js';

function App() {
  const [data, setData] = useState(null);
  const [query, setQuery] = useState({ search: '', category: '', status: '' });
  const [refresh, setRefresh] = useState(0);
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let ignore = false;
    // Wait briefly so that typing does not send a request for every key
    const timer = setTimeout(async () => {
      try {
        const result = await getRequests(query);
        if (!ignore) setData(result);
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
    const saved = await run(() => (editing ? updateRequest(editing._id, form) : createRequest(form)));
    if (saved) setEditing(null);
    return saved;
  };

  const handleEdit = request => {
    setEditing(request);
    window.scrollTo({ top: 0 });
  };

  const handleDelete = request => {
    if (!window.confirm(`Delete the request from ${request.studentName}?`)) return;
    if (editing?._id === request._id) setEditing(null);
    run(() => deleteRequest(request._id));
  };

  return (
    <>
      <header>
        <h1>Campus Help Desk</h1>
        <p>Report a campus problem and follow it until it is fixed.</p>
      </header>
      <main>
        <aside>
          <RequestForm
            key={editing?._id ?? 'new'}
            request={editing}
            onSave={handleSave}
            onCancel={() => setEditing(null)}
          />
        </aside>
        <section>
          {error && <p className="error" role="alert">{error}</p>}
          <Filters
            query={query}
            counts={data?.counts ?? {}}
            onChange={change => setQuery(q => ({ ...q, ...change }))}
          />
          {!data && !error && <p>Loading requests...</p>}
          {data?.requests.length === 0 && <p>No requests found.</p>}
          <ul>
            {data?.requests.map(request => (
              <RequestCard
                key={request._id}
                request={request}
                onStatus={(r, status) => run(() => updateRequest(r._id, { status }))}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </ul>
        </section>
      </main>
    </>
  );
}

export default App;
