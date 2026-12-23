// Gegi menyapa: what Gegi says above the Rencana orbit today, from the plan's
// day records alone (no data of its own). At most one thing, by priority:
// back after a long time > streak just broken > milestone > day done >
// evening with nothing done. An ordinary day: nothing.
import type { GegiMood } from "@/components/brand/Gegi";

import { blocksOn, dayDone, type PlanDays, streakOf } from "./streak.helper";

/** No step for this many days: the return sheet instead of a bubble. */
export const LAMA = 7;
const TONGGAK: Record<number, string> = {
  7: "Seminggu penuh belajar tiap hari.",
  30: "Sebulan penuh belajar tiap hari.",
  100: "Seratus hari tanpa putus.",
};
const SORE = 17;
const LOOK_BACK = 400;

export type Sapaan =
  | { jenis: "balik"; mood: GegiMood; hari: number }
  | {
      jenis: "putus" | "tonggak" | "selesai" | "sore";
      mood: GegiMood;
      /** The bubble's bold first line, then the rest. */
      judul: string;
      teks: string;
    };

const lastBefore = (to: number, ok: (d: number) => boolean) => {
  for (let d = to; d > to - LOOK_BACK; d--) if (ok(d)) return d;
  return null;
};

export const sapaan = ({
  days,
  today,
  jam,
  selesai,
  jumlah,
  berikutnya,
}: {
  days: PlanDays | undefined;
  /** Day number (today()). */
  today: number;
  /** Hour in the token's time zone. */
  jam: number;
  /** Today's steps done / in total. */
  selesai: number;
  jumlah: number;
  /** Name of the next open step; null when none is left. */
  berikutnya: string | null;
}): Sapaan | null => {
  const aktif = lastBefore(today, (d) => blocksOn(days, d) > 0);
  if (aktif === null) return null;
  if (today - aktif >= LAMA)
    return { jenis: "balik", mood: "sedih", hari: today - aktif };

  const streak = streakOf(days, today);
  if (dayDone(days, today)) {
    if (TONGGAK[streak])
      return {
        jenis: "tonggak",
        mood: "berhasil",
        judul: `${streak} hari beruntun!`,
        teks: `${TONGGAK[streak]} Gegi bangga sama kamu.`,
      };
    // The streak is safe before every step is done: no "sampai besok" yet.
    if (selesai < jumlah) return null;
    return {
      jenis: "selesai",
      mood: "bangga",
      judul: `${selesai} dari ${jumlah} beres!`,
      teks: `Streak ${streak} hari. Sampai besok ya.`,
    };
  }

  // Yesterday missed: the run that ended at the last done day.
  const terakhir = lastBefore(today - 1, (d) => dayDone(days, d));
  if (terakhir !== null && terakhir < today - 1 && today - terakhir <= LAMA) {
    const putus = streakOf(days, terakhir);
    if (putus >= 2)
      return {
        jenis: "putus",
        mood: "sedih",
        judul: `Yah, streak ${putus} hari putus.`,
        teks: "Nggak apa-apa, kosakatamu masih nempel kok. Satu langkah hari ini, kita mulai lagi.",
      };
  }

  // Never "one step is enough": weekdays need up to four for the streak.
  if (
    jam >= SORE &&
    blocksOn(days, today) === 0 &&
    streak > 0 &&
    berikutnya !== null
  )
    return {
      jenis: "sore",
      mood: "bicara",
      judul: `Streak ${streak} harimu belum aman hari ini.`,
      teks: `Mulai dari ${berikutnya} dulu, yuk.`,
    };
  return null;
};
