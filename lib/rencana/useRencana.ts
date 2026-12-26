import { useQuery } from "@tanstack/react-query";
import { useMemo } from "react";

import { type Durasi, HARI_COBA, RENCANA } from "@/const/rencana.config";
import { type Tujuan, TUJUAN_BAWAAN } from "@/const/tujuan.constant";
import { VOCAB_SCEN } from "@/lib/content";
import { cocokTujuan, skenarioUntuk } from "@/lib/helpers/scenario.helper";
import { streakOf } from "@/lib/helpers/streak.helper";
import { hariCobaKe } from "@/lib/helpers/trial.helper";
import { roleplayKeys } from "@/lib/hooks/roleplay/useRoleplayUsage";
import { useDueMistakeCount, useShellData } from "@/lib/hooks/useShellData";
import { useToday } from "@/lib/hooks/useToday";
import {
  evaluasiCheckpoint,
  evaluasiHari,
  type KonteksMinggu,
} from "@/lib/rencana/evaluasi";
import { latihanHarian } from "@/lib/rencana/latihan-harian";
import type { Scenario } from "@/lib/types/scenario.types";
import type { LevelId, MenuId } from "@/lib/types/session.types";
import { getPetaMinggu } from "@/services/rencana.service";
import { getRoleplayUsage } from "@/services/roleplay.service";
import { useAccessStore } from "@/stores/useAccessStore";
import { useLaporanStore } from "@/stores/useLaporanStore";
import { useLevelStore } from "@/stores/useLevelStore";
import { usePlanStore } from "@/stores/usePlanStore";

const SC = VOCAB_SCEN as Scenario[];
const NO_MENUS: MenuId[] = [];

/** Scenario of a week without an admin map: the level's in turn (only
 * those for the goal, when given and any fit). */
export const skenarioBergilir = (
  level: string,
  week: number,
  tujuan?: Tujuan,
) => {
  const list = tujuan
    ? skenarioUntuk(SC, level, tujuan)
    : SC.filter((s) => s.level === level);
  if (!list.length) return SC[0]?.id ?? "";
  return list[(Math.max(1, week) - 1) % list.length].id;
};

/** The admin's pick for the week wins only if it fits the learner's goal. */
export const skenarioMinggu = (
  dariAdmin: string | null | undefined,
  level: string,
  week: number,
  tujuan: Tujuan,
) => {
  const admin = dariAdmin && SC.find((s) => s.id === dariAdmin);
  return admin && cocokTujuan(admin, tujuan)
    ? admin.id
    : skenarioBergilir(level, week, tujuan);
};

export const rencanaKeys = {
  peta: (level: string) => ["rencana", "minggu", level] as const,
};

/**
 * Everything Rencana shows: the day's steps, streak and the weekly
 * checkpoint, from the activity log plus the active level/week, the token's
 * menus, the chosen duration and the admin week map.
 */
export const useRencana = () => {
  const T = useToday();
  const laporan = useLaporanStore((s) => s.items);
  const dimuat = useLaporanStore((s) => s.dimuat);
  const menus = useAccessStore((s) => s.session?.menus) ?? NO_MENUS;
  const mulaiCoba = useAccessStore((s) => s.session?.trial?.startedAt);
  const hariCoba = mulaiCoba ? HARI_COBA[hariCobaKe(mulaiCoba, T)] : undefined;
  const level = useLevelStore((s) => s.level) as LevelId;
  const minggu = useLevelStore((s) => s.week);
  const plan = usePlanStore((s) => s.plan);
  const tujuan = plan.tujuan ?? TUJUAN_BAWAAN;
  const durasi: Durasi = plan.durasi ?? RENCANA.durasiBawaan;
  const kunci = `${level}|${minggu}`;
  const mulai = plan.week?.[kunci]?.mulai ?? null;

  const peta = useQuery({
    queryKey: rencanaKeys.peta(level),
    queryFn: () => getPetaMinggu(level),
    select: (r) => r.data ?? [],
    staleTime: 5 * 60_000,
  });
  const baris = peta.data?.find((p) => p.week === minggu);
  const k: KonteksMinggu = {
    level,
    minggu,
    latihan: latihanHarian(level, T),
    skenario: skenarioMinggu(baris?.scenarioId, level, minggu, tujuan),
  };

  const punyaMainPeran = menus.includes("roleplay");
  const usage = useQuery({
    // The Main peran pages' own key: one cache entry for the day's quota,
    // so starting a session there (it refreshes this key) shows here too.
    queryKey: roleplayKeys.usage,
    queryFn: getRoleplayUsage,
    select: (r) => r.data,
    enabled: punyaMainPeran,
    staleTime: 60_000,
  });
  const u = usage.data;
  // A session done today keeps the step as it was, even if it used the
  // last of the quota.
  const sudahMainPeran = laporan.some(
    (l) => l.day === T && l.jenis === "main_peran_selesai",
  );
  const mainPeranTersedia =
    punyaMainPeran &&
    (sudahMainPeran || !u || u.limit === null || u.used < u.limit);

  // Cards already answered count too: the answer stays the same all day.
  const { dueKeys, doneToday } = useShellData();
  const kartuHariIni = dueKeys.length + useDueMistakeCount() + doneToday;
  const antreanPenuh =
    menus.includes("review") && kartuHariIni > RENCANA.ulangKartu;

  const hari = useMemo(
    () =>
      evaluasiHari({
        ...k,
        laporan,
        T,
        menus,
        durasi,
        mainPeranTersedia,
        antreanPenuh,
        hari: hariCoba,
      }),
    // k's fields are listed one by one.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      laporan,
      T,
      menus,
      durasi,
      mainPeranTersedia,
      antreanPenuh,
      hariCoba,
      k.level,
      k.minggu,
      k.latihan,
      k.skenario,
    ],
  );
  const checkpoint = useMemo(
    () => evaluasiCheckpoint({ ...k, laporan, T, menus, mulai }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [laporan, T, menus, mulai, k.level, k.minggu, k.skenario],
  );
  const streak = useMemo(() => streakOf(plan.days, T), [plan.days, T]);

  return {
    T,
    hari,
    checkpoint,
    streak,
    durasi,
    minggu: k,
    kunci,
    lulus: plan.week?.[kunci]?.lulus ?? null,
    dimuat,
  };
};
