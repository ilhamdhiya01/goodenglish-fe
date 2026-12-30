"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import React, {
  useEffect,
  useEffectEvent,
  useState,
  useSyncExternalStore,
} from "react";

import BantuAku from "@/components/features/ngobrol/BantuAku";
import CaraNgobrol from "@/components/features/ngobrol/CaraNgobrol";
import CatatanObrolan from "@/components/features/ngobrol/CatatanObrolan";
import Depan from "@/components/features/ngobrol/Depan";
import Halangan from "@/components/features/ngobrol/Halangan";
import JatahHabis from "@/components/features/ngobrol/JatahHabis";
import LayarObrolan from "@/components/features/ngobrol/LayarObrolan";
import LembarAtur from "@/components/features/ngobrol/LembarAtur";
import { useHp } from "@/components/features/ngobrol/Potongan";
import Riwayat from "@/components/features/ngobrol/Riwayat";
import JejakHalaman from "@/components/shared/layout/top-bar/JejakHalaman";
import { namaTopik } from "@/const/ngobrol.constant";
import type {
  Keadaan,
  Pengaturan,
  TopikId,
  Ucapan,
} from "@/lib/ngobrol/ngobrol.types";
import { confirmDialog } from "@/stores/useConfirmStore";

import {
  AWALAN,
  BANTUAN,
  CATATAN,
  riwayatContoh,
  TEKS,
} from "./ngobrol-contoh";

/** Nama layar di alamat, dan keterangannya di daftar. */
const LAYAR = {
  depan: "Halaman depan, pertama kali",
  "depan-lagi": "Halaman depan, sudah pernah ngobrol",
  atur: "Pengaturan",
  riwayat: "Riwayat ngobrol",
  "jatah-habis": "Jatah minggu ini habis",
  "jatah-coba": "Jatah coba gratis terpakai",
  izin: "Cara ngobrol, sebelum izin mikrofon",
  "mik-ditolak": "Mikrofon ditolak",
  "tanpa-mik": "Mikrofon tidak ada",
  browser: "Browser tidak mendukung",
  gagal: "Gagal tersambung",
  sambung: "Menyambungkan",
  ai: "AI bicara",
  ulang: "Ucapan AI diputar ulang",
  siap: "Giliranmu",
  aku: "Kamu bicara",
  pikir: "AI berpikir",
  panjang: "Teks panjang",
  "tanpa-teks": "Teks ditutup",
  "arti-selalu": "Arti selalu tampil",
  lama: "Kamu lama diam",
  bantu: "Bantu aku",
  jeda: "Dijeda",
  "jeda-otomatis": "Dijeda otomatis",
  lanjut: "Menyambung lagi setelah dijeda",
  akhiri: "Konfirmasi Akhiri",
  putus: "Sambungan putus",
  bisu: "Suara tidak terdengar",
  ramai: "Tempat ramai",
  "hampir-habis": "Waktu hampir habis",
  menyusun: "Catatan sedang disusun",
  catatan: "Catatan obrolan",
  "tanpa-koreksi": "Catatan tanpa koreksi",
  singkat: "Obrolan terlalu singkat",
  "catatan-gagal": "Catatan gagal dibuat",
} as const;
type NamaLayar = keyof typeof LAYAR;

/** Keadaan, teks, dan sisa waktu tiap layar obrolan. `lanjut` = layar setelah
 * bolanya ditekan. */
const OBROLAN: Partial<
  Record<
    NamaLayar,
    { k: Keadaan; teks: Ucapan[]; sisa?: number; lanjut?: NamaLayar }
  >
> = {
  sambung: { k: "sambung", teks: [], sisa: 300 },
  ai: { k: "ai", teks: TEKS.ai, lanjut: "siap" },
  ulang: { k: "ulang", teks: TEKS.ai, lanjut: "siap" },
  siap: { k: "siap", teks: TEKS.ai },
  aku: { k: "aku", teks: TEKS.aku, lanjut: "pikir" },
  pikir: { k: "pikir", teks: TEKS.pikir },
  panjang: { k: "ai", teks: TEKS.panjang, lanjut: "siap" },
  "tanpa-teks": { k: "ai", teks: TEKS.ai, lanjut: "siap" },
  "arti-selalu": { k: "ai", teks: TEKS.ai, lanjut: "siap" },
  lama: { k: "lama", teks: TEKS.tanya, sisa: 175 },
  bantu: { k: "lama", teks: TEKS.tanya, sisa: 175 },
  jeda: { k: "jeda", teks: TEKS.ai, lanjut: "siap" },
  "jeda-otomatis": { k: "jeda-otomatis", teks: TEKS.ai, lanjut: "siap" },
  lanjut: { k: "lanjut", teks: TEKS.ai },
  akhiri: { k: "jeda", teks: TEKS.ai, lanjut: "siap" },
  putus: { k: "putus", teks: TEKS.putus, sisa: 175 },
  bisu: { k: "bisu", teks: TEKS.tanya, sisa: 175 },
  ramai: { k: "ramai", teks: TEKS.pikir, lanjut: "pikir" },
  "hampir-habis": { k: "akhir", teks: TEKS.akhir, sisa: 45, lanjut: "siap" },
};

const HALANGAN = {
  "mik-ditolak": "ditolak",
  "tanpa-mik": "tanpa-mik",
  browser: "browser",
  gagal: "gagal",
} as const;

const STATUS = {
  menyusun: "menyusun",
  catatan: "jadi",
  "tanpa-koreksi": "jadi",
  singkat: "singkat",
  "catatan-gagal": "gagal",
} as const;

const Isi = ({ layar }: { layar: NamaLayar }) => {
  const router = useRouter();
  const hp = useHp();
  const ke = (l: NamaLayar) => router.push(`/dev/ngobrol?layar=${l}`);
  const keluar = () => router.push("/dev/ngobrol");
  const [topik, setTopik] = useState<TopikId>("rutinitas");
  const [atur, setAtur] = useState<Pengaturan>({ tunggu: 2, teks: "inggris" });
  const [dihapus, setDihapus] = useState<string[]>([]);
  const [riwayat, setRiwayat] = useState(riwayatContoh);
  const pernah = layar !== "depan" && layar !== "izin";

  const akhiri = async () => {
    if (
      await confirmDialog({
        title: "Akhiri obrolan?",
        message:
          "Obrolannya sedang dijeda. Catatannya tetap dibuat, tapi obrolan ini tidak bisa dilanjutkan lagi.",
        confirmLabel: "Akhiri",
        cancelLabel: "Lanjut ngobrol",
        tone: "danger",
      })
    )
      ke("menyusun");
  };
  const bukaAkhiri = useEffectEvent(akhiri);
  useEffect(() => {
    if (layar === "akhiri") bukaAkhiri();
  }, [layar]);

  const obrolan = OBROLAN[layar];
  if (obrolan)
    return (
      <>
        <LayarObrolan
          topik={namaTopik(topik)}
          keadaan={obrolan.k}
          sisaDetik={obrolan.sisa ?? 235}
          ucapan={obrolan.teks}
          teks={layar !== "tanpa-teks"}
          artiSelalu={layar === "arti-selalu"}
          awalan={AWALAN}
          onBola={() => obrolan.lanjut && ke(obrolan.lanjut)}
          onBantu={() => ke("bantu")}
          onTeks={() => ke(layar === "tanpa-teks" ? "ai" : "tanpa-teks")}
          onJeda={() => ke("jeda")}
          onAkhiri={akhiri}
          onLanjut={() => ke("siap")}
          onBatal={() => ke("depan-lagi")}
          onUlangi={() => {}}
        />
        {layar === "bantu" && (
          <BantuAku
            ucapan={BANTUAN.tanya.en}
            bantuan={BANTUAN}
            onCoba={() => {}}
            onLanjut={() => ke("lama")}
          />
        )}
      </>
    );

  if (layar in HALANGAN)
    return (
      <Halangan
        jenis={HALANGAN[layar as keyof typeof HALANGAN]}
        onCoba={() => ke("sambung")}
        onMainPeran={keluar}
        onKembali={() => ke("depan-lagi")}
      />
    );

  if (layar in STATUS)
    return (
      <CatatanObrolan
        topik={topik}
        level="pre"
        detik={layar === "singkat" ? 20 : 260}
        giliran={9}
        sisa={2}
        status={STATUS[layar as keyof typeof STATUS]}
        catatan={
          layar === "tanpa-koreksi"
            ? { ...CATATAN, koreksi: [], natural: null }
            : CATATAN
        }
        transkrip={TEKS.semua}
        dihapus={dihapus}
        onHapus={(id, hapus) =>
          setDihapus((d) => (hapus ? [...d, id] : d.filter((x) => x !== id)))
        }
        onCoba={() => ke("menyusun")}
        onLagi={() => ke("depan-lagi")}
        onSelesai={() => ke("depan-lagi")}
      />
    );

  if (layar === "riwayat")
    return (
      <Riwayat
        obrolan={riwayat}
        onBuka={() => ke("catatan")}
        onHapus={(id) => setRiwayat((r) => r.filter((o) => o.id !== id))}
        onKembali={() => ke("depan-lagi")}
      />
    );
  if (layar === "jatah-habis" || layar === "jatah-coba")
    return (
      <JatahHabis
        coba={layar === "jatah-coba"}
        terakhir={riwayat[0]}
        onMainPeran={keluar}
        onPelafalan={keluar}
        onRiwayat={() => ke("riwayat")}
        onKembali={keluar}
      />
    );

  // Di HP cara ngobrol satu layar sendiri.
  if (layar === "izin" && hp)
    return (
      <CaraNgobrol
        onIzinkan={() => ke("sambung")}
        onKembali={() => ke("depan")}
      />
    );

  return (
    <>
      <Depan
        topik={topik}
        hariIni="rutinitas"
        sisa={pernah ? 2 : 3}
        pengaturan={atur}
        terakhir={pernah ? riwayat[0] : null}
        onTopik={setTopik}
        onAtur={() => ke("atur")}
        onRiwayat={() => ke("riwayat")}
        onMulai={() => ke(pernah ? "sambung" : "izin")}
        onKembali={keluar}
      />
      {layar === "atur" && (
        <LembarAtur
          pengaturan={atur}
          onUbah={setAtur}
          onTutup={() => ke("depan-lagi")}
        />
      )}
      {layar === "izin" && (
        <CaraNgobrol
          onIzinkan={() => ke("sambung")}
          onKembali={() => ke("depan")}
        />
      )}
    </>
  );
};

// Hanya untuk pengembangan (app/dev/ngobrol/page.tsx). <main> dan ruang menu
// sampingnya meniru AppShell, supaya ukurannya sama seperti nanti di aplikasi.
// Isinya hanya di browser: jendela (Modal) butuh document.
const NgobrolContoh = ({ layar }: { layar?: string }) => {
  const diBrowser = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  if (!diBrowser) return null;
  return (
    <div className="min-h-dvh [--shell-top:56px] lg:pl-[224px]">
      <JejakHalaman halaman="Ngobrol Live" className="h-14 px-8" />
      <main className="@container mx-auto flex w-full max-w-[1160px] flex-col gap-6 px-5 pt-[18px] pb-[calc(96px+env(safe-area-inset-bottom))] md:px-8 md:pt-6 md:pb-20">
        <h1 className="sr-only">Ngobrol Live (contoh)</h1>
        {layar && layar in LAYAR ? (
          <Isi layar={layar as NamaLayar} />
        ) : (
          <ul className="m-0 flex list-none flex-col p-0">
            {Object.entries(LAYAR).map(([id, nama]) => (
              <li key={id} className="border-b border-line last:border-b-0">
                <Link
                  href={`/dev/ngobrol?layar=${id}`}
                  className="flex min-h-11 items-center rounded-sm font-semibold text-link focus-ring hover:underline"
                >
                  {nama}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  );
};

export default NgobrolContoh;
