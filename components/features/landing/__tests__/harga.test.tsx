import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { NAIK_PAKET, PAKET, WA_ADMIN } from "@/const/kontak.constant";

import Harga from "../Harga";
import Penutup from "../Penutup";

const angka = (rupiah: string) => Number(rupiah.replace(/\D/g, ""));

const pesan = (tombol: string) => {
  const url = new URL(
    screen.getByRole("link", { name: tombol }).getAttribute("href")!,
  );
  expect(url.origin + url.pathname).toBe(`https://wa.me/${WA_ADMIN}`);
  return url.searchParams.get("text");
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

  it("coba gratis masuk lewat Google; di browser dalam aplikasi diminta pindah", () => {
    render(<Harga simulasi />);
    const coba = screen.getByRole("link", {
      name: "Coba gratis dengan akun Google",
    });
    expect(coba.getAttribute("href")).toMatch(/\/auth\/google\/start\?coba=1$/);
    const ua = vi
      .spyOn(navigator, "userAgent", "get")
      .mockReturnValue("Mozilla/5.0 (iPhone) Instagram 300.0");
    // false: pindah halamannya dibatalkan.
    expect(fireEvent.click(coba)).toBe(false);
    expect(screen.getByRole("status")).toHaveTextContent(
      "Buka goodenglish.my.id di Chrome atau Safari, ya.",
    );
    ua.mockRestore();
  });

  it("kedua daftarnya sama, dan yang memakai AI dicoret di Basic", () => {
    render(<Harga simulasi />);
    const [basic, premium] = screen
      .getAllByRole("article")
      .map((k) => within(k).getAllByRole("listitem"));
    const dicoret = basic.filter((x) => x.querySelector("s"));
    expect(basic).toHaveLength(premium.length);
    expect(premium.some((x) => x.querySelector("s"))).toBe(false);
    expect(dicoret).toHaveLength(3);
    for (const x of dicoret) expect(x).toHaveTextContent(/^Tidak termasuk: /);
  });

  it("nomor admin di footer mudah dibaca", () => {
    render(<Penutup simulasi />);
    expect(screen.getByText("WhatsApp admin: 0877-2917-5496")).toBeTruthy();
  });
});
