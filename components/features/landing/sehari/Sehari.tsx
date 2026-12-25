"use client";

import React, { useEffect, useRef, useState } from "react";

import Gegi from "@/components/brand/Gegi";

import { type IdLangkah, LANGKAH, type Menit, PILIHAN_MENIT } from "../data";
import { gerakanMinimal } from "../gerak";
import { panah } from "../panah";
import { hentikanSuara } from "../suara";
import TombolWa from "../TombolWa";
import { useLandingStore } from "../useLandingStore";
import Busur from "./Busur";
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
  { id: "gelap", nama: "Gelap", warna: "#13161b" },
  { id: "retro", nama: "Retro", warna: "#f3e9d2" },
  { id: "buku", nama: "Buku tulis", warna: "#1f6b43" },
];

/** Yang tampil di HP: Rencana, satu langkah, atau layar "beres". */
type LayarKini = "rencana" | "beres" | IdLangkah;

const langkahUntuk = (menit: Menit) => LANGKAH.filter((l) => l.menit <= menit);

interface RadioProps<T> {
  label: string;
  className: string;
  isi: { nilai: T; teks: React.ReactNode }[];
  dipilih: T;
  pilih: (nilai: T) => void;
}

const Radio = <T extends string | number>({
  label,
  className,
  isi,
  dipilih,
  pilih,
}: RadioProps<T>) => (
  <div
    className={className}
    role="radiogroup"
    aria-labelledby={label}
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

/** Memuat foto komputer dan HP satu tema sebelum dipakai, supaya keduanya
 * berganti bersamaan. */
const muatFoto = (tema: string, komputer: boolean) =>
  Promise.all(
    [`rencana-${tema}`, ...(komputer ? [`rencana-${tema}-desktop`] : [])].map(
      (f) => {
        const foto = new Image();
        foto.src = `/landing/${f}.webp`;
        return foto.decode().catch(() => {});
      },
    ),
  );

/** Satu hari belajar: HP-nya bisa dipakai, dan setiap langkah yang selesai ikut
 * tercentang di komputer dan di daftar langkahnya. */
const Sehari = ({ wa }: { wa: string }) => {
  const menit = useLandingStore((s) => s.menit);
  const [beres, setBeres] = useState<IdLangkah[]>([]);
  const [layar, setLayar] = useState<LayarKini>("rencana");
  const [depan, setDepan] = useState<IdLangkah>("ulang");
  /** Langkah di layar sudah dijawab; `fokus`: tombol "Lanjut" difokuskan. */
  const [tuntas, setTuntas] = useState<{ fokus: boolean } | null>(null);
  /** Naik tiap layar HP dibuka, juga kalau langkahnya sama. */
  const [kunjungan, setKunjungan] = useState(0);
  const [tema, setTema] = useState(TEMA[0].id);
  const [temaTampil, setTemaTampil] = useState(tema);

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

  useEffect(() => {
    if (!pindahFokus.current) return;
    pindahFokus.current = false;
    hp.current
      ?.querySelector<HTMLElement>("h2, .mul")
      ?.focus({ preventScroll: true });
  }, [kunjungan]);

  const buka = (tujuan: LayarKini, fokus = true) => {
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

  const pilihMenit = (m: Menit) => {
    useLandingStore.setState({ menit: m });
    const daftar = langkahUntuk(m);
    const i = daftar.findIndex((l) => l.id === layar);
    if (i < 0) {
      setDepan((belum(0, beres, daftar) ?? daftar[0]).id);
      buka("rencana", false);
    } else if (tuntas) putarKe(belum(i + 1, beres, daftar));
  };

  const pilihTema = async (id: string) => {
    setTema(id);
    temaDiminta.current = id;
    const komputer = bagian.current!.querySelector<HTMLElement>(".km")!;
    await muatFoto(id, !!komputer.offsetParent);
    if (temaDiminta.current !== id) return;
    setTemaTampil(id);
    if (gerakanMinimal()) return;
    bagian.current
      ?.querySelectorAll(".alat")
      .forEach((a) => a.animate([{ opacity: 0.3 }, { opacity: 1 }], 280));
  };

  const berikut = belum(kini + 1);
  const Isi = kini < 0 ? null : ISI_LANGKAH[langkah[kini].id];

  return (
    <section ref={bagian} className="sehari" id="sehari" data-tema={temaTampil}>
      <div className="wrap">
        <div className="kepala">
          <div>
            <h2>Tekan Mulai. Urutannya sudah disiapkan.</h2>
            <p className="lead" aria-live="polite">
              {layar === "rencana" && (
                <>
                  HP ini bisa dipakai. Selesaikan satu langkah
                  <span className="hp-tidak">
                    , dan rencana di komputer ikut tercentang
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
            <Komputer
              hari={hari}
              tema={TEMA.find((t) => t.id === temaTampil)!.nama}
              mulai={mulai}
              buka={(i) => {
                if (jumlah === n) setBeres([]);
                buka(langkah[i].id);
              }}
            />
            <div className="tm">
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
                Jawaban di HP ini contoh tetap.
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
                  <div className="awl">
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
                          Di aplikasi, isinya diambil dari level dan salahmu
                          sendiri.
                        </p>
                        <button type="button" className="btn" onClick={ulangi}>
                          Ulangi dari awal
                        </button>
                      </div>
                    </div>
                    <div className="bwh">
                      <TombolWa wa={wa} className="btn app">
                        Minta akses
                      </TombolWa>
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
