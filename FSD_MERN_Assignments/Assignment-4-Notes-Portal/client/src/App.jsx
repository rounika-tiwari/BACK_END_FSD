import { useState } from 'react';

const API_URL = 'http://localhost:5000';

const documents = [
  'FSD-Node.pdf',
  'React-Notes.pdf',
  'JavaScript-Notes.pdf'
];

function App() {
  const [search, setSearch] = useState('');

  const filteredDocuments = documents.filter(file =>
    file.toLowerCase().includes(search.trim().toLowerCase())
  );

  return (
    <div className="portal">
      <h2>FSD Notes Portal</h2>
      <input
        type="text"
        placeholder="Search notes"
        aria-label="Search notes"
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      {filteredDocuments.map(file => (
        <p key={file} className="note">
          <span>{file}</span>
          <a className="download" href={`${API_URL}/files/${encodeURIComponent(file)}`}>
            Download
          </a>
        </p>
      ))}

      {filteredDocuments.length === 0 && <p>No notes found.</p>}
    </div>
  );
}

export default App;
