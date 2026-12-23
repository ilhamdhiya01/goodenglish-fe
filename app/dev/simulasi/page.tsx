import { notFound } from "next/navigation";

import SimulasiContoh from "@/components/dev/SimulasiContoh";

// Layar ujian simulasi dengan set contoh, penjagaannya sama dengan
// app/dev/ui/page.tsx: hanya di `next dev` atau build dengan
// NEXT_PUBLIC_DEV_UI=1. Tidak ditautkan dari mana pun.
const DevSimulasiPage = () => {
  if (
    process.env.NODE_ENV !== "development" &&
    process.env.NEXT_PUBLIC_DEV_UI !== "1"
  ) {
    notFound();
  }
  return <SimulasiContoh />;
};

export default DevSimulasiPage;
