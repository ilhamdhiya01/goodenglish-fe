"use client";

import classNames from "classnames";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";

import Gegi, { type GegiMood } from "@/components/brand/Gegi";
import { ROUTES } from "@/routes";

import { type Fakta, fakta } from "./data";
import { GambarKedai, Gelas } from "./GambarKedai";
import { gerakanMinimal } from "./gerak";
import { keBesok } from "./langit";
import { bersih, CONTOH, GILIRAN, PENUTUP, periksa } from "./periksa";
import Tenda from "./Tenda";
import TombolSuara from "./TombolSuara";
import TombolWa from "./TombolWa";
import { useLandingStore } from "./useLandingStore";

const WAJAH: GegiMood[] = ["bicara", "senang", "bangga"];
const AJAKAN = "Ketik jawabanmu";

/** Contoh kalimat yang terketik sendiri di kolom kosong. */
const useTerketik = (teks: string, jalan: boolean) => {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!jalan || gerakanMinimal()) return;
    const id = setInterval(() => setN((x) => (x + 1) % (teks.length + 22)), 95);
    return () => clearInterval(id);
  }, [teks, jalan]);
  if (!jalan || !n) return AJAKAN;
  return teks.slice(0, n) + (n < teks.length ? "|" : "");
};

interface IsianProps {
  contoh: string;
  /** Kalimat terakhirnya tidak dikenali. */
  asing: boolean;
  kirim: (teks: string) => void;
}

const Isian = ({ contoh, asing, kirim }: IsianProps) => {
  const [teks, setTeks] = useState("");
  const [disentuh, setDisentuh] = useState(false);
  const ref = useRef<HTMLInputElement>(null);
  const placeholder = useTerketik(contoh, !disentuh);
  return (
    <form
      className="isian"
      onSubmit={(e) => {
        e.preventDefault();
        if (!teks.trim()) return;
        ref.current?.focus({ preventScroll: true });
        kirim(teks.trim());
      }}
    >
      <label className="sr" htmlFor="jawab">
        Atau ketik jawabanmu dalam bahasa Inggris
      </label>
      <input
        ref={ref}
        id="jawab"
        lang="en"
        placeholder={placeholder}
        autoComplete="off"
        autoCapitalize="sentences"
        spellCheck={false}
        maxLength={80}
        aria-invalid={asing || undefined}
        value={teks}
        onFocus={() => setDisentuh(true)}
        onChange={(e) => setTeks(e.target.value)}
      />
      <button type="submit" className="btn app" disabled={!teks.trim()}>
        Kirim
      </button>
    </form>
  );
};

/** Struk: semua yang perlu dibetulkan dari obrolan tadi. */
const Struk = ({ ulangi }: { ulangi: () => void }) => {
  const salah = useLandingStore((s) => s.salah);
  return (
    <div className="struk">
      <p className="jd">
        Struk obrolanmu <span>2 giliran</span>
      </p>
      {!salah.length && (
        <p>
          Pesananmu jelas, tidak ada yang perlu dibetulkan. Supaya lanjutannya
          tetap kelihatan, kita pinjam satu contoh.
        </p>
      )}
      <ul>
        {(salah.length ? salah : [CONTOH]).map((k) => (
          <li key={k.giliran}>
            <s lang="en">{k.salah}</s>
            <b lang="en">{k.benar}</b>
            <span className="kecil">{k.kenapa}</span>
          </li>
        ))}
      </ul>
      <button type="button" className="btn app" onClick={keBesok}>
        Lihat besok paginya
      </button>
      <button type="button" className="btn" onClick={ulangi}>
        Pesan lagi
      </button>
    </div>
  );
};

const DaftarFakta = ({ isi }: { isi: Fakta[] }) => (
  <div className="meja">
    <ul className="wrap fakta">
      {isi.map((f) => (
        <li key={f.judul}>
          <b>{f.judul}</b>
          <span>{f.isi}</span>
        </li>
      ))}
    </ul>
  </div>
);

interface KedaiProps {
  wa: string;
  simulasi: boolean;
}

/** Pembuka: pesan kopi ke Gegi dalam bahasa Inggris. Naskahnya tetap
 * (periksa.ts); kesalahannya dibawa ke "besok pagi" di bagian berikutnya. */
const Kedai = ({ wa, simulasi }: KedaiProps) => {
  /** Giliran yang sudah selesai. */
  const [ke, setKe] = useState(0);
  const [terakhir, setTerakhir] = useState("");
  const [asing, setAsing] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const gegi = useRef<HTMLSpanElement>(null);
  const pindahFokus = useRef(false);

  useEffect(() => {
    if (!pindahFokus.current) return;
    pindahFokus.current = false;
    panel.current
      ?.querySelector<HTMLElement>("button")
      ?.focus({ preventScroll: true });
  }, [ke]);

  const kirim = (teks: string) => {
    const p = periksa(GILIRAN[ke], teks);
    setAsing(!p);
    setTerakhir(p ? bersih(teks) : "");
    if (!p) return;
    const { salah, benar, kenapa } = p;
    useLandingStore.setState((s) => ({
      hasil: null,
      ...(salah &&
        kenapa && {
          salah: [...s.salah, { salah, benar, kenapa, giliran: ke }],
        }),
    }));
    pindahFokus.current = true;
    setKe(ke + 1);
    if (!gerakanMinimal())
      gegi.current?.animate(
        [
          { transform: "scale(1.06, 0.9)" },
          {
            transform: "translateY(-26px) scale(0.97, 1.04)",
            offset: 0.45,
          },
          { transform: "none" },
        ],
        { duration: 600, easing: "cubic-bezier(0.2, 0.7, 0.2, 1)" },
      );
  };

  const ulangi = () => {
    useLandingStore.setState({ salah: [], hasil: null });
    pindahFokus.current = true;
    setTerakhir("");
    setKe(0);
  };

  const g = GILIRAN[ke];
  const { gegi: kata, arti } = g ?? PENUTUP;

  return (
    <section className="kedai gelap" id="awal">
      <Tenda id="atas" turun={11} />
      <div className="wrap lantai">
        <div className="kata">
          <h1>Latihan ngomong Inggris sebelum ngomong beneran.</h1>
          <p className="lead">
            Aplikasi belajar bahasa Inggris untuk orang Indonesia dewasa.
            Ngobrol dengan AI, lihat koreksinya, lalu ulangi yang salah sampai
            kamu kuasai.
          </p>
        </div>
        <div className="bar">
          <GambarKedai />
          <span
            ref={gegi}
            className="gegi napas"
            role="img"
            aria-label="Gegi, burung maskot GoodEnglish, menjaga kedai kopi"
          >
            <Gegi mood={WAJAH[ke]} size={300} />
          </span>
          <div className="ucapan muncul" key={ke}>
            <div>
              <b lang="en">{kata}</b>
              <small>{arti}</small>
            </div>
            <TombolSuara teks={kata} label="Dengarkan Gegi" />
          </div>
          <Gelas no={1} saji={ke > 0} />
          <Gelas no={2} saji={ke > 0} />
          <span className="slab" />
        </div>
        <div
          ref={panel}
          className={classNames("giliran", !g && "cetak")}
          role="group"
          aria-label="Coba pesan kopi dalam bahasa Inggris"
        >
          {g ? (
            <>
              {terakhir && (
                <p className="kubilang" lang="en">
                  <span className="sr">Kamu: </span>
                  {terakhir}
                </p>
              )}
              <p className="tugas">
                {g.tugas}
                <span>{ke + 1} dari 2</span>
              </p>
              <div className="jawab">
                {g.pilih.map((p) => (
                  <button
                    key={p}
                    type="button"
                    className="p"
                    lang="en"
                    onClick={() => kirim(p)}
                  >
                    {p}
                  </button>
                ))}
                <Isian
                  key={ke}
                  contoh={g.pilih[0]}
                  asing={asing}
                  kirim={kirim}
                />
                {asing && (
                  <p className="asing" role="alert">
                    Contoh ini belum mengenali kalimat itu, jadi tidak dinilai.
                    Coba lebih singkat, atau pilih di atas. Di aplikasi, AI
                    membalas kalimatmu sendiri.
                  </p>
                )}
              </div>
            </>
          ) : (
            <Struk ulangi={ulangi} />
          )}
        </div>
        <div className="aksi">
          <TombolWa wa={wa}>Minta akses lewat WhatsApp</TombolWa>
          <Link className="btn garis" href={ROUTES.ACCESS} prefetch={false}>
            Sudah punya akses? Masuk
          </Link>
        </div>
        <p className="sr" role="status">
          {ke > 0 && `Gegi: ${kata}`}
        </p>
      </div>
      <DaftarFakta isi={fakta(simulasi)} />
    </section>
  );
};

export default Kedai;
