import { describe, expect, it } from "vitest";

import {
  loadBank,
  PRACTICE,
  type PracticeTopic,
} from "@/const/practice-sets.constant";
import { type BankItem, sameAnswer } from "@/lib/helpers/bank-practice.helper";

// What bankGen relies on, for every written bank: each set is registered and
// full, and every option is the prompt with only the blank changed.
const fits = (sentence: string, prompt: string) => {
  const m = prompt.match(/^(.*?)___ \([^)]*\)(.*)$/);
  if (!m) return false;
  const pre = m[1].trimEnd();
  const post = m[2].trimStart();
  return (
    sentence.length >= pre.length + post.length &&
    sentence.startsWith(pre) &&
    sentence.endsWith(post)
  );
};

describe.each(Object.keys(PRACTICE) as PracticeTopic[])("bank %s", (topic) => {
  it("has every registered set, and options that only change the blank", async () => {
    const bank = (await loadBank(topic)).default as BankItem[];
    const sets = PRACTICE[topic].sets.map((s) => s[0]);

    expect([...new Set(bank.map((b) => b.set))].sort()).toEqual(
      [...sets].sort(),
    );
    for (const id of sets)
      expect(
        bank.filter((b) => b.set === id).length,
        id,
      ).toBeGreaterThanOrEqual(29);

    const bad = bank.filter(
      (b) =>
        !fits(b.ans, b.prompt) ||
        b.wrong.length < 2 ||
        (b.alt || []).some((a) => !fits(a, b.prompt) || a === b.ans) ||
        // A wrong option the app would read as a right answer.
        b.wrong.some(
          ([w]) =>
            !fits(w, b.prompt) ||
            [b.ans, ...(b.alt || []), ...(b.orders || [])].some((k) =>
              sameAnswer(w, k),
            ),
        ),
    );
    expect(bad.map((b) => b.ans)).toEqual([]);

    // bankGen keys its questions by the answer sentence.
    const answers = bank.map((b) => b.ans.toLowerCase());
    expect(answers.length).toBe(new Set(answers).size);
  });
});

it("reads can not, cannot and can't as the same answer", () => {
  expect(sameAnswer("She can not swim.", "She can't swim.")).toBe(true);
  expect(sameAnswer("She cannot swim.", "She can't swim.")).toBe(true);
  expect(sameAnswer("She can swim.", "She can't swim.")).toBe(false);
});
