import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

const beacon = vi.fn<(alamat: string, isi: Blob) => boolean>(() => true);
const terkirim = () =>
  Promise.all(
    beacon.mock.calls.map(async ([alamat, isi]) => {
      expect(alamat).toMatch(/\/landing\/events$/);
      return JSON.parse(await isi.text());
    }),
  );

/** Yang sudah terkirim diingat per halaman dibuka, jadi modulnya dimuat baru. */
const muat = async () => {
  vi.resetModules();
  const [{ default: Penghitung }, { default: Harga }] = await Promise.all([
    import("../Penghitung"),
    import("../Harga"),
  ]);
  render(
    <>
      <Harga simulasi />
      <Penghitung />
    </>,
  );
};

let terlihat: (e: { isIntersecting: boolean }[]) => void;

beforeEach(() => {
  beacon.mockClear();
  Object.defineProperty(navigator, "sendBeacon", {
    value: beacon,
    configurable: true,
  });
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      constructor(f: typeof terlihat) {
        terlihat = f;
      }
      observe() {}
      disconnect() {}
    },
  );
});

describe("hitungan landing page", () => {
  it("kunjungan, harga, dan tombolnya, masing-masing sekali", async () => {
    await muat();
    terlihat([{ isIntersecting: false }]);
    terlihat([{ isIntersecting: true }]);
    terlihat([{ isIntersecting: true }]);
    for (const nama of [
      "Coba gratis dengan akun Google",
      "Minta lewat WhatsApp",
      "Beli Basic lewat WhatsApp",
      "Beli Premium lewat WhatsApp",
      "Beli Premium lewat WhatsApp",
    ])
      fireEvent.click(screen.getAllByRole("link", { name: nama })[0]);
    expect(await terkirim()).toEqual(
      [
        "visit",
        "price",
        "trial_google",
        "trial_wa",
        "buy_basic",
        "buy_premium",
      ].map((event) => ({ event, inApp: false })),
    );
  });

  it("menandai browser di dalam aplikasi", async () => {
    const ua = vi
      .spyOn(navigator, "userAgent", "get")
      .mockReturnValue("Mozilla/5.0 (iPhone) Instagram 300.0");
    await muat();
    expect(await terkirim()).toEqual([{ event: "visit", inApp: true }]);
    ua.mockRestore();
  });
});
