// Rekaman jawaban Speaking di perangkat ini (IndexedDB), sampai dinilai. Tidak
// pernah masuk dokumen progres. Kalau penyimpanan perangkat ditolak, misalnya
// di mode samaran, rekamannya tetap ada di memori sampai halaman ditutup.

const DB = "simulasi-rekaman";
const TOKO = "rekaman";

/** Bukan Blob: Safari lama gagal menyimpan Blob di IndexedDB. */
interface Simpanan {
  isi: ArrayBuffer;
  type: string;
}

const memori = new Map<string, Blob>();

const awalan = (owner: string, id: string) => `${owner}|${id}|`;

const buka = () =>
  new Promise<IDBDatabase>((ok, gagal) => {
    const r = indexedDB.open(DB, 1);
    r.onupgradeneeded = () => r.result.createObjectStore(TOKO);
    r.onsuccess = () => ok(r.result);
    r.onerror = () => gagal(r.error);
    r.onblocked = () => gagal(new Error("blocked"));
  });

/** Satu transaksi; selesai setelah isinya benar-benar tersimpan. */
const pakai = async <T>(
  mode: IDBTransactionMode,
  f: (toko: IDBObjectStore) => IDBRequest<T>,
): Promise<T> => {
  const db = await buka();
  try {
    return await new Promise<T>((ok, gagal) => {
      const t = db.transaction(TOKO, mode);
      const r = f(t.objectStore(TOKO));
      t.oncomplete = () => ok(r.result);
      t.onerror = t.onabort = () => gagal(t.error);
    });
  } finally {
    db.close();
  }
};

const semuaKunci = async () =>
  (await pakai("readonly", (t) => t.getAllKeys())).map(String);

/** False kalau hanya tersimpan di memori: hilang saat halaman ditutup. */
export const simpanRekaman = async (
  owner: string,
  id: string,
  no: number,
  blob: Blob,
): Promise<boolean> => {
  const kunci = awalan(owner, id) + no;
  memori.set(kunci, blob);
  try {
    const isi: Simpanan = { isi: await blob.arrayBuffer(), type: blob.type };
    await pakai("readwrite", (t) => t.put(isi, kunci));
    return true;
  } catch {
    return false;
  }
};

/** Nomor pertanyaan → rekamannya, yang masih ada di perangkat ini. */
export const bacaRekaman = async (
  owner: string,
  id: string,
): Promise<Map<number, Blob>> => {
  const awal = awalan(owner, id);
  const hasil = new Map<number, Blob>();
  try {
    for (const k of await semuaKunci()) {
      if (!k.startsWith(awal)) continue;
      const x = await pakai<Simpanan>("readonly", (t) => t.get(k));
      hasil.set(
        Number(k.slice(awal.length)),
        new Blob([x.isi], { type: x.type }),
      );
    }
  } catch {
    // Tinggal yang ada di memori.
  }
  for (const [k, blob] of memori)
    if (k.startsWith(awal)) hasil.set(Number(k.slice(awal.length)), blob);
  return hasil;
};

const hapus = async (buang: (kunci: string) => boolean) => {
  for (const k of [...memori.keys()]) if (buang(k)) memori.delete(k);
  try {
    for (const k of await semuaKunci())
      if (buang(k)) await pakai("readwrite", (t) => t.delete(k));
  } catch {
    // Dicoba lagi di bersihkanRekaman berikutnya.
  }
};

/** Setelah dinilai. */
export const hapusRekaman = (owner: string, id: string) =>
  hapus((k) => k.startsWith(awalan(owner, id)));

/** Menghapus rekaman milik token ini dari ujian yang sudah tidak dipakai. */
export const bersihkanRekaman = (owner: string, dipakai: string[]) =>
  hapus(
    (k) =>
      k.startsWith(`${owner}|`) &&
      !dipakai.some((id) => k.startsWith(awalan(owner, id))),
  );
