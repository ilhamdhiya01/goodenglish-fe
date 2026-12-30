"use client";

import classNames from "classnames";
import React, { useEffect, useRef, useState } from "react";
import { LuChevronDown } from "react-icons/lu";

import Gegi from "@/components/brand/Gegi";
import { COBA } from "@/const/kontak.constant";
import { SITUS } from "@/const/situs.constant";
import { ROUTES } from "@/routes";

import TombolCoba from "../landing/TombolCoba";
import Benda from "./Benda";
import { ARTI_HASIL, BAGIAN, BARU_MULAI } from "./isi";
import {
  type Hasil as IsiHasil,
  type Jawaban,
  JUMLAH,
  LEVEL,
  namaRentang,
} from "./mesin";
import type { Bagian, Soal } from "./soal";
import { Tangga } from "./Tangga";

interface Baris {
  no: number;
  soal: Soal;
  pilih: number | null;
}

/** Kalimat soalnya kalau ada, supaya jawabannya punya konteks. */
const ringkas = ({ benda, tanya }: Soal) => {
  const teks =
    benda.jenis === "kalimat"
      ? benda.teks
      : benda.jenis === "obrolan" && benda.balas?.includes(" ")
        ? benda.balas
        : null;
  return teks ? <q lang="en">{teks.replace("_", "…")}</q> : <q>{tanya}</q>;
};

const Pembahasan = ({ isi }: { isi: Baris[] }) => (
  <ul>
    {isi.map(({ no, soal: s, pilih }) => (
      <li key={s.id}>
        <small>
          Soal {no}. {BAGIAN[s.bagian]}
        </small>
        {ringkas(s)}
        {pilih === null ? (
          <em>Kamu lewati</em>
        ) : (
          pilih > 0 && (
            <s lang={s.en && "en"}>
              <span className="sr">Jawabanmu: </span>
              {s.pilihan[pilih]}
            </s>
          )
        )}
        <b lang={s.en && "en"}>
          <span className="sr">Yang benar: </span>
          {s.pilihan[0]}
        </b>
        <span>{s.kenapa}</span>
        {s.benda.jenis !== "kalimat" && (
          <details className="lihat">
            <summary>
              {s.benda.jenis === "suara" ? "Baca naskahnya" : "Lihat soalnya"}
              <LuChevronDown className="i" aria-hidden />
            </summary>
            <Benda b={s.benda} />
          </details>
        )}
      </li>
    ))}
  </ul>
);

const Lipat = ({ judul, isi }: { judul: string; isi: Baris[] }) => (
  <details className="lebih">
    <summary>
      {judul}
      <LuChevronDown className="i" aria-hidden />
    </summary>
    <Pembahasan isi={isi} />
  </details>
);

/** Menu berbagi HP; di browser yang tidak punya, WhatsApp. */
const KirimKeTeman = ({ hasil }: { hasil: IsiHasil & { jelas: true } }) => {
  const text = `Bahasa Inggrisku di sekitar ${namaRentang(hasil, " sampai ")}. Kamu di mana?`;
  const url = SITUS + ROUTES.TES_LEVEL;
  return (
    <a
      className="btn cta"
      href={`https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(e) => {
        if (!navigator.share) return;
        e.preventDefault();
        // Dibatalkan pemakainya: tidak ada yang perlu dilakukan.
        navigator.share({ text, url }).catch(() => {});
      }}
    >
      Kirim ke teman
    </a>
  );
};

interface HasilProps {
  hasil: IsiHasil;
  jawaban: Jawaban[];
  soal: ReadonlyMap<string, Soal>;
  ulangi: () => void;
}

const Hasil = ({ hasil: r, jawaban, soal, ulangi }: HasilProps) => {
  const judul = useRef<HTMLHeadingElement>(null);
  const [naik, setNaik] = useState(false);
  useEffect(() => {
    window.scrollTo(0, 0);
    judul.current?.focus({ preventScroll: true });
    // Gegi mulai dari bawah, lalu lompat ke anak tangganya.
    const t = setTimeout(() => setNaik(true), 350);
    return () => clearTimeout(t);
  }, []);

  const isi = jawaban.map((j, i) => ({
    no: i + 1,
    soal: soal.get(j.id)!,
    pilih: j.pilih,
  }));
  const benar = isi.filter((x) => x.pilih === 0);
  const keliru = isi.filter((x) => x.pilih !== 0);
  const jumlah = (b: Bagian) => isi.filter((x) => x.soal.bagian === b).length;

  const a1 = r.jelas && r.atas === 0;
  const kata = !r.jelas
    ? {
        judul: "Levelmu belum kelihatan.",
        isi: `Yang benar ${benar.length} dari ${JUMLAH}. Jumlah segitu masih bisa didapat dari menebak, jadi kami nggak mau asal menyebut level. Kalau tadi buru-buru, coba lagi pelan-pelan.`,
      }
    : a1
      ? BARU_MULAI
      : ARTI_HASIL[r.bawah];

  return (
    <main>
      <section className={classNames("hasil gelap", !r.jelas && "samar")}>
        <h1 ref={judul} tabIndex={-1}>
          <small>Perkiraan levelmu</small>
          {r.jelas ? (
            namaRentang(r)
          ) : (
            <>
              <span aria-hidden="true">?</span>
              <span className="sr">belum kelihatan</span>
            </>
          )}
        </h1>
        <Tangga
          di={r.jelas && naik ? r.bawah : 0}
          mood={!r.jelas ? "berpikir" : a1 ? "senang" : "berhasil"}
          nyala={r.jelas ? [r.bawah, r.atas] : [9, 9]}
        />
        <div className="teks">
          <h2>{kata.judul}</h2>
          <p>{kata.isi}</p>
          {r.jelas && (
            <p className="kecil">
              {a1
                ? `Ini perkiraan dari ${JUMLAH} soal, bukan nilai resmi.`
                : `Kenapa dua level? Soalnya cuma ${JUMLAH}, belum cukup buat menunjuk satu level dengan pasti.`}
            </p>
          )}
          <div className="aksi">
            {r.jelas && <KirimKeTeman hasil={r} />}
            <button type="button" className="btn garis" onClick={ulangi}>
              Tes lagi, soalnya beda
            </button>
          </div>
        </div>
      </section>

      <div className="wrap rinci">
        <section className="dites">
          <h2>Yang ikut dihitung</h2>
          <ul>
            {(["b", "r", "d"] as const).map((b) => (
              <li key={b} className={jumlah(b) ? undefined : "belum"}>
                <i />
                <b>{BAGIAN[b]}</b>
                <span>{jumlah(b) ? `${jumlah(b)} soal` : "belum dites"}</span>
              </li>
            ))}
            {["Bicara", "Menulis"].map((x) => (
              <li key={x} className="belum">
                <i />
                <b>{x}</b>
                <span>belum dites</span>
              </li>
            ))}
          </ul>
          <p>
            Jadi yang diukur baru seberapa banyak yang kamu pahami. Kalau diajak
            ngobrol langsung, hasilnya bisa beda.
          </p>
        </section>
        <section className="keliru">
          <h2>Cek jawabanmu</h2>
          <p>
            Kamu benar {benar.length} dari {JUMLAH}.{" "}
            {keliru.length
              ? "Soalnya memang makin susah tiap kamu benar, jadi wajar ada yang keliru."
              : "Nggak ada yang keliru."}
          </p>
          <Pembahasan isi={keliru.slice(0, 3)} />
          {keliru.length > 3 && (
            <Lipat
              judul={`${keliru.length - 3} lagi yang keliru`}
              isi={keliru.slice(3)}
            />
          )}
          {!!benar.length && (
            <Lipat judul={`${benar.length} yang benar`} isi={benar} />
          )}
        </section>
      </div>

      <section className="lanjut">
        <div className="wrap">
          <div>
            <h2>Mulai dari {r.jelas ? LEVEL[r.bawah] : LEVEL[0]}, yuk.</h2>
            <p>
              {!r.jelas || a1
                ? "Latihan harianmu disiapkan dari dasar."
                : `Ambil level bawahnya dulu, supaya yang masih bolong tertutup sebelum naik ke ${LEVEL[r.atas]}.`}{" "}
              Coba {COBA.hari} hari, gratis.
            </p>
            <TombolCoba />
          </div>
          <Gegi mood="bicara" size={280} lazy />
        </div>
      </section>
    </main>
  );
};

export default Hasil;
