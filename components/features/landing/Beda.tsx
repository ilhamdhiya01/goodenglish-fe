import React from "react";

const BARIS = [
  {
    tanya: "Hari ini latihan apa?",
    chatbot: "Kamu yang mikir.",
    sini: "Sudah diurutkan, tinggal mulai.",
  },
  {
    tanya: "Kalimat yang salah ke mana?",
    chatbot: "Dikoreksi, lalu tenggelam di riwayat chat.",
    sini: "Disimpan, lalu ditanyakan lagi besok.",
  },
  {
    tanya: "Sudah maju atau belum?",
    chatbot: "Kira-kira sendiri.",
    sini: "Dicek tiap minggu, dan ada ujian di akhir level.",
  },
];

/** Dibandingkan dengan chatbot biasa. Peran tabelnya ditulis lagi, karena di HP
 * barisnya memakai grid dan browser melepas arti tabelnya. */
const Beda = () => (
  <section className="beda" id="beda">
    <div className="wrap">
      <div className="kepala">
        <h2>Kenapa nggak pakai chatbot gratis saja?</h2>
        <p className="lead">
          Boleh kok, buat ngobrol bebas itu sudah bagus. Bedanya, di sini
          latihanmu disusun dan salahmu diingat.
        </p>
      </div>
      <table role="table">
        <thead role="rowgroup">
          <tr role="row">
            <td />
            <th scope="col" role="columnheader">
              Chatbot biasa
            </th>
            <th scope="col" role="columnheader" className="g">
              GoodEnglish
            </th>
          </tr>
        </thead>
        <tbody role="rowgroup">
          {BARIS.map((b) => (
            <tr key={b.tanya} role="row">
              <th scope="row" role="rowheader">
                {b.tanya}
              </th>
              <td role="cell">{b.chatbot}</td>
              <td role="cell" className="g">
                {b.sini}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </section>
);

export default Beda;
