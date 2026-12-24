// IndexedDB seperlunya untuk rekaman.ts: satu toko, isinya di Map.

export const idbTiruan = () => {
  const isi = new Map<string, unknown>();
  const keadaan = { gagal: false };
  const minta = <T>(result: T) => {
    const r = { result, onsuccess: null as (() => void) | null };
    queueMicrotask(() => r.onsuccess?.());
    return r;
  };
  const toko = {
    put: (x: unknown, k: string) => minta(void isi.set(k, x)),
    get: (k: string) => minta(isi.get(k)),
    delete: (k: string) => minta(void isi.delete(k)),
    getAllKeys: () => minta([...isi.keys()]),
  };
  const db = {
    createObjectStore: () => {},
    close: () => {},
    transaction: () => {
      const t = {
        objectStore: () => toko,
        oncomplete: null as (() => void) | null,
      };
      setTimeout(() => t.oncomplete?.(), 0);
      return t;
    },
  };
  const indexedDB = {
    open: () => {
      if (keadaan.gagal) throw new DOMException("", "SecurityError");
      return minta(db);
    },
  };
  return { isi, keadaan, indexedDB };
};
