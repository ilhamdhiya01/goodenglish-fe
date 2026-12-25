/** Dijalankan sebelum halaman tampil: kelas `gerak` hanya dipasang kalau
 * pengunjung tidak meminta gerakan minimal dan layarnya cukup tinggi. Dinilai
 * sekali, supaya bilah browser yang mengecil saat digulir tidak mengubah tata
 * letaknya. Tanpa JavaScript, semua isinya tampil diam. */
export const GERAK_SCRIPT = `if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&innerHeight>=560)document.currentScript.parentElement.classList.add("gerak")`;

export const bergerak = () => !!document.querySelector(".landing.gerak");

export const gerakanMinimal = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
