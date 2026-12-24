import React, { useEffect, useMemo, useRef, useState } from "react";

import type { SetIbt } from "@/lib/simulasi/ibt.types";
import type { SetIelts } from "@/lib/simulasi/ielts.types";
import {
  type Jadwal,
  jadwalDari,
  posisiListening,
  soalTerlewat,
  type SumberJadwal,
} from "@/lib/simulasi/jadwal";
import { buatJadwalIbt } from "@/lib/simulasi/jadwal-ibt";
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
import { nomorIbt } from "@/lib/simulasi/soal-ibt";
import { nomorPart } from "@/lib/simulasi/soal-ielts";
import { soalBagianToeic } from "@/lib/simulasi/soal-toeic";
import { CONTOH_SUARA_IBT, ISI_BAGIAN_IBT } from "@/lib/simulasi/tampilan-ibt";
import { menit, soalBerikut } from "@/lib/simulasi/tampilan-itp";
import { berkasListening } from "@/lib/simulasi/tampilan-toeic";
import type { SetToeic } from "@/lib/simulasi/toeic.types";
import type {
  CatatanBagian,
  JawabanPilihan,
  Pilihan,
} from "@/lib/simulasi/ujian";
import { useSimulasiStore } from "@/stores/useSimulasiStore";

import AntarModul from "./AntarModul";
import CekSuara from "./CekSuara";
import { useDetak, useUnduhAudio } from "./hooks";
import KembaliAudio from "./KembaliAudio";
import LayarListening from "./LayarListening";
import LayarListeningIbt from "./LayarListeningIbt";
import LayarListeningIelts from "./LayarListeningIelts";
import LayarListeningToeic from "./LayarListeningToeic";

/** Audio yang belum lewat. */
const berkasJadwal = (jadwal: Jadwal, lewat: number) =>
  jadwal.langkah.flatMap((l) =>
    l.audio && l.selesai > lewat ? [l.audio] : [],
  );

/** Dihitung dari catatan terbaru, karena jadwal iBT bergeser tiap Next. */
const seharusnya = (sumber: SumberJadwal): Seharusnya => {
  const c = useSimulasiStore.getState().ujian?.bagian.listening;
  const p = c && posisiListening(jadwalDari(sumber, c)!, Date.now() - c.mulai);
  return { audio: p?.langkah.audio ?? null, detik: p?.detik ?? 0 };
};

type SetDengar = SetItp | SetToeic | SetIelts | SetIbt;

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
  if ("readingAcademic" in set) {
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
  if ("listening" in set) {
    const jadwal = buatJadwalIbt(set, lama);
    const { modul1, mudah, sulit } = set.listening;
    return {
      tes: "ibt" as const,
      set,
      jadwal,
      contoh: CONTOH_SUARA_IBT,
      // Kedua jalur jumlah soalnya sama.
      ringkas: `${nomorIbt([...modul1, ...mudah]).length} soal, ${ISI_BAGIAN_IBT.listening.lama}`,
      // Jalurnya baru diketahui setelah modul 1, jadi keduanya diunduh.
      berkas: (lewat: number, c?: CatatanBagian) => [
        ...(c
          ? berkasJadwal(jadwal(c), lewat)
          : [...modul1.map((k) => k.audio), CONTOH_SUARA_IBT]),
        ...(c?.modul?.dua ? [] : [...mudah, ...sulit].map((k) => k.audio)),
      ],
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
  /** iBT: modul 1 sudah ditutup dan modul 2 belum dimulai. */
  antarModul?: boolean;
  /** iBT: bagian sesudah Listening, di layar antar modul. */
  setelah?: string;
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
  antarModul,
  setelah,
  onKeluar,
}: BagianListeningProps) => {
  const isi = useMemo(() => isiTes(set, lama), [set, lama]);
  const { tes, jadwal: sumber } = isi;
  const mulai = catatan?.mulai;
  // `now` sedikit tertinggal; Next iBT langsung terlihat.
  const lewat =
    mulai === undefined
      ? 0
      : Math.max(
          0,
          now - mulai,
          ...Object.values(catatan?.modul?.next ?? {}).map(Number),
        );
  // Setelah reload hanya yang belum lewat yang diunduh, mulai dari yang
  // sedang diputar.
  const [{ berkas, lanjutan }] = useState(() => ({
    berkas: isi.berkas(lewat, catatan),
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
    const samakan = () => p.sinkron(seharusnya(sumber));
    const id = setInterval(samakan, 250);
    p.el.addEventListener("ended", samakan);
    document.addEventListener("visibilitychange", samakan);
    return () => {
      clearInterval(id);
      p.el.removeEventListener("ended", samakan);
      document.removeEventListener("visibilitychange", samakan);
    };
  }, [terbuka, mulai, sumber]);
  useDetak(terbuka);
  // `terlihat` di `catatan` bisa ketinggalan (useUjianTersimpan).
  const terlihat = useSimulasiStore((s) =>
    terbuka ? 0 : (s.ujian?.bagian.listening?.terlihat ?? 0),
  );

  const buka = () => {
    ambilPemutar().buka(seharusnya(sumber));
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
          useSimulasiStore.getState().mulai(set, sumber);
          if (useSimulasiStore.getState().ujian?.bagian.listening) buka();
        }}
        onKeluar={onKeluar}
      />
    );
  if (isi.tes === "ibt" && antarModul)
    return (
      <AntarModul
        set={isi.set}
        bagian="listening"
        catatan={catatan}
        setelah={setelah}
        unduhan={unduhan}
        onMulai={() => {
          useSimulasiStore.getState().mulai(set, sumber);
          buka();
        }}
        onKeluar={onKeluar}
      />
    );
  const jadwal = jadwalDari(sumber, catatan)!;
  if (!terbuka)
    return (
      <KembaliAudio
        tes={tes}
        sisa={sisa}
        keluar={now - terlihat}
        {...(isi.tes === "ielts"
          ? {
              soal: soalAudio(isi.set.listening, isi.jadwal, lewat),
              terlewat: audioTerlewat(
                isi.set.listening,
                isi.jadwal,
                catatan.jawaban,
                terlihat - catatan.mulai,
                lewat,
              ),
            }
          : {
              soal: soalBerikut(jadwal, lewat),
              terlewat: soalTerlewat(
                jadwal,
                catatan.jawaban,
                terlihat - catatan.mulai,
                lewat,
              ),
            })}
        unduhan={unduhan}
        onLanjut={buka}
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
  if (isi.tes === "ibt")
    return (
      <LayarListeningIbt
        set={isi.set}
        catatan={catatan}
        jadwal={jadwal}
        lewat={lewat}
        onJawab={(no, p) =>
          useSimulasiStore.getState().jawab("listening", no, p, sumber)
        }
        onNext={(no) => useSimulasiStore.getState().lanjut(no, sumber)}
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
