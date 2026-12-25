"use client";

import classNames from "classnames";
import React, { useEffect, useRef, useState } from "react";

import Gegi from "@/components/brand/Gegi";

import { LEVEL } from "./data";

/** Lima level sebagai tangga, lalu bukti belajarnya. */
const Level = () => {
  const tangga = useRef<HTMLOListElement>(null);
  /** Tangganya sudah terlihat, jadi naik satu per satu. */
  const [tiba, setTiba] = useState(false);

  useEffect(() => {
    const amati = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setTiba(true);
        amati.disconnect();
      },
      { threshold: 0.35 },
    );
    amati.observe(tangga.current!);
    return () => amati.disconnect();
  }, []);

  return (
    <section className="naik" id="level">
      <div className="wrap">
        <div className="kepala">
          <h2>44 minggu, dari kenalan sampai negosiasi.</h2>
          <p className="lead">
            Lima level yang dirancang mengacu pada CEFR. Belum tahu levelmu?
            Mulai dari tes penempatan.
          </p>
        </div>
        <ol ref={tangga} className={classNames("tangga", tiba && "tiba")}>
          {LEVEL.map((l, i) => (
            <li
              key={l.nama}
              style={
                {
                  "--n": i + 1,
                  "--w": l.latar,
                  "--c": l.teks,
                } as React.CSSProperties
              }
            >
              <b>{l.nama}</b>
              <span>{l.minggu} minggu</span>
              <em>{l.contoh}</em>
              {i === 0 && <Gegi mood="senang" size={300} className="dasar" />}
              {i === LEVEL.length - 1 && (
                <Gegi mood="berhasil" size={300} className="puncak" />
              )}
            </li>
          ))}
        </ol>
        <div className="bukti">
          <figure>
            <div className="prog">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/landing/progres.webp"
                alt="Halaman Progres: streak, menit belajar, kata hafal, dan kalender aktivitas 12 minggu"
                width={640}
                height={1385}
                loading="lazy"
              />
            </div>
            <figcaption>Halaman Progres, dengan data contoh.</figcaption>
          </figure>
          <ul className="syarat">
            <li>
              <b>Tiap minggu ada checkpoint</b>
              <span>Kosakata, grammar, menyimak, dan satu tugas nyata.</span>
            </li>
            <li>
              <b>Tiap level ada ujian akhir</b>
              <span>
                Lulus kalau totalnya minimal 75% dan tiap bagian minimal 60%.
              </span>
            </li>
            <li>
              <b>Lulus, sertifikatnya bisa diunduh</b>
              <span>
                Diterbitkan GoodEnglish sebagai tanda lulus level, bukan
                sertifikat lembaga tes resmi.
              </span>
            </li>
          </ul>
          <figure className="sertif">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/landing/sertifikat.webp"
              alt="Contoh sertifikat kelulusan level dari GoodEnglish"
              width={1000}
              height={706}
              loading="lazy"
            />
          </figure>
        </div>
      </div>
    </section>
  );
};

export default Level;
