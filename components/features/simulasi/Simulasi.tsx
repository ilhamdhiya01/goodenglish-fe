"use client";

import React, { useCallback, useEffect, useRef } from "react";
import { createPortal } from "react-dom";

import { STORAGE_KEYS } from "@/const/storage-keys.constant";
import { soalBahas } from "@/lib/simulasi/bahas-itp";
import { soalBahasToeic } from "@/lib/simulasi/bahas-toeic";
import {
  type SetTerdaftar,
  type SetTes,
  tesSet,
} from "@/lib/simulasi/daftar-set";
import type { Tes } from "@/lib/simulasi/data";
import {
  hasilDari,
  type HasilSimulasi,
  hasilTerakhir,
  tujuanAktif,
  ulangan,
} from "@/lib/simulasi/hasil";
import { kesalahanStructure } from "@/lib/simulasi/salah-itp";
import { kesalahanPart5 } from "@/lib/simulasi/salah-toeic";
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
import { useSimulasiStore } from "@/stores/useSimulasiStore";

import { Layar, MuatSoal } from "./Bagian";
import Beranda from "./Beranda";
import Hasil from "./Hasil";
import { useIsiSet, useLatarMati } from "./hooks";
import Pembahasan from "./Pembahasan";
import PilihSet from "./PilihSet";
import { tanya } from "./tanya";
import Tujuan from "./Tujuan";
import UjianItp from "./UjianItp";
import UjianToeic from "./UjianToeic";
import { BERANDA, useLayar } from "./useLayar";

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

/** Jawaban salah yang bisa diulang di Buku kesalahanku. */
const kesalahanDari = (set: SetTes, h: HasilSimulasi, level: LevelId) =>
  "structure" in set
    ? kesalahanStructure(set, h, level)
    : kesalahanPart5(set, h, level);

interface SimulasiProps {
  /** Set yang bisa dikerjakan per tes, urut Set 1, 2, 3. Tes yang kosong tidak
   * tampil. */
  daftar: Record<Tes, SetTerdaftar<SetTes>[]>;
  /** Pemilik ujian yang berjalan di perangkat ini. */
  owner: string;
  /** Tempat simpan hasil dan tujuan. */
  simpan?: string;
}

// Menu Simulasi: halaman depan, tujuan, set, ujian, hasil, dan pembahasan.
const Simulasi = ({
  daftar,
  owner,
  simpan = STORAGE_KEYS.simulasi,
}: SimulasiProps) => {
  const ujian = useSimulasiStore((s) => s.ujian);
  const { hasil, tujuan, kunci } = useHasilSimulasiStore();
  const { layar, buka, kembali, keluar, pulihkan } = useLayar();

  /** Mencatat ujian yang sudah selesai. Aman dipanggil berkali-kali. */
  const simpanSelesai = useCallback(async (): Promise<string | null> => {
    const u = useSimulasiStore.getState().ujian;
    const s = cariSet(daftar, u?.set);
    if (!u || !s || !sudahSelesai(u)) return null;
    const { set: isiSet } = await s.muat();
    const h = hasilDari(isiSet, u)!;
    const { hasil, catat } = useHasilSimulasiStore.getState();
    // Set contoh tidak ikut masuk ke Buku kesalahanku.
    if (simpan === STORAGE_KEYS.simulasi && !hasil.some((x) => x.id === h.id))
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
  }, [daftar, simpan]);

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
    useSimulasiStore.getState().hydrate(owner);
    useHasilSimulasiStore.getState().hydrate(simpan);
    pulihkan();
    // Waktunya habis selama aplikasi ditutup.
    onSelesai();
  }, [owner, simpan, pulihkan, onSelesai]);

  const kotak = useRef<HTMLDivElement>(null);
  const pertama = useRef(true);
  useEffect(() => {
    if (pertama.current) {
      pertama.current = false;
      return;
    }
    window.scrollTo(0, 0);
    // Layar ujian mengurus fokusnya sendiri.
    if (layar.nama !== "ujian") kotak.current?.focus({ preventScroll: true });
  }, [layar]);

  const idHasil =
    layar.nama === "hasil" || layar.nama === "bahas" ? layar.id : null;
  const h = hasil.find((x) => x.id === idHasil);
  const idSet = layar.nama === "ujian" ? ujian?.set : h?.set;
  const isi = useIsiSet(cariSet(daftar, idSet));

  useLatarMati(kotak, layar.nama === "ujian" && !!isi.isi);

  /** Tes dari layar yang terbuka; tidak dipakai di halaman depan. */
  const tes: Tes =
    layar.nama === "tujuan" || layar.nama === "set"
      ? layar.tes
      : (h?.tes ?? tesSet(idSet) ?? "itp");
  const namaTes = INFO_TES[tes].nama;
  const tujuanTes = (t: Tes) => tujuanAktif(tujuan[t], INFO_TES[t].tujuan);
  const aktif = tujuanTes(tes);
  const adaTujuan = !!aktif;
  // Hasil atau tujuan yang dibuka bisa tidak ada lagi.
  const nama =
    (idHasil && !h) || (layar.nama === "set" && !aktif)
      ? "beranda"
      : layar.nama;
  useEffect(() => {
    const jejak: Jejak[] = [];
    if (nama !== "beranda")
      jejak.push({ label: "Simulasi tes", onClick: keluar });
    if (nama === "hasil" || nama === "bahas")
      jejak.push(
        {
          label: namaTes,
          onClick: () =>
            kembali(
              adaTujuan
                ? { nama: "set", tes }
                : { nama: "tujuan", tes, dari: "beranda" },
            ),
        },
        { label: nama === "hasil" ? "Hasil" : "Pembahasan" },
      );
    else if (nama !== "beranda") jejak.push({ label: namaTes });
    useJejakStore.getState().setJejak(jejak);
    return () => useJejakStore.getState().setJejak([]);
  }, [nama, tes, namaTes, adaTujuan, keluar, kembali]);

  if (kunci !== simpan) return null;

  const set = daftar[tes].map((s) => s.id);

  const mulai = async (id: string, mode: Mode) => {
    // Ujian lama bisa sudah habis waktunya: hasilnya dicatat dulu.
    useSimulasiStore.getState().hydrate(owner);
    await simpanSelesai().catch(() => null);
    const lama = useSimulasiStore.getState().ujian;
    if (lama && sudahDimulai(lama)) {
      const t = tesSet(lama.set)!;
      const no = daftar[t].findIndex((s) => s.id === lama.set) + 1;
      // Tesnya disebut hanya kalau berbeda dengan yang mau dimulai.
      const yang = `${t === tes ? "" : `${INFO_TES[t].nama} `}Set ${no}`;
      if (!(await bolehGanti(lama, yang))) return;
    }
    useSimulasiStore.getState().buat(id, mode);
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
          onPakai={(id, angka) => {
            useHasilSimulasiStore.getState().pilihTujuan(tes, id, angka);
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
          ) : (
            <UjianToeic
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
    if ((layar.nama === "hasil" || layar.nama === "bahas") && h) {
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
            soal={
              "structure" in isi.isi.set
                ? soalBahas(isi.isi.set, h)
                : soalBahasToeic(isi.isi.set, h)
            }
            onKembali={() => kembali({ ...layar, nama: "hasil" })}
          />
        );
      const berikut = set.findIndex((id) => !hasilTerakhir(hasil, id, "penuh"));
      return (
        <Hasil
          set={isi.isi.set}
          no={no}
          hasil={h}
          ulangan={ulangan(hasil, h)}
          target={aktif?.target ?? null}
          ke={layar.dari === "set" ? "Pilih set" : "Simulasi tes"}
          lanjut={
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
                  }
          }
          onBahas={() => buka({ ...layar, nama: "bahas" })}
          onKembali={() => naik(layar.dari)}
        />
      );
    }
    return (
      <Beranda
        daftar={SEMUA_TES.map((t) => ({
          tes: t,
          set: daftar[t].map((s) => s.id),
        })).filter((d) => d.set.length)}
        hasil={hasil}
        ujian={ujian}
        onBuka={(t) =>
          buka(
            tujuanTes(t)
              ? { nama: "set", tes: t }
              : { nama: "tujuan", tes: t, dari: "beranda" },
          )
        }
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
    </div>
  );
};

export default Simulasi;
