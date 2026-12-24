import type { WritingAcademic } from "@/lib/simulasi/ielts.types";

export const WA: WritingAcademic = {
  task1: {
    soal: "The charts show the proportion of one theatre's income that came from six different sources in 1994 and 2024.",
    grafik: {
      jenis: "lingkaran",
      satuan: "%",
      namaKategori: "Source of income",
      kategori: [
        "Government grants",
        "Ticket sales",
        "Food and drink sales",
        "Room hire",
        "Programme sales",
        "Donations",
      ],
      seri: [
        { nama: "1994", nilai: [41, 32, 10, 7, 6, 4] },
        { nama: "2024", nilai: [17, 38, 20, 7, 3, 15] },
      ],
    },
  },
  task2: {
    pernyataan:
      "Some people think that all university students should complete a period of work experience with an employer before they are allowed to graduate.",
    tanya: "To what extent do you agree or disagree?",
  },
};
