import { describe, expect, it } from "vitest";

import { bedaKalimat, type Potongan } from "../beda";

const tulis = (p: Potongan[]) =>
  p.map((x) => (x.beda ? `[${x.teks}]` : x.teks)).join(" ");
const beda = (salah: string, benar: string) => {
  const b = bedaKalimat(salah, benar);
  return [tulis(b.salah), tulis(b.benar)];
};

describe("bedaKalimat", () => {
  it.each([
    [
      "kata diganti",
      "I never ask you to go.",
      "I never asked you to go.",
      "I never [ask] you to go.",
      "I never [asked] you to go.",
    ],
    [
      "kata berlebih",
      "I am usually wake up at six.",
      "I usually wake up at six.",
      "I [am] usually wake up at six.",
      "I usually wake up at six.",
    ],
    [
      "kata kurang, di tengah dan di depan",
      "But I still go to office.",
      "But I still go to the office.",
      "But I still go to [] office.",
      "But I still go to [the] office.",
    ],
    [
      "dua kata kurang",
      "She nice and he tall.",
      "She is nice and he is tall.",
      "She [] nice and he [] tall.",
      "She [is] nice and he [is] tall.",
    ],
    [
      "kata pindah",
      "Tell me where is it?",
      "Tell me where it is?",
      "Tell me where [is] it?",
      "Tell me where it [is?]",
    ],
    [
      "kurang di akhir",
      "I look forward",
      "I look forward to it",
      "I look forward []",
      "I look forward [to it]",
    ],
    [
      "huruf besar dan tanda baca bukan kesalahan",
      "yes i like it",
      "Yes, I like it.",
      "yes i like it",
      "Yes, I like it.",
    ],
  ])("%s", (_, salah, benar, a, b) => {
    expect(beda(salah, benar)).toEqual([a, b]);
  });
});
