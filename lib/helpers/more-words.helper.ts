import { RENCANA, SEN_KAM } from "@/const/rencana.config";
import { tallyOf } from "@/lib/helpers/plan-check.helper";
import { today } from "@/lib/helpers/storage.helper";
import { bersih, hariDari } from "@/lib/rencana/evaluasi";
import { confirmDialog } from "@/stores/useConfirmStore";
import { useLaporanStore } from "@/stores/useLaporanStore";
import { useLevelStore } from "@/stores/useLevelStore";
import { usePlanStore } from "@/stores/usePlanStore";

// More than 6 new words a day (Kosakata and Bacaan together) asks first,
// once a day: every word comes back in Ulang, which has a daily limit. Never
// a ban.

/**
 * How many words were marked today, when marking one more of this level and
 * week has to ask first; 0 = just mark it. Words the day's mission still
 * needs are never asked about.
 */
export const wordsBeforeAsking = (
  level: string,
  week: number | string,
): number => {
  const T = today();
  const { plan } = usePlanStore.getState();
  if (tallyOf(plan.tally, T).lebih) return 0;
  const lv = useLevelStore.getState();
  const mission =
    SEN_KAM.includes(hariDari(T)) &&
    plan.days?.[T]?.kata === false &&
    level === lv.level &&
    Number(week) === lv.week;
  if (mission) return 0;
  const n = bersih(
    useLaporanStore.getState().items.filter((l) => l.day === T),
    () => true,
  ).length;
  return n >= RENCANA.kataHarian ? n : 0;
};

/** Asks; "Lanjut" also settles it for the rest of the day. */
export const confirmMoreWords = async (n: number): Promise<boolean> => {
  const ok = await confirmDialog({
    title: `Sudah ${n} kata hari ini. Mau tambah lagi?`,
    message: `Setiap kata baru akan muncul lagi di Ulang, sekitar 6 kali dalam 4 bulan. Ulang paling banyak ${RENCANA.ulangKartu} kartu per hari, jadi kata tambahan bisa menunggu beberapa hari. Kalau memang sudah hafal, lanjut saja.`,
    confirmLabel: "Lanjut",
    cancelLabel: "Cukup dulu",
  });
  if (ok) usePlanStore.getState().markMoreWords();
  return ok;
};
