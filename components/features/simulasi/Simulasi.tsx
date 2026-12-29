"use client";

import React, { useCallback, useEffect, useRef } from "react";
import { createPortal } from "react-dom";

import { STORAGE_KEYS } from "@/const/storage-keys.constant";
import {
  flushProgress,
  refreshProgress,
} from "@/lib/helpers/progress-sync.helper";
import { subscribeSnapshot } from "@/lib/helpers/storage.helper";
import { soalBahasIbt } from "@/lib/simulasi/bahas-ibt";
import { soalBahasIelts } from "@/lib/simulasi/bahas-ielts";
import { soalBahas } from "@/lib/simulasi/bahas-itp";
import { soalBahasToeic } from "@/lib/simulasi/bahas-toeic";
import {
  type SetTerdaftar,
  type SetTes,
  tesSet,
} from "@/lib/simulasi/daftar-set";
import type { SemuaTugasAi, Tes, TugasAi } from "@/lib/simulasi/data";
import {
  hasilDari,
  type HasilSimulasi,
  hasilTerakhir,
  tujuanAktif,
  ulangan,
} from "@/lib/simulasi/hasil";
import { kesalahanStructure } from "@/lib/simulasi/salah-itp";
import { kesalahanPart5 } from "@/lib/simulasi/salah-toeic";
import { BAND_AI_IBT_TERUJI } from "@/lib/simulasi/skor-ibt";
import { BAND_AI_TERUJI } from "@/lib/simulasi/skor-ielts";
import { NAMA_BAGIAN } from "@/lib/simulasi/tampilan-itp";
import { INFO_TES, SEMUA_TES } from "@/lib/simulasi/tes";
import {
  keadaan,
  type Mode,
  sudahDimulai,
  sudahSelesai,
  type Ujian,
} from "@/lib/simulasi/ujian";
import type { LevelId } from "@/lib/types/session.types";
import { useHasilSimulasiStore } from "@/stores/useHasilSimulasiStore";
import { type Jejak, useJejakStore } from "@/stores/useJejakStore";
import { useLevelStore } from "@/stores/useLevelStore";
import { useMistakeStore } from "@/stores/useMistakeStore";
import type { Penilai } from "@/stores/usePenilaianStore";
import { useSimulasiStore } from "@/stores/useSimulasiStore";

import { Layar, MuatSoal } from "./Bagian";
import Beranda from "./Beranda";
import CatatanAi from "./CatatanAi";
import Hasil from "./Hasil";
import HasilIbt from "./HasilIbt";
import HasilIelts from "./HasilIelts";
import { useIsiSet, useLatarMati, useUjianTersimpan } from "./hooks";
import Pembahasan from "./Pembahasan";
import PilihSet from "./PilihSet";
import { tanya } from "./tanya";
import Tujuan from "./Tujuan";
import UjianIbt from "./UjianIbt";
import UjianIelts from "./UjianIelts";
import UjianItp from "./UjianItp";
import UjianToeic from "./UjianToeic";
import { BERANDA, layarTes, useLayar } from "./useLayar";
import { type TugasDinilai, usePenilaian } from "./usePenilaian";

/** Perubahan yang belum terkirim, lalu yang dari perangkat lain. Internet yang
 * lambat atau putus tidak menahan hasilnya. */
const ambilTerbaru = () =>
  Promise.race([
    flushProgress().then(refreshProgress),
    new Promise((lanjut) => setTimeout(lanjut, 3000)),
  ]);

/** Memulai ujian baru membuang yang belum selesai, jadi ditanya dulu. */
const bolehGanti = (lama: Ujian, set: string): Promise<boolean> => {
  const k = keadaan(lama, Date.now());
  const yang =
    k.status === "berjalan"
      ? `${NAMA_BAGIAN[k.bagian].pendek} di ${set} masih berjalan.`
      : `Ujian ${set} belum selesai.`;
  return tanya({
    title: "Mulai ujian baru?",
    message: `${yang} Kalau mulai yang baru, jawaban di ujian itu terhapus dan tidak dihitung.`,
    confirmLabel: "Mulai yang baru",
    cancelLabel: "Batal",
    tone: "danger",
  });
};

const cariSet = (daftar: SimulasiProps["daftar"], id: string | undefined) =>
  SEMUA_TES.flatMap((t) => daftar[t]).find((s) => s.id === id);

/** Jawaban salah yang bisa diulang di Buku kesalahanku; IELTS dan iBT belum
 * punya. */
const kesalahanDari = (set: SetTes, h: HasilSimulasi, level: LevelId) =>
  "structure" in set
    ? kesalahanStructure(set, h, level)
    : "part1" in set
      ? kesalahanPart5(set, h, level)
      : [];

const soalDibahas = (set: SetTes, h: HasilSimulasi) =>
  "structure" in set
    ? soalBahas(set, h)
    : "part1" in set
      ? soalBahasToeic(set, h)
      : "readingAcademic" in set
        ? soalBahasIelts(set, h)
        : soalBahasIbt(set, h);

interface SimulasiProps {
  /** Set yang bisa dikerjakan per tes, urut Set 1, 2, 3. Tes yang kosong tidak
   * tampil. */
  daftar: Record<Tes, SetTerdaftar<SetTes>[]>;
  /** Pemilik ujian yang berjalan. */
  owner: string;
  /** Tempat simpan hasil dan tujuan. */
  simpan?: string;
  /** Writing dan Speaking dinilai AI; tidak di paket Basic. */
  ai?: boolean;
  /** Hanya diganti di pintu coba dan test. */
  penilai?: Penilai;
  /** Kosong: tetapan tiap tesnya (BAND_AI_TERUJI, BAND_AI_IBT_TERUJI). */
  teruji?: boolean;
}

// Menu Simulasi: halaman depan, tujuan, set, ujian, hasil, dan pembahasan.
const Simulasi = ({
  daftar,
  owner,
  simpan = STORAGE_KEYS.simulasi,
  ai = true,
  penilai,
  teruji: paksaTeruji,
}: SimulasiProps) => {
  const ujian = useUjianTersimpan();
  const { hasil, tujuan, nilaiAi, kunci } = useHasilSimulasiStore();
  const { layar, buka, kembali, keluar, pulihkan, tutupUjian } = useLayar();
  /** Set contoh hanya di perangkat. */
  const sinkron = simpan === STORAGE_KEYS.simulasi;

  /** Mencatat ujian yang sudah selesai. Aman dipanggil berkali-kali. */
  const simpanSelesai = useCallback(async (): Promise<string | null> => {
    const u = useSimulasiStore.getState().ujian;
    const s = cariSet(daftar, u?.set);
    if (!u || !s || !sudahSelesai(u)) return null;
    // Bisa ada jawaban dari perangkat lain, atau sudah dicatat di sana.
    if (sinkron) await ambilTerbaru();
    const { set: isiSet } = await s.muat();
    const terbaru = useSimulasiStore.getState().ujian;
    const h = hasilDari(
      isiSet,
      terbaru && terbaru.dibuat === u.dibuat ? terbaru : u,
    )!;
    const { hasil, catat } = useHasilSimulasiStore.getState();
    // Set contoh tidak ikut masuk ke Buku kesalahanku.
    if (sinkron && !hasil.some((x) => x.id === h.id))
      useMistakeStore
        .getState()
        .addMany(
          kesalahanDari(isiSet, h, useLevelStore.getState().level as LevelId),
        );
    catat(h);
    // Dihapus hanya kalau belum diganti ujian lain.
    const kini = useSimulasiStore.getState().ujian;
    if (kini && hasilDari(isiSet, kini)?.id === h.id)
      useSimulasiStore.getState().hapus();
    return h.id;
  }, [daftar, sinkron]);

  const onSelesai = useCallback(() => {
    simpanSelesai().then(
      (id) => {
        if (id) buka({ nama: "hasil", id, dari: "beranda" });
      },
      // Soalnya gagal dimuat: ujiannya tetap tersimpan dan dicatat saat menu
      // ini dibuka lagi.
      () => kembali(BERANDA),
    );
  }, [simpanSelesai, buka, kembali]);

  /** Waktunya habis selama halaman depan terbuka: penutupannya disimpan. */
  const onHabis = useCallback(() => {
    useSimulasiStore.getState().detak();
    onSelesai();
  }, [onSelesai]);

  useEffect(() => {
    useSimulasiStore.getState().hydrate(owner, sinkron);
    useHasilSimulasiStore.getState().hydrate(simpan);
    pulihkan();
    // Waktunya habis selama aplikasi ditutup.
    onSelesai();
  }, [owner, simpan, sinkron, pulihkan, onSelesai]);
  useEffect(
    () => subscribeSnapshot(() => useSimulasiStore.getState().samakan()),
    [],
  );
  const hilang = layar.nama === "ujian" && !ujian;
  useEffect(() => {
    if (!hilang) return;
    // Ditunggu sebentar: ujian yang selesai di sini langsung membuka hasilnya.
    const id = setTimeout(tutupUjian);
    return () => clearTimeout(id);
  }, [hilang, tutupUjian]);

  const kotak = useRef<HTMLDivElement>(null);
  const pertama = useRef(true);
  useEffect(() => {
    if (pertama.current) {
      pertama.current = false;
      return;
    }
    window.scrollTo(0, 0);
    // Layar ujian mengurus fokusnya sendiri. Kolom skor di layar tujuan sudah
    // terfokus sejak dipasang.
    if (layar.nama === "ujian") return;
    if (document.activeElement instanceof HTMLInputElement) return;
    kotak.current?.focus({ preventScroll: true });
  }, [layar]);

  const idHasil =
    layar.nama === "hasil" || layar.nama === "bahas" || layar.nama === "nilai"
      ? layar.id
      : null;
  const h = hasil.find((x) => x.id === idHasil);
  const idSet = layar.nama === "ujian" ? ujian?.set : h?.set;
  const isi = useIsiSet(cariSet(daftar, idSet));

  const isiSet = isi.isi?.set;
  const penilaian = usePenilaian(
    owner,
    // Hanya IELTS dan iBT yang dinilai AI.
    isiSet && !("structure" in isiSet || "part1" in isiSet) ? isiSet : null,
    h ?? null,
    penilai,
    ai,
  );

  useLatarMati(kotak, layar.nama === "ujian" && !!isi.isi);

  /** Tes dari layar yang terbuka; tidak dipakai di halaman depan. */
  const tes: Tes =
    layar.nama === "tujuan" || layar.nama === "set"
      ? layar.tes
      : (h?.tes ?? tesSet(idSet) ?? "itp");
  const teruji =
    paksaTeruji ?? (tes === "ibt" ? BAND_AI_IBT_TERUJI : BAND_AI_TERUJI);
  const namaTes = INFO_TES[tes].nama;
  const tujuanTes = (t: Tes) => tujuanAktif(tujuan[t], INFO_TES[t].tujuan);
  const aktif = tujuanTes(tes);
  // Hasil atau tujuan yang dibuka bisa tidak ada lagi.
  const nama =
    (idHasil && !h) || (layar.nama === "set" && !aktif)
      ? "beranda"
      : layar.nama;
  useEffect(() => {
    const jejak: Jejak[] = [];
    if (nama !== "beranda")
      jejak.push({ label: "Simulasi tes", onClick: keluar });
    if (nama === "hasil" || nama === "bahas" || nama === "nilai")
      jejak.push(
        {
          label: namaTes,
          onClick: () => kembali(layarTes(tes)),
        },
        {
          label: { hasil: "Hasil", bahas: "Pembahasan", nilai: "Catatan AI" }[
            nama
          ],
        },
      );
    else if (nama !== "beranda") jejak.push({ label: namaTes });
    useJejakStore.getState().setJejak(jejak);
    return () => useJejakStore.getState().setJejak([]);
  }, [nama, tes, namaTes, keluar, kembali]);

  if (kunci !== simpan) return null;

  const set = daftar[tes].map((s) => s.id);

  const mulai = async (id: string, mode: Mode) => {
    // Ujian lama bisa sudah habis waktunya: hasilnya dicatat dulu.
    useSimulasiStore.getState().hydrate(owner, sinkron);
    await simpanSelesai().catch(() => null);
    const lama = useSimulasiStore.getState().ujian;
    if (lama && sudahDimulai(lama)) {
      const t = tesSet(lama.set)!;
      const no = daftar[t].findIndex((s) => s.id === lama.set) + 1;
      // Tesnya disebut hanya kalau berbeda dengan yang mau dimulai.
      const yang = `${t === tes ? "" : `${INFO_TES[t].nama} `}Set ${no}`;
      if (!(await bolehGanti(lama, yang))) return;
    }
    useSimulasiStore.getState().buat(id, mode, aktif?.versi);
    buka({ nama: "ujian" });
  };

  const naik = (dari: "beranda" | "set") =>
    kembali(dari === "set" ? { nama: "set", tes } : BERANDA);

  const isiLayar = () => {
    if (layar.nama === "tujuan")
      return (
        <Tujuan
          tes={tes}
          awal={tujuan[tes]}
          ke={layar.dari === "set" ? "Pilih set" : "Simulasi tes"}
          onKembali={() => naik(layar.dari)}
          onPakai={(id, angka, versi) => {
            useHasilSimulasiStore.getState().pilihTujuan(tes, id, angka, versi);
            kembali({ nama: "set", tes });
          }}
        />
      );
    if (layar.nama === "set" && aktif)
      return (
        <PilihSet
          tes={tes}
          set={set}
          hasil={hasil}
          nilaiAi={nilaiAi}
          teruji={teruji}
          ai={ai}
          tujuan={aktif}
          awal={layar.awal}
          onKembali={() => kembali(BERANDA)}
          onGanti={() => buka({ nama: "tujuan", tes, dari: "set" })}
          onMulai={(id, mode) => void mulai(id, mode)}
          onHasil={(id) => buka({ nama: "hasil", id, dari: "set" })}
        />
      );
    if (layar.nama === "ujian")
      return isi.isi ? (
        createPortal(
          "structure" in isi.isi.set ? (
            <UjianItp
              set={isi.isi.set}
              lama={isi.isi.lama}
              onSelesai={onSelesai}
              onKeluar={keluar}
            />
          ) : "part1" in isi.isi.set ? (
            <UjianToeic
              set={isi.isi.set}
              lama={isi.isi.lama}
              onSelesai={onSelesai}
              onKeluar={keluar}
            />
          ) : "readingAcademic" in isi.isi.set ? (
            <UjianIelts
              set={isi.isi.set}
              lama={isi.isi.lama}
              onSelesai={onSelesai}
              onKeluar={keluar}
            />
          ) : (
            <UjianIbt
              set={isi.isi.set}
              lama={isi.isi.lama}
              onSelesai={onSelesai}
              onKeluar={keluar}
            />
          ),
          document.body,
        )
      ) : (
        <Layar judul={namaTes} ke="Simulasi tes" onKembali={keluar}>
          <MuatSoal gagal={isi.gagal} onCoba={isi.cobaLagi} />
        </Layar>
      );
    if (
      (layar.nama === "hasil" ||
        layar.nama === "bahas" ||
        layar.nama === "nilai") &&
      h
    ) {
      const no = set.indexOf(h.set) + 1;
      if (!isi.isi)
        return (
          <Layar
            judul={`Hasil ${namaTes}`}
            ke="Simulasi tes"
            onKembali={() => naik(layar.dari)}
          >
            <MuatSoal gagal={isi.gagal} onCoba={isi.cobaLagi} />
          </Layar>
        );
      if (layar.nama === "bahas")
        return (
          <Pembahasan
            judul={`Hasil ${namaTes}`}
            set={h.set}
            no={no}
            soal={soalDibahas(isi.isi.set, h)}
            onKembali={() => kembali({ ...layar, nama: "hasil" })}
          />
        );
      // Versi yang sama dengan halaman set yang akan dibuka.
      const versi = aktif?.versi ?? h.versi;
      const berikut = set.findIndex(
        (id) => !hasilTerakhir(hasil, id, "penuh", versi),
      );
      const umum = {
        no,
        hasil: h,
        ulangan: ulangan(hasil, h),
        ke: layar.dari === "set" ? "Pilih set" : "Simulasi tes",
        lanjut:
          h.mode !== "penuh"
            ? {
                label: "Bagian lain",
                onClick: () =>
                  buka({
                    nama: "set",
                    tes,
                    awal: { set: h.set, mode: h.mode },
                  }),
              }
            : berikut < 0
              ? { label: "Pilih set", onClick: () => naik("set") }
              : {
                  label: `Kerjakan Set ${berikut + 1}`,
                  onClick: () =>
                    buka({
                      nama: "set",
                      tes,
                      awal: { set: set[berikut], mode: "penuh" },
                    }),
                },
        onBahas: () => buka({ nama: "bahas", id: h.id, dari: layar.dari }),
        onKembali: () => naik(layar.dari),
      };
      const isiHasil = isi.isi.set;
      if ("structure" in isiHasil || "part1" in isiHasil)
        return (
          <Hasil {...umum} set={isiHasil} target={aktif?.target ?? null} />
        );
      if (layar.nama === "nilai")
        return (
          <CatatanAi
            set={isiHasil}
            hasil={h}
            penilaian={penilaian}
            awal={layar.tugas}
            teruji={teruji}
            onKembali={() =>
              kembali({ nama: "hasil", id: h.id, dari: layar.dari })
            }
          />
        );
      const umumAi = {
        teruji,
        onNilai: (tugas: SemuaTugasAi) =>
          buka({ nama: "nilai", id: h.id, dari: layar.dari, tugas }),
      };
      if (!("readingAcademic" in isiHasil))
        return (
          <HasilIbt
            {...umum}
            {...umumAi}
            set={isiHasil}
            target={aktif?.target ?? null}
            penilaian={penilaian}
          />
        );
      return (
        <HasilIelts
          {...umum}
          {...umumAi}
          set={isiHasil}
          // Targetnya untuk versi tujuan yang sedang dipakai saja.
          tujuan={aktif?.versi === h.versi ? aktif : null}
          penilaian={penilaian as TugasDinilai<TugasAi>[]}
        />
      );
    }
    return (
      <Beranda
        daftar={SEMUA_TES.map((t) => ({
          tes: t,
          set: daftar[t].map((s) => s.id),
          versi: tujuanTes(t)?.versi,
        })).filter((d) => d.set.length)}
        hasil={hasil}
        nilaiAi={nilaiAi}
        teruji={paksaTeruji}
        ujian={ujian}
        onBuka={(t) => buka(layarTes(t))}
        onLanjut={() => buka({ nama: "ujian" })}
        onHabis={onHabis}
      />
    );
  };

  return (
    // data-simulasi memperkecil sudut kotak di HP (globals.css).
    <div
      ref={kotak}
      data-simulasi
      tabIndex={-1}
      className="flex flex-col text-[15px] leading-[22px] font-medium text-ink outline-none"
    >
      {isiLayar()}
      {/* Layar ujiannya sudah tertutup, hasilnya masih dicatat. */}
      {layar.nama === "ujian" && ujian && sudahSelesai(ujian) && (
        <p role="status" className="m-0 py-12 text-center text-ink-2">
          Menyimpan hasil…
        </p>
      )}
    </div>
  );
};

export default Simulasi;
