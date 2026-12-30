import { describe, expect, it } from "vitest";

import { LEVEL_OPTIONS, MENU_OPTIONS } from "@/const/access.constant";
import type { TokenFormValues } from "@/lib/types/admin.types";

import { cocokPaket, isiPaket } from "../paket.helper";

describe("isiPaket", () => {
  it("Premium: semua menu, 25 pertanyaan, 2 sesi, dan 3 obrolan, tanpa tanggal habis", () => {
    const p = isiPaket("premium");
    expect(p.menus).toEqual(MENU_OPTIONS.map((m) => m.id));
    expect(p.levels).toHaveLength(LEVEL_OPTIONS.length);
    expect(p).toMatchObject({
      expiresAt: null,
      aiDailyLimit: 25,
      roleplayDailyLimit: 2,
      ngobrolWeeklyLimit: 3,
    });
  });

  it("Basic: sama, tanpa menu AI", () => {
    const b = isiPaket("basic");
    expect(
      isiPaket("premium").menus.filter((m) => !b.menus.includes(m)),
    ).toEqual(["ai", "roleplay", "ngobrol"]);
    expect(b.expiresAt).toBeNull();
    expect(b).not.toHaveProperty("aiDailyLimit");
  });

  it("cocokPaket: menandai paket yang isinya sama dengan formnya", () => {
    const form = {
      label: "",
      role: "learner" as const,
      menus: [],
      levels: [],
      maxDevices: 2,
      expiresAt: "2027-01-01T00:00:00.000Z",
      aiDailyLimit: 30,
      roleplayDailyLimit: 3,
      ngobrolWeeklyLimit: 5,
      requireExam: false,
      timeZone: "Asia/Jakarta",
    };
    const cocok = (v: TokenFormValues) =>
      (["basic", "premium"] as const).filter((p) => cocokPaket(p, v));
    expect(cocok(form)).toEqual([]);
    const basic = { ...form, ...isiPaket("basic") };
    const premium = { ...form, ...isiPaket("premium") };
    expect(cocok(basic)).toEqual(["basic"]);
    expect(cocok(premium)).toEqual(["premium"]);
    // Premium yang lama belum punya Ngobrol Live.
    expect(
      cocok({
        ...premium,
        menus: premium.menus.filter((m) => m !== "ngobrol"),
      }),
    ).toEqual([]);
    expect(cocok({ ...premium, aiDailyLimit: 10 })).toEqual([]);
    expect(cocok({ ...basic, expiresAt: form.expiresAt })).toEqual([]);
  });
});
