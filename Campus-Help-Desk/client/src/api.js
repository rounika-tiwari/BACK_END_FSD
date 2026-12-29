async function request(path = '', options = {}) {
  const res = await fetch(`/api/requests${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || 'Could not reach the server');
  return data;
}

export const getRequests = params => request(`?${new URLSearchParams(params)}`);
export const createRequest = data => request('', { method: 'POST', body: JSON.stringify(data) });
export const updateRequest = (id, data) => request(`/${id}`, { method: 'PUT', body: JSON.stringify(data) });
export const deleteRequest = id => request(`/${id}`, { method: 'DELETE' });
