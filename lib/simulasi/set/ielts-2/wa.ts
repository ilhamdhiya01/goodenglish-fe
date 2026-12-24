import type { WritingAcademic } from "@/lib/simulasi/ielts.types";

export const WA: WritingAcademic = {
  task1: {
    soal: "The chart shows the number of reports about four types of problem that residents made to one town council in 2004, 2014 and 2024.",
    grafik: {
      jenis: "batang",
      satuan: "reports",
      namaKategori: "Type of problem",
      kategori: ["Street lights", "Potholes", "Dumped rubbish", "Noise"],
      seri: [
        { nama: "2004", nilai: [640, 350, 210, 270] },
        { nama: "2014", nilai: [510, 470, 330, 280] },
        { nama: "2024", nilai: [300, 720, 490, 270] },
      ],
    },
  },
  task2: {
    pernyataan:
      "Some people think that children learn best when they are allowed to play. Others believe that children make better progress in structured lessons led by a teacher.",
    tanya: "Discuss both these views and give your own opinion.",
  },
};
