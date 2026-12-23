import { notFound } from "next/navigation";

import SimulasiContoh from "@/components/dev/SimulasiContoh";

// Menu Simulasi dengan set contoh, penjagaannya sama dengan
// app/dev/ui/page.tsx: hanya di `next dev` atau build dengan
// NEXT_PUBLIC_DEV_UI=1. Tidak ditautkan dari mana pun. ?tes=toeic
// menampilkan TOEIC juga, ?tes=ielts ketiganya. Penilai AI-nya tiruan:
// &ai=habis (jatah habis), &ai=gagal, atau &ai=lama (masih dinilai). &band=1
// menampilkan band Writing dan Speaking.
const DevSimulasiPage = async ({
  searchParams,
}: {
  searchParams: Promise<{ tes?: string; ai?: string; band?: string }>;
}) => {
  if (
    process.env.NODE_ENV !== "development" &&
    process.env.NEXT_PUBLIC_DEV_UI !== "1"
  ) {
    notFound();
  }
  const { tes, ai, band } = await searchParams;
  return (
    <SimulasiContoh
      tes={tes === "toeic" || tes === "ielts" ? tes : "itp"}
      ai={ai}
      teruji={band === "1" ? true : undefined}
    />
  );
};

export default DevSimulasiPage;
