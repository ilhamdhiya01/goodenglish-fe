import { useQuery, useQueryClient } from "@tanstack/react-query";

import type {
  BarisNgobrol,
  Catatan,
  CatatanNgobrol,
  Ucapan,
} from "@/lib/ngobrol/ngobrol.types";
import { toast } from "@/lib/toast";
import type { ApiResponse } from "@/lib/types/api.types";
import type { LevelId } from "@/lib/types/session.types";
import {
  akhiriNgobrol,
  catatanNgobrol,
  hapusKoreksiNgobrol,
} from "@/services/ngobrol.service";
import { useMistakeStore } from "@/stores/useMistakeStore";

import { ngobrolKeys } from "./useJatahNgobrol";
import { keKesalahan } from "./useRiwayatNgobrol";

const catatanDari = (n: NonNullable<CatatanNgobrol["notes"]>): Catatan => ({
  ringkas: n.summary,
  koreksi: n.corrections.map((k) => ({
    id: String(k.id),
    salah: k.original,
    benar: k.corrected,
    alasan: k.explanation,
    fatal: k.importance === "meaning",
    kali: k.times,
  })),
  natural: n.natural && {
    dari: n.natural.original,
    jadi: n.natural.natural,
    alasan: n.natural.explanation,
  },
});
const ucapanDari = (isi: BarisNgobrol[]): Ucapan[] =>
  isi.map((b, i) => ({
    id: String(i),
    dari: b.role === "ai" ? "ai" : "aku",
    teks: b.text,
  }));

/** Catatan satu obrolan. `isi`: teksnya, kalau obrolannya baru saja selesai. */
export const useCatatanNgobrol = (
  o: { id: string; level: LevelId; isi?: BarisNgobrol[] } | null,
) => {
  const qc = useQueryClient();
  const queryKey = ngobrolKeys.catatan(o?.id);
  const { data, error, isFetching, refetch } = useQuery({
    queryKey,
    queryFn: async () => {
      // Tidak berpengaruh kalau server sudah punya teksnya.
      if (o!.isi) await akhiriNgobrol(o!.id, o!.isi);
      const r = await catatanNgobrol(o!.id);
      void qc.invalidateQueries({ queryKey: ngobrolKeys.riwayat });
      return r;
    },
    enabled: o !== null,
    staleTime: Infinity,
    retry: false,
  });
  const c = data?.data;

  const hapus = async (id: string, ya: boolean) => {
    const k = c?.notes?.corrections.find((x) => String(x.id) === id);
    if (!c || !k || !o) return;
    const isiKan = (removed: number[]) =>
      qc.setQueryData<ApiResponse<CatatanNgobrol>>(
        queryKey,
        (r) => r && { ...r, data: { ...r.data, removed } },
      );
    const baru = ya
      ? [...c.removed, k.id]
      : c.removed.filter((x) => x !== k.id);
    isiKan(baru);
    try {
      await hapusKoreksiNgobrol(o.id, baru);
    } catch {
      isiKan(c.removed);
      return void toast.error("Belum tersimpan. Coba lagi, ya.");
    }
    const buku = useMistakeStore.getState();
    if (ya) buku.takeBack({ wrong: k.original, correct: k.corrected });
    else buku.add(keKesalahan(k, o.id, o.level));
    void qc.invalidateQueries({ queryKey: ngobrolKeys.riwayat });
  };

  const status: "menyusun" | "jadi" | "singkat" | "gagal" = isFetching
    ? "menyusun"
    : c?.notes
      ? "jadi"
      : error?.message === "ngobrol_no_notes"
        ? "singkat"
        : "gagal";
  return {
    status,
    catatan: c?.notes ? catatanDari(c.notes) : undefined,
    transkrip: ucapanDari(c?.transcript ?? o?.isi ?? []),
    dihapus: c?.removed.map(String) ?? [],
    hapus,
    coba: () => void refetch(),
  };
};
