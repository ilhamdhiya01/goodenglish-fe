import classNames from "classnames";
import React, { useState } from "react";
import {
  LuCheck,
  LuCircleAlert,
  LuMic,
  LuPlay,
  LuSquare,
  LuVolume1,
} from "react-icons/lu";

import Gegi from "@/components/brand/Gegi";
import Button from "@/components/ui/button";
import { useVoiceRecorder } from "@/lib/hooks/useVoiceRecorder";
import type { Tes } from "@/lib/simulasi/data";

import { Baris, BarisUnduh, KECIL } from "./CekSuara";
import type { Unduhan } from "./hooks";
import LayarUjian, { IsiTengah, TOMBOL } from "./LayarUjian";
import { useHalangan, useIzinMikrofon } from "./useMikrofon";

/** Lama rekaman percobaan. */
const DETIK_COBA = 5;

interface CekMikrofonProps {
  tes: Tes;
  /** "3 bagian, 11–14 menit" */
  ringkas: string;
  /** Speaking yang sudah berjalan: lanjut dari mana. */
  lanjut?: string;
  unduhan: Unduhan;
  /** Rekaman percobaannya sedang diputar. */
  putarJalan: boolean;
  onPutar: (rekaman: Blob) => void;
  onHentikan: () => void;
  onMulai: () => void;
  /** Jalan keluar kalau tidak bisa merekam. */
  lewati: { label: string; aksi: () => void };
  onKeluar: () => void;
}

// Sebelum Speaking, dan setiap kali dilanjutkan: coba rekam dan dengarkan
// hasilnya. Tombol mulainya aktif setelah mikrofonnya diizinkan, supaya
// pertanyaan izin tidak muncul di tengah tes.
const CekMikrofon = ({
  tes,
  ringkas,
  lanjut,
  unduhan,
  putarJalan,
  onPutar,
  onHentikan,
  onMulai,
  lewati,
  onKeluar,
}: CekMikrofonProps) => {
  const [rekaman, setRekaman] = useState<Blob | null>(null);
  const rec = useVoiceRecorder({
    onRecorded: (c) => setRekaman(c.blob),
    onBeforeRecord: onHentikan,
    maxSec: DETIK_COBA,
    audioBitsPerSecond: 32_000,
  });
  const izin = useIzinMikrofon();
  const halangan = useHalangan(
    rec.error ?? (izin === "denied" ? "denied" : null),
  );
  const boleh = !halangan && (!!rekaman || rec.recording || izin === "granted");

  return (
    <LayarUjian
      tes={tes}
      judulHp="Speaking"
      subHp={ringkas}
      sub="Speaking"
      onKeluar={onKeluar}
    >
      <IsiTengah
        className="flex flex-col items-center gap-5 pt-9 md:pt-0 md:pb-5"
        aksi={
          <>
            {halangan && (
              <Button
                onClick={lewati.aksi}
                className={classNames(TOMBOL, "flex-1")}
              >
                {lewati.label}
              </Button>
            )}
            <Button
              variant="accent"
              disabled={!boleh || rec.recording || unduhan.status !== "siap"}
              onClick={onMulai}
              className={classNames(TOMBOL, "flex-1")}
            >
              {lanjut ? "Lanjutkan" : "Mulai"} Speaking
            </Button>
          </>
        }
      >
        <Gegi mood={halangan ? "sedih" : "bicara"} size={96} />
        <div className="flex flex-col items-center gap-1.5 text-center">
          <h1 className="m-0 text-2xl leading-[30px] font-bold max-md:font-extrabold">
            {lanjut ? "Lanjutkan Speaking" : "Cek mikrofon dulu"}
          </h1>
          <p className="m-0 text-ink-2">
            {lanjut ?? "Waktu belum berjalan. Cari tempat yang tenang."}
          </p>
        </div>
        <ul aria-live="polite" className="m-0 w-full list-none p-0">
          <Baris
            ikon={<LuMic aria-hidden size={22} />}
            judul={`Coba rekam ${DETIK_COBA} detik`}
            teks={
              rec.recording
                ? "Sedang merekam. Ucapkan apa saja."
                : "Ucapkan apa saja, lalu dengarkan hasilnya."
            }
          >
            <Button
              size="sm"
              className={KECIL}
              disabled={!rec.supported}
              onClick={rec.recording ? rec.stop : () => void rec.start()}
            >
              {rec.recording && <LuSquare aria-hidden size={15} />}
              {rec.recording ? "Berhenti" : "Rekam"}
            </Button>
          </Baris>
          <Baris
            ikon={<LuVolume1 aria-hidden size={22} />}
            judul="Dengarkan rekamanmu"
            teks="Kalau terlalu pelan, dekatkan mikrofonnya."
          >
            <Button
              size="sm"
              className={KECIL}
              disabled={!rekaman || rec.recording}
              onClick={() => (putarJalan ? onHentikan() : onPutar(rekaman!))}
            >
              {putarJalan ? (
                <LuSquare aria-hidden size={15} />
              ) : (
                <LuPlay aria-hidden size={15} />
              )}
              {putarJalan ? "Berhenti" : "Putar"}
            </Button>
          </Baris>
          {halangan ? (
            <Baris
              bahaya
              ikon={<LuCircleAlert aria-hidden size={22} />}
              {...halangan}
            />
          ) : boleh ? (
            <Baris
              ikon={<LuCheck aria-hidden size={22} />}
              judul="Mikrofon sudah diizinkan"
              teks="Kalau ditolak, izinkan lagi di pengaturan browser."
            />
          ) : (
            <Baris
              ikon={
                <LuCircleAlert aria-hidden size={22} className="text-ink-3" />
              }
              judul="Mikrofon belum diizinkan"
              teks="Tekan Rekam, lalu izinkan saat browser bertanya."
            />
          )}
          {unduhan.status !== "siap" && <BarisUnduh unduhan={unduhan} />}
        </ul>
      </IsiTengah>
    </LayarUjian>
  );
};

export default CekMikrofon;
