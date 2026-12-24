import type { WritingAcademic } from "@/lib/simulasi/ielts.types";

export const WA: WritingAcademic = {
  task1: {
    soal: "The table shows the results of a survey carried out in one European country in 2024. It gives the percentage of people in five age groups who named each source as their main way of getting the news.",
    grafik: {
      jenis: "tabel",
      satuan: "%",
      namaKategori: "Age group",
      kategori: ["16–24", "25–39", "40–54", "55–69", "70 and over"],
      seri: [
        { nama: "Social media", nilai: [58, 41, 22, 9, 4] },
        { nama: "News websites", nilai: [21, 31, 34, 25, 11] },
        { nama: "Television", nilai: [9, 15, 29, 47, 59] },
        { nama: "Radio", nilai: [10, 9, 10, 9, 10] },
        { nama: "Newspapers", nilai: [2, 4, 5, 10, 16] },
      ],
    },
  },
  task2: {
    pernyataan:
      "In many countries, the amount of clothing that people throw away is growing every year.",
    tanya:
      "What problems does this cause, and what could be done to solve them?",
  },
};
