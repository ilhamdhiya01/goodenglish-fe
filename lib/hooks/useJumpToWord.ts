import { useRouter } from "next/navigation";
import { useCallback } from "react";

import { LEVELS } from "@/const/levels.constant";
import { TUJUAN_BAWAAN } from "@/const/tujuan.constant";
import { sharedItemsOf } from "@/lib/content";
import { allLevelData } from "@/lib/helpers/derived.helper";
import { flatten } from "@/lib/helpers/level-data.helper";
import { itemKey } from "@/lib/helpers/storage.helper";
import { unlockedLevelsNow } from "@/lib/hooks/useUnlockedLevels";
import { toast } from "@/lib/toast";
import type { Item } from "@/lib/types/vocab.types";
import { useLevelStore } from "@/stores/useLevelStore";
import { usePlanStore } from "@/stores/usePlanStore";
import { useProgressStore } from "@/stores/useProgressStore";
import { useQuizStore } from "@/stores/useQuizStore";
import { SHARED_TYPE, useVocabUiStore } from "@/stores/useVocabUiStore";

// Lompat ke satu kata: pindah level & minggu bila perlu, buka halaman Kosakata,
// dan sorot kartunya sesaat (penjelasan kata terbuka otomatis).
export const useJumpToWord = () => {
  const router = useRouter();

  const jumpTo = useCallback(
    (lv: string, w: number, it: Item) => {
      const lvl = useLevelStore.getState();
      if (lv !== lvl.level) lvl.setLevel(lv);
      const ui = useVocabUiStore.getState();
      ui.resetBrowse();
      // Week 0 is a shared word: its own tab, the learner's week unchanged.
      if (w === 0) ui.setType(SHARED_TYPE);
      else lvl.setWeek(w);
      useQuizStore.getState().close();
      router.push("/vocab");
      ui.flashFocus(itemKey(lv, w, it[0], it[1]));
    },
    [router],
  );

  // "Lihat juga": cari kata di level aktif dulu, kalau tidak ada cari di level lain.
  const jumpToWord = useCallback(
    (en: string) => {
      const low = en.toLowerCase();
      const lvl = useLevelStore.getState().level;
      const allLevels = allLevelData(
        useProgressStore.getState().custom,
        usePlanStore.getState().plan.tujuan ?? TUJUAN_BAWAAN,
      );
      const hit = flatten(allLevels[lvl].V).find(
        (x) => x.it[1].toLowerCase() === low,
      );
      if (hit) return jumpTo(lvl, hit.w, hit.it);
      // Only search levels this learner may open now (token levels, and
      // with "Wajib lulus ujian" only those the exams have opened).
      const open = unlockedLevelsNow();
      for (const [id] of LEVELS) {
        if (!open.includes(id as never)) continue;
        const h = flatten(allLevels[id].V).find(
          (x) => x.it[1].toLowerCase() === low,
        );
        if (h) return jumpTo(id, h.w, h.it);
      }
      // Then the words admins added from Bacaan ("Dari bacaan").
      for (const id of [lvl, ...open.filter((x) => x !== lvl)]) {
        const it = sharedItemsOf(id).find((i) => i[1].toLowerCase() === low);
        if (it) return jumpTo(id, 0, it);
      }
      // Tidak ketemu di level yang terbuka: beri tahu saja.
      toast.info(`"${en}" belum ada di materi yang bisa kamu buka.`);
    },
    [jumpTo],
  );

  return { jumpTo, jumpToWord };
};
