const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001';

async function fetchJson<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ message: res.statusText }));
    throw new Error(err.message ?? `HTTP ${res.status}`);
  }
  return res.json();
}

export const api = {
  nodes: {
    list: () => fetchJson<{ data: import('../types/index').Node[] }>('/nodes'),
    get: (id: string) => fetchJson<{ data: import('../types/index').Node }>(`/nodes/${id}`),
    search: (q: string) =>
      fetchJson<{ data: import('../types/index').Node[] }>(`/nodes/search?q=${encodeURIComponent(q)}`),
  },
};
