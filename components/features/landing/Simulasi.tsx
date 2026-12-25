import classNames from "classnames";
import React from "react";

import { SIMULASI } from "./data";

/** Empat simulasi tes dalam bentuk lembar jawaban: satu bulatan 5 menit. */
const Simulasi = () => (
  <section className="sim" id="simulasi">
    <div className="wrap">
      <div className="kepala">
        <h2>Mau ikut tes? Gladi resik dulu di sini.</h2>
        <p className="lead">
          Empat simulasi, masing-masing 3 set dengan pembahasan. Skornya
          perkiraan. Writing dan Speaking mendapat catatan AI, tanpa skor.
        </p>
      </div>
      <ul className="ljk">
        {SIMULASI.map((s, a) => (
          <li key={s.tes}>
            <div>
              <h3>{s.tes}</h3>
              <p>{s.untuk}</p>
            </div>
            <p className="rinci">
              {s.bagian.map(([nama, menit]) => `${nama} ${menit}`).join(", ")}{" "}
              menit
            </p>
            <div className="bul">
              {s.bagian.map(([nama, menit], c) => (
                <div key={nama}>
                  <small>
                    {nama}, {menit} menit
                  </small>
                  <span aria-hidden="true">
                    {Array.from(
                      { length: Math.max(1, Math.round(menit / 5)) },
                      (_, i) => (
                        // Yang dihitamkan hanya hiasan, polanya tetap.
                        <i
                          key={i}
                          className={classNames(
                            (i * 7 + a * 3 + c * 5) % 4 < 2 && "h",
                          )}
                        />
                      ),
                    )}
                  </span>
                </div>
              ))}
            </div>
          </li>
        ))}
      </ul>
      <p className="kecil">
        Satu bulatan kira-kira 5 menit. Simulasi ini buatan GoodEnglish, tidak
        dibuat atau disetujui oleh pemilik TOEFL, TOEIC, dan IELTS.
      </p>
    </div>
  </section>
);

export default Simulasi;
