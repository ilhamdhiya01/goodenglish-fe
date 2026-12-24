import { afterEach, expect, it, vi } from "vitest";

vi.mock("next/navigation", () => ({
  notFound: () => {
    throw new Error("404");
  },
  redirect: (ke: string) => {
    throw new Error(ke);
  },
}));
vi.mock("@/components/features/simulasi/SimulasiPage", () => ({
  default: () => null,
}));

const muat = async (tampil: boolean) => {
  vi.resetModules();
  vi.doMock("@/lib/simulasi/daftar-set", async (asli) => ({
    ...(await asli<object>()),
    SIMULASI_TAMPIL: tampil,
  }));
  const { NAV } = await import("../nav.constant");
  const { MENU_OPTIONS, NON_TAB_MENUS } = await import("../access.constant");
  const { default: Layout } = await import("@/app/(main)/simulasi/layout");
  return {
    nav: NAV.map((n) => n.id),
    pilihan: MENU_OPTIONS.map((m) => m.id),
    NON_TAB_MENUS,
    buka: () => Layout({ children: null }),
  };
};
afterEach(() => vi.doUnmock("@/lib/simulasi/daftar-set"));

it("is nowhere without a set", async () => {
  const { nav, pilihan, buka } = await muat(false);
  expect(nav).not.toContain("simulasi");
  expect(pilihan).not.toContain("simulasi");
  expect(buka).toThrow("404");
});

it("is everywhere with a set, after Skenario", async () => {
  const { nav, pilihan, NON_TAB_MENUS, buka } = await muat(true);
  expect(nav[nav.indexOf("scenario") + 1]).toBe("simulasi");
  expect(pilihan).toContain("simulasi");
  expect(NON_TAB_MENUS).not.toContain("simulasi");
  expect(buka).not.toThrow();
});

it("follows the list of sets", async () => {
  const { SET_ITP, SET_TOEIC, SIMULASI_TAMPIL } =
    await import("@/lib/simulasi/daftar-set");
  expect(SIMULASI_TAMPIL).toBe(SET_ITP.length + SET_TOEIC.length > 0);
});

it("has a page per test, and sends other addresses to the list", async () => {
  const { default: Page } = await import("@/app/(main)/simulasi/[tes]/page");
  const buka = (tes: string) => Page({ params: Promise.resolve({ tes }) });
  for (const tes of ["toefl-itp", "toeic", "ielts", "toefl-ibt"])
    await expect(buka(tes)).resolves.toBeNull();
  await expect(buka("ibt")).rejects.toThrow(/^\/simulasi$/);
});
