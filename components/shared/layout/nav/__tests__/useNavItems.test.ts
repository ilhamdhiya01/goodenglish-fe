import { describe, expect, it } from "vitest";

import { isiPaket } from "@/lib/helpers/paket.helper";

import { navItemsOf } from "../useNavItems";

const ids = (items: { id: string }[]) => items.map((n) => n.id);

describe("navItemsOf", () => {
  it("Premium: Ngobrol Live takes the last slot, Bacaan leads Lainnya", () => {
    const nav = navItemsOf(isiPaket("premium").menus, "/ngobrol");
    expect(ids(nav.bottom)).toEqual(["plan", "review", "vocab", "ngobrol"]);
    expect(nav.bottom[3].active).toBe(true);
    expect(nav.more[0].id).toBe("reading");
    expect(ids(nav.more)).not.toContain("ngobrol");
    // Every menu is in one of the two; the sidebar's order stays.
    expect(nav.bottom.length + nav.more.length).toBe(nav.items.length);
    expect(ids(nav.items).slice(3, 7)).toEqual([
      "reading",
      "listening",
      "grammar",
      "ngobrol",
    ]);
  });

  it("Basic: the first four, as before", () => {
    const nav = navItemsOf(isiPaket("basic").menus, "/plan");
    expect(ids(nav.bottom)).toEqual(["plan", "review", "vocab", "reading"]);
    expect(nav.more[0].id).toBe("listening");
  });

  it("four menus or fewer all fit, in order", () => {
    const nav = navItemsOf(["ngobrol", "scenario", "plan"], "/plan");
    expect(nav.fitsBottom).toBe(true);
    expect(ids(nav.bottom)).toEqual(["plan", "ngobrol", "scenario"]);
    expect(nav.more).toEqual([]);
  });
});
