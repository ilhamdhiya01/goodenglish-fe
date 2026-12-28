"use client";

import { useRouter } from "next/navigation";
import React, { useState } from "react";

import PageSkeleton from "@/components/shared/layout/app-skeleton/PageSkeleton";
import { ACCESS_ERRORS } from "@/const/access.constant";
import {
  DETIK_TERHITUNG,
  MENIT_NGOBROL,
  namaTopik,
  topikHariIni,
} from "@/const/ngobrol.constant";
import { STORAGE_KEYS } from "@/const/storage-keys.constant";
import { stopSpeaking } from "@/lib/helpers/speech.helper";
import { loadStr, saveStr } from "@/lib/helpers/storage.helper";
import { useJatahNgobrol } from "@/lib/hooks/ngobrol/useJatahNgobrol";
import { useObrolan } from "@/lib/hooks/ngobrol/useObrolan";
import { useToday } from "@/lib/hooks/useToday";
import type { TopikId } from "@/lib/ngobrol/ngobrol.types";
import type { HasilObrolan } from "@/lib/ngobrol/obrolan";
import { teksLama } from "@/lib/ngobrol/tampilan";
import { toast } from "@/lib/toast";
import type { LevelId, MenuId } from "@/lib/types/session.types";
import { ROUTES } from "@/routes";
import { useAccessStore } from "@/stores/useAccessStore";
import { confirmDialog } from "@/stores/useConfirmStore";
import { useLevelStore } from "@/stores/useLevelStore";
import { useNgobrolStore } from "@/stores/useNgobrolStore";

import CaraNgobrol from "./CaraNgobrol";
import CatatanObrolan from "./CatatanObrolan";
import Depan from "./Depan";
import Halangan, { type JenisHalangan } from "./Halangan";
import JatahHabis from "./JatahHabis";
import LayarObrolan from "./LayarObrolan";
import LembarAtur from "./LembarAtur";
import { useHp } from "./Potongan";

const NgobrolPage = () => {
  const router = useRouter();
  const hp = useHp();
  const menus = useAccessStore((s) => s.session?.menus);
  const level = useLevelStore((s) => s.level) as LevelId;
  const { jatah, isLoading } = useJatahNgobrol();
  const { pengaturan, ubah } = useNgobrolStore();
  const hariIni = topikHariIni(useToday());
  const [dipilih, setDipilih] = useState<TopikId | null>(null);
  const [atur, setAtur] = useState(false);
  const [cara, setCara] = useState(false);
  const [teks, setTeks] = useState(true);
  const [halangan, setHalangan] = useState<JenisHalangan | null>(null);
  const [singkat, setSingkat] = useState<HasilObrolan | null>(null);
  const topik = dipilih ?? hariIni;

  const { obrolan, mulai, batal, bola, akhiri } = useObrolan({
    maxSec: jatah?.maxSec ?? MENIT_NGOBROL * 60,
    onSelesai: (h) => {
      if (h.detik < DETIK_TERHITUNG || !h.giliran) return setSingkat(h);
      // shortcut: catatannya belum ada, jadi hanya lama obrolannya; diganti
      // CatatanObrolan di F6.
      const lama = `Kamu ngobrol ${teksLama(h.detik)}.`;
      if (h.sebab === "putus")
        toast.error(`Sambungannya putus, jadi obrolannya selesai. ${lama}`);
      else
        toast.success(
          h.sebab === "waktu" ? `Waktunya habis. ${lama}` : `Selesai. ${lama}`,
        );
    },
    onGagal: (g) => {
      if ("jenis" in g) return setHalangan(g.jenis);
      if (g.kode === "ai_unavailable" || g.kode === "ai_failed")
        toast.error(
          "Ngobrol Live sedang tidak bisa dipakai. Coba lagi nanti, ya. Jatahmu tidak berkurang.",
        );
      else if (g.kode in ACCESS_ERRORS) toast.error(ACCESS_ERRORS[g.kode]);
      else setHalangan("gagal");
    },
  });

  if (isLoading) return <PageSkeleton />;

  // Jatahnya gagal diambil: halamannya tetap terbuka, server yang memutuskan
  // saat mulai.
  const sisa =
    !jatah || jatah.limit === null
      ? null
      : Math.max(0, jatah.limit - jatah.used);
  const ke = (menu: MenuId, path: string) =>
    menus?.includes(menu) ? () => router.push(path) : undefined;
  const pulang = () => router.push(ROUTES.ROOT);
  const mainPeran = ke("roleplay", ROUTES.SCENARIO);

  const ngobrol = () => {
    saveStr(STORAGE_KEYS.ngobrolCara, "1");
    stopSpeaking();
    setCara(false);
    setHalangan(null);
    setTeks(pengaturan.teks !== "sembunyi");
    mulai({ topik, level, tunggu: pengaturan.tunggu });
  };
  const tanyaAkhiri = async () => {
    if (
      await confirmDialog({
        title: "Akhiri obrolan?",
        message: "Obrolan ini tidak bisa dilanjutkan lagi.",
        confirmLabel: "Akhiri",
        cancelLabel: "Lanjut ngobrol",
        tone: "danger",
      })
    )
      akhiri();
  };

  // shortcut: Jeda (F3), Bantu aku, Ulangi, dan Arti (F5) belum ada, jadi
  // tombolnya tidak tampil. Teks ucapan pelajar menyusul di F4: tulisan dari
  // Google sering beda dengan yang diucapkan.
  if (obrolan)
    return (
      <LayarObrolan
        topik={namaTopik(obrolan.topik)}
        keadaan={obrolan.keadaan}
        sisaDetik={obrolan.sisaDetik}
        ucapan={obrolan.ucapan}
        teks={teks}
        onBola={bola}
        onTeks={() => setTeks(!teks)}
        onAkhiri={tanyaAkhiri}
        onBatal={batal}
      />
    );
  if (halangan)
    return (
      <Halangan
        jenis={halangan}
        onCoba={
          halangan === "ditolak" ? () => window.location.reload() : ngobrol
        }
        onMainPeran={mainPeran}
        onKembali={() => setHalangan(null)}
      />
    );
  if (singkat)
    return (
      <CatatanObrolan
        topik={topik}
        detik={singkat.detik}
        giliran={singkat.giliran}
        sisa={sisa}
        status="singkat"
        transkrip={[]}
        dihapus={[]}
        onHapus={() => {}}
        onCoba={() => {}}
        onLagi={() => setSingkat(null)}
        onSelesai={() => setSingkat(null)}
      />
    );
  if (sisa === 0)
    return (
      <JatahHabis
        tanpaJatah={jatah?.limit === 0}
        terakhir={null}
        onMainPeran={mainPeran}
        onPelafalan={ke("pronunciation", ROUTES.PRONUNCIATION)}
        onRiwayat={() => {}}
        onKembali={pulang}
      />
    );
  const caraNgobrol = (
    <CaraNgobrol onIzinkan={ngobrol} onKembali={() => setCara(false)} />
  );
  if (cara && hp) return caraNgobrol;
  return (
    <>
      <Depan
        topik={topik}
        hariIni={hariIni}
        sisa={sisa}
        pengaturan={pengaturan}
        terakhir={null}
        onTopik={setDipilih}
        onAtur={() => setAtur(true)}
        onRiwayat={() => {}}
        onMulai={() =>
          loadStr(STORAGE_KEYS.ngobrolCara) ? ngobrol() : setCara(true)
        }
        onKembali={pulang}
      />
      {atur && (
        <LembarAtur
          pengaturan={pengaturan}
          onUbah={ubah}
          onTutup={() => setAtur(false)}
        />
      )}
      {cara && caraNgobrol}
    </>
  );
};

export default NgobrolPage;
