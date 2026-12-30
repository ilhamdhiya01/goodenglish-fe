"use client";

import classNames from "classnames";
import React, { useEffect, useRef, useState } from "react";
import {
  LuBookOpenText,
  LuHourglass,
  LuLightbulb,
  LuMic,
  LuMicOff,
  LuPause,
  LuPlay,
  LuVolume2,
} from "react-icons/lu";

import Gegi from "@/components/brand/Gegi";
import PlayPulse from "@/components/ui/play-pulse/PlayPulse";
import { MENIT_NGOBROL, TOPIK } from "@/const/ngobrol.constant";
import { useMediaQuery } from "@/lib/hooks/useMediaQuery";

import { gerakanMinimal } from "./gerak";
import {
  AWALAN,
  JALAN,
  type Keadaan,
  KOREKSI,
  TAMPILAN,
  UCAPAN,
} from "./isiNgobrol";
import { panah } from "./panah";
import { hentikanSuara, ucap, useSedangBunyi } from "./suara";

const SUARA = "ngobrol-live";
const ULANG = "ngobrol-live-ulang";
/** Contoh yang diam: AI baru bertanya, jadi giliran dan bantuannya terlihat. */
const DIAM = 2;

const Gelombang = () => (
  <span className="gelombang" aria-hidden="true">
    {[7, 14, 10, 16, 8].map((h, i) => (
      <i key={h} style={{ height: h, animationDelay: `${i * 0.1}s` }} />
    ))}
  </span>
);

const IKON: Record<Keadaan | "jeda", React.ReactNode> = {
  siap: <LuVolume2 className="i" />,
  ai: <LuVolume2 className="i" />,
  aku: <Gelombang />,
  pikir: <LuHourglass className="i" />,
  lama: <LuMic className="i" />,
  jeda: <LuMicOff className="i" />,
};

/** Kata yang muncul satu per satu selagi diucapkan. */
const Diucapkan = ({ teks }: { teks: string }) => {
  const kata = teks.split(" ");
  const [n, setN] = useState(gerakanMinimal() ? kata.length : 1);
  useEffect(() => {
    if (n >= kata.length) return;
    const t = setTimeout(() => setN(n + 1), 260);
    return () => clearTimeout(t);
  }, [n, kata.length]);
  return (
    <>
      <span className="sr">{teks}</span>
      <span aria-hidden="true">
        {kata.slice(0, n).join(" ")}
        {/* Tempatnya disediakan dari awal, supaya gelembungnya tidak melompat. */}
        <span className="nanti"> {kata.slice(n).join(" ")}</span>
      </span>
    </>
  );
};

/** Obrolan suara langsung dengan AI, lalu catatan koreksinya. */
const NgobrolLive = () => {
  const sempit = useMediaQuery("(max-width: 699px)");
  const [tab, setTab] = useState(0);
  // -1 = diam (belum diputar atau sudah selesai).
  const [ke, setKe] = useState(-1);
  const [jeda, setJeda] = useState(false);
  const [arti, setArti] = useState(false);
  const [bantu, setBantu] = useState(false);
  const bunyi = useSedangBunyi(SUARA);
  const diulang = useSedangBunyi(ULANG);
  const kotak = useRef<HTMLDivElement>(null);
  const tabKoreksi = useRef<HTMLButtonElement>(null);
  const tombolPutar = useRef<HTMLButtonElement>(null);
  const tombolJeda = useRef<HTMLButtonElement>(null);
  // Tombol yang sedang difokus akan hilang: fokusnya pindah ke penggantinya.
  const pindah = useRef(false);

  const jalan = ke >= 0;
  const langkah = jalan ? JALAN[ke] : null;
  const kini = langkah?.ucapan ?? DIAM;
  const keadaan: Keadaan | "jeda" = jeda
    ? "jeda"
    : (langkah?.keadaan ?? "siap");
  const { status, petunjuk } = TAMPILAN[keadaan];

  useEffect(() => {
    if (!pindah.current) return;
    pindah.current = false;
    (jalan ? tombolJeda : tombolPutar).current?.focus({ preventScroll: true });
  }, [jalan]);

  const pergi = (i: number) => {
    const fokus = document.activeElement;
    pindah.current =
      !!fokus &&
      ((i === 0 && fokus === tombolPutar.current) ||
        (i >= JALAN.length && !sempit && fokus === tombolJeda.current));
    setArti(false);
    setBantu(false);
    setJeda(false);
    if (i >= JALAN.length) {
      hentikanSuara();
      setKe(-1);
      if (kotak.current?.contains(document.activeElement) && sempit)
        tabKoreksi.current?.focus({ preventScroll: true });
      setTab(1);
      return;
    }
    setKe(i);
    const l = JALAN[i];
    if (l.ms) hentikanSuara();
    else {
      const u = UCAPAN[l.ucapan];
      ucap(u.en, SUARA, {
        selesai: () => pergi(i + 1),
        suara: u.siapa === "AI" ? "am_michael" : "af_heart",
      });
    }
  };
  const berhenti = () => {
    hentikanSuara();
    if (jalan) setJeda(true);
  };

  // Giliran yang tidak bersuara lewat sendiri.
  const ms = jeda ? undefined : langkah?.ms;
  const lanjutkan = useRef(pergi);
  useEffect(() => {
    lanjutkan.current = pergi;
  });
  useEffect(() => {
    if (!ms) return;
    const t = setTimeout(() => lanjutkan.current(ke + 1), ms);
    return () => clearTimeout(t);
  }, [ms, ke]);

  // Suara lain di halaman ini diputar: contohnya dijeda.
  const terpotong = jalan && !jeda && !langkah?.ms && !bunyi;
  useEffect(() => {
    if (!terpotong) return;
    const t = setTimeout(() => setJeda(true), 250);
    return () => clearTimeout(t);
  }, [terpotong]);

  const awalan = !arti && (bantu || keadaan === "lama") && AWALAN[kini];
  // Ucapan terbaru dan satu sebelumnya, yang memberi tempat saat bantuan dibuka.
  const dari = arti || awalan ? kini : Math.max(0, kini - 1);
  const bola = jeda
    ? "Lanjut"
    : keadaan === "siap"
      ? "Putar contoh obrolan"
      : keadaan === "ai"
        ? "Sela AI"
        : "Selesai bicara";

  const pilihTab = (i: number) => {
    if (i === 1) berhenti();
    setTab(i);
  };

  return (
    <section className="live gelap" id="ngobrol-live">
      <div className="wrap">
        <div className="kepala">
          <div>
            <p className="merek">
              <span>Ngobrol Live</span>{" "}
              <span className="pkt">Ada di Premium</span>
            </p>
            <h2>Ngobrol langsung sama AI, pakai suaramu.</h2>
          </div>
          <p className="lead">
            Yang di atas tadi Main peran: ada situasinya, dan boleh diketik. Di
            sini kamu cukup pilih topik, lalu langsung bicara, mirip teleponan.
          </p>
        </div>

        <div
          className="tab-l"
          role="tablist"
          aria-label="Contoh Ngobrol Live"
          onKeyDown={panah(pilihTab)}
        >
          {["Waktu ngobrol", "Setelah selesai"].map((nama, i) => (
            <button
              key={nama}
              ref={i ? tabKoreksi : undefined}
              type="button"
              role="tab"
              id={`live-t${i}`}
              aria-controls={`live-p${i}`}
              aria-selected={tab === i}
              tabIndex={tab === i ? 0 : -1}
              onClick={() => pilihTab(i)}
            >
              {nama}
            </button>
          ))}
        </div>

        <div className="dua-l">
          <div
            ref={kotak}
            className={classNames("telepon", tab !== 0 && "tutup-hp")}
            id="live-p0"
            role={sempit ? "tabpanel" : "group"}
            aria-label={sempit ? undefined : "Contoh waktu ngobrol"}
            aria-labelledby={sempit ? "live-t0" : undefined}
          >
            <div className="topik">
              <p>
                <b>{TOPIK[0].nama}</b> maks. {MENIT_NGOBROL} menit
              </p>
              {jalan && (
                <button
                  ref={tombolJeda}
                  type="button"
                  className="tb"
                  onClick={() => (jeda ? pergi(ke) : berhenti())}
                >
                  {jeda ? <LuPlay className="i" /> : <LuPause className="i" />}
                  {jeda ? "Lanjut" : "Jeda"}
                </button>
              )}
            </div>
            <div className="bola">
              <PlayPulse
                playing={diulang || (bunyi && keadaan === "ai")}
                preparing={keadaan === "pikir"}
                label={bola}
                onClick={() =>
                  jeda ? pergi(ke) : jalan ? pergi(ke + 1) : pergi(0)
                }
                size={sempit ? 96 : 112}
                idleSize={sempit ? 96 : 112}
              />
              <div className="kabar-l">
                <p className="sr" role="status">
                  {jalan && status}
                </p>
                {jalan ? (
                  <>
                    <p
                      className={classNames("st", `st-${keadaan}`)}
                      aria-hidden="true"
                    >
                      {IKON[keadaan]}
                      {status}
                    </p>
                    <p className="pt-l">{petunjuk}</p>
                  </>
                ) : (
                  <button
                    ref={tombolPutar}
                    type="button"
                    className="btn cta"
                    onClick={() => pergi(0)}
                  >
                    <LuPlay className="i" />
                    Dengar contohnya
                  </button>
                )}
              </div>
            </div>
            <ol className="obrol">
              {UCAPAN.slice(dari, kini + 1).map((u) => {
                const baru = u === UCAPAN[kini];
                return (
                  <li
                    key={u.en}
                    className={classNames(
                      u.siapa === "Kamu" && "aku",
                      !baru && "lalu",
                    )}
                  >
                    <p>
                      <span className="sr">{u.siapa}: </span>
                      <span lang="en">
                        {baru && keadaan === "aku" ? (
                          <Diucapkan teks={u.en} />
                        ) : (
                          u.en
                        )}
                      </span>
                      {baru && arti && <small>{u.id}</small>}
                    </p>
                    {baru && u.siapa === "AI" && (
                      <div className="bantuan">
                        <button
                          type="button"
                          className="tb"
                          onClick={() => {
                            berhenti();
                            ucap(u.en, ULANG, {
                              suara: "am_michael",
                            });
                          }}
                        >
                          <LuVolume2 className="i" />
                          Ulangi
                        </button>
                        <button
                          type="button"
                          className="tb"
                          aria-expanded={arti}
                          onClick={() => {
                            if (!arti) berhenti();
                            setArti(!arti);
                            setBantu(false);
                          }}
                        >
                          <LuBookOpenText className="i" />
                          Arti
                        </button>
                        <button
                          type="button"
                          className="tb"
                          aria-expanded={!!awalan}
                          onClick={() => {
                            if (!bantu) berhenti();
                            setBantu(!bantu);
                            setArti(false);
                          }}
                        >
                          <LuLightbulb className="i" />
                          Bantu aku
                        </button>
                      </div>
                    )}
                  </li>
                );
              })}
              {awalan && (
                <li className="awalan">
                  <span>Ucapkan salah satu</span>
                  {awalan.map((a) => (
                    <p key={a} lang="en">
                      {a}
                    </p>
                  ))}
                </li>
              )}
            </ol>
          </div>

          <div
            className={classNames(
              "catatan",
              tab !== 1 && "tutup-hp",
              jalan && "tunggu",
            )}
            id="live-p1"
            role={sempit ? "tabpanel" : "group"}
            aria-label={sempit ? undefined : "Contoh catatan setelah selesai"}
            aria-labelledby={sempit ? "live-t1" : undefined}
          >
            <div className="judul-c">
              <Gegi mood="senang" size={72} lazy />
              <div>
                <p>Setelah obrolannya selesai</p>
                <h3>
                  {jalan
                    ? "Catatannya muncul di sini"
                    : `${KOREKSI.length} bagian perlu dibetulkan`}
                </h3>
              </div>
            </div>
            <ul key={String(jalan)} aria-hidden={jalan || undefined}>
              {KOREKSI.map((k) => (
                <li key={k.alasan}>
                  <p lang="en" className="sl">
                    <span className="sr" lang="id">
                      Kamu bilang:{" "}
                    </span>
                    {k.salah.map(([teks, beda], i) => (
                      <React.Fragment key={i}>
                        {i > 0 && " "}
                        {!beda ? (
                          teks
                        ) : teks ? (
                          <del>{teks}</del>
                        ) : (
                          <span className="kurang">
                            <span aria-hidden="true">___</span>
                            <span className="sr" lang="id">
                              (kurang kata)
                            </span>
                          </span>
                        )}
                      </React.Fragment>
                    ))}
                  </p>
                  <p lang="en" className="bn">
                    <span className="sr" lang="id">
                      Yang benar:{" "}
                    </span>
                    {k.benar.map(([teks, beda], i) => (
                      <React.Fragment key={i}>
                        {i > 0 && " "}
                        {beda ? <ins>{teks}</ins> : teks}
                      </React.Fragment>
                    ))}
                  </p>
                  <p className="al">{k.alasan}</p>
                </li>
              ))}
            </ul>
            <p className="kaki-c" aria-hidden={jalan || undefined}>
              Koreksinya masuk Buku kesalahanku dan muncul lagi di Ulang. AI
              bisa salah dengar. Kalau itu bukan ucapanmu, hapus saja.
            </p>
          </div>
        </div>
        <p className="topik-lain">
          Ada {TOPIK.length} pilihan topik:{" "}
          {TOPIK.slice(0, -1)
            .map((t) => t.nama)
            .join(", ")}
          , atau {TOPIK.at(-1)!.nama}.
        </p>
      </div>
    </section>
  );
};

export default NgobrolLive;
