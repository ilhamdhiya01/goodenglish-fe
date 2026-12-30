import { PAKET, PEMBUAT, SOSIAL, WA_ADMIN } from "@/const/kontak.constant";
import { SITUS } from "@/const/situs.constant";

/** "Rp35 ribu" jadi 35000. */
const rupiah = (harga: string) => Number(harga.replace(/\D/g, "")) * 1000;

const ORGANISASI = `${SITUS}/#organisasi`;

/** Data terstruktur (schema.org) untuk mesin pencari. Isinya harus terlihat
 * juga di halaman; jangan menambah rating, ulasan, atau jumlah pengguna. */
export const DATA_TERSTRUKTUR = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORGANISASI,
      name: "GoodEnglish",
      url: SITUS,
      logo: `${SITUS}/brand/icon-512.png`,
      sameAs: Object.values(SOSIAL),
      founder: {
        "@type": "Person",
        name: PEMBUAT.nama,
        sameAs: PEMBUAT.linkedin,
      },
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer service",
        telephone: `+${WA_ADMIN}`,
      },
    },
    {
      "@type": "WebSite",
      name: "GoodEnglish",
      alternateName: new URL(SITUS).host,
      url: SITUS,
      inLanguage: "id",
      publisher: { "@id": ORGANISASI },
    },
    {
      "@type": "WebApplication",
      name: "GoodEnglish",
      description: "Aplikasi belajar bahasa Inggris untuk orang dewasa.",
      url: SITUS,
      applicationCategory: "EducationalApplication",
      operatingSystem: "Web",
      inLanguage: "id",
      publisher: { "@id": ORGANISASI },
      offers: [PAKET.basic, PAKET.premium].map(({ nama, harga }) => ({
        "@type": "Offer",
        name: nama,
        price: rupiah(harga),
        priceCurrency: "IDR",
        url: `${SITUS}/#harga`,
      })),
    },
  ],
};
