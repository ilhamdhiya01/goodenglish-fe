"use client";

import React from "react";

import Card from "@/components/ui/card";
import { useLandingSummary } from "@/lib/hooks/admin/useLandingSummary";
import type { LandingEvent } from "@/lib/types/admin.types";

const LABEL: Record<LandingEvent, string> = {
  visit: "Halaman dibuka",
  demo: "Mencoba demo kopi",
  price: "Sampai ke harga",
  trial_google: "Tekan coba gratis (Google)",
  trial_wa: "Tekan coba gratis (WhatsApp)",
  buy_basic: "Tekan beli Basic",
  buy_premium: "Tekan beli Premium",
};

const TH = "px-1.5 py-1.5 text-right text-[13px] leading-5 font-semibold";
const TD = "px-1.5 py-1.5 text-right tabular-nums";

// Admin › Kelola › Ringkasan pelajar: what visitors do on the landing page.
// Counted per page opened, not per person.
const LandingSummary = () => {
  const { summary, isLoading, isError } = useLandingSummary();
  const row = (
    label: string,
    week: number,
    inApp: number | null,
    before: number,
  ) => (
    <tr key={label} className="border-t border-line">
      <th scope="row" className="px-1.5 py-1.5 text-left font-medium">
        {label}
        {/* Phones: under the name, so the numbers keep their width. */}
        {!!inApp && (
          <span className="block text-[13px] text-ink-3 md:hidden">
            {inApp} dari IG, TikTok
          </span>
        )}
      </th>
      <td className={`${TD} font-semibold`}>{week}</td>
      <td className={`${TD} max-md:hidden`}>{inApp ?? "–"}</td>
      <td className={`${TD} text-ink-3`}>{before}</td>
    </tr>
  );

  return (
    <Card tone="line" pad="sm">
      <h2 className="px-1.5 text-[15px] font-semibold">Halaman depan</h2>
      {isLoading ? (
        <p className="p-1.5 text-[13px] font-semibold text-ink-2">Memuat…</p>
      ) : isError || !summary ? (
        <p className="p-1.5 text-sm font-semibold text-bad">
          Gagal memuat hitungan halaman depan.
        </p>
      ) : (
        <>
          <table className="w-full border-collapse text-sm">
            <thead className="text-ink-3">
              <tr>
                <td />
                <th scope="col" className={`${TH} whitespace-nowrap`}>
                  7 hari ini
                </th>
                <th scope="col" className={`${TH} max-md:hidden`}>
                  dari Instagram, TikTok
                </th>
                <th scope="col" className={TH}>
                  <span className="max-md:hidden">7 hari sebelumnya</span>
                  <span className="md:hidden">Sebelumnya</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {summary.events.map((e) =>
                row(LABEL[e.event], e.week, e.weekInApp, e.weekBefore),
              )}
              {row(
                "Coba gratis yang mulai (Google)",
                summary.trials.week,
                null,
                summary.trials.weekBefore,
              )}
            </tbody>
          </table>
          <p className="px-1.5 pt-1 text-[13px] text-ink-3">
            Dihitung per halaman dibuka, bukan per orang.
          </p>
        </>
      )}
    </Card>
  );
};

export default LandingSummary;
