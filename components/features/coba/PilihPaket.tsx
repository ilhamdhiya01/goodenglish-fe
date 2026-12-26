"use client";

import "./coba.css";

import Link from "next/link";
import React, { useEffect, useState } from "react";

import Gegi from "@/components/brand/Gegi";
import Logo from "@/components/brand/Logo";
import { gabarito } from "@/components/features/landing/font";
import KartuPaket from "@/components/features/landing/KartuPaket";
import { keWa, PESAN } from "@/components/features/landing/TombolWa";
import { PAKET } from "@/const/kontak.constant";
import { dayPart } from "@/lib/helpers/date.helper";
import {
  hariTerakhir,
  namaDepan,
  rentangCoba,
  tanggalTerakhir,
} from "@/lib/helpers/trial.helper";
import { useLogout } from "@/lib/hooks/auth/useLogout";
import { useTrialSummary } from "@/lib/hooks/auth/useTrialSummary";
import { SIMULASI_TAMPIL } from "@/lib/simulasi/daftar-set";
import { ROUTES } from "@/routes";
import { getSession } from "@/services/auth.service";

import { Jendela, LampuHp } from "./GambarBar";
import { useSesiCoba } from "./useSesiCoba";

const MENUNGGU = [
  "Pesan kopi ke AI",
  "Mengulang kalimat yang salah",
  ...(SIMULASI_TAMPIL ? ["12 simulasi tes"] : []),
];
const BELUM_AKTIF =
  "Paketmu belum aktif. Kalau sudah transfer, tunggu balasan admin di WhatsApp, lalu cek lagi di sini.";
const GAGAL_CEK = "Belum bisa mengecek. Periksa internetmu, lalu coba lagi.";

/** pagi … malam di jam perangkat, diperiksa tiap menit. */
const useWaktu = () => {
  const [waktu, setWaktu] = useState(() => dayPart(new Date().getHours()));
  useEffect(() => {
    const t = setInterval(
      () => setWaktu(dayPart(new Date().getHours())),
      60_000,
    );
    return () => clearInterval(t);
  }, []);
  return waktu;
};

const kePaket = (e: React.MouseEvent) => {
  e.preventDefault();
  const diam = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document
    .getElementById("paket")
    ?.scrollIntoView({ behavior: diam ? "auto" : "smooth" });
};

/**
 * Layar pilih paket. Setelah masa coba habis hanya ini yang bisa dibuka;
 * selama masa coba terbuka dari "Lihat paket".
 */
const PilihPaket = () => {
  const { session, layar } = useSesiCoba();
  const { summary, isLoading } = useTrialSummary(!!session);
  const { handleLogout, isLoggingOut } = useLogout();
  const waktu = useWaktu();
  const [kabar, setKabar] = useState("");
  const [mengecek, setMengecek] = useState(false);

  if (!session?.trial || !session.expiresAt || isLoading) return layar;

  const { trial, expiresAt } = session;
  const nama = namaDepan(session.label);
  const hasil =
    summary &&
    [
      { nama: "Kata baru", n: summary.words },
      { nama: "Obrolan", n: summary.talks },
      { nama: "Kalimat dibetulkan", n: summary.corrections },
    ].filter((x) => x.n > 0);
  // Hitungannya gagal dimuat: struknya tanpa angka, bukan "belum belajar".
  const belajar = !hasil || hasil.length > 0;
  const simpan = tanggalTerakhir(trial.keptUntil);

  const kataPembuka = !trial.ended
    ? `Semua materi terbuka sampai ${hariTerakhir(expiresAt)}. Kalau sudah yakin, paketnya bisa dipilih sekarang.`
    : belajar
      ? "Terima kasih sudah mampir. Semua yang kamu pelajari masih kusimpan, jadi nanti tinggal lanjut."
      : "Sepertinya kemarin lagi sibuk, ya. Kalau masih mau belajar, pilih paketnya dan mulai kapan saja.";

  const beli = (jenis: keyof typeof PAKET, className: string) => (
    <a
      className={className}
      {...keWa(
        `Halo Admin, aku mau lanjut GoodEnglish ${PAKET[jenis].nama} yang ${PAKET[jenis].harga}.\n` +
          `Email Google-ku: ${session.googleEmail ?? "-"}\n` +
          `Namaku: ${session.label}`,
      )}
    >
      Beli {PAKET[jenis].nama} lewat WhatsApp
    </a>
  );

  // Tidak lewat useSession: begitu sesinya bukan coba gratis lagi, useSesiCoba
  // langsung pindah halaman dengan data lama. Muat penuh membuang semuanya.
  const cekPaket = async () => {
    setMengecek(true);
    try {
      const { data } = await getSession();
      if (!data.trial) {
        // eslint-disable-next-line @next/next/no-location-assign-relative-destination
        window.location.assign(`${ROUTES.PLAN}?paket=aktif`);
        return;
      }
      setKabar(BELUM_AKTIF);
    } catch {
      setKabar(GAGAL_CEK);
    }
    setMengecek(false);
  };

  return (
    // `key`: elemen baru, bukan elemen "Memuat…" yang warnanya memudar kemari.
    <div
      key="coba"
      className={`landing coba ${gabarito.variable}`}
      data-waktu={waktu}
    >
      <header className="papan">
        <span className="logo">
          <Logo />
        </span>
        {trial.ended ? (
          <button
            className="keluar"
            type="button"
            disabled={isLoggingOut}
            onClick={() => handleLogout()}
          >
            Keluar
          </button>
        ) : (
          <Link className="keluar" href={ROUTES.PLAN}>
            Kembali
          </Link>
        )}
      </header>
      <div className="tenda" aria-hidden="true" />
      <main className="lantai">
        <div className="kata">
          <h1>
            {trial.ended
              ? "Masa cobamu sudah selesai."
              : "Masa cobamu masih jalan."}
          </h1>
          <p>
            Selamat {waktu}, {nama}. {kataPembuka}
          </p>
          <LampuHp />
        </div>
        <div className="bar">
          <Jendela />
          <Gegi
            mood={belajar ? "bangga" : "biasa"}
            size={300}
            className="gegi"
          />
          <section
            className="struk"
            aria-label={belajar ? "Struk belajar" : "Yang bisa dicoba"}
          >
            {belajar ? (
              <>
                <h2>Struk belajar {nama}</h2>
                <small>{rentangCoba(trial.startedAt, expiresAt)}</small>
                {hasil && (
                  <ul>
                    {hasil.map((x) => (
                      <li key={x.nama}>
                        {x.nama} <b>{x.n}</b>
                      </li>
                    ))}
                  </ul>
                )}
              </>
            ) : (
              <>
                <h2>Masih menunggumu</h2>
                <ul>
                  {MENUNGGU.map((x) => (
                    <li key={x} className="nanti">
                      {x}
                    </li>
                  ))}
                </ul>
              </>
            )}
            <p className="total">
              Total bayar <b>Rp0</b>
            </p>
            <p className="simpan">
              Nggak ada tagihan otomatis.
              {belajar && (
                <>
                  {" "}
                  Disimpan sampai <b>{simpan}</b>.
                </>
              )}
            </p>
          </section>
        </div>
        <div className="meja">
          <a href="#paket" onClick={kePaket}>
            Pilih paket
          </a>
          <p>
            Nggak ada tagihan otomatis.
            {belajar && ` Progresmu disimpan sampai ${simpan}.`}
          </p>
        </div>
        <div className="paket" id="paket">
          <h2 className="ajak">Mau lanjut pakai yang mana?</h2>
          {/* HP: Premium dulu, Basic mengintip di kanannya. */}
          <div className="geser">
            <KartuPaket
              jenis="premium"
              slogan="Seperti waktu kamu coba, jatah AI-nya lebih banyak."
              simulasi={SIMULASI_TAMPIL}
              tombol={beli("premium", "btn cta")}
            />
            <KartuPaket
              jenis="basic"
              slogan="Tetap belajar sendiri, tanpa AI."
              simulasi={SIMULASI_TAMPIL}
              tombol={beli("basic", "btn tepi")}
            />
          </div>
        </div>
      </main>
      <footer className="kaki">
        <div className="baris">
          <button
            type="button"
            disabled={mengecek}
            onClick={() => void cekPaket()}
          >
            Sudah bayar? Cek paketku
          </button>
          <a {...keWa(PESAN.tanya)}>Tanya admin di WhatsApp</a>
          <p className="kabar" role="status">
            {kabar}
          </p>
        </div>
      </footer>
    </div>
  );
};

export default PilihPaket;
