import React from "react";

import { SIMULASI } from "./data";

const WARNA: Record<string, [latar: string, teks: string]> = {
  Listening: ["#2b62d9", "#fff"],
  Structure: ["#b5532f", "#fff"],
  Reading: ["#ffc21a", "#1f1e1d"],
  Writing: ["#26775a", "#fff"],
  Speaking: ["#121d45", "#fff"],
};

const warnai = (bagian: string) =>
  ({
    "--w": WARNA[bagian][0],
    "--c": WARNA[bagian][1],
  }) as React.CSSProperties;

const lamaTes = (s: (typeof SIMULASI)[number]) =>
  s.bagian.reduce((n, [, menit]) => n + menit, 0);
const TERLAMA = Math.max(...SIMULASI.map(lamaTes));

/** Empat simulasi tes. Panjang bar dan tiap bagiannya mengikuti menitnya. */
const Simulasi = () => (
  <section className="sim" id="simulasi">
    <div className="wrap">
      <div className="kepala">
        <h2>Mau ikut tes? Gladi resik dulu di sini.</h2>
        <p className="lead">
          Simulasi ini nggak asal dibuat. Jumlah soal, urutan bagian, dan
          waktunya hasil riset dari panduan dan contoh tes resmi, biar mendekati
          ujian asli. Audionya juga cuma diputar sekali.
        </p>
      </div>
      <ul className="ljk">
        {SIMULASI.map((s) => (
          <li key={s.tes}>
            <div>
              <h3>{s.tes}</h3>
              <p>{s.untuk}</p>
            </div>
            <p className="lama-t">
              <b>{s.lama}</b>
              {s.soal}
            </p>
            <div
              className="ukur"
              style={
                {
                  "--p": `${((lamaTes(s) / TERLAMA) * 100).toFixed(2)}%`,
                  "--k": s.bagian.map(([, m]) => `minmax(0, ${m}fr)`).join(" "),
                } as React.CSSProperties
              }
            >
              <div aria-hidden="true">
                {s.bagian.map(([nama, menit]) => (
                  <i key={nama} style={warnai(nama)}>
                    <span>
                      {menit}
                      {menit >= 20 && <u> menit</u>}
                    </span>
                  </i>
                ))}
              </div>
              <ul>
                {s.bagian.map(([nama, menit]) => (
                  <li key={nama} style={warnai(nama)}>
                    {nama}
                    <span className="sr"> {menit} menit</span>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ul>
      <p className="usai-t">
        Tiap tes ada 3 set, bisa dikerjakan utuh atau per bagian. Selesai tes,
        kamu dapat perkiraan skor dan pembahasannya. Di Premium, Writing dan
        Speaking juga dapat catatan AI, tanpa skor.
      </p>
      <p className="kecil">
        Angka di dalam bar itu menit. Skor hanya perkiraan, dan tingkat sulitnya
        bisa berbeda dari tes asli. Simulasi ini buatan GoodEnglish, tidak
        dibuat atau disetujui oleh pemilik TOEFL, TOEIC, dan IELTS.
      </p>
    </div>
  </section>
);

export default Simulasi;
