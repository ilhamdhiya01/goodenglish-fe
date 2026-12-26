"use client";

import classNames from "classnames";
import React, { useEffect, useRef, useState } from "react";
import { LuCheck, LuX } from "react-icons/lu";

import Atap from "./Atap";
import KalimatSalah from "./KalimatSalah";
import { pasangLangit } from "./langit";
import { CONTOH, jadwal, type Kesalahan, type Nilai, nilai } from "./periksa";
import { tanggal, useHariIni } from "./tanggal";
import TombolSuara from "./TombolSuara";
import { useLandingStore } from "./useLandingStore";

// Bintang selalu di tempat yang sama, di server maupun di browser.
const BINTANG = (() => {
  let acak = 7;
  const r = () => (acak = (acak * 16807) % 2147483647) / 2147483647;
  return Array.from({ length: 46 }, () => ({
    cx: Math.round(r() * 1280),
    cy: Math.round(r() * 440),
    r: (1 + r() * 2).toFixed(1),
    opacity: (0.4 + r() * 0.6).toFixed(2),
  }));
})();

export const AWALAN: Record<Nilai, string> = {
  ok: "Benar! ",
  near: "Hampir. ",
  bad: "Belum tepat. ",
};

/** Kapan kalimat ini muncul lagi setelah dijawab besok pagi. */
export const kapanLagi = (hasil: Nilai, hariIni: Date | null) =>
  ({
    ok: `Muncul lagi ${tanggal(hariIni, 4)}.`,
    near: "Muncul lagi besoknya.",
    bad: "Muncul lagi besoknya, mulai dari awal.",
  })[hasil];

/** Kartu di Ulang besok pagi: kalimat yang sama, dibetulkan sendiri. */
const KartuPagi = ({ k }: { k: Kesalahan }) => {
  const hasil = useLandingStore((s) => s.hasil);
  const hariIni = useHariIni();
  const [teks, setTeks] = useState("");
  const kartu = useRef<HTMLElement>(null);
  const pindahFokus = useRef(false);

  useEffect(() => {
    if (!pindahFokus.current) return;
    pindahFokus.current = false;
    kartu.current
      ?.querySelector<HTMLElement>(hasil ? ".btn" : "input")
      ?.focus({ preventScroll: true });
  }, [hasil]);

  const catat = (h: Nilai | null) => {
    pindahFokus.current = true;
    if (!h) setTeks("");
    useLandingStore.setState({ hasil: h });
  };

  return (
    <article ref={kartu} className="pagi-k">
      <p className="asal">
        <span>Ulang · {tanggal(hariIni, 1)}</span>
        <span>dari Main peran</span>
      </p>
      {hasil ? (
        <>
          <div className="betulan">
            <p className="kal" lang="en">
              {k.benar}
            </p>
            <TombolSuara teks={k.benar} />
          </div>
          <p className={`hasil ${hasil}`} role="status">
            {AWALAN[hasil]}
            {hasil !== "ok" && `Kamu menulis “${teks.trim()}”. `}
            {kapanLagi(hasil, hariIni)}
          </p>
          <p className="kecil">{k.kenapa}</p>
          <button type="button" className="btn" onClick={() => catat(null)}>
            Coba lagi
          </button>
        </>
      ) : (
        <>
          <KalimatSalah {...k} />
          <form
            className="isian"
            onSubmit={(e) => {
              e.preventDefault();
              if (teks.trim()) catat(nilai(k, teks.trim()));
            }}
          >
            <label className="sr" htmlFor="betul">
              Tulis yang benar
            </label>
            <input
              id="betul"
              lang="en"
              placeholder="Tulis yang benar"
              autoComplete="off"
              autoCapitalize="sentences"
              spellCheck={false}
              maxLength={80}
              value={teks}
              onChange={(e) => setTeks(e.target.value)}
            />
            <button type="submit" className="btn app" disabled={!teks.trim()}>
              Cek
            </button>
          </form>
        </>
      )}
    </article>
  );
};

/** Jadwal kalimat ini dari hari ini sampai dikuasai, paling banyak lima titik. */
const Jejak = () => {
  const hasil = useLandingStore((s) => s.hasil);
  const hariIni = useHariIni();
  const titik = jadwal(hasil)
    .filter((_, i, semua) => i < 4 || i === semua.length - 1)
    .slice(0, 5);
  return (
    <ol className="wrap jejak" aria-label="Jadwal ulang kalimat ini">
      {titik.map((t) => (
        <li
          key={t.hari}
          className={classNames(
            !t.betul && "x",
            t.label === "Dikuasai" && "akhir",
          )}
        >
          <i>{t.betul ? <LuCheck className="i" /> : <LuX className="i" />}</i>
          <span>
            <b>{t.hari ? tanggal(hariIni, t.hari, true) : "Hari ini"}</b>
            {t.label}
          </span>
        </li>
      ))}
    </ol>
  );
};

/** Kalimat yang salah di kedai disimpan semalaman, lalu diulang besok pagi.
 * Gerakannya di langit.ts; tanpa gerakan, semuanya tampil berurutan. */
const Malam = () => {
  const bagian = useRef<HTMLElement>(null);
  const salah = useLandingStore((s) => s.salah);
  const hariIni = useHariIni();
  const k = salah[0] ?? CONTOH;

  // Kalimat lain berarti elemen kartu yang baru, jadi ceritanya dipasang ulang.
  useEffect(() => pasangLangit(bagian.current!), [k.salah]);

  return (
    <section ref={bagian} className="ganti gelap" id="cara-kerja">
      <div className="pentas">
        <div className="langit senja" />
        <div className="langit malam">
          <svg
            className="bintang"
            viewBox="0 0 1280 480"
            preserveAspectRatio="xMidYMid slice"
            fill="#fff"
            aria-hidden="true"
          >
            {BINTANG.map((b, i) => (
              <circle key={i} {...b} />
            ))}
          </svg>
        </div>
        <div className="langit pagi" />
        <div className="surya" />
        <div className="bulan" />
        <Atap />
        <div className="wrap isi-g">
          <div>
            <p className="jam">Hari ini, 20.10</p>
            <h2>Yang salah hari ini, besok ditanya lagi.</h2>
            <div className="tahap-g">
              <p>
                Waktu ngobrol, kamu dibiarkan bicara sampai selesai. Koreksinya
                baru muncul di akhir, lengkap dengan alasannya.
              </p>
              <p>
                Malamnya kamu tidur saja. Kalimat tadi sudah tersimpan di Buku
                kesalahanku, jadi nggak perlu dicatat sendiri.
              </p>
              <p>
                Besoknya kalimat itu muncul di menu Ulang, dan kamu yang
                membetulkan. Kalau benar, munculnya makin jarang.
              </p>
            </div>
          </div>
          <div className="ruang">
            <article className="slip">
              <p className="asal">
                <span>
                  {salah.length
                    ? "Kalimatmu di kedai tadi"
                    : "Contoh dari kedai tadi"}
                </span>
                <span>{tanggal(hariIni, 0, true)}</span>
              </p>
              <KalimatSalah {...k} />
              <p>{k.kenapa}</p>
            </article>
            <div className="buku-k" aria-hidden="true">
              <svg viewBox="0 0 150 138">
                <path
                  d="M22 14h106q10 0 10 10v90q0 10-10 10H22q-12 0-12-12V26q0-12 12-12z"
                  fill="#2b62d9"
                />
                <path
                  d="M10 112q0-12 12-12h116v14q0 10-10 10H22q-12 0-12-12z"
                  fill="#fff"
                />
                <path d="M22 100h116v5H20q-6 0-9 4 2-9 11-9z" fill="#1c469f" />
                <path d="M96 14h20v46l-10-9-10 9z" fill="#ffc21a" />
                <path
                  d="M34 44h46M34 60h34"
                  stroke="#fff"
                  strokeWidth="7"
                  strokeLinecap="round"
                />
              </svg>
              Buku kesalahanku
            </div>
            <KartuPagi key={k.salah} k={k} />
          </div>
        </div>
        <Jejak />
      </div>
    </section>
  );
};

export default Malam;
