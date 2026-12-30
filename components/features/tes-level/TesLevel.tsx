"use client";

import "./tes-level.css";

import React, { useEffect, useState } from "react";

import { gabarito } from "../landing/font";
import { GERAK_SCRIPT } from "../landing/gerak";
import Depan from "./Depan";
import Hasil from "./Hasil";
import Kerjakan, { type SoalTampil } from "./Kerjakan";
import { JUMLAH, soalBerikut } from "./mesin";
import { BANKU, hasilDari, muatTes, type Tes, useTes } from "./simpan";
import { SOAL } from "./soal";

const acak = (n: number) =>
  Array.from({ length: n }, (_, i) => ({ i, k: Math.random() }))
    .sort((a, b) => a.k - b.k)
    .map((x) => x.i);

/** Halaman `/tes-level`: tanpa login, dan tidak mengirim apa pun ke backend. */
const TesLevel = () => {
  const tes = useTes();
  const [layar, setLayar] = useState<"depan" | "soal" | "hasil">("depan");
  const [kini, setKini] = useState<SoalTampil & { diganti: boolean }>();

  useEffect(muatTes, []);

  const { jawaban } = tes;
  const hasil = hasilDari(jawaban);

  const tampilkan = (t: Tes, diganti = false) => {
    const soal = soalBerikut(
      SOAL,
      t.jawaban,
      new Set(t.pernah),
      Math.random,
      t.bisu,
    )!;
    useTes.setState({ ...t, pernah: [...new Set([...t.pernah, soal.id])] });
    setKini({ soal, urutan: acak(soal.pilihan.length), diganti });
    setLayar("soal");
  };

  const mulai = () => tampilkan({ ...tes, jawaban: [], bisu: false });

  const jawab = (pilih: number | null) => {
    if (jawaban.length === JUMLAH) return;
    const baru = [...jawaban, { id: kini!.soal.id, pilih }];
    if (baru.length < JUMLAH) return tampilkan({ ...tes, jawaban: baru });
    useTes.setState({ jawaban: baru });
    // Gegi sampai di benderanya dulu.
    setTimeout(() => setLayar("hasil"), 750);
  };

  return (
    // GERAK_SCRIPT menambah kelas sebelum React berjalan.
    <div
      className={`landing tes ${gabarito.variable}`}
      suppressHydrationWarning
    >
      <script dangerouslySetInnerHTML={{ __html: GERAK_SCRIPT }} />
      {layar === "soal" && kini ? (
        <Kerjakan
          {...kini}
          dijawab={jawaban.length}
          jawab={jawab}
          gantiBacaan={() => tampilkan({ ...tes, bisu: true }, true)}
          keluar={() => setLayar("depan")}
        />
      ) : layar === "hasil" && hasil ? (
        <Hasil hasil={hasil} jawaban={jawaban} soal={BANKU} ulangi={mulai} />
      ) : (
        <Depan
          dijawab={jawaban.length}
          hasil={hasil}
          mulai={mulai}
          lanjutkan={() => tampilkan(tes)}
          lihat={() => setLayar("hasil")}
        />
      )}
    </div>
  );
};

export default TesLevel;
