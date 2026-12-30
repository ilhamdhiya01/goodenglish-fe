"use client";

import classNames from "classnames";
import React, { useEffect, useRef, useState } from "react";
import { LuX } from "react-icons/lu";

import Benda from "./Benda";
import Dengar from "./Dengar";
import { WAJAH } from "./isi";
import { JUMLAH } from "./mesin";
import type { Soal } from "./soal";
import { Jalan } from "./Tangga";

export interface SoalTampil {
  soal: Soal;
  /** Urutan tampil pilihannya (nomor di `soal.pilihan`). */
  urutan: number[];
}

interface KertasProps extends SoalTampil {
  ke: number;
  /** Soal suaranya baru saja diganti bacaan. */
  diganti: boolean;
  jawab: (pilih: number | null) => void;
  gantiBacaan: () => void;
}

const Kertas = ({
  soal: s,
  urutan,
  ke,
  diganti,
  jawab,
  gantiBacaan,
}: KertasProps) => {
  const ref = useRef<HTMLFormElement>(null);
  const [pilih, setPilih] = useState<number | null>(null);
  const tampil = useRef(0);

  // Pembaca layar mulai dari nomor soalnya, lalu isinya, lalu pertanyaannya.
  useEffect(() => {
    tampil.current = performance.now();
    window.scrollTo(0, 0);
    ref.current?.focus({ preventScroll: true });
  }, []);

  const isi = pilih === null ? undefined : s.pilihan[pilih];
  return (
    <form
      ref={ref}
      className="kertas"
      tabIndex={-1}
      aria-labelledby="ke"
      onSubmit={(e) => {
        e.preventDefault();
        // Ketukan dobel di "Lanjut" jangan sampai ikut melewati soal ini.
        if (pilih === null && performance.now() - tampil.current < 500) return;
        jawab(pilih);
      }}
    >
      <div className="benda">
        {s.benda.jenis === "suara" ? (
          <Dengar id={s.id} ket={s.benda.ket} gantiBacaan={gantiBacaan} />
        ) : (
          <Benda b={s.benda} isi={isi} />
        )}
      </div>
      <h2 className="tanya" id="tny">
        {s.tanya}
      </h2>
      <div
        className={classNames(
          "opsi",
          s.pilihan.every((o) => o.length < 26) && "pendek",
        )}
        role="radiogroup"
        aria-labelledby="tny"
        lang={s.en && "en"}
      >
        {urutan.map((i) => (
          <label key={i}>
            <input
              type="radio"
              name="jawaban"
              checked={pilih === i}
              onChange={() => setPilih(i)}
            />
            <span>{s.pilihan[i]}</span>
          </label>
        ))}
      </div>
      {diganti ? (
        <p className="bisik" role="status">
          Oke, soal suaranya diganti bacaan semua.
        </p>
      ) : (
        ke === 1 && (
          <p className="bisik">
            Kalau punya dugaan, pilih saja. Salah nggak apa-apa.
          </p>
        )
      )}
      <div className="bawah">
        <button
          type="submit"
          className={classNames("btn", pilih === null ? "lewat" : "biru")}
        >
          {pilih === null ? "Belum tahu, lewati" : "Lanjut"}
        </button>
      </div>
    </form>
  );
};

interface KerjakanProps extends Omit<KertasProps, "ke"> {
  /** Yang sudah dijawab. Sama dengan `JUMLAH` = tesnya baru saja selesai. */
  dijawab: number;
  keluar: () => void;
}

const Kerjakan = ({ dijawab, keluar, ...kertas }: KerjakanProps) => {
  const dialog = useRef<HTMLDialogElement>(null);
  const usai = dijawab === JUMLAH;
  const ke = Math.min(dijawab + 1, JUMLAH);
  return (
    <main className="uji">
      <div className="atas">
        <div className="baris">
          <button
            type="button"
            aria-label="Keluar dari tes"
            onClick={() => (dijawab ? dialog.current?.showModal() : keluar())}
          >
            <LuX aria-hidden />
          </button>
          <h1 id="ke">
            Soal {ke} dari {JUMLAH}
            {dijawab === JUMLAH / 2 && ", sudah setengah jalan"}
          </h1>
        </div>
        <Jalan
          di={usai ? JUMLAH + 1.5 : dijawab}
          mood={usai ? "senang" : WAJAH[kertas.soal.bagian]}
        />
      </div>
      <Kertas key={kertas.soal.id} ke={ke} {...kertas} />
      <dialog
        ref={dialog}
        className="berhenti"
        aria-labelledby="bh"
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
      >
        <div>
          <h2 id="bh">Berhenti dulu?</h2>
          <p>
            {dijawab} jawabanmu tetap disimpan di browser ini, jadi nanti bisa
            kamu lanjutkan.
          </p>
          <div className="aksi">
            <button
              type="button"
              className="btn biru"
              onClick={() => dialog.current?.close()}
            >
              Lanjut mengerjakan
            </button>
            <button type="button" className="btn" onClick={keluar}>
              Berhenti dulu
            </button>
          </div>
        </div>
      </dialog>
    </main>
  );
};

export default Kerjakan;
