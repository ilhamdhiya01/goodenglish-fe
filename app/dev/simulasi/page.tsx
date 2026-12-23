import { notFound } from "next/navigation";

import SimulasiContoh from "@/components/dev/SimulasiContoh";
import UjianIeltsContoh from "@/components/dev/UjianIeltsContoh";

// Menu Simulasi dengan set contoh, penjagaannya sama dengan
// app/dev/ui/page.tsx: hanya di `next dev` atau build dengan
// NEXT_PUBLIC_DEV_UI=1. Tidak ditautkan dari mana pun. ?tes=toeic
// menampilkan TOEIC juga. ?tes=ielts membuka ujian IELTS saja, dengan
// &versi=umum untuk General Training.
const DevSimulasiPage = async ({
  searchParams,
}: {
  searchParams: Promise<{ tes?: string; versi?: string }>;
}) => {
  if (
    process.env.NODE_ENV !== "development" &&
    process.env.NEXT_PUBLIC_DEV_UI !== "1"
  ) {
    notFound();
  }
  const { tes, versi } = await searchParams;
  if (tes === "ielts")
    return <UjianIeltsContoh versi={versi === "umum" ? "umum" : "academic"} />;
  return <SimulasiContoh toeic={tes === "toeic"} />;
};

export default DevSimulasiPage;
