"use client";

import React, { useCallback, useEffect, useRef } from "react";
import { createPortal } from "react-dom";

import { STORAGE_KEYS } from "@/const/storage-keys.constant";
import { soalBahas } from "@/lib/simulasi/bahas-itp";
import type { SetTerdaftar } from "@/lib/simulasi/daftar-set";
import {
  hasilDari,
  hasilTerakhir,
  tujuanAktif,
  ulangan,
} from "@/lib/simulasi/hasil";
import { kesalahanStructure } from "@/lib/simulasi/salah-itp";
import { NAMA_BAGIAN } from "@/lib/simulasi/tampilan-itp";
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
import { BERANDA, useLayar } from "./useLayar";

/** Memulai ujian baru membuang yang belum selesai, jadi ditanya dulu. */
const bolehGanti = (lama: Ujian, no: number): Promise<boolean> => {
  const k = keadaan(lama, Date.now());
  const yang =
    k.status === "berjalan"
      ? `${NAMA_BAGIAN[k.bagian].pendek} di Set ${no} masih berjalan.`
      : `Ujian Set ${no} belum selesai.`;
  return tanya({
    title: "Mulai ujian baru?",
    message: `${yang} Kalau mulai yang baru, jawaban di ujian itu terhapus dan tidak dihitung.`,
    confirmLabel: "Mulai yang baru",
    cancelLabel: "Batal",
    tone: "danger",
  });
};

interface SimulasiProps {
  /** Set yang bisa dikerjakan, urut Set 1, 2, 3. */
  daftar: SetTerdaftar[];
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
    const s = daftar.find((x) => x.id === u?.set);
    if (!u || !s || !sudahSelesai(u)) return null;
    const { set: isiSet } = await s.muat();
    const h = hasilDari(isiSet, u)!;
    const { hasil, catat } = useHasilSimulasiStore.getState();
    // Set contoh tidak ikut masuk ke Buku kesalahanku.
    if (simpan === STORAGE_KEYS.simulasi && !hasil.some((x) => x.id === h.id))
      useMistakeStore
        .getState()
        .addMany(
          kesalahanStructure(
            isiSet,
            h,
            useLevelStore.getState().level as LevelId,
          ),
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
  const isi = useIsiSet(daftar.find((s) => s.id === idSet));

  useLatarMati(kotak, layar.nama === "ujian" && !!isi.isi);

  const aktif = tujuanAktif(tujuan.itp);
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
          label: "TOEFL ITP",
          onClick: () =>
            kembali(
              adaTujuan ? { nama: "set" } : { nama: "tujuan", dari: "beranda" },
            ),
        },
        { label: nama === "hasil" ? "Hasil" : "Pembahasan" },
      );
    else if (nama !== "beranda") jejak.push({ label: "TOEFL ITP" });
    useJejakStore.getState().setJejak(jejak);
    return () => useJejakStore.getState().setJejak([]);
  }, [nama, adaTujuan, keluar, kembali]);

  if (kunci !== simpan) return null;

  const set = daftar.map((s) => s.id);

  const mulai = async (id: string, mode: Mode) => {
    // Ujian lama bisa sudah habis waktunya: hasilnya dicatat dulu.
    useSimulasiStore.getState().hydrate(owner);
    await simpanSelesai().catch(() => null);
    const lama = useSimulasiStore.getState().ujian;
    if (
      lama &&
      sudahDimulai(lama) &&
      !(await bolehGanti(lama, set.indexOf(lama.set) + 1))
    )
      return;
    useSimulasiStore.getState().buat(id, mode);
    buka({ nama: "ujian" });
  };

  const naik = (dari: "beranda" | "set") => kembali({ nama: dari });

  const isiLayar = () => {
    if (layar.nama === "tujuan")
      return (
        <Tujuan
          awal={tujuan.itp}
          ke={layar.dari === "set" ? "Pilih set" : "Simulasi tes"}
          onKembali={() => naik(layar.dari)}
          onPakai={(id, angka) => {
            useHasilSimulasiStore.getState().pilihTujuan("itp", id, angka);
            kembali({ nama: "set" });
          }}
        />
      );
    if (layar.nama === "set" && aktif)
      return (
        <PilihSet
          set={set}
          hasil={hasil}
          tujuan={aktif}
          awal={layar.awal}
          onKembali={() => kembali(BERANDA)}
          onGanti={() => buka({ nama: "tujuan", dari: "set" })}
          onMulai={(id, mode) => void mulai(id, mode)}
          onHasil={(id) => buka({ nama: "hasil", id, dari: "set" })}
        />
      );
    if (layar.nama === "ujian")
      return isi.isi ? (
        createPortal(
          <UjianItp
            set={isi.isi.set}
            lama={isi.isi.lama}
            onSelesai={onSelesai}
            onKeluar={keluar}
          />,
          document.body,
        )
      ) : (
        <Layar judul="TOEFL ITP" ke="Simulasi tes" onKembali={keluar}>
          <MuatSoal gagal={isi.gagal} onCoba={isi.cobaLagi} />
        </Layar>
      );
    if ((layar.nama === "hasil" || layar.nama === "bahas") && h) {
      const no = set.indexOf(h.set) + 1;
      if (!isi.isi)
        return (
          <Layar
            judul="Hasil TOEFL ITP"
            ke="Simulasi tes"
            onKembali={() => naik(layar.dari)}
          >
            <MuatSoal gagal={isi.gagal} onCoba={isi.cobaLagi} />
          </Layar>
        );
      if (layar.nama === "bahas")
        return (
          <Pembahasan
            set={h.set}
            no={no}
            soal={soalBahas(isi.isi.set, h)}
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
        set={set}
        hasil={hasil}
        ujian={ujian}
        onBuka={() =>
          buka(aktif ? { nama: "set" } : { nama: "tujuan", dari: "beranda" })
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
