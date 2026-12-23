import { notFound } from "next/navigation";

import SimulasiContoh from "@/components/dev/SimulasiContoh";
import ToeicContoh from "@/components/dev/ToeicContoh";

// Layar ujian simulasi dengan set contoh, penjagaannya sama dengan
// app/dev/ui/page.tsx: hanya di `next dev` atau build dengan
// NEXT_PUBLIC_DEV_UI=1. Tidak ditautkan dari mana pun. ?tes=toeic membuka
// layar ujian TOEIC.
const DevSimulasiPage = async ({
  searchParams,
}: {
  searchParams: Promise<{ tes?: string }>;
}) => {
  if (
    process.env.NODE_ENV !== "development" &&
    process.env.NEXT_PUBLIC_DEV_UI !== "1"
  ) {
    notFound();
  }
  const { tes } = await searchParams;
  return tes === "toeic" ? <ToeicContoh /> : <SimulasiContoh />;
};

export default DevSimulasiPage;
