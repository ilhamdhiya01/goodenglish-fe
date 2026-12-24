import { notFound } from "next/navigation";

import SimulasiContoh from "@/components/dev/SimulasiContoh";
import { adalahJalur } from "@/lib/simulasi/data";

// Menu Simulasi dengan set contoh, penjagaannya sama dengan
// app/dev/ui/page.tsx: hanya di `next dev` atau build dengan
// NEXT_PUBLIC_DEV_UI=1. Tidak ditautkan dari mana pun. ?tes=toeic
// menampilkan TOEIC juga, ?tes=ielts ketiganya, ?tes=ibt semuanya (iBT belum
// punya layar hasil). Penilai AI-nya tiruan: &ai=habis (jatah habis), &ai=gagal,
// atau &ai=lama (masih dinilai). &band=1 menampilkan band Writing dan Speaking.
// &jalur=mudah atau &jalur=sulit menentukan modul 2 iBT; tanpa itu dihitung dari
// jawabannya.
const DevSimulasiPage = async ({
  searchParams,
}: {
  searchParams: Promise<{
    tes?: string;
    ai?: string;
    band?: string;
    jalur?: string;
  }>;
}) => {
  if (
    process.env.NODE_ENV !== "development" &&
    process.env.NEXT_PUBLIC_DEV_UI !== "1"
  ) {
    notFound();
  }
  const { tes, ai, band, jalur } = await searchParams;
  return (
    <SimulasiContoh
      tes={tes === "toeic" || tes === "ielts" || tes === "ibt" ? tes : "itp"}
      ai={ai}
      teruji={band === "1" ? true : undefined}
      jalur={adalahJalur(jalur) ? jalur : undefined}
    />
  );
};

export default DevSimulasiPage;
