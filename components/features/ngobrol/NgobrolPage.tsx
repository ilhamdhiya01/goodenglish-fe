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
import { useBantuanNgobrol } from "@/lib/hooks/ngobrol/useBantuanNgobrol";
import { useJatahNgobrol } from "@/lib/hooks/ngobrol/useJatahNgobrol";
import { useObrolan } from "@/lib/hooks/ngobrol/useObrolan";
import { useToday } from "@/lib/hooks/useToday";
import type { TopikId } from "@/lib/ngobrol/ngobrol.types";
import type { HasilObrolan } from "@/lib/ngobrol/obrolan";
import { berhenti, teksLama } from "@/lib/ngobrol/tampilan";
import { toast } from "@/lib/toast";
import type { LevelId, MenuId } from "@/lib/types/session.types";
import { ROUTES } from "@/routes";
import { useAccessStore } from "@/stores/useAccessStore";
import { confirmDialog } from "@/stores/useConfirmStore";
import { useLevelStore } from "@/stores/useLevelStore";
import { useNgobrolStore } from "@/stores/useNgobrolStore";

import BantuAku from "./BantuAku";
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

  /** Ucapan AI yang artinya dibuka. */
  const [artiDibuka, setArtiDibuka] = useState<string>();
  const [bantu, setBantu] = useState(false);
  const { obrolan, mulai, batal, bola, jeda, lanjut, akhiri, ulangi, bantuan } =
    useObrolan({
      maxSec: jatah?.maxSec ?? MENIT_NGOBROL * 60,
      onSelesai: (h) => {
        if (h.detik < DETIK_TERHITUNG || !h.giliran) return setSingkat(h);
        // shortcut: catatannya belum ada, jadi hanya lama obrolannya; diganti
        // CatatanObrolan di F6.
        const lama = `Kamu ngobrol ${teksLama(h.detik)}.`;
        if (h.sebab === "putus")
          toast.error(
            `Obrolannya tidak bisa disambung lagi, jadi selesai. ${lama}`,
          );
        else if (h.sebab === "jeda")
          toast.error(
            `Jedanya lebih dari 10 menit, jadi obrolannya selesai. ${lama}`,
          );
        else
          toast.success(
            h.sebab === "waktu"
              ? `Waktunya habis. ${lama}`
              : `Selesai. ${lama}`,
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
      onGagalMik: () =>
        toast.error(
          "Mikrofonnya tidak bisa dibuka. Cek mikrofonmu, lalu coba lagi.",
        ),
    });

  const artiSelalu = pengaturan.teks === "arti";
  const aiTerakhir = obrolan?.ucapan.findLast((u) => u.dari === "ai");
  const bantuanUntuk = useBantuanNgobrol(
    obrolan?.ucapan ?? [],
    (u) =>
      artiSelalu ||
      u.id === artiDibuka ||
      (u.id === aiTerakhir?.id && (bantu || obrolan?.keadaan === "lama")),
    bantuan,
  );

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
    setArtiDibuka(undefined);
    setBantu(false);
    mulai({ topik, level, tunggu: pengaturan.tunggu });
  };
  // Dijeda selama ditanya, supaya waktunya tidak terpakai.
  const tanyaAkhiri = async () => {
    const jalan = obrolan && !berhenti(obrolan.keadaan);
    if (jalan) jeda();
    if (
      await confirmDialog({
        title: "Akhiri obrolan?",
        message:
          "Obrolannya sedang dijeda. Kalau diakhiri, tidak bisa dilanjutkan lagi.",
        confirmLabel: "Akhiri",
        cancelLabel: "Lanjut ngobrol",
        tone: "danger",
      })
    )
      akhiri();
    else if (jalan) lanjut();
  };

  if (obrolan) {
    const { keadaan, sisaLanjut } = obrolan;
    const bantuanAi = bantuanUntuk(aiTerakhir?.id);
    return (
      <>
        <LayarObrolan
          topik={namaTopik(obrolan.topik)}
          keadaan={keadaan}
          petunjuk={
            keadaan === "jeda" && sisaLanjut === 1
              ? "Ini jeda terakhir. Setelah lanjut, obrolannya tidak bisa dijeda lagi."
              : undefined
          }
          sisaDetik={obrolan.sisaDetik}
          ucapan={obrolan.ucapan.map((u) => {
            const b = bantuanUntuk(u.id);
            return {
              ...u,
              arti: b?.isError ? "Artinya belum bisa dimuat." : b?.data?.arti,
            };
          })}
          teks={teks}
          artiSelalu={artiSelalu}
          awalan={bantuanAi?.data?.mulai.map((m) => m.en)}
          onBola={bola}
          onTeks={() => setTeks(!teks)}
          onBantu={
            aiTerakhir &&
            (() => {
              jeda(true);
              setBantu(true);
            })
          }
          onUlangi={ulangi}
          onArti={() => setArtiDibuka(aiTerakhir?.id)}
          onJeda={() => jeda()}
          onAkhiri={tanyaAkhiri}
          onLanjut={lanjut}
          onBatal={batal}
        />
        {bantu && aiTerakhir && (
          <BantuAku
            ucapan={aiTerakhir.teks}
            bantuan={bantuanAi?.data}
            gagal={bantuanAi?.isError}
            onCoba={() => void bantuanAi?.refetch()}
            onLanjut={() => {
              stopSpeaking();
              setBantu(false);
              lanjut();
            }}
          />
        )}
      </>
    );
  }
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
