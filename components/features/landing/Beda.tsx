import React from "react";

const BARIS = [
  {
    tanya: "Hari ini latihan apa?",
    chatbot: "Kamu pikirkan sendiri.",
    sini: "Sudah disiapkan. Kamu tinggal tekan Mulai.",
  },
  {
    tanya: "Kalimat yang salah ke mana?",
    chatbot: "Dikoreksi, lalu tertimbun di riwayat chat.",
    sini: "Disimpan, lalu muncul lagi sampai kamu kuasai.",
  },
  {
    tanya: "Sudah maju atau belum?",
    chatbot: "Kamu kira-kira sendiri.",
    sini: "Ada checkpoint tiap minggu dan ujian di akhir level.",
  },
];

/** Dibandingkan dengan chatbot AI biasa. */
const Beda = () => (
  <section className="beda" id="beda">
    <div className="wrap">
      <div className="kepala">
        <h2>Kenapa tidak latihan di chatbot AI saja?</h2>
        <p className="lead">
          Bisa, dan GoodEnglish juga memakai AI untuk ngobrol. Bedanya, di sini
          latihanmu diurutkan dan salahmu diingat.
        </p>
      </div>
      <table>
        <thead>
          <tr>
            <td />
            <th scope="col">Chatbot AI biasa</th>
            <th scope="col" className="g">
              GoodEnglish
            </th>
          </tr>
        </thead>
        <tbody>
          {BARIS.map((b) => (
            <tr key={b.tanya}>
              <th scope="row">{b.tanya}</th>
              <td>{b.chatbot}</td>
              <td className="g">{b.sini}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </section>
);

export default Beda;
