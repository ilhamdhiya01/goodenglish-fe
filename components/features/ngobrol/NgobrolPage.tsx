"use client";

import { useRouter } from "next/navigation";
import React, { useState } from "react";

import PageSkeleton from "@/components/shared/layout/app-skeleton/PageSkeleton";
import { topikHariIni } from "@/const/ngobrol.constant";
import { useJatahNgobrol } from "@/lib/hooks/ngobrol/useJatahNgobrol";
import { useToday } from "@/lib/hooks/useToday";
import type { TopikId } from "@/lib/ngobrol/ngobrol.types";
import type { MenuId } from "@/lib/types/session.types";
import { ROUTES } from "@/routes";
import { useAccessStore } from "@/stores/useAccessStore";
import { useNgobrolStore } from "@/stores/useNgobrolStore";

import Depan from "./Depan";
import JatahHabis from "./JatahHabis";
import LembarAtur from "./LembarAtur";

const NgobrolPage = () => {
  const router = useRouter();
  const menus = useAccessStore((s) => s.session?.menus);
  const { jatah, isLoading } = useJatahNgobrol();
  const { pengaturan, ubah } = useNgobrolStore();
  const hariIni = topikHariIni(useToday());
  const [dipilih, setDipilih] = useState<TopikId | null>(null);
  const [atur, setAtur] = useState(false);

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

  if (sisa === 0)
    return (
      <JatahHabis
        tanpaJatah={jatah?.limit === 0}
        terakhir={null}
        onMainPeran={ke("roleplay", ROUTES.SCENARIO)}
        onPelafalan={ke("pronunciation", ROUTES.PRONUNCIATION)}
        onRiwayat={() => {}}
        onKembali={pulang}
      />
    );
  return (
    <>
      <Depan
        topik={dipilih ?? hariIni}
        hariIni={hariIni}
        sisa={sisa}
        pengaturan={pengaturan}
        terakhir={null}
        // shortcut: mikrofon dan sambungannya belum ada, dinyalakan di F2.
        sibuk
        onTopik={setDipilih}
        onAtur={() => setAtur(true)}
        onRiwayat={() => {}}
        onMulai={() => {}}
        onKembali={pulang}
      />
      {atur && (
        <LembarAtur
          pengaturan={pengaturan}
          onUbah={ubah}
          onTutup={() => setAtur(false)}
        />
      )}
    </>
  );
};

export default NgobrolPage;
