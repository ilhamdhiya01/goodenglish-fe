import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import type { Detail } from "@/lib/types/grammar.types";

vi.mock("@/lib/helpers/speech.helper", async (importOriginal) => ({
  ...(await importOriginal<object>()),
  speak: vi.fn(),
}));

const { default: GrammarDetail } = await import("../GrammarDetail");
const { useLevelStore } = await import("@/stores/useLevelStore");

const d: Detail = {
  label: "UJI",
  title: "Judul bagian",
  idea: "Ide singkat.",
  steps: [
    { t: "Langkah satu", b: "Isi satu.", ex: [["One.", "Satu."]] },
    { t: "Langkah dua", b: "Isi dua.", ex: [["Two.", "Dua."]] },
  ],
  traps: [["I am agree.", "I agree.", "tanpa be"]],
  summary: "Ringkasannya begini.",
  drill: [["Aku setuju.", "I agree.", "tanpa be"]],
  advanced: {
    title: "had + V3",
    steps: [
      { t: "Langkah lanjut", b: "Isi lanjut.", ex: [["Three.", "Tiga."]] },
    ],
    traps: [["She was been sick.", "She was sick.", "tidak berdua"]],
  },
};

describe("GrammarDetail", () => {
  beforeEach(() => useLevelStore.setState({ level: "pre" }));

  it("opens with the title and the one-sentence summary", () => {
    render(<GrammarDetail d={d} />);
    expect(screen.getByRole("heading", { name: "Judul bagian" })).toBeTruthy();
    expect(screen.getByText("Ringkasannya begini.")).toBeTruthy();
    // The summary comes before the steps.
    const text = document.body.textContent!;
    expect(text.indexOf("Ringkasannya begini.")).toBeLessThan(
      text.indexOf("Langkah satu"),
    );
  });

  it("puts a reference, a table inside its step, and pairs in their places", () => {
    render(
      <GrammarDetail
        d={d}
        reference={<p>Tabel referensi</p>}
        stepExtra={{ 1: <p>Tabel langkah dua</p> }}
        pairs={<p>Sering tertukar</p>}
      />,
    );
    const text = document.body.textContent!;
    const at = (s: string) => text.indexOf(s);
    expect(at("Tabel referensi")).toBeLessThan(at("Langkah satu"));
    expect(at("Tabel langkah dua")).toBeGreaterThan(at("Langkah dua"));
    expect(at("Sering tertukar")).toBeGreaterThan(at("Tabel langkah dua"));
    expect(at("Sering tertukar")).toBeLessThan(at("I am agree."));
  });

  it("keeps the advanced part folded below Menengah, numbered on from the steps", () => {
    render(<GrammarDetail d={d} />);
    const fold = screen.getByRole("button", { name: /Lanjutan · had \+ V3/ });
    expect(fold.getAttribute("aria-expanded")).toBe("false");
    expect(screen.queryByText("Langkah lanjut")).toBeNull();
    fireEvent.click(fold);
    // A step's number and title are written twice: the phone's fold row and
    // the wider screens' card (CSS shows one).
    expect(screen.getAllByText("Langkah lanjut").length).toBeGreaterThan(0);
    expect(screen.getByText("She was sick.")).toBeTruthy();
    expect(screen.getAllByText("3").length).toBeGreaterThan(0);
  });

  it("opens the advanced part for Menengah and up", () => {
    useLevelStore.setState({ level: "inter" });
    render(<GrammarDetail d={d} />);
    expect(screen.getAllByText("Langkah lanjut").length).toBeGreaterThan(0);
  });

  it("folds the quick drill away", () => {
    render(<GrammarDetail d={d} />);
    expect(screen.queryByText("Aku setuju.")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: /Latihan cepat/ }));
    expect(screen.getByText("Aku setuju.")).toBeTruthy();
  });
});
