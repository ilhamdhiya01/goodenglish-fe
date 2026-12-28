import { describe, expect, it } from "vitest";

import {
  BELUM_DIBUKA,
  LEVEL_OPTIONS,
  MENU_OPTIONS,
} from "@/const/access.constant";

import { isiPaket } from "../paket.helper";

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
});
