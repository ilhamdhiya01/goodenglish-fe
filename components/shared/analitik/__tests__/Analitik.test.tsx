import { render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const buka = async (id: string, situs: string, cobaDimulai = false) => {
  vi.resetModules();
  vi.doMock("@/const/situs.constant", () => ({ GA_ID: id, SITUS: situs }));
  const { default: Analitik } = await import("../Analitik");
  return render(<Analitik cobaDimulai={cobaDimulai} />);
};
const skrip = () =>
  [...document.head.querySelectorAll("script")].map((s) => s.src);
const isi = () => (window.dataLayer ?? []).map((a) => [...(a as unknown[])]);
const mati = () =>
  (window as unknown as Record<string, boolean>)["ga-disable-G-TES"];

beforeEach(() => {
  delete window.gtag;
  delete window.dataLayer;
  document.head.replaceChildren();
});
afterEach(() => vi.doUnmock("@/const/situs.constant"));

describe("Analitik", () => {
  it("diam tanpa ID, dan di alamat selain situs aslinya", async () => {
    await buka("", location.origin);
    await buka("G-TES", "https://goodenglish.my.id");
    expect(skrip()).toEqual([]);
    expect(window.gtag).toBeUndefined();
  });

  it("dipasang sekali, tanpa fitur iklan, dan tanpa cookie di Eropa", async () => {
    await buka("G-TES", location.origin);
    expect(skrip()).toEqual([
      "https://www.googletagmanager.com/gtag/js?id=G-TES",
    ]);
    const [semua, eropa, , config] = isi();
    expect(semua[2]).toMatchObject({
      ad_storage: "denied",
      analytics_storage: "granted",
    });
    expect(eropa[2]).toMatchObject({ analytics_storage: "denied" });
    expect((eropa[2] as { region: string[] }).region).toHaveLength(32);
    expect(config).toEqual([
      "config",
      "G-TES",
      { allow_google_signals: false, allow_ad_personalization_signals: false },
    ]);
    await buka("G-TES", location.origin);
    expect(skrip()).toHaveLength(1);
  });

  it("berhenti begitu halamannya ditinggalkan", async () => {
    const { unmount } = await buka("G-TES", location.origin);
    expect(mati()).toBe(false);
    unmount();
    expect(mati()).toBe(true);
  });

  it("coba gratis yang mulai dihitung sebagai sign_up", async () => {
    await buka("G-TES", location.origin, true);
    expect(isi().at(-2)![2]).toMatchObject({ ignore_referrer: true });
    expect(isi().at(-1)).toEqual(["event", "sign_up", { method: "Google" }]);
  });
});
