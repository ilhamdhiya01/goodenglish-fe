import { notFound } from "next/navigation";

import SimulasiContoh from "@/components/dev/SimulasiContoh";

// Menu Simulasi dengan set contoh, penjagaannya sama dengan
// app/dev/ui/page.tsx: hanya di `next dev` atau build dengan
// NEXT_PUBLIC_DEV_UI=1. Tidak ditautkan dari mana pun. ?tes=toeic
// menampilkan TOEIC juga.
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
  return <SimulasiContoh toeic={tes === "toeic"} />;
};

export default DevSimulasiPage;
