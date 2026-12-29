import { describe, expect, it } from "vitest";

import { masihMikir } from "../mikir";

describe("masihMikir", () => {
  it.each([
    "Maybe in the garden",
    "Yeah, and you know",
    "My sister, hmm, let me think.",
    "The bus is cheap and yeah.",
    "I like it because...",
    "Aku suka karena",
  ])("belum selesai: %s", (teks) => expect(masihMikir(teks)).toBe(true));

  it.each([
    "",
    "Yes.",
    "I work here.",
    "I think so.",
    "How about you?",
    "Kamu bisa bahasa Indonesia?",
  ])("sudah selesai, atau belum ada teksnya: %s", (teks) =>
    expect(masihMikir(teks)).toBe(false),
  );
});
