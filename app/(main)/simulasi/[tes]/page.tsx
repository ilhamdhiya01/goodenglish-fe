import { redirect } from "next/navigation";

import { INFO_TES, SEMUA_TES } from "@/lib/simulasi/tes";
import { ROUTES } from "@/routes";

// Isinya di ../layout.tsx; di sini hanya menolak alamat yang tidak ada.
const Page = async ({ params }: { params: Promise<{ tes: string }> }) => {
  const { tes } = await params;
  if (!SEMUA_TES.some((t) => INFO_TES[t].alamat === tes))
    redirect(ROUTES.SIMULASI);
  return null;
};

export default Page;
