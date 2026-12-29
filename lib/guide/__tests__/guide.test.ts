import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/lib/helpers/progress-sync.helper", () => ({
  queueProgress: vi.fn(),
}));

const { GUIDE_TOURS } = await import("@/const/guide.constant");
const { markSapaan, markSeen, pickTour, seenTours, tourById, visibleSteps } =
  await import("../guide");
const { setProgressSnapshot } = await import("@/lib/helpers/storage.helper");

const allSeen = Object.fromEntries(GUIDE_TOURS.map((t) => [t.id, t.version]));

describe("pickTour", () => {
  it("shows the first-visit tour before any page tour", () => {
    expect(pickTour({ path: "/vocab", aiOpen: false, seen: {} })?.id).toBe(
      "awal",
    );
  });

  it("then the page's own tour, on that page and its sub-pages only", () => {
    const seen = { awal: 1 };
    expect(pickTour({ path: "/vocab", aiOpen: false, seen })?.id).toBe("vocab");
    expect(pickTour({ path: "/review", aiOpen: false, seen })?.id).toBe(
      "review",
    );
    expect(pickTour({ path: "/progress", aiOpen: false, seen })).toBeNull();
  });

  it("the most specific page wins: Main peran sits under /scenario", () => {
    const seen = { awal: 1 };
    expect(
      pickTour({ path: "/scenario/roleplay/s1", aiOpen: false, seen })?.id,
    ).toBe("roleplay");
    expect(pickTour({ path: "/scenario", aiOpen: false, seen })?.id).toBe(
      "scenario",
    );
    expect(pickTour({ path: "/grammar/tense", aiOpen: false, seen })?.id).toBe(
      "grammar",
    );
  });

  it("with the Tanya AI panel open, only the panel's tour", () => {
    expect(pickTour({ path: "/vocab", aiOpen: true, seen: {} })?.id).toBe("ai");
    expect(
      pickTour({ path: "/vocab", aiOpen: true, seen: allSeen }),
    ).toBeNull();
  });

  it("a seen tour comes back once its version is raised", () => {
    const seen = { ...allSeen, vocab: tourById("vocab").version - 1 };
    expect(pickTour({ path: "/vocab", aiOpen: false, seen })?.id).toBe("vocab");
    expect(
      pickTour({ path: "/vocab", aiOpen: false, seen: allSeen }),
    ).toBeNull();
  });
});

describe("markSeen", () => {
  beforeEach(() => setProgressSnapshot({}));

  it("keeps the tours already seen in the token's guide doc", () => {
    markSeen(tourById("awal"));
    markSeen(tourById("vocab"));
    markSapaan(20816);
    expect(seenTours()).toEqual({ awal: 1, vocab: 2, sapaan: 20816 });
  });
});

describe("visibleSteps", () => {
  const el = (name: string, shown = true) => {
    const e = document.createElement("div");
    e.dataset.guide = name;
    if (shown) e.dataset.shown = "1";
    return e;
  };
  const isShown = (e: Element) => (e as HTMLElement).dataset.shown === "1";

  it("waits until the first step's element is on screen", () => {
    const root = document.createElement("div");
    root.append(el("tandai-hafal", false));
    expect(visibleSteps(tourById("vocab"), root, isShown)).toBeNull();
  });

  it("uses the first visible element of a name and drops steps not on screen", () => {
    const root = document.createElement("div");
    const hiddenNav = el("menu-utama", false);
    const shownNav = el("menu-utama");
    root.append(hiddenNav, shownNav, el("tanya-ai"));
    const steps = visibleSteps(tourById("awal"), root, isShown)!;
    // Welcome (no element), menu, Tanya AI: today's steps, minutes and the
    // account menu aren't on this screen.
    expect(steps.map((s) => s.step.title)).toEqual([
      "Selamat datang di GoodEnglish",
      "Ritme satu minggu",
      "Menu",
      "Tanya AI",
    ]);
    expect(steps[2].element).toBe(shownNav);
  });
});

// Pilihan B: the first-visit tour ends on today's first step, and "Mulai"
// opens it; that page's own tour then takes over.
describe("tur awal › Mulai dari sini", () => {
  const el = (name: string) => {
    const e = document.createElement("div");
    e.dataset.guide = name;
    e.dataset.shown = "1";
    return e;
  };
  const isShown = (e: Element) => (e as HTMLElement).dataset.shown === "1";

  it("ends on the plan's first step, which the last button presses", () => {
    const last = tourById("awal").steps.at(-1)!;
    expect(last.el).toBe("langkah-pertama");
    expect(last.title).toBe("Mulai dari sini");
    expect(last.go).toBe(true);
  });

  it("with no step left today it isn't shown, and the tour ends on the account menu", () => {
    const root = document.createElement("div");
    root.append(el("menu-akun"));
    const steps = visibleSteps(tourById("awal"), root, isShown)!;
    expect(steps.at(-1)!.step.title).toBe("Menu akun");
    expect(steps.some((s) => s.step.go)).toBe(false);
  });

  it("only the closing step presses its element", () => {
    const goSteps = GUIDE_TOURS.flatMap((t) => t.steps).filter((s) => s.go);
    expect(goSteps).toHaveLength(1);
  });
});
