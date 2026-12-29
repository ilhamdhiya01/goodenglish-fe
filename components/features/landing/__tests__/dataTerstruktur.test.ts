import { describe, expect, it } from "vitest";

import { PAKET } from "@/const/kontak.constant";

import { DATA_TERSTRUKTUR } from "../dataTerstruktur";

const isi = JSON.stringify(DATA_TERSTRUKTUR);

describe("data terstruktur", () => {
  it("harganya dari PAKET, dalam rupiah penuh", () => {
    // Bentuk lain ("Rp35.000") membuat angkanya salah seribu kali.
    for (const { harga } of [PAKET.basic, PAKET.premium])
      expect(harga).toMatch(/^Rp\d+ ribu$/);
    const premium = Number(PAKET.premium.total.replace(/\D/g, ""));
    expect(isi).toContain(`"price":${premium},"priceCurrency":"IDR"`);
  });

  it("tanpa rating, ulasan, atau jumlah pengguna", () => {
    expect(isi).not.toMatch(/"(aggregateRating|review|interactionStatistic)"/);
  });
});
