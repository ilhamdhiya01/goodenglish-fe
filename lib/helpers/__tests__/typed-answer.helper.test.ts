import { describe, expect, it } from "vitest";

import { judgeTyped, viaAlternative } from "../typed-answer.helper";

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

describe("judgeTyped: the same answer spelled or worded otherwise", () => {
  it.each([
    ["color", "colour"],
    ["gray", "grey"],
    ["No offence, but …", "No offense, but …"],
    ["I didn't realise that …", "I didn't realize that he was here"],
    ["flat tire", "flat tyre"],
    ["ok", "okay"],
  ])("British or American: %s = %s", (en, typed) => {
    expect(judgeTyped(en, typed)).toBe("ok");
    expect(viaAlternative(en, typed, "")).toBe(true);
  });

  it("does not mix up words that only look like a spelling pair", () => {
    expect(judgeTyped("What for?", "What four?", "Untuk apa?")).not.toBe("ok");
    expect(judgeTyped("prize", "prise", "hadiah")).not.toBe("ok");
    expect(judgeTyped("size", "sise", "ukuran")).not.toBe("ok");
  });

  it.each([
    ["Can you help me?", "could you help me", "Bisa bantu?"],
    ["Could you show me how?", "Can you show me how?", "bisa tunjukkan?"],
    ["Thanks for everything.", "Thank you for everything", "terima kasih"],
    ["I'm good, thanks.", "I'm good thank you", "Tidak usah, makasih."],
    ["It's going to rain.", "It's gonna rain", "Akan hujan."],
  ])("same request or thanks: %s = %s", (en, typed, meaning) => {
    expect(judgeTyped(en, typed, meaning)).toBe("ok");
  });

  it("keeps can / could apart where it matters", () => {
    // A mistake card gives no meaning: could may be the correction itself.
    expect(judgeTyped("Could you help me?", "Can you help me?")).toBe("bad");
    expect(judgeTyped("could", "can", "bisa (sopan / kemungkinan)")).toBe(
      "bad",
    );
    expect(judgeTyped("How could you?", "How can you?", "Kok tega?")).toBe(
      "bad",
    );
    expect(
      judgeTyped("Can you hear me?", "Could you hear me?", "Dengar?"),
    ).toBe("bad");
  });

  it("accepts the words the other way round only where English does", () => {
    const card = "Do you have any brothers or sisters?";
    expect(
      judgeTyped(
        card,
        "do you have any sisters or brothers ?",
        "Punya saudara?",
      ),
    ).toBe("ok");
    expect(judgeTyped("pros and cons", "cons and pros", "plus-minus")).toBe(
      "bad",
    );
  });

  it("accepts a synonym, unless the card asks for one kind", () => {
    expect(judgeTyped("turn on", "switch on", "menyalakan (lampu/alat)")).toBe(
      "ok",
    );
    expect(judgeTyped("apartment", "flat", "apartemen")).toBe("ok");
    expect(judgeTyped("holiday", "vacation", "liburan (British)")).toBe("bad");
    expect(judgeTyped("purchase", "buy", "membeli (formal)")).toBe("bad");
  });

  it("keeps the wording a labelled card asks for", () => {
    expect(judgeTyped("thank you", "thanks", "terima kasih (sopan)")).toBe(
      "bad",
    );
    expect(
      judgeTyped("Noted with thanks.", "Noted with thank you", "Dicatat."),
    ).toBe("bad");
  });
});
