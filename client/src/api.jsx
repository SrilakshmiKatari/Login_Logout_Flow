const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';

export async function api(path, { method = 'GET', body } = {}) {
  const res = await fetch(`${API_URL}${path}`, {
    method,
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: body ? JSON.stringify(body) : undefined
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Request failed');
  return data;
}

export const getMe = () => api('/me');
export const register = (email, password) => api('/register', { method: 'POST', body: { email, password } });
export const login = (email, password) => api('/login', { method: 'POST', body: { email, password } });
export const logout = () => api('/logout', { method: 'POST' });
