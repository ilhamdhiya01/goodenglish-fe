"use client";

import classNames from "classnames";
import React, { useEffect, useRef, useState } from "react";

import Gegi from "@/components/brand/Gegi";
import { useMediaQuery } from "@/lib/hooks/useMediaQuery";

import { type IdLangkah, LANGKAH, type Menit, PILIHAN_MENIT } from "../data";
import { bergerak } from "../gerak";
import { panah } from "../panah";
import { hentikanSuara } from "../suara";
import Busur from "./Busur";
import { geserBola, muatTema, pamit, pudarkan } from "./gerak";
import { ISI_LANGKAH } from "./IsiLangkah";
import Komputer from "./Komputer";
import { LayarContext } from "./Layar";
import {
  ajakanMulai,
  Bola,
  type Hari,
  Hitungan,
  jumlahBeres,
  OrbitHari,
  Sapaan,
  TabRencana,
} from "./Rencana";

const TEMA = [
  { id: "terang", nama: "Terang", warna: "#b5532f" },
  { id: "gelap", nama: "Gelap", warna: "#1b1917" },
  { id: "retro", nama: "Retro", warna: "#f3e9d2" },
  { id: "buku", nama: "Buku tulis", warna: "#1f6b43" },
];

/** Alat besar di sebelah HP. */
type Perangkat = "komputer" | "tablet";

const PERANGKAT: { id: Perangkat; nama: string; gambar: string }[] = [
  {
    id: "komputer",
    nama: "Komputer",
    gambar:
      "M4.5 4h15a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-15a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM8.5 20.5h7M12 17v3.5",
  },
  {
    id: "tablet",
    nama: "Tablet",
    gambar:
      "M5.6 4.5h12.8A2.6 2.6 0 0 1 21 7.1v9.8a2.6 2.6 0 0 1-2.6 2.6H5.6A2.6 2.6 0 0 1 3 16.9V7.1a2.6 2.6 0 0 1 2.6-2.6zM18 11v2",
  },
];

/** Yang tampil di HP: Rencana, satu langkah, atau layar "beres". */
type LayarKini = "rencana" | "beres" | IdLangkah;

const langkahUntuk = (menit: Menit) => LANGKAH.filter((l) => l.menit <= menit);

interface RadioProps<T> {
  /** `id` tulisan yang menamai pilihannya; `nama` kalau tulisannya tidak ada. */
  label?: string;
  nama?: string;
  id?: string;
  className: string;
  isi: { nilai: T; teks: React.ReactNode }[];
  dipilih: T;
  pilih: (nilai: T) => void;
}

const Radio = <T extends string | number>({
  label,
  nama,
  id,
  className,
  isi,
  dipilih,
  pilih,
}: RadioProps<T>) => (
  <div
    id={id}
    className={className}
    role="radiogroup"
    aria-labelledby={label}
    aria-label={nama}
    style={
      {
        "--j": isi.length,
        "--ke": isi.findIndex((x) => x.nilai === dipilih),
      } as React.CSSProperties
    }
    onKeyDown={panah((i) => pilih(isi[i].nilai))}
  >
    {isi.map(({ nilai, teks }) => (
      <button
        key={nilai}
        type="button"
        role="radio"
        aria-checked={nilai === dipilih}
        tabIndex={nilai === dipilih ? 0 : -1}
        onClick={() => pilih(nilai)}
      >
        {teks}
      </button>
    ))}
  </div>
);

/** Satu hari belajar: HP-nya bisa dipakai, dan setiap langkah yang selesai ikut
 * tercentang di komputer (atau tablet) dan di daftar langkahnya. */
const Sehari = () => {
  const [menit, setMenit] = useState<Menit>(25);
  const [beres, setBeres] = useState<IdLangkah[]>([]);
  const [layar, setLayar] = useState<LayarKini>("rencana");
  const [depan, setDepan] = useState<IdLangkah>("ulang");
  /** Langkah di layar sudah dijawab; `fokus`: tombol "Lanjut" difokuskan. */
  const [tuntas, setTuntas] = useState<{ fokus: boolean } | null>(null);
  /** Naik tiap layar HP dibuka, juga kalau langkahnya sama. */
  const [kunjungan, setKunjungan] = useState(0);
  /** Rencana di HP masuk dengan mendorong layar sebelumnya. */
  const [kembali, setKembali] = useState(false);
  const [tema, setTema] = useState(TEMA[0].id);
  const [temaTampil, setTemaTampil] = useState(tema);
  const [pilihan, setPilihan] = useState<Perangkat>("komputer");
  // Di layar tablet selalu tablet: tulisan di komputernya terlalu kecil.
  const layarTablet = useMediaQuery(
    "(min-width: 700px) and (max-width: 899px)",
  );
  const perangkat = layarTablet ? "tablet" : pilihan;

  const bagian = useRef<HTMLElement>(null);
  const hp = useRef<HTMLDivElement>(null);
  const pindahFokus = useRef(false);
  const temaDiminta = useRef(tema);
  const putar = useRef<ReturnType<typeof setTimeout>>(undefined);

  const langkah = langkahUntuk(menit);
  const n = langkah.length;
  const kini = langkah.findIndex((l) => l.id === layar);
  const hari: Hari = {
    langkah,
    beres,
    depan: Math.max(
      0,
      langkah.findIndex((l) => l.id === depan),
    ),
    menit,
  };
  const jumlah = jumlahBeres(hari);

  /** Langkah pertama yang belum selesai mulai dari nomor `dari`, berputar. */
  const belum = (dari: number, sudah = beres, daftar = langkah) =>
    [...daftar.slice(dari), ...daftar.slice(0, dari)].find(
      (l) => !sudah.includes(l.id),
    );

  useEffect(() => () => clearTimeout(putar.current), []);

  // Alat-alatnya masuk sekali, waktu bagian ini pertama kali terlihat.
  useEffect(() => {
    const el = bagian.current!;
    const pgg = el.querySelector(".pgg")!;
    if (!bergerak() || pgg.getBoundingClientRect().top <= window.innerHeight)
      return;
    el.classList.add("tunggu");
    const amati = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        el.classList.remove("tunggu");
        amati.disconnect();
      },
      { rootMargin: "0px 0px -22% 0px" },
    );
    amati.observe(pgg);
    return () => {
      amati.disconnect();
      el.classList.remove("tunggu");
    };
  }, []);

  useEffect(() => {
    if (!pindahFokus.current) return;
    pindahFokus.current = false;
    hp.current
      ?.querySelector<HTMLElement>("h2, .mul")
      ?.focus({ preventScroll: true });
  }, [kunjungan]);

  const buka = (tujuan: LayarKini, fokus = true) => {
    const nomor = (l: LayarKini) =>
      l === "beres" ? n : langkah.findIndex((x) => x.id === l);
    const pindah = layar !== "rencana" || tujuan !== "rencana";
    if (pindah) pamit(hp.current!, nomor(tujuan) < nomor(layar) ? -1 : 1);
    setKembali(pindah);
    hentikanSuara();
    clearTimeout(putar.current);
    setLayar(tujuan);
    setTuntas(null);
    setKunjungan(kunjungan + 1);
    pindahFokus.current = fokus;
    if (tujuan !== "rencana" && tujuan !== "beres") setDepan(tujuan);
  };

  /** Bola berikutnya berputar ke depan setelah centangnya terlihat. */
  const putarKe = (l?: { id: IdLangkah }) => {
    clearTimeout(putar.current);
    if (l) putar.current = setTimeout(() => setDepan(l.id), 750);
  };

  const selesaikan = (fokus = false) => {
    if (kini < 0) return;
    const sudah = [...new Set([...beres, langkah[kini].id])];
    setBeres(sudah);
    setTuntas((t) => t ?? { fokus });
    putarKe(belum(kini + 1, sudah));
  };

  const ulangi = () => {
    setBeres([]);
    setDepan("ulang");
    buka("rencana");
  };
  const mulai = () => {
    if (jumlah === n) setBeres([]);
    buka((jumlah === n ? langkah[0] : belum(0)!).id);
  };

  const pilihMenit = (m: Menit) =>
    geserBola(bagian.current!, () => {
      setMenit(m);
      const daftar = langkahUntuk(m);
      const i = daftar.findIndex((l) => l.id === layar);
      if (i < 0) {
        setDepan((belum(0, beres, daftar) ?? daftar[0]).id);
        buka("rencana", false);
      } else if (tuntas) putarKe(belum(i + 1, beres, daftar));
    });

  const pilihTema = async (id: string) => {
    setTema(id);
    temaDiminta.current = id;
    const besar = bagian.current!.querySelector<HTMLElement>(".km")!;
    const foto = [""];
    if (besar.offsetParent) foto.push("-tablet");
    if (besar.offsetParent && !layarTablet) foto.push("-desktop");
    await muatTema(
      id,
      foto.map((f) => `rencana-${id}${f}`),
    );
    if (temaDiminta.current !== id) return;
    pudarkan(bagian.current!, () => setTemaTampil(id));
  };

  const berikut = belum(kini + 1);
  const Isi = kini < 0 ? null : ISI_LANGKAH[langkah[kini].id];

  return (
    <section
      ref={bagian}
      className="sehari"
      id="sehari"
      data-tema={temaTampil}
      data-layar={perangkat}
    >
      <div className="wrap">
        <div className="kepala">
          <div>
            <h2>Nggak perlu mikir hari ini belajar apa.</h2>
            <p className="lead" aria-live="polite">
              {layar === "rencana" && (
                <>
                  HP ini bisa dipakai. Selesaikan satu langkah
                  <span className="hp-tidak">
                    , dan rencana di {perangkat} ikut tercentang
                  </span>
                  .
                </>
              )}
              {layar === "beres" && (
                <>
                  <b>Beres.</b> Besok, langkah barunya sudah siap.
                </>
              )}
              {kini >= 0 && (
                <>
                  <b>{langkah[kini].nama}</b>, langkah {kini + 1} dari {n}.
                  <span className="hp-tidak"> {langkah[kini].isi}</span>
                </>
              )}
            </p>
          </div>
          <div className="wkt">
            <p id="lama-belajar">Punya waktu berapa lama sehari?</p>
            <Radio
              label="lama-belajar"
              className="durasi"
              isi={PILIHAN_MENIT.map((m) => ({
                nilai: m,
                teks: `${m} menit`,
              }))}
              dipilih={menit}
              pilih={pilihMenit}
            />
          </div>
        </div>
        <div className="pgg">
          <div className="kiri">
            <div className="lyr">
              <Komputer
                hari={hari}
                perangkat={perangkat}
                tema={TEMA.find((t) => t.id === temaTampil)!.nama}
                mulai={mulai}
                buka={(i) => {
                  if (jumlah === n) setBeres([]);
                  buka(langkah[i].id);
                }}
              />
            </div>
            <div className="tm">
              <Radio
                id="ly"
                nama="Lihat di layar komputer atau tablet"
                className="durasi"
                isi={PERANGKAT.map((p) => ({
                  nilai: p.id,
                  teks: (
                    <>
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d={p.gambar} />
                      </svg>
                      {p.nama}
                    </>
                  ),
                }))}
                dipilih={pilihan}
                pilih={setPilihan}
              />
              <h3 id="pilih-tema">Bosan? Ganti temanya.</h3>
              <Radio
                label="pilih-tema"
                className="tema"
                isi={TEMA.map((t) => ({
                  nilai: t.id,
                  teks: (
                    <>
                      <span
                        style={{ background: t.warna }}
                        aria-hidden="true"
                      />
                      {t.nama}
                    </>
                  ),
                }))}
                dipilih={tema}
                pilih={pilihTema}
              />
              <p className="ket-l">
                <span className="hp-tidak">
                  Tampilannya mengikuti aplikasi asli.{" "}
                </span>
                Jawaban di HP ini contoh tetap. Langkah yang memakai AI ada di
                paket Premium.
              </p>
            </div>
          </div>
          <div className="tengah-t">
            <i className="cincin" aria-hidden="true" />
            <div className="tl alat">
              <div className="stt" aria-hidden="true">
                07.20
                <svg viewBox="0 0 20 10">
                  <rect
                    x=".6"
                    y=".6"
                    width="16.4"
                    height="8.8"
                    rx="2.4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.2"
                  />
                  <rect
                    x="2.4"
                    y="2.4"
                    width="10"
                    height="5.2"
                    rx="1"
                    fill="currentColor"
                  />
                  <path
                    d="M18.6 3.4v3.2"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <div
                ref={hp}
                className="apk"
                role="group"
                aria-label="Contoh aplikasi yang bisa dicoba"
              >
                {layar === "rencana" && (
                  <div className={classNames("awl", kembali && "msk")}>
                    <div className="ren">
                      <Sapaan id="hp" />
                      <p className="sub">
                        Senin · Minggu 1
                        <span className="hp-tidak">
                          {" "}
                          · Kenalan &amp; rutinitas harian
                        </span>
                      </p>
                      <button type="button" className="mul" onClick={mulai}>
                        {ajakanMulai(hari)}
                      </button>
                      <div className="tabs" aria-hidden="true">
                        <TabRencana />
                      </div>
                      <div className="isi-orbit" aria-hidden="true">
                        <Hitungan hari={hari} />
                        <OrbitHari hari={hari} />
                      </div>
                    </div>
                  </div>
                )}
                {layar === "beres" && (
                  <div className="lay msk">
                    <div className="isl">
                      <div className="usi">
                        <Gegi mood="berhasil" size={300} />
                        <h2 tabIndex={-1}>Hari ini beres.</h2>
                        <ul aria-hidden="true">
                          {langkah.map((l) => (
                            <li key={l.id} className="beres">
                              <Bola l={l} beres />
                            </li>
                          ))}
                        </ul>
                        <p>
                          Di aplikasi, isinya mengikuti level dan kesalahanmu
                          sendiri.
                        </p>
                        <button type="button" className="btn" onClick={ulangi}>
                          Ulangi dari awal
                        </button>
                      </div>
                    </div>
                    <div className="bwh">
                      <a className="btn app" href="#harga">
                        Lihat harga
                      </a>
                    </div>
                  </div>
                )}
                {Isi && (
                  <LayarContext.Provider
                    value={{
                      beres: jumlah,
                      semua: n,
                      tuntas: !!tuntas,
                      fokusLanjut: !!tuntas?.fokus,
                      lanjut: {
                        teks: berikut ? `Lanjut: ${berikut.nama}` : "Selesai",
                        buka: () => buka(berikut?.id ?? "beres"),
                      },
                    }}
                  >
                    <Isi key={kunjungan} selesaikan={selesaikan} />
                  </LayarContext.Provider>
                )}
              </div>
              <i className="grs" aria-hidden="true" />
            </div>
          </div>
          <Busur hari={hari} kini={kini} pilih={(i) => buka(langkah[i].id)} />
        </div>
      </div>
    </section>
  );
};

export default Sehari;
