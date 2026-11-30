import { create } from "zustand";

// "Lihat panduan" in the account menu: GuideHost replays the current page's
// tour (or the first-visit tour) even if it was seen.
interface GuideState {
  replay: boolean;
  setReplay: (replay: boolean) => void;
}

export const useGuideStore = create<GuideState>((set) => ({
  replay: false,
  setReplay: (replay) => set({ replay }),
}));
