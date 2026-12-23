export const BASE = '/backend';

export async function call(path, method = 'GET', body) {
  const res = await fetch(BASE + path, {
    method,
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
  if (res.status === 204) return;
  const data = await res.json().catch(() => null);
  if (!res.ok || !data) throw new Error(data?.message ?? 'Backend is not responding');
  return data;
}
