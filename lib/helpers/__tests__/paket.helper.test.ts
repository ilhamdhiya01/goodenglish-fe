import { describe, expect, it } from "vitest";

import {
  BELUM_DIBUKA,
  LEVEL_OPTIONS,
  MENU_OPTIONS,
} from "@/const/access.constant";
import type { TokenFormValues } from "@/lib/types/admin.types";

import { cocokPaket, isiPaket } from "../paket.helper";

describe("isiPaket", () => {
  it("Premium: semua menu yang sudah dibuka, 25 pertanyaan dan 2 sesi, tanpa tanggal habis", () => {
    const p = isiPaket("premium");
    expect(p.menus).toEqual(
      MENU_OPTIONS.map((m) => m.id).filter((id) => !BELUM_DIBUKA.includes(id)),
    );
    expect(p.menus).not.toContain("ngobrol");
    expect(p.levels).toHaveLength(LEVEL_OPTIONS.length);
    expect(p).toMatchObject({
      expiresAt: null,
      aiDailyLimit: 25,
      roleplayDailyLimit: 2,
    });
  });

  it("Basic: sama, tanpa menu AI", () => {
    const b = isiPaket("basic");
    expect(
      isiPaket("premium").menus.filter((m) => !b.menus.includes(m)),
    ).toEqual(["ai", "roleplay"]);
    expect(b.expiresAt).toBeNull();
    expect(b).not.toHaveProperty("aiDailyLimit");
  });

  it("ganti paket: izin Ngobrol Live dari admin tetap, tanpa menambah menu lain", () => {
    for (const jenis of ["basic", "premium"] as const)
      expect(
        isiPaket(jenis, ["plan", "ai", "ngobrol"]).menus.toSorted(),
      ).toEqual([...isiPaket(jenis).menus, "ngobrol"].toSorted());
    expect(isiPaket("premium", ["plan"]).menus).not.toContain("ngobrol");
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
      ngobrolWeeklyLimit: 3,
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
    // Ngobrol Live di luar paket, jadi tidak mengubah tandanya.
    expect(cocok({ ...premium, menus: ["ngobrol", ...premium.menus] })).toEqual(
      ["premium"],
    );
    expect(cocok({ ...premium, aiDailyLimit: 10 })).toEqual([]);
    expect(cocok({ ...basic, expiresAt: form.expiresAt })).toEqual([]);
  });
});
