async function request(path = '', options = {}) {
  const res = await fetch(`/api/students${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || 'Could not reach the server');
  return data;
}

export const getStudents = params => request(`?${new URLSearchParams(params)}`);
export const createStudent = student => request('', { method: 'POST', body: JSON.stringify(student) });
export const updateStudent = (id, student) => request(`/${id}`, { method: 'PUT', body: JSON.stringify(student) });
export const deleteStudent = id => request(`/${id}`, { method: 'DELETE' });
