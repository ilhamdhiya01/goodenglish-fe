import React, { useEffect, useMemo, useRef, useState } from "react";

import {
  buatJadwal,
  type JadwalListening,
  PETUNJUK_ITP,
  posisiListening,
  soalTerlewat,
  waktuBagian,
} from "@/lib/simulasi/jadwal-itp";
import {
  buatPemutar,
  type Pemutar,
  type Seharusnya,
} from "@/lib/simulasi/pemutar-listening";
import type { LamaAudio, SetItp } from "@/lib/simulasi/simulasi.types";
import { menit, soalBerikut } from "@/lib/simulasi/tampilan-itp";
import type { CatatanBagian } from "@/lib/simulasi/ujian";
import { useSimulasiStore } from "@/stores/useSimulasiStore";

import CekSuara from "./CekSuara";
import { useDetak, useUnduhAudio } from "./hooks";
import KembaliAudio from "./KembaliAudio";
import LayarListening from "./LayarListening";

const seharusnya = (jadwal: JadwalListening, mulai: number): Seharusnya => {
  const p = posisiListening(jadwal, Date.now() - mulai);
  return { audio: p?.langkah.audio ?? null, detik: p?.detik ?? 0 };
};

interface BagianListeningProps {
  set: SetItp;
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
  const jadwal = useMemo(() => buatJadwal(set, lama), [set, lama]);
  const mulai = catatan?.mulai;
  const lewat = mulai === undefined ? 0 : Math.max(0, now - mulai);
  // Setelah reload hanya yang belum lewat yang diunduh, mulai dari yang
  // sedang diputar.
  const [{ berkas, lanjutan }] = useState(() => ({
    berkas: jadwal.langkah.flatMap((l) =>
      l.audio && l.selesai > lewat ? [l.audio] : [],
    ),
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

  if (!catatan) {
    const jumlah = set.listening.reduce((n, r) => n + r.soal.length, 0);
    return (
      <CekSuara
        ringkas={`${jumlah} soal, ${menit(waktuBagian(set, "listening"))} menit`}
        unduhan={unduhan}
        contohJalan={contohJalan}
        onContoh={() => {
          if (contohJalan) return pemutar.current?.tutup();
          ambilPemutar().contoh(PETUNJUK_ITP.A);
          setContohJalan(true);
        }}
        onMulai={() => {
          useSimulasiStore.getState().mulai(set);
          const c = useSimulasiStore.getState().ujian?.bagian.listening;
          if (c) buka(c.mulai);
        }}
        onKeluar={onKeluar}
      />
    );
  }
  if (!terbuka)
    return (
      <KembaliAudio
        sisa={sisa}
        keluar={now - catatan.terlihat}
        soal={soalBerikut(jadwal, lewat)}
        terlewat={soalTerlewat(
          jadwal,
          catatan.jawaban,
          catatan.terlihat - catatan.mulai,
          lewat,
        )}
        unduhan={unduhan}
        onLanjut={() => buka(catatan.mulai)}
        onKeluar={onKeluar}
      />
    );
  return (
    <LayarListening
      set={set}
      jadwal={jadwal}
      lewat={lewat}
      sisa={sisa}
      jawaban={catatan.jawaban}
      onJawab={(no, p) =>
        useSimulasiStore.getState().jawab("listening", no, p, jadwal)
      }
      onKeluar={onKeluar}
    />
  );
};

export default BagianListening;
