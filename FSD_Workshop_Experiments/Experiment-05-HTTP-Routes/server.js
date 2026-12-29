// GET, POST, PUT and DELETE routes with only the Node.js http module
// Run: node server.js
const http = require('http');

const PORT = process.env.PORT || 3000;

let students = [
  { id: 1, name: 'Aarav', course: 'CSE' },
  { id: 2, name: 'Diya', course: 'IT' }
];
let nextId = 3;

function send(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(data));
}

// Collects the request body and checks that it holds a name and a course
async function readStudent(req) {
  let body = '';
  for await (const chunk of req) body += chunk;
  try {
    const { name, course } = JSON.parse(body);
    return name && course ? { name, course } : null;
  } catch {
    return null;
  }
}

const server = http.createServer(async (req, res) => {
  const { pathname } = new URL(req.url, 'http://localhost');
  const match = pathname.match(/^\/students(?:\/(\d+))?$/);
  if (!match) return send(res, 404, { message: 'Route not found' });

  const id = match[1] === undefined ? null : Number(match[1]);
  const hasId = id !== null;
  const student = students.find(s => s.id === id);
  if (hasId && !student) return send(res, 404, { message: 'Student not found' });

  if (req.method === 'GET') {
    return send(res, 200, hasId ? student : students);
  }

  if (req.method === 'POST' && !hasId) {
    const data = await readStudent(req);
    if (!data) return send(res, 400, { message: 'name and course are required' });
    const created = { id: nextId++, ...data };
    students.push(created);
    return send(res, 201, created);
  }

  if (req.method === 'PUT' && hasId) {
    const data = await readStudent(req);
    if (!data) return send(res, 400, { message: 'name and course are required' });
    Object.assign(student, data);
    return send(res, 200, student);
  }

  if (req.method === 'DELETE' && hasId) {
    students = students.filter(s => s.id !== id);
    return send(res, 200, { message: 'Student deleted' });
  }

  send(res, 405, { message: `${req.method} is not allowed on ${pathname}` });
});

server.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
