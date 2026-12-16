import { useEffect, useSyncExternalStore } from "react";

import { exIdLoaded, loadExId, onExIdLoaded } from "@/lib/content";

// Terjemahan contoh kalimat (idOf kalimat) ada di chunk terpisah. Komponen yang
// menampilkannya memanggil hook ini supaya dirender ulang begitu datanya masuk.
export const useExId = (): boolean => {
  const ready = useSyncExternalStore(onExIdLoaded, exIdLoaded);
  useEffect(() => {
    if (!ready) loadExId().catch(() => {});
  }, [ready]);
  return ready;
};
