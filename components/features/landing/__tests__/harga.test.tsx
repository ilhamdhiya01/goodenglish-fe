import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { NAIK_PAKET, PAKET, WA_ADMIN } from "@/const/kontak.constant";

import AjakCoba from "../AjakCoba";
import { GERAK_SCRIPT } from "../gerak";
import Harga from "../Harga";
import KeCoba from "../KeCoba";
import Penutup from "../Penutup";

const angka = (rupiah: string) => Number(rupiah.replace(/\D/g, ""));

/** jsdom tidak memuat CSS, jadi tombol untuk browser biasa dan untuk browser
 * dalam aplikasi terbaca dua-duanya. */
const pesan = (tombol: string) => {
  const semua = screen.getAllByRole("link", { name: tombol }).map((t) => {
    const url = new URL(t.getAttribute("href")!);
    expect(url.origin + url.pathname).toBe(`https://wa.me/${WA_ADMIN}`);
    return url.searchParams.get("text");
  });
  expect(new Set(semua).size).toBe(1);
  return semua[0];
};

describe("harga", () => {
  it("angkanya saling cocok", () => {
    expect(angka(PAKET.premium.total)).toBe(angka(PAKET.premium.harga) * 1000);
    expect(angka(NAIK_PAKET)).toBe(
      angka(PAKET.premium.harga) - angka(PAKET.basic.harga),
    );
  });

  it("setiap tombol membuka chat admin dengan pesannya sendiri", () => {
    render(<Harga simulasi />);
    expect(pesan("Beli Basic lewat WhatsApp")).toContain(
      "Basic yang Rp35 ribu",
    );
    expect(pesan("Beli Premium lewat WhatsApp")).toContain(
      "Premium yang Rp55 ribu",
    );
    expect(pesan("Minta lewat WhatsApp")).toContain("coba GoodEnglish");
  });

  it("coba gratis masuk lewat Google; di browser dalam aplikasi lewat WhatsApp", () => {
    render(
      <>
        <AjakCoba />
        <KeCoba />
        <Harga simulasi />
      </>,
    );
    const google = screen
      .getAllByRole("link")
      .filter((t) => /\/auth\/google\//.test(t.getAttribute("href")!));
    expect(google).toHaveLength(3);
    for (const t of google) {
      expect(t.getAttribute("href")).toMatch(/\/auth\/google\/start\?coba=1$/);
      expect(t).toHaveClass("biasa");
    }
    expect(
      screen.getByRole("link", { name: "Coba gratis 3 hari lewat WhatsApp" }),
    ).toHaveClass("dalam");
  });

  it("kelas dalam-app hanya dipasang di browser dalam aplikasi", () => {
    vi.stubGlobal("matchMedia", () => ({ matches: true }));
    const wadah = document.createElement("div");
    const jalankan = () => {
      wadah.className = "";
      vi.spyOn(document, "currentScript", "get").mockReturnValue({
        parentElement: wadah,
      } as unknown as HTMLScriptElement);
      new Function(GERAK_SCRIPT)();
      return wadah.className;
    };
    expect(jalankan()).toBe("");
    const ua = vi
      .spyOn(navigator, "userAgent", "get")
      .mockReturnValue("Mozilla/5.0 (iPhone) Instagram 300.0");
    expect(jalankan()).toBe("dalam-app");
    ua.mockRestore();
    vi.unstubAllGlobals();
  });

  it("isi AI hanya di Premium, dan Basic bilang terus terang tidak punya", () => {
    render(<Harga simulasi />);
    const [basic, premium] = screen
      .getAllByRole("article")
      .map((k) => within(k).getAllByRole("listitem"));
    expect(basic).toHaveLength(6);
    expect(basic.at(-1)).toHaveTextContent(
      "Tanpa fitur AI: Main peran, Ngobrol Live, Tanya AI, dan catatan AI",
    );
    expect(premium).toHaveLength(5);
    expect(premium[0]).toHaveTextContent(/^Semua isi Basic: /);
    for (const x of premium.slice(1))
      expect(x).toHaveTextContent(/Main peran|Ngobrol Live|AI/);
  });

  it("HP: kedua harga terbaca di tombol, dan tombolnya menggeser kartunya", () => {
    render(<Harga simulasi />);
    const pilih = screen.getByRole("group", { name: "Pilih paket" });
    const [premium, basic] = within(pilih).getAllByRole("button");
    expect(premium).toHaveTextContent("PremiumRp55 ribu");
    expect(basic).toHaveTextContent("BasicRp35 ribu");
    expect(premium).toHaveAttribute("aria-pressed", "true");

    const kartu = pilih.nextElementSibling as HTMLElement;
    const ukuran = { scrollWidth: 660, clientWidth: 390 };
    for (const [nama, value] of Object.entries(ukuran))
      Object.defineProperty(kartu, nama, { value });
    kartu.scrollTo = vi.fn(({ left }: ScrollToOptions) => {
      kartu.scrollLeft = Math.min(left!, 270);
      fireEvent.scroll(kartu);
    }) as never;
    vi.stubGlobal("matchMedia", () => ({ matches: true }));
    fireEvent.click(basic);
    expect(basic).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(premium);
    expect(premium).toHaveAttribute("aria-pressed", "true");
    expect(basic).toHaveAttribute("aria-pressed", "false");
    vi.unstubAllGlobals();
  });

  it("nomor admin di footer mudah dibaca", () => {
    render(<Penutup simulasi />);
    expect(screen.getByText("WhatsApp admin: 0877-2917-5496")).toBeTruthy();
  });
});
