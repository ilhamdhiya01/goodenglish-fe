import React, { useEffect, useMemo, useRef, useState } from "react";

import type { SetIelts } from "@/lib/simulasi/ielts.types";
import {
  type Jadwal,
  posisiListening,
  soalTerlewat,
} from "@/lib/simulasi/jadwal";
import {
  audioTerlewat,
  buatJadwalIelts,
  soalAudio,
  waktuBagianIelts,
} from "@/lib/simulasi/jadwal-ielts";
import {
  buatJadwal,
  PETUNJUK_ITP,
  waktuBagian,
} from "@/lib/simulasi/jadwal-itp";
import {
  buatJadwalToeic,
  PETUNJUK_TOEIC,
  waktuBagianToeic,
} from "@/lib/simulasi/jadwal-toeic";
import {
  buatPemutar,
  type Pemutar,
  type Seharusnya,
} from "@/lib/simulasi/pemutar-listening";
import type { LamaAudio, SetItp } from "@/lib/simulasi/simulasi.types";
import { nomorPart } from "@/lib/simulasi/soal-ielts";
import { soalBagianToeic } from "@/lib/simulasi/soal-toeic";
import { menit, soalBerikut } from "@/lib/simulasi/tampilan-itp";
import { berkasListening } from "@/lib/simulasi/tampilan-toeic";
import type { SetToeic } from "@/lib/simulasi/toeic.types";
import type {
  CatatanBagian,
  JawabanPilihan,
  Pilihan,
} from "@/lib/simulasi/ujian";
import { useSimulasiStore } from "@/stores/useSimulasiStore";

import CekSuara from "./CekSuara";
import { useDetak, useUnduhAudio } from "./hooks";
import KembaliAudio from "./KembaliAudio";
import LayarListening from "./LayarListening";
import LayarListeningIelts from "./LayarListeningIelts";
import LayarListeningToeic from "./LayarListeningToeic";

/** Audio yang belum lewat. */
const berkasJadwal = (jadwal: Jadwal, lewat: number) =>
  jadwal.langkah.flatMap((l) =>
    l.audio && l.selesai > lewat ? [l.audio] : [],
  );

const seharusnya = (jadwal: Jadwal, mulai: number): Seharusnya => {
  const p = posisiListening(jadwal, Date.now() - mulai);
  return { audio: p?.langkah.audio ?? null, detik: p?.detik ?? 0 };
};

/** iBT belum punya layarnya. */
type SetDengar = SetItp | SetToeic | SetIelts;

/** Yang berbeda di tiap tes. */
const isiTes = (set: SetDengar, lama: LamaAudio) => {
  if ("structure" in set) {
    const jadwal = buatJadwal(set, lama);
    return {
      tes: "itp" as const,
      set,
      jadwal,
      contoh: PETUNJUK_ITP.A,
      ringkas: `${set.listening.reduce((n, r) => n + r.soal.length, 0)} soal, ${menit(waktuBagian(set, "listening"))} menit`,
      berkas: (lewat: number) => berkasJadwal(jadwal, lewat),
    };
  }
  if ("listening" in set) {
    const jadwal = buatJadwalIelts(set, lama);
    return {
      tes: "ielts" as const,
      set,
      jadwal,
      contoh: set.listening[0].rekaman[0].pengantar.audio,
      ringkas: `${set.listening.flatMap(nomorPart).length} soal, sekitar ${menit(waktuBagianIelts(set, "listening", jadwal)!)} menit`,
      berkas: (lewat: number) => berkasJadwal(jadwal, lewat),
    };
  }
  const jadwal = buatJadwalToeic(set, lama);
  return {
    tes: "toeic" as const,
    set,
    jadwal,
    contoh: PETUNJUK_TOEIC[1],
    ringkas: `${soalBagianToeic(set, "listening").length} soal, sekitar ${menit(waktuBagianToeic(set, "listening", jadwal)!)} menit`,
    berkas: (lewat: number) => berkasListening(set, jadwal, lewat),
  };
};

interface BagianListeningProps {
  set: SetDengar;
  lama: LamaAudio;
  /** Kosong selama bagian ini belum dimulai. */
  catatan?: CatatanBagian;
  now: number;
  sisa: number;
  onKeluar: () => void;
}

// Listening dari cek suara sampai selesai. Audio diunduh lengkap dulu, lalu
// satu pemutar yang dibuka lewat ketukan mengikuti jadwal sampai akhir.
const BagianListening = ({
  set,
  lama,
  catatan,
  now,
  sisa,
  onKeluar,
}: BagianListeningProps) => {
  const isi = useMemo(() => isiTes(set, lama), [set, lama]);
  const { tes, jadwal } = isi;
  const mulai = catatan?.mulai;
  const lewat = mulai === undefined ? 0 : Math.max(0, now - mulai);
  // Setelah reload hanya yang belum lewat yang diunduh, mulai dari yang
  // sedang diputar.
  const [{ berkas, lanjutan }] = useState(() => ({
    berkas: isi.berkas(lewat),
    lanjutan: !!catatan,
  }));
  const unduhan = useUnduhAudio(set.id, berkas, lama, lanjutan);

  const pemutar = useRef<Pemutar>(null);
  /** Pemutar sudah dibuka lewat ketukan. */
  const [terbuka, setTerbuka] = useState(false);
  const [contohJalan, setContohJalan] = useState(false);

  const ambilPemutar = () => {
    if (!pemutar.current) {
      const p = buatPemutar(unduhan.alamat, () => setTerbuka(false));
      p.el.addEventListener("pause", () => setContohJalan(false));
      p.el.addEventListener("ended", () => setContohJalan(false));
      pemutar.current = p;
    }
    return pemutar.current;
  };

  useEffect(
    () => () => {
      pemutar.current?.tutup();
      pemutar.current = null;
    },
    [],
  );
  useEffect(() => {
    const p = pemutar.current;
    if (!terbuka || !p || mulai === undefined) return;
    const samakan = () => p.sinkron(seharusnya(jadwal, mulai));
    const id = setInterval(samakan, 250);
    p.el.addEventListener("ended", samakan);
    document.addEventListener("visibilitychange", samakan);
    return () => {
      clearInterval(id);
      p.el.removeEventListener("ended", samakan);
      document.removeEventListener("visibilitychange", samakan);
    };
  }, [terbuka, mulai, jadwal]);
  useDetak(terbuka);

  const buka = (sejak: number) => {
    ambilPemutar().buka(seharusnya(jadwal, sejak));
    setTerbuka(true);
  };

  if (!catatan)
    return (
      <CekSuara
        tes={tes}
        ringkas={isi.ringkas}
        unduhan={unduhan}
        contohJalan={contohJalan}
        onContoh={() => {
          if (contohJalan) return pemutar.current?.tutup();
          ambilPemutar().contoh(isi.contoh);
          setContohJalan(true);
        }}
        onMulai={() => {
          useSimulasiStore.getState().mulai(set, jadwal);
          const c = useSimulasiStore.getState().ujian?.bagian.listening;
          if (c) buka(c.mulai);
        }}
        onKeluar={onKeluar}
      />
    );
  if (!terbuka)
    return (
      <KembaliAudio
        tes={tes}
        sisa={sisa}
        keluar={now - catatan.terlihat}
        {...(isi.tes === "ielts"
          ? {
              soal: soalAudio(isi.set.listening, isi.jadwal, lewat),
              terlewat: audioTerlewat(
                isi.set.listening,
                isi.jadwal,
                catatan.jawaban,
                catatan.terlihat - catatan.mulai,
                lewat,
              ),
            }
          : {
              soal: soalBerikut(jadwal, lewat),
              terlewat: soalTerlewat(
                jadwal,
                catatan.jawaban,
                catatan.terlihat - catatan.mulai,
                lewat,
              ),
            })}
        unduhan={unduhan}
        onLanjut={() => buka(catatan.mulai)}
        onKeluar={onKeluar}
      />
    );
  if (isi.tes === "ielts")
    return (
      <LayarListeningIelts
        set={isi.set}
        jadwal={isi.jadwal}
        lewat={lewat}
        sisa={sisa}
        jawaban={catatan.jawaban}
        onKeluar={onKeluar}
      />
    );
  const layar = {
    lewat,
    sisa,
    jawaban: catatan.jawaban as JawabanPilihan,
    onJawab: (no: number, p: Pilihan) =>
      useSimulasiStore.getState().jawab("listening", no, p, jadwal),
    onKeluar,
  };
  return isi.tes === "itp" ? (
    <LayarListening set={isi.set} jadwal={isi.jadwal} {...layar} />
  ) : (
    <LayarListeningToeic
      set={isi.set}
      jadwal={isi.jadwal}
      alamat={unduhan.alamat}
      {...layar}
    />
  );
};

export default BagianListening;
