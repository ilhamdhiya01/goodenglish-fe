"use client";

import React from "react";
import { LuChevronDown } from "react-icons/lu";

import { PAKET, PEMBUAT } from "@/const/kontak.constant";
import { useMediaQuery } from "@/lib/hooks/useMediaQuery";

import { PESAN } from "./TombolWa";

const LANGKAH = [
  {
    judul: "Chat admin",
    isi: "Pesannya sudah terisi, kamu tinggal tulis nama.",
  },
  {
    judul: "Bayar pakai QRIS",
    isi: "Kode QRIS-nya dikirim admin di chat itu juga.",
  },
  {
    judul: "Terima token",
    isi: "Token itu kode masukmu, dikirim setelah uangnya masuk. Jangan dibagikan, soalnya progresmu tersimpan di situ.",
  },
  {
    judul: "Masuk, lalu mulai",
    isi: "Gegi bantu kamu pilih tujuan, level, dan waktu belajar. Bingung levelnya? Ada tes penempatan.",
  },
];

/** Gambar hiasan, bukan kode QRIS sungguhan. */
const GambarQr = () => (
  <svg
    viewBox="0 0 11 11"
    shapeRendering="crispEdges"
    fill="#1f1e1d"
    aria-hidden="true"
  >
    <path d="M0 0h4v4H0zM7 0h4v4H7zM0 7h4v4H0zM5 1h1v2H5zM5 5h2v1H5zM8 5h1v2H8zM10 6h1v1h-1zM5 7h1v1H5zM7 8h2v1H7zM10 8h1v3h-1zM5 9h1v2H5zM8 10h1v1H8zM1 5h2v1H1z" />
    <path d="M1 1h2v2H1zM8 1h2v2H8zM1 8h2v2H1z" fill="#fff" />
    <path d="M1.6 1.6h.8v.8h-.8zM8.6 1.6h.8v.8h-.8zM1.6 8.6h.8v.8h-.8z" />
  </svg>
);

/** Yang terjadi setelah tombol beli ditekan. `lamaBalasan` kosong = tidak
 * tampil. */
const Mulai = ({ lamaBalasan }: { lamaBalasan: string }) => {
  const hp = useMediaQuery("(max-width: 899px)");
  return (
    <section className="mulai" id="mulai">
      <div className="wrap">
        <div>
          <h2>Habis pencet tombol beli, terus gimana?</h2>
          <ol className="langkah">
            {LANGKAH.map((l, i) => (
              <li key={l.judul}>
                <i aria-hidden="true">{i + 1}</i>
                <div>
                  <h3>{l.judul}</h3>
                  <p>{l.isi}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <details className="wa" open={!hp}>
          <summary className="atas-wa">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/gegi-kepala.webp"
              alt=""
              width={42}
              height={42}
              loading="lazy"
            />
            Contoh chat dengan admin
            <LuChevronDown className="i" />
          </summary>
          <div className="isi-wa">
            <p className="b aku">{PESAN.premium}</p>
            {lamaBalasan && (
              <span className="tanda jeda">Lama balasan: {lamaBalasan}</span>
            )}
            <div className="b qr">
              <GambarQr />
              <p>
                Halo! Ini QRIS-nya ya, totalnya <b>{PAKET.premium.total}</b>.
              </p>
            </div>
            <p className="b aku">Sudah aku bayar ya.</p>
            <p className="b">
              Sudah masuk, makasih ya! Ini tokenmu: <b>ge_••••••••</b>
              <br />
              Tempel di halaman Masuk, habis itu bisa langsung mulai.
            </p>
          </div>
        </details>
        <div className="pembuat" id="pembuat">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={PEMBUAT.foto}
            alt={`Foto ${PEMBUAT.nama}`}
            width={400}
            height={500}
            loading="lazy"
          />
          <div className="atas-p">
            <h3>Yang bikin GoodEnglish</h3>
            <p className="nama-p">
              <b>{PEMBUAT.nama}</b>
              <a
                href={PEMBUAT.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                Lihat profil LinkedIn
              </a>
            </p>
          </div>
          <p className="cerita">“{PEMBUAT.cerita}”</p>
        </div>
      </div>
    </section>
  );
};

export default Mulai;
