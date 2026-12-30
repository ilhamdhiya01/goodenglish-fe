import { IN_APP_UA } from "@/lib/helpers/in-app-browser.helper";

/** Dijalankan sebelum halaman tampil: kelas `gerak` hanya dipasang kalau
 * pengunjung tidak meminta gerakan minimal dan layarnya cukup tinggi. Dinilai
 * sekali, supaya bilah browser yang mengecil saat digulir tidak mengubah tata
 * letaknya. Tanpa JavaScript, semua isinya tampil diam.
 *
 * Kelas `dalam-app` dipasang di browser dalam aplikasi (Instagram, TikTok),
 * supaya jalan coba gratisnya sudah benar sejak halaman tampil. */
export const GERAK_SCRIPT = `if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&innerHeight>=560)document.currentScript.parentElement.classList.add("gerak");if(${IN_APP_UA}.test(navigator.userAgent))document.currentScript.parentElement.classList.add("dalam-app")`;

export const bergerak = () => !!document.querySelector(".landing.gerak");

export const gerakanMinimal = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
