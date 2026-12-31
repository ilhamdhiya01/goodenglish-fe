import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { MistakeRecord } from "@/lib/types/mistake.types";

vi.mock("@/lib/helpers/speech.helper", async (importOriginal) => ({
  ...(await importOriginal<object>()),
  speak: vi.fn(),
  releaseSpeech: vi.fn(),
}));

const { default: MistakeReviewCard, markWrong } =
  await import("../MistakeReviewCard");
const { usePracticeSessionStore } =
  await import("@/stores/usePracticeSessionStore");
// Example meanings (idOf) come from their own chunk.
await (await import("@/lib/content")).loadExId();

const mistake = (o: Partial<MistakeRecord> = {}): MistakeRecord => ({
  id: "m1",
  key: "k",
  source: "Tanya AI",
  wrong: "She go to school.",
  correct: "She goes to school.",
  explanation_id: "He/she/it pakai -s.",
  category: "tense",
  rule: "tense/he-she-it-s",
  level: "pre",
  createdAt: "2026-11-01T00:00:00.000Z",
  lastAt: "2026-11-01T00:00:00.000Z",
  count: 2,
  status: "active",
  srs: { st: 0, due: 0, streak: 0, lastGap: 0, reps: 0 },
  ...o,
});

// Renders a card whose reveal is wired like ReviewPage's.
const setup = (m: MistakeRecord) => {
  const onGrade = vi.fn();
  const Harness = () => {
    const [revealed, setRevealed] = React.useState(false);
    return (
      <MistakeReviewCard
        m={m}
        revealed={revealed}
        onReveal={() => setRevealed(true)}
        onGrade={onGrade}
        comesBack={(how) => `kembali: ${how}`}
      />
    );
  };
  const { unmount } = render(<Harness />);
  return { onGrade, unmount };
};
const answer = (label: RegExp, text: string) => {
  fireEvent.change(screen.getByLabelText(label), { target: { value: text } });
  fireEvent.click(screen.getByRole("button", { name: "Cek" }));
};

import React from "react";

describe("markWrong", () => {
  it("marks the words that differ from the right sentence", () => {
    const parts = markWrong("She go to school.", "She goes to school.");
    expect(parts.filter((p) => p.bad).map((p) => p.t)).toEqual(["go"]);
  });
});

describe("MistakeReviewCard › Betulkan kalimat", () => {
  it("shows the wrong word marked and the topic of the rule", () => {
    setup(mistake());
    expect(
      screen.getByText("Kalimat ini salah di bagian yang ditandai"),
    ).toBeTruthy();
    expect(screen.getByText("Kapan pakai tense apa")).toBeTruthy();
  });

  // An Ujian card shows the sentence it asked for: that is the task, so it's
  // there before answering (own sentences have no meaning and show none).
  it("shows the asked-for Indonesian sentence before answering", () => {
    setup(
      mistake({
        source: "Ujian",
        wrong: "We never use phones on breakfast",
        correct: "We never use our phones at breakfast.",
        meaning: "Kami tidak pernah memakai ponsel saat sarapan.",
      }),
    );
    expect(
      screen.getByText("Kami tidak pernah memakai ponsel saat sarapan."),
    ).toBeTruthy();
  });

  it.each([
    ["She goes to school", "Tepat.", "good"],
    ["She gose to school", "Hampir. Kamu menulis", "hard"],
    ["She is going to school", "Belum tepat. Kamu menulis", "forgot"],
  ])('"%s" → %s, rated %s', (typed, message, how) => {
    const { onGrade } = setup(mistake());
    answer(/versi yang benar/, typed);
    expect(screen.getByRole("status").textContent).toContain(message);
    expect(screen.getByText(`kembali: ${how}`)).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Lanjut" }));
    // The answer goes along: shown next time while it is still wrong.
    expect(onGrade).toHaveBeenCalledWith(how, typed);
  });

  it("shows the last wrong answer instead of the first mistake", () => {
    setup(mistake({ lastTry: "She going to school." }));
    expect(
      screen.getByText(
        "Jawabanmu terakhir masih salah di bagian yang ditandai",
      ),
    ).toBeTruthy();
    const marked = [...document.querySelectorAll(".text-bad.underline")].map(
      (e) => e.textContent?.replace("Salah: ", ""),
    );
    expect(marked).toEqual(["going"]);
    expect(screen.queryByText(/She go to school/)).toBeNull();
  });

  // A long sentence is judged by words: one long word left out is "almost",
  // and a contraction is the same as the full form.
  it.each([
    [
      "Today, I'm going to fix the bug that was reported to me.",
      "Hampir. Kamu menulis",
    ],
    [
      "Today, I'm going to fix the bug that was reported to me earlier.",
      "Tepat.",
    ],
    ["Today I fix bug.", "Belum tepat. Kamu menulis"],
  ])('long sentence: "%s" → %s', (typed, message) => {
    setup(
      mistake({
        source: "Main peran",
        wrong:
          "For today, maybe I'm going to fix bug that earlier report to me.",
        correct:
          "Today, I am going to fix the bug that was reported to me earlier.",
      }),
    );
    answer(/versi yang benar/, typed);
    expect(screen.getByRole("status").textContent).toContain(message);
  });

  // The answer was seen: leaving before Lanjut must not let it be redone.
  it("a checked answer counts even when the page is left before Lanjut", () => {
    const { onGrade, unmount } = setup(mistake());
    answer(/versi yang benar/, "She is going to school");
    expect(onGrade).not.toHaveBeenCalled();
    unmount();
    expect(onGrade).toHaveBeenCalledTimes(1);
    expect(onGrade).toHaveBeenCalledWith("forgot", "She is going to school");
  });

  it("…and only once when Lanjut was pressed", () => {
    const { onGrade, unmount } = setup(mistake());
    answer(/versi yang benar/, "She goes to school");
    fireEvent.click(screen.getByRole("button", { name: "Lanjut" }));
    unmount();
    expect(onGrade).toHaveBeenCalledTimes(1);
  });

  // Ujian records vocabulary as word pairs: only the answer half is typed.
  it.each([
    ["bicycle", "Tepat.", "good"],
    ["sepeda = bicycle", "Tepat.", "good"],
    ["bicyle", "Hampir. Kamu menulis", "hard"],
    ["bike", "Belum tepat. Kamu menulis", "forgot"],
  ])('word pair from Ujian: "%s" → %s', (typed, message, how) => {
    const { onGrade } = setup(
      mistake({
        source: "Ujian",
        category: "kesalahan",
        rule: undefined,
        wrong: "sepeda = bicyle",
        correct: "sepeda = bicycle",
        explanation_id: 'Bahasa Inggris "sepeda" adalah bicycle.',
      }),
    );
    answer(/versi yang benar/, typed);
    expect(screen.getByRole("status").textContent).toContain(message);
    fireEvent.click(screen.getByRole("button", { name: "Lanjut" }));
    // Word pairs keep showing their pair, so no answer is kept.
    expect(onGrade).toHaveBeenCalledWith(how, undefined);
  });

  it("Lihat aturannya opens the exact rule over the card", () => {
    setup(mistake());
    fireEvent.click(screen.getByRole("button", { name: "Lihat aturannya" }));
    const sheet = screen.getByRole("dialog", { name: "Kapan pakai tense apa" });
    expect(sheet.textContent).toContain("V1 + -s / -es");
    // Only that rule, not the rest of the section.
    expect(sheet.textContent).not.toContain("I wish");
    fireEvent.click(screen.getByRole("button", { name: "Kembali ke kartu" }));
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("a grammar practice mistake shows its set, and links to that set", () => {
    setup(
      mistake({
        source: "Grammar",
        category: "kata-tertukar",
        rule: undefined,
        wrong: "We stayed home because of it was raining.",
        correct: "We stayed home because it was raining.",
        refId: "conj1:We stayed home because it was raining.",
      }),
    );
    expect(
      screen.getByText("Kata sambung · Because / because of / so"),
    ).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Lihat aturannya" }));
    const sheet = screen.getByRole("dialog", { name: "Kata sambung" });
    expect(sheet.textContent).toContain("Because / because of / so");
    expect(sheet.textContent).toContain("because of + kata benda");
    const link = screen.getByRole("link", { name: /Buka latihannya/ });
    expect(link.getAttribute("href")).toBe("/grammar/conj");
    fireEvent.click(link);
    expect(usePracticeSessionStore.getState().sets.conj).toBe("conj1");
  });

  it("without a rule id, shows the category's whole section", () => {
    setup(mistake({ rule: undefined, category: "aturan-dasar" }));
    fireEvent.click(screen.getByRole("button", { name: "Lihat aturannya" }));
    const sheet = screen.getByRole("dialog", { name: "Aturan dasar" });
    expect(sheet.textContent).toContain("wajib pakai be");
    expect(sheet.textContent).toContain("V2 selalu berdiri sendiri");
  });
});

describe("MistakeReviewCard › Dengar & tulis", () => {
  const dikte = () =>
    mistake({
      source: "Dikte",
      category: "menyimak",
      rule: undefined,
      wrong: "sounds nice oh looks like everyone here",
      correct: "Sounds nice. Oh, looks like everyone's here.",
    });

  it("doesn't show the sentence before answering", () => {
    setup(dikte());
    expect(screen.queryByText(/everyone's here/)).toBeNull();
    expect(
      screen.getByText(/Kesalahan · Menyimak · dari Dikte, 2 kali/),
    ).toBeTruthy();
  });

  it.each([
    ["Sounds nice. Oh, looks like everyone's here.", "Tepat", "good"],
    ["sound nice oh looks like everyone's here", "Hampir", "hard"],
    ["sounds bad", "Belum tepat", "forgot"],
  ])('"%s" → %s, rated %s', (typed, message, how) => {
    const { onGrade } = setup(dikte());
    answer(/Tulis yang kamu dengar/, typed);
    expect(screen.getByRole("status").textContent).toContain(message);
    fireEvent.click(screen.getByRole("button", { name: "Lanjut" }));
    // Listening cards play the sentence: no answer is kept.
    expect(onGrade).toHaveBeenCalledWith(how, undefined);
  });

  // The meaning comes from the content (old cards too), only after answering.
  it("shows the Indonesian meaning after answering", () => {
    setup(
      mistake({
        source: "Ujian",
        category: "menyimak",
        rule: undefined,
        wrong: "the window leaves alone in our house",
        correct: "The widow lives alone in her house.",
      }),
    );
    const meaning = "Janda itu tinggal sendirian di rumahnya.";
    expect(screen.queryByText(meaning)).toBeNull();
    answer(/Tulis yang kamu dengar/, "the window lives alone in our house");
    expect(screen.getByText(meaning)).toBeTruthy();
  });
});

const { useAccessStore } = await import("@/stores/useAccessStore");
const { useAiChatStore } = await import("@/stores/useAiChatStore");

describe("Tanya AI soal ini", () => {
  const withAi = (on: boolean) =>
    useAccessStore.setState({
      session: { menus: on ? ["ai"] : [] } as never,
    });
  const button = () =>
    screen.queryByRole("button", { name: "Tanya AI soal ini" });

  it("appears after Cek only and opens the chat with the card as context", () => {
    withAi(true);
    setup(mistake());
    expect(button()).toBeNull();
    answer(/Tulis atau ucapkan/, "She go to school");
    fireEvent.click(button()!);

    const { open, word } = useAiChatStore.getState();
    expect(open).toBe(true);
    expect(word?.word).toBe("She goes to school.");
    expect(word?.mistake).toContain("Sumber: Tanya AI");
    expect(word?.mistake).toContain("Kalimat salah: She go to school.");
    expect(word?.mistake).toContain(
      "Jawaban pelajar barusan: She go to school (dinilai: Hampir)",
    );
    expect(word?.mistake).toContain(
      "Penjelasan dari aplikasi: He/she/it pakai -s.",
    );
  });

  it("is hidden when the token has no Tanya AI", () => {
    withAi(false);
    setup(mistake());
    answer(/Tulis atau ucapkan/, "She go to school");
    expect(button()).toBeNull();
  });
});

describe("MistakeReviewCard › bentuk asli (form)", () => {
  it("Pilihan ganda: picks a choice, right → good", () => {
    const { onGrade } = setup(
      mistake({
        form: {
          kind: "mc",
          prompt: "Pilih kalimat yang benar.",
          options: ["She go to school.", "She goes to school."],
        },
      }),
    );
    expect(screen.queryByRole("textbox")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: /She goes to school/ }));
    expect(screen.getByText("Tepat.")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Lanjut" }));
    expect(onGrade).toHaveBeenCalledWith("good", undefined);
  });

  it("Susun kata: tiles in order; a wrong order is Lupa, not Ragu", () => {
    const { onGrade } = setup(
      mistake({
        form: {
          kind: "order",
          prompt: "Dia pergi ke sekolah.",
          sub: "kebiasaan",
          tiles: ["to", "She", "goes", "school."],
        },
      }),
    );
    // The hint says what is asked for.
    expect(screen.getByText("kebiasaan")).toBeTruthy();
    for (const w of ["She", "to", "goes", "school."])
      fireEvent.click(screen.getByRole("button", { name: w }));
    fireEvent.click(screen.getByRole("button", { name: "Cek" }));
    expect(screen.getByText(/Kamu menyusun/)).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Lanjut" }));
    expect(onGrade).toHaveBeenCalledWith("forgot", undefined);
  });

  it("Ketik isian: only the gap is typed, judged as the whole sentence", () => {
    const { onGrade } = setup(
      mistake({
        form: {
          kind: "type",
          prompt: "She ___ to school.",
          pre: "She ",
          post: " to school.",
        },
      }),
    );
    answer(/Ketik isiannya/, "goes");
    expect(screen.getByText("Tepat.")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Lanjut" }));
    expect(onGrade).toHaveBeenCalledWith("good", undefined);
  });
});

describe("MistakeReviewCard › Simulasi", () => {
  const kartu = () =>
    mistake({
      source: "Simulasi",
      wrong: "The river flow south.",
      correct: "The river flows south.",
      form: {
        kind: "mc",
        prompt: "The river ___ south.",
        options: ["flow", "flows"],
      },
    });
  it.each([
    [/flows$/, "good"],
    [/flow$/, "forgot"],
  ])("judges the choice in its sentence: %s", (nama, how) => {
    setup(kartu());
    fireEvent.click(screen.getByRole("button", { name: nama }));
    expect(screen.getByText(`kembali: ${how}`)).toBeTruthy();
  });
});
