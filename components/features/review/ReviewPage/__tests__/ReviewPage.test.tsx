import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

// One due word card ("lesson"); data hooks are stubbed, the stores are real.
const KEY = "1:w:lesson";
// The day's limit: how many cards are due, and how many are already done.
const day = vi.hoisted(() => ({ due: 1, done: 0 }));
vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn() }),
  useSearchParams: () => new URLSearchParams(),
}));
vi.mock("@/lib/hooks/useShellData", () => ({
  useShellData: () => ({
    dueKeys: Array.from({ length: day.due }, (_, i) =>
      i ? `${KEY}${i}` : KEY,
    ),
    scheduled: 1,
    doneToday: day.done,
    allLevels: { pre: { V: {} } },
    srs: { [KEY]: { st: 1, due: 0 } },
    own: {},
    known: { [KEY]: 1 },
  }),
  useDueMistakes: () => [],
}));
vi.mock("@/lib/helpers/derived.helper", async (importOriginal) => ({
  ...(await importOriginal<object>()),
  resolveItemKey: () => ({
    lid: "pre",
    w: "1",
    it: ["w", "lesson", "LE-sen", "pelajaran / les", "I have a lesson.", ""],
  }),
}));
vi.mock("@/lib/content", async (importOriginal) => ({
  ...(await importOriginal<object>()),
  hasNote: () => false,
  idOf: () => "",
  noteOf: () => null,
}));
vi.mock("@/lib/hooks/useNote", () => ({ useNote: () => null }));
vi.mock("@/lib/hooks/useJumpToWord", () => ({
  useJumpToWord: () => ({ jumpToWord: vi.fn() }),
}));
vi.mock("@/lib/helpers/speech.helper", async (importOriginal) => ({
  ...(await importOriginal<object>()),
  speak: vi.fn(),
}));

const { default: ReviewPage } = await import("../ReviewPage");
const { useProgressStore } = await import("@/stores/useProgressStore");
const { useVocabUiStore } = await import("@/stores/useVocabUiStore");
const { useMistakeStore } = await import("@/stores/useMistakeStore");
const { usePlanStore } = await import("@/stores/usePlanStore");

const bumpSrs = vi.fn();
const typeAnswer = (text: string) => {
  fireEvent.change(screen.getByLabelText(/Ketik kata Inggris/), {
    target: { value: text },
  });
  fireEvent.click(screen.getByRole("button", { name: "Cek" }));
};

describe("ReviewPage › word card, Indo → Inggris", () => {
  beforeEach(() => {
    bumpSrs.mockClear();
    useProgressStore.setState({ bumpSrs });
    useVocabUiStore.setState({ flip: true });
  });

  it("asks for the English word instead of Buka jawaban", () => {
    render(<ReviewPage />);
    expect(screen.getByText("pelajaran / les")).toBeTruthy();
    expect(screen.queryByText("lesson")).toBeNull();
    expect(screen.queryByRole("button", { name: /Buka jawaban/ })).toBeNull();
  });

  // Stage 2 of 6 (st 1): Ingat → 7 days, Ragu → 2 days, Lupa → tomorrow.
  it.each([
    ["lesson", "Tepat.", /^Muncul lagi \w+, \d+ \w+/, "good"],
    // Another spacing of the word: right, with the usual spelling.
    [
      "les son",
      "Tepat. Biasanya ditulis lesson.",
      /^Muncul lagi \w+, \d+ \w+/,
      "good",
    ],
    [
      "leson",
      // "_" marks where the missing letter goes.
      "Hampir. Kamu menulis le_son.",
      /^Muncul lagi \w+, \d+ \w+/,
      "hard",
    ],
    [
      "class",
      "Belum tepat. Kamu menulis class.",
      /^Muncul lagi besok, mulai dari awal$/,
      "forgot",
    ],
  ])(
    'typing "%s" shows "%s" and rates it for the learner',
    (typed, message, comesBack, how) => {
      render(<ReviewPage />);
      typeAnswer(typed);
      expect(screen.getByRole("status").textContent).toBe(message);
      // The answer is shown (word and marked example).
      expect(screen.getAllByText("lesson").length).toBeGreaterThan(0);
      // One Lanjut, saying when the word comes back; no ratings to pick.
      expect(screen.getByText(comesBack)).toBeTruthy();
      expect(screen.queryByRole("button", { name: /Ingat/ })).toBeNull();
      fireEvent.click(screen.getByRole("button", { name: "Lanjut" }));
      expect(bumpSrs).toHaveBeenCalledWith(KEY, how);
    },
  );

  // "Hampir" isn't green like "Tepat", and the letter to fix is marked.
  it("an almost-right answer is amber with the wrong letter marked", () => {
    render(<ReviewPage />);
    typeAnswer("lessan");
    const status = screen.getByRole("status");
    expect(status.className).toContain("text-warn");
    const marked = status.querySelector(".text-bad");
    expect(marked?.textContent).toBe("a");
  });

  it("Nggak tahu shows the answer without typing anything, rated Lupa", () => {
    render(<ReviewPage />);
    fireEvent.click(screen.getByRole("button", { name: "Nggak tahu" }));
    expect(screen.getByRole("status").textContent).toBe(
      "Belum tahu. Ini jawabannya.",
    );
    expect(screen.getAllByText("lesson").length).toBeGreaterThan(0);
    expect(
      screen.getByText(/^Muncul lagi besok, mulai dari awal$/),
    ).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Lanjut" }));
    expect(bumpSrs).toHaveBeenCalledWith(KEY, "forgot");
  });

  // The answer was seen: leaving before Lanjut must not let it be redone.
  it("a checked answer counts even when the page is left before Lanjut", () => {
    const { unmount } = render(<ReviewPage />);
    typeAnswer("class");
    expect(bumpSrs).not.toHaveBeenCalled();
    unmount();
    expect(bumpSrs).toHaveBeenCalledTimes(1);
    expect(bumpSrs).toHaveBeenCalledWith(KEY, "forgot");
  });

  it("…and only once when Lanjut was pressed", () => {
    const { unmount } = render(<ReviewPage />);
    typeAnswer("lesson");
    fireEvent.click(screen.getByRole("button", { name: "Lanjut" }));
    unmount();
    expect(bumpSrs).toHaveBeenCalledTimes(1);
  });

  it("nothing is rated when left before checking", () => {
    const { unmount } = render(<ReviewPage />);
    fireEvent.change(screen.getByLabelText(/Ketik kata Inggris/), {
      target: { value: "les" },
    });
    unmount();
    expect(bumpSrs).not.toHaveBeenCalled();
  });
});

describe("ReviewPage › mistake cards switch", () => {
  it("is a switch that turns mistake cards on and off", () => {
    useMistakeStore.setState({ reviewOn: true });
    render(<ReviewPage />);
    const sw = screen.getByRole("switch", {
      name: /Sertakan kartu kesalahan/,
    });
    expect(sw.getAttribute("aria-checked")).toBe("true");
    fireEvent.click(sw);
    expect(useMistakeStore.getState().reviewOn).toBe(false);
    expect(sw.getAttribute("aria-checked")).toBe("false");
  });
});

describe("ReviewPage › word card, Inggris → Indo", () => {
  it("keeps Buka jawaban and the three ratings", () => {
    bumpSrs.mockClear();
    useProgressStore.setState({ bumpSrs });
    useVocabUiStore.setState({ flip: false });
    render(<ReviewPage />);
    expect(screen.queryByLabelText(/Ketik kata Inggris/)).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: /Buka jawaban/ }));
    fireEvent.click(screen.getByRole("button", { name: /Ingat/ }));
    expect(bumpSrs).toHaveBeenCalledWith(KEY, "good");
  });
});

describe("ReviewPage › at most 30 cards a day", () => {
  beforeEach(() => {
    useVocabUiStore.setState({ flip: true });
    day.due = 105;
    day.done = 0;
    // Reviewed today, so the quiz has nothing to replace.
    usePlanStore.getState().bumpTally("rev");
  });
  afterEach(() => {
    day.due = 1;
    day.done = 0;
  });

  it("counts to 30, not to everything that is due", () => {
    render(<ReviewPage />);
    expect(screen.getByText("30 lagi")).toBeTruthy();
    expect(screen.getByRole("progressbar").getAttribute("aria-valuemax")).toBe(
      "30",
    );
  });

  it("stops at 30, says what is left, and goes on when asked", () => {
    day.due = 75;
    day.done = 30;
    render(<ReviewPage />);
    expect(screen.getByText("Selesai untuk hari ini")).toBeTruthy();
    expect(
      screen.getByText(/30 kartu diulang\. Masih ada 75 kartu yang menunggu/),
    ).toBeTruthy();
    expect(screen.queryByLabelText(/Ketik kata Inggris/)).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Ulang 30 lagi" }));
    expect(screen.getByLabelText(/Ketik kata Inggris/)).toBeTruthy();
    expect(screen.getByText("30 lagi")).toBeTruthy();
  });

  it("offers nothing more when the queue is really empty", () => {
    day.due = 0;
    day.done = 30;
    render(<ReviewPage />);
    expect(screen.getByText("Selesai untuk hari ini")).toBeTruthy();
    expect(
      screen.queryByRole("button", { name: /^Ulang \d+ lagi/ }),
    ).toBeNull();
  });
});
