import { notFound } from "next/navigation";

import NgobrolContoh from "@/components/dev/NgobrolContoh";

// Semua layar Ngobrol Live dengan isi contoh, tanpa mikrofon dan server.
// Penjagaannya sama dengan app/dev/ui/page.tsx: hanya di `next dev` atau build
// dengan NEXT_PUBLIC_DEV_UI=1. Tanpa ?layar= tampil daftar layarnya.
const DevNgobrolPage = async ({
  searchParams,
}: {
  searchParams: Promise<{ layar?: string }>;
}) => {
  if (
    process.env.NODE_ENV !== "development" &&
    process.env.NEXT_PUBLIC_DEV_UI !== "1"
  ) {
    notFound();
  }
  const { layar } = await searchParams;
  return <NgobrolContoh key={layar} layar={layar} />;
};

export default DevNgobrolPage;
