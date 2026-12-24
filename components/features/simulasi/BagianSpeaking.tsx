import classNames from "classnames";
import React, { useEffect, useMemo, useRef, useState } from "react";

import Gegi from "@/components/brand/Gegi";
import Button from "@/components/ui/button";
import {
  type RecordedClip,
  useVoiceRecorder,
} from "@/lib/hooks/useVoiceRecorder";
import type { SetIbt } from "@/lib/simulasi/ibt.types";
import type { SetIelts } from "@/lib/simulasi/ielts.types";
import { buatPemutar, type Pemutar } from "@/lib/simulasi/pemutar-listening";
import { bersihkanRekaman, simpanRekaman } from "@/lib/simulasi/rekaman";
import type { LamaAudio } from "@/lib/simulasi/simulasi.types";
import {
  detikSiap,
  type SoalSpeaking,
  soalSpeaking,
} from "@/lib/simulasi/soal-speaking";
import { ISI_BAGIAN_IBT, JUDUL_TUGAS_IBT } from "@/lib/simulasi/tampilan-ibt";
import { ISI_BAGIAN_IELTS } from "@/lib/simulasi/tampilan-ielts";
import {
  type SoalBicaraIbt,
  soalBicaraIbt,
} from "@/lib/simulasi/tulis-bicara-ibt";
import { type CatatanBagian, idHasil } from "@/lib/simulasi/ujian";
import { useHasilSimulasiStore } from "@/stores/useHasilSimulasiStore";
import { useSimulasiStore } from "@/stores/useSimulasiStore";

import CekMikrofon from "./CekMikrofon";
import { useDetak, useSekarang, useUnduhAudio } from "./hooks";
import {
  BicaraPanjang,
  Menjawab,
  PengujiBicara,
  Persiapan,
} from "./LayarSpeaking";
import { DengarIbt, RekamIbt } from "./LayarSpeakingIbt";
import LayarUjian, { IsiTengah, TOMBOL } from "./LayarUjian";
import { tanyaLewatiSpeaking } from "./tanya";
import { useHalangan } from "./useMikrofon";

/** 32 kbit/detik cukup untuk suara, dan 11 menit hanya sekitar 3 MB. */
const BIT = 32_000;

interface SatuSoalProps {
  set: SetIelts | SetIbt;
  soal: SoalSpeaking | SoalBicaraIbt;
  /** Jumlah pertanyaan di seluruh Speaking. */
  banyak: number;
  terakhir: boolean;
  coretan: string;
  ambilPemutar: () => Pemutar;
  /** Rekaman tidak bisa disimpan di perangkat. */
  takTersimpan: boolean;
  onRekaman: (k: RecordedClip) => Promise<void>;
  lewati: { label: string; aksi: () => void };
  onKeluar: () => void;
}

// Satu pertanyaan: penguji bicara, IELTS Part 2 bersiap, lalu merekam.
// Rekamannya mulai sendiri dan berhenti sendiri di batas waktunya.
const SatuSoal = ({
  set,
  soal,
  banyak,
  terakhir,
  coretan,
  ambilPemutar,
  takTersimpan,
  onRekaman,
  lewati,
  onKeluar,
}: SatuSoalProps) => {
  const [fase, setFase] = useState<"dengar" | "siap" | "rekam">("dengar");
  const [siapSejak, setSiapSejak] = useState(0);
  const [audioGagal, setAudioGagal] = useState(false);
  const { audio, detik } = soal;
  /** Kartu dan persiapan; hanya di IELTS Part 2. */
  const part2 =
    "readingAcademic" in set && "part" in soal && soal.part === 2
      ? { kartu: set.speaking.part2.kartu, siap: detikSiap(set) }
      : null;
  const lamaSiap = part2?.siap ?? 0;
  const sisaSiap = (t: number) => Math.min(siapSejak - t, 0) + lamaSiap * 1000;
  const now = useSekarang((t) =>
    fase === "siap" ? Math.ceil(sisaSiap(t) / 1000) : fase,
  );
  const { start, stop, recording, seconds, error, clearError } =
    useVoiceRecorder({
      onRecorded: (k) => void onRekaman(k),
      maxSec: detik,
      audioBitsPerSecond: BIT,
    });
  const galat = useHalangan(error);
  const halangan = audioGagal
    ? {
        judul: `${"tugas" in soal ? "Audionya" : "Suara penguji"} tidak bisa diputar`,
        teks: "Coba putar lagi. Jawabanmu yang sudah direkam tetap ada.",
      }
    : galat;

  const dengar = fase === "dengar" && !audioGagal;
  useEffect(() => {
    if (!dengar) return;
    const p = ambilPemutar();
    const tamat = () => {
      setSiapSejak(Date.now());
      setFase(lamaSiap ? "siap" : "rekam");
    };
    const rusak = () => setAudioGagal(true);
    p.el.addEventListener("ended", tamat);
    p.el.addEventListener("error", rusak);
    p.contoh(audio);
    // Telepon masuk atau aplikasi lain bisa menghentikan suaranya.
    const id = setInterval(() => {
      if (p.el.paused && !p.el.ended && document.visibilityState === "visible")
        p.lanjut();
    }, 1000);
    return () => {
      clearInterval(id);
      p.el.removeEventListener("ended", tamat);
      p.el.removeEventListener("error", rusak);
      p.tutup();
    };
  }, [dengar, audio, lamaSiap, ambilPemutar]);

  const sisa = sisaSiap(now);
  if (fase === "siap" && sisa <= 0) setFase("rekam");

  const rekam = fase === "rekam";
  useEffect(() => {
    if (rekam) void start();
  }, [rekam, start]);

  const layar =
    "tugas" in soal
      ? {
          tes: "ibt" as const,
          judulHp: JUDUL_TUGAS_IBT[soal.tugas],
          subHp: `Speaking, ${soal.no} of ${banyak}`,
          sub: `Speaking · ${JUDUL_TUGAS_IBT[soal.tugas]}`,
          onKeluar,
        }
      : {
          tes: "ielts" as const,
          judulHp: `Speaking · Part ${soal.part}`,
          subHp: `Part ${soal.part} of 3`,
          sub: `Speaking · Part ${soal.part}`,
          tahap: soal.part,
          onKeluar,
        };

  if (halangan && !recording) {
    const cobaLagi = () => {
      setAudioGagal(false);
      clearError();
      // Pertanyaannya diputar lagi; kartu Part 2 masih terbaca di layar.
      if (!part2 || audioGagal) setFase("dengar");
      else void start();
    };
    return (
      <LayarUjian key="gagal" {...layar}>
        <IsiTengah
          className="flex flex-col items-center gap-5 pt-10 text-center md:pt-0 md:pb-[22px]"
          aksi={
            <>
              <Button
                onClick={lewati.aksi}
                className={classNames(TOMBOL, "flex-1")}
              >
                {lewati.label}
              </Button>
              <Button
                variant="accent"
                onClick={cobaLagi}
                className={classNames(TOMBOL, "flex-1")}
              >
                Coba lagi
              </Button>
            </>
          }
        >
          <Gegi mood="sedih" size={96} />
          <div role="alert" className="flex flex-col gap-1.5">
            <h1 className="m-0 text-2xl leading-[30px] font-bold max-md:font-extrabold">
              {halangan.judul}
            </h1>
            <p className="m-0 text-ink-2">{halangan.teks}</p>
          </div>
        </IsiTengah>
      </LayarUjian>
    );
  }

  return (
    <LayarUjian key={fase} {...layar} inggris>
      {takTersimpan && (
        <p
          role="status"
          lang="id"
          className="m-0 shrink-0 bg-warn-bg px-4 py-2 text-sm leading-5 font-semibold text-warn md:px-6"
        >
          Rekaman tidak bisa disimpan di perangkat ini. Jangan tutup halaman ini
          sampai penilaiannya selesai.
        </p>
      )}
      {"tugas" in soal ? (
        rekam ? (
          <RekamIbt soal={soal} jalan={recording} detik={seconds} />
        ) : (
          <DengarIbt soal={soal} />
        )
      ) : fase === "dengar" ? (
        <PengujiBicara soal={soal} siap={lamaSiap} />
      ) : part2 && fase === "siap" ? (
        <Persiapan
          kartu={part2.kartu}
          coretan={coretan}
          sisa={sisa}
          onCoret={(isi) => useSimulasiStore.getState().coret(isi)}
          onMulai={() => setFase("rekam")}
        />
      ) : part2 ? (
        <BicaraPanjang
          kartu={part2.kartu}
          coretan={coretan}
          jalan={recording}
          detik={seconds}
          batas={detik}
          onSelesai={stop}
        />
      ) : (
        <Menjawab
          soal={soal}
          jalan={recording}
          detik={seconds}
          terakhir={terakhir}
          onSelesai={stop}
        />
      )}
    </LayarUjian>
  );
};

interface BagianSpeakingProps {
  set: SetIelts | SetIbt;
  lama: LamaAudio;
  /** Kosong sebelum dimulai. */
  catatan: CatatanBagian | undefined;
  /** Bagian dari ujian penuh, jadi bisa dilewati. */
  penuh: boolean;
  /** Dengan pertanyaan "Keluar dari simulasi?". */
  onKeluar: () => void;
  onTutup: () => void;
}

const semuaSoal = (set: SetIelts | SetIbt): (SoalSpeaking | SoalBicaraIbt)[] =>
  "readingAcademic" in set ? soalSpeaking(set) : soalBicaraIbt(set);

/** "Part 1, pertanyaan 3", "Listen and Repeat, kalimat 4". */
const letak = (s: SoalSpeaking | SoalBicaraIbt): string => {
  if ("tugas" in s)
    return `${JUDUL_TUGAS_IBT[s.tugas]}, ${s.tugas === "ulang" ? "kalimat" : "pertanyaan"} ${s.ke}`;
  return `Part ${s.part}${s.part === 2 ? "" : `, pertanyaan ${s.ke}`}`;
};

// Speaking IELTS dan iBT dari cek mikrofon sampai pertanyaan terakhir. Setelah dibuka ulang
// mulai lagi dari pertanyaan pertama yang belum selesai direkam.
const BagianSpeaking = ({
  set,
  lama,
  catatan,
  penuh,
  onKeluar,
  onTutup,
}: BagianSpeakingProps) => {
  const semua = useMemo(() => semuaSoal(set), [set]);
  const jawaban = catatan?.jawaban ?? {};
  const ielts = "readingAcademic" in set;
  const kini = semua.find((s) => jawaban[s.no] === undefined);
  const [berkas] = useState(() =>
    semua.filter((s) => jawaban[s.no] === undefined).map((s) => s.audio),
  );
  const [lanjutan] = useState(!!catatan);
  const unduhan = useUnduhAudio(set.id, berkas, lama, lanjutan);
  const [terbuka, setTerbuka] = useState(false);
  const [putarJalan, setPutarJalan] = useState(false);
  const [takTersimpan, setTakTersimpan] = useState(false);
  useDetak(!!catatan && terbuka);

  const pemutar = useRef<Pemutar>(null);
  const percobaan = useRef("");
  const { alamat } = unduhan;
  const [ambilPemutar] = useState(() => () => {
    if (!pemutar.current) {
      const p = buatPemutar(
        (b) => (b.startsWith("blob:") ? b : alamat(b)),
        () => setTerbuka(false),
      );
      p.el.addEventListener("pause", () => setPutarJalan(false));
      p.el.addEventListener("ended", () => setPutarJalan(false));
      pemutar.current = p;
    }
    return pemutar.current;
  });
  useEffect(
    () => () => {
      pemutar.current?.tutup();
      pemutar.current = null;
      URL.revokeObjectURL(percobaan.current);
    },
    [],
  );

  const habis = !!catatan && !kini;
  useEffect(() => {
    if (habis) useSimulasiStore.getState().selesaikan("speaking");
  }, [habis]);

  const lewati = {
    label: penuh ? "Lewati Speaking" : "Kembali",
    aksi: async () => {
      if (!penuh) return onTutup();
      const sudah = Object.keys(jawaban).length;
      if (!(await tanyaLewatiSpeaking(sudah))) return;
      const { mulai, selesaikan } = useSimulasiStore.getState();
      if (!catatan) mulai(set);
      selesaikan("speaking");
    },
  };

  if (!terbuka)
    return (
      <CekMikrofon
        tes={ielts ? "ielts" : "ibt"}
        ringkas={
          ielts
            ? `3 bagian, ${ISI_BAGIAN_IELTS.academic.speaking.lama}`
            : `${semua.length} soal, ${ISI_BAGIAN_IBT.speaking.menit} menit`
        }
        lanjut={
          catatan &&
          kini &&
          `Lanjut dari ${letak(kini)}. Jawaban sebelumnya sudah tersimpan.`
        }
        unduhan={unduhan}
        putarJalan={putarJalan}
        onPutar={(blob) => {
          URL.revokeObjectURL(percobaan.current);
          percobaan.current = URL.createObjectURL(blob);
          ambilPemutar().contoh(percobaan.current);
          setPutarJalan(true);
        }}
        onHentikan={() => pemutar.current?.tutup()}
        onMulai={() => {
          // Di dalam ketukan, supaya iPhone mengizinkan suara berikutnya.
          ambilPemutar().buka({ audio: null, detik: 0 });
          const s = useSimulasiStore.getState();
          if (!catatan) s.mulai(set);
          const { owner, ujian } = useSimulasiStore.getState();
          const { hasil, nilaiAi } = useHasilSimulasiStore.getState();
          void bersihkanRekaman(owner, [
            idHasil(ujian!)!,
            ...hasil
              .filter(
                (h) =>
                  !nilaiAi[h.id]?.[
                    h.tes === "ibt" ? "speaking-ibt" : "speaking"
                  ],
              )
              .map((h) => h.id),
          ]);
          setTerbuka(true);
        }}
        lewati={{ ...lewati, aksi: () => void lewati.aksi() }}
        onKeluar={onTutup}
      />
    );
  if (!kini) return null;
  return (
    <SatuSoal
      key={kini.no}
      set={set}
      soal={kini}
      banyak={semua.length}
      terakhir={kini === semua.at(-1)}
      coretan={catatan?.coretan ?? ""}
      ambilPemutar={ambilPemutar}
      takTersimpan={takTersimpan}
      onRekaman={async ({ blob, seconds }) => {
        // Dibaca ulang: tab lain bisa sudah menjawab soal ini, dan rekamannya
        // tidak boleh tertimpa.
        useSimulasiStore.getState().detak();
        const { owner, ujian } = useSimulasiStore.getState();
        if (ujian!.bagian.speaking?.jawaban[kini.no] !== undefined) return;
        // Rekamannya dulu, baru jawabannya: yang tercatat pasti ada isinya.
        const aman = await simpanRekaman(
          owner,
          idHasil(ujian!)!,
          kini.no,
          blob,
        );
        if (!aman) setTakTersimpan(true);
        useSimulasiStore
          .getState()
          .jawab(
            "speaking",
            kini.no,
            Math.min(kini.detik, Math.max(1, seconds)),
          );
      }}
      lewati={{ ...lewati, aksi: () => void lewati.aksi() }}
      onKeluar={onKeluar}
    />
  );
};

export default BagianSpeaking;
