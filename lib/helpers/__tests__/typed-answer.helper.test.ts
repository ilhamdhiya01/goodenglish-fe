import { describe, expect, it } from "vitest";

import { judgeTyped } from "../typed-answer.helper";

describe("judgeTyped: a polite please", () => {
  const card = "Could you speak more slowly?";

  it("accepts please before or after the request", () => {
    expect(judgeTyped(card, "could you speak more slowly please ?")).toBe("ok");
    expect(judgeTyped(card, "Could you speak more slowly, please?")).toBe("ok");
    expect(judgeTyped(card, "Please could you speak more slowly")).toBe("ok");
  });

  it("still marks other extra words and a lone please wrong", () => {
    expect(judgeTyped(card, "could you speak more slowly now")).toBe("bad");
    expect(judgeTyped(card, "could you please speak more slowly")).toBe("bad");
    expect(judgeTyped("help", "please")).toBe("bad");
  });

  it("keeps please required when the card has it", () => {
    expect(judgeTyped("Yes, please.", "yes")).toBe("bad");
  });
});

describe("judgeTyped: spacing that makes another word", () => {
  it("inside a sentence card, too", () => {
    const card = "What do you do every day?";
    expect(judgeTyped(card, "What do you do everyday?")).toBe("bad");
    expect(judgeTyped("Maybe later.", "may be later")).toBe("bad");
    expect(judgeTyped("I may be late.", "I maybe late")).toBe("bad");
  });

  it("still lets harmless spacing through", () => {
    expect(
      judgeTyped("I need a quiet workspace.", "I need a quiet work space"),
    ).toBe("ok");
  });

  it("lets a hyphen go when the word was already in the card", () => {
    expect(judgeTyped("self-checkout", "self checkout")).toBe("ok");
    expect(judgeTyped("self-checkout", "selfcheckout")).toBe("ok");
    expect(judgeTyped("check-in", "check in")).toBe("bad");
  });
});
