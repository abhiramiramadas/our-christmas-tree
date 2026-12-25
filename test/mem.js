export function mem() {
  const m = new Map();
  return { m, set: async (k, v) => void m.set(k, v), setJSON: async (k, v) => void m.set(k, JSON.stringify(v)),
    get: async (k) => (m.has(k) ? JSON.parse(m.get(k)) : null), delete: async (k) => void m.delete(k),
    list: async () => ({ blobs: [...m.keys()].map((key) => ({ key })) }) };
}
