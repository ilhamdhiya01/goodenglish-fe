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
import {
  aturPengaturan,
  pengaturan as bacaPengaturan,
} from "@/lib/helpers/pengaturan.helper";
import { stopSpeaking } from "@/lib/helpers/speech.helper";
import { useBantuanNgobrol } from "@/lib/hooks/ngobrol/useBantuanNgobrol";
import { useCatatanNgobrol } from "@/lib/hooks/ngobrol/useCatatanNgobrol";
import { useJatahNgobrol } from "@/lib/hooks/ngobrol/useJatahNgobrol";
import { useObrolan } from "@/lib/hooks/ngobrol/useObrolan";
import { useRiwayatNgobrol } from "@/lib/hooks/ngobrol/useRiwayatNgobrol";
import { useToday } from "@/lib/hooks/useToday";
import type { BarisNgobrol, TopikId } from "@/lib/ngobrol/ngobrol.types";
import { berhenti } from "@/lib/ngobrol/tampilan";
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
import Riwayat from "./Riwayat";

/** Obrolan yang catatannya dibuka. */
interface Dibuka {
  id: string;
  topik: TopikId;
  level: LevelId;
  detik: number;
  giliran: number;
  /** Baru saja selesai: teksnya. Kosong = dari riwayat. */
  isi?: BarisNgobrol[];
}
/** Sama dengan syarat server untuk membuat catatan. */
const singkat = (o: Pick<Dibuka, "detik" | "giliran">) =>
  o.detik < DETIK_TERHITUNG || !o.giliran;

const NgobrolPage = () => {
  const router = useRouter();
  const hp = useHp();
  const menus = useAccessStore((s) => s.session?.menus);
  const coba = useAccessStore((s) => !!s.session?.trial);
  const level = useLevelStore((s) => s.level) as LevelId;
  const { jatah, isLoading } = useJatahNgobrol();
  const { pengaturan, ubah } = useNgobrolStore();
  const hariIni = topikHariIni(useToday());
  const [dipilih, setDipilih] = useState<TopikId | null>(null);
  const [atur, setAtur] = useState(false);
  const [cara, setCara] = useState(false);
  const [teks, setTeks] = useState(true);
  const [halangan, setHalangan] = useState<JenisHalangan | null>(null);
  const [dibuka, setDibuka] = useState<Dibuka | null>(null);
  const [bukaRiwayat, setBukaRiwayat] = useState(false);
  const { riwayat, hapus } = useRiwayatNgobrol();
  const catatan = useCatatanNgobrol(dibuka && !singkat(dibuka) ? dibuka : null);
  const topik = dipilih ?? hariIni;

  /** Ucapan AI yang artinya dibuka. */
  const [artiDibuka, setArtiDibuka] = useState<string>();
  const [bantu, setBantu] = useState(false);
  const { obrolan, mulai, batal, bola, jeda, lanjut, akhiri, ulangi, bantuan } =
    useObrolan({
      maxSec: jatah?.maxSec ?? MENIT_NGOBROL * 60,
      onSelesai: (h) => {
        setDibuka({ ...h, topik, level });
        if (h.sebab === "putus")
          toast.error("Obrolannya tidak bisa disambung lagi, jadi selesai.");
        else if (h.sebab === "jeda")
          toast.error("Jedanya lebih dari 10 menit, jadi obrolannya selesai.");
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
    aturPengaturan({ ngobrolCara: true });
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
    if (!obrolan) return;
    const jalan = !berhenti(obrolan.keadaan);
    if (jalan) jeda();
    const adaCatatan = !singkat({
      detik: (jatah?.maxSec ?? MENIT_NGOBROL * 60) - obrolan.sisaDetik,
      giliran: obrolan.ucapan.filter((u) => u.dari === "aku").length,
    });
    if (
      await confirmDialog({
        title: "Akhiri obrolan?",
        message: adaCatatan
          ? "Obrolannya sedang dijeda. Catatannya tetap dibuat, tapi obrolan ini tidak bisa dilanjutkan lagi."
          : "Obrolannya sedang dijeda. Kalau diakhiri, tidak bisa dilanjutkan lagi.",
        confirmLabel: "Akhiri",
        cancelLabel: "Lanjut ngobrol",
        tone: "danger",
      })
    )
      akhiri();
    else if (jalan) lanjut();
  };

  const keDepan = () => {
    setDibuka(null);
    setBukaRiwayat(false);
  };
  const selesai =
    dibuka ?? (obrolan?.menutup && { ...obrolan, ...obrolan.menutup });
  if (selesai)
    return (
      <CatatanObrolan
        dariRiwayat={bukaRiwayat}
        topik={selesai.topik}
        level={dibuka?.level ?? level}
        detik={selesai.detik}
        giliran={selesai.giliran}
        sisa={sisa}
        coba={coba}
        status={
          !dibuka ? "menyusun" : singkat(dibuka) ? "singkat" : catatan.status
        }
        catatan={catatan.catatan}
        transkrip={catatan.transkrip}
        dihapus={catatan.dihapus}
        onHapus={catatan.hapus}
        onCoba={catatan.coba}
        onLagi={keDepan}
        onSelesai={() => setDibuka(null)}
      />
    );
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
  if (bukaRiwayat)
    return (
      <Riwayat
        obrolan={riwayat}
        onBuka={(id) => setDibuka(riwayat.find((o) => o.id === id) ?? null)}
        onHapus={hapus}
        onKembali={() => setBukaRiwayat(false)}
      />
    );
  if (sisa === 0)
    return (
      <JatahHabis
        tanpaJatah={jatah?.limit === 0}
        coba={coba}
        terakhir={riwayat[0] ?? null}
        onMainPeran={mainPeran}
        onPelafalan={ke("pronunciation", ROUTES.PRONUNCIATION)}
        onRiwayat={() => setBukaRiwayat(true)}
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
        coba={coba}
        pengaturan={pengaturan}
        terakhir={riwayat[0] ?? null}
        onTopik={setDipilih}
        onAtur={() => setAtur(true)}
        onRiwayat={() => setBukaRiwayat(true)}
        onMulai={() =>
          bacaPengaturan().ngobrolCara ? ngobrol() : setCara(true)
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
