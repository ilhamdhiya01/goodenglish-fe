"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import { soalBahas } from "@/lib/simulasi/bahas-itp";
import type { SetTerdaftar } from "@/lib/simulasi/daftar-set";
import {
  hasilDari,
  hasilTerakhir,
  tujuanAktif,
  ulangan,
} from "@/lib/simulasi/hasil";
import { NAMA_BAGIAN } from "@/lib/simulasi/tampilan-itp";
import {
  keadaan,
  type Mode,
  sudahDimulai,
  sudahSelesai,
  type Ujian,
} from "@/lib/simulasi/ujian";
import { useHasilSimulasiStore } from "@/stores/useHasilSimulasiStore";
import { useSimulasiStore } from "@/stores/useSimulasiStore";

import { Layar, MuatSoal } from "./Bagian";
import Beranda from "./Beranda";
import Hasil from "./Hasil";
import { useIsiSet } from "./hooks";
import Pembahasan from "./Pembahasan";
import PilihSet from "./PilihSet";
import { tanya } from "./tanya";
import Tujuan from "./Tujuan";
import UjianItp from "./UjianItp";

type LayarBuka =
  | { nama: "beranda" }
  | { nama: "tujuan"; dari: "beranda" | "set" }
  | { nama: "set"; awal?: { set: string; mode: Mode } }
  | { nama: "ujian" }
  | { nama: "hasil" | "bahas"; id: string; dari: "beranda" | "set" };

const BERANDA: LayarBuka = { nama: "beranda" };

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
  /** Pemilik datanya di perangkat ini. */
  owner: string;
}

// Menu Simulasi: halaman depan, tujuan, set, ujian, hasil, dan pembahasan.
const Simulasi = ({ daftar, owner }: SimulasiProps) => {
  const ujian = useSimulasiStore((s) => s.ujian);
  const { hasil, tujuan, owner: siap } = useHasilSimulasiStore();
  const [layar, setLayar] = useState<LayarBuka>(BERANDA);

  /** Mencatat ujian yang sudah selesai. Aman dipanggil berkali-kali. */
  const simpanSelesai = useCallback(async (): Promise<string | null> => {
    const u = useSimulasiStore.getState().ujian;
    const s = daftar.find((x) => x.id === u?.set);
    if (!u || !s || !sudahSelesai(u)) return null;
    const { set: isiSet } = await s.muat();
    const h = hasilDari(isiSet, u)!;
    useHasilSimulasiStore.getState().catat(h);
    // Dihapus hanya kalau belum diganti ujian lain.
    const kini = useSimulasiStore.getState().ujian;
    if (kini && hasilDari(isiSet, kini)?.id === h.id)
      useSimulasiStore.getState().hapus();
    return h.id;
  }, [daftar]);

  const onSelesai = useCallback(() => {
    simpanSelesai().then(
      (id) => {
        if (id) setLayar({ nama: "hasil", id, dari: "beranda" });
      },
      // Soalnya gagal dimuat: ujiannya tetap tersimpan dan dicatat saat menu
      // ini dibuka lagi.
      () => setLayar(BERANDA),
    );
  }, [simpanSelesai]);

  /** Waktunya habis selama halaman depan terbuka: penutupannya disimpan. */
  const onHabis = useCallback(() => {
    useSimulasiStore.getState().detak();
    onSelesai();
  }, [onSelesai]);

  useEffect(() => {
    useSimulasiStore.getState().hydrate(owner);
    useHasilSimulasiStore.getState().hydrate(owner);
    // Waktunya habis selama aplikasi ditutup.
    onSelesai();
  }, [owner, onSelesai]);

  const kotak = useRef<HTMLDivElement>(null);
  const pertama = useRef(true);
  useEffect(() => {
    if (pertama.current) {
      pertama.current = false;
      return;
    }
    window.scrollTo(0, 0);
    kotak.current?.focus({ preventScroll: true });
  }, [layar]);

  const h =
    layar.nama === "hasil" || layar.nama === "bahas"
      ? hasil.find((x) => x.id === layar.id)
      : undefined;
  const idSet = layar.nama === "ujian" ? ujian?.set : h?.set;
  const isi = useIsiSet(daftar.find((s) => s.id === idSet));

  if (siap !== owner) return null;

  const set = daftar.map((s) => s.id);
  const aktif = tujuanAktif(tujuan.itp);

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
    setLayar({ nama: "ujian" });
  };

  const keluar = () => {
    const u = useSimulasiStore.getState().ujian;
    // Belum ada bagian yang dimulai, jadi tidak ada yang perlu dilanjutkan.
    if (u && !sudahDimulai(u)) useSimulasiStore.getState().hapus();
    setLayar(BERANDA);
  };

  const kembali = (dari: "beranda" | "set") =>
    setLayar(dari === "beranda" ? BERANDA : { nama: "set" });

  const isiLayar = () => {
    if (layar.nama === "tujuan")
      return (
        <Tujuan
          awal={tujuan.itp}
          ke={layar.dari === "set" ? "Pilih set" : "Simulasi tes"}
          onKembali={() => kembali(layar.dari)}
          onPakai={(id, angka) => {
            useHasilSimulasiStore.getState().pilihTujuan("itp", id, angka);
            setLayar({ nama: "set" });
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
          onKembali={() => setLayar(BERANDA)}
          onGanti={() => setLayar({ nama: "tujuan", dari: "set" })}
          onMulai={(id, mode) => void mulai(id, mode)}
          onHasil={(id) => setLayar({ nama: "hasil", id, dari: "set" })}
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
            onKembali={() => kembali(layar.dari)}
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
            onKembali={() => setLayar({ ...layar, nama: "hasil" })}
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
                    setLayar({
                      nama: "set",
                      awal: { set: h.set, mode: h.mode },
                    }),
                }
              : berikut < 0
                ? { label: "Pilih set", onClick: () => kembali("set") }
                : {
                    label: `Kerjakan Set ${berikut + 1}`,
                    onClick: () =>
                      setLayar({
                        nama: "set",
                        awal: { set: set[berikut], mode: "penuh" },
                      }),
                  }
          }
          onBahas={() => setLayar({ ...layar, nama: "bahas" })}
          onKembali={() => kembali(layar.dari)}
        />
      );
    }
    return (
      <Beranda
        set={set}
        hasil={hasil}
        ujian={ujian}
        onBuka={() =>
          setLayar(
            aktif ? { nama: "set" } : { nama: "tujuan", dari: "beranda" },
          )
        }
        onLanjut={() => setLayar({ nama: "ujian" })}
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
