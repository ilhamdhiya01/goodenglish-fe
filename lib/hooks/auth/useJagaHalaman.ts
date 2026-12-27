import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";

import { aksesDariSesi, alihkan } from "@/lib/akses";
import { ROUTES } from "@/routes";

import { useSession } from "./useSession";

/** Sesi untuk bingkai halaman, dengan aturan yang sama seperti proxy.ts untuk
 * yang tidak bisa diketahui proxy: masa coba habis, menu diubah admin, atau
 * token dicabut selagi aplikasi terbuka, dan pindah menu di dalam aplikasi
 * (halamannya sudah diunduh lebih dulu). Jangan menggambar halaman selama
 * `dialihkan`. */
export const useJagaHalaman = () => {
  const router = useRouter();
  const path = usePathname();
  const sesi = useSession();
  const { session, isUnauthorized } = sesi;
  const tujuan = isUnauthorized
    ? ROUTES.ACCESS
    : session
      ? alihkan(aksesDariSesi(session), path)
      : null;

  useEffect(() => {
    if (tujuan) router.replace(tujuan);
  }, [tujuan, router]);

  return { ...sesi, dialihkan: !!tujuan };
};
