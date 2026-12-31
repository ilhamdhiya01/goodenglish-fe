"use client";

import Image from "next/image";
import React, { useId, useState } from "react";

import { KABAR_BUKA, KabarIsi } from "@/components/features/plan/KabarBalon";
import Button from "@/components/ui/button";
import FieldLabel from "@/components/ui/field-label";
import Input from "@/components/ui/input";
import { FIELD_CLASS } from "@/components/ui/input/Input";
import Select from "@/components/ui/select";
import TextButton from "@/components/ui/text-button";
import { formatDateTime } from "@/lib/helpers/date.helper";
import { useKabarAdmin } from "@/lib/hooks/admin/useKabarAdmin";
import type { KabarTarget, KabarTerkirim } from "@/lib/types/kabar.types";
import { confirmDialog } from "@/stores/useConfirmStore";

const JUDUL_MAKS = 50;
const ISI_MAKS = 150;
const KOSONG = { title: "", body: "" };

const H2 = "m-0 text-[17px] leading-6 font-bold text-ink";

/** "18/50" at the end of a field's label. */
const Jumlah = ({ id, n, dari }: { id: string; n: number; dari: number }) => (
  <span
    id={id}
    className="absolute top-0 right-0 text-[13px] font-semibold text-ink-3 tabular-nums"
  >
    {n}/{dari}
  </span>
);

// What the phone shows; its own font and colours, not the app's.
const NotifContoh = ({ title, body }: { title: string; body: string }) => (
  <div className="flex gap-3 rounded-[20px] bg-[#f4f3f1] p-3 font-[system-ui] text-[15px] leading-5 text-[#1b1b1b]">
    <Image
      src="/brand/icon-192.png"
      alt=""
      width={38}
      height={38}
      className="size-[38px] shrink-0 rounded-[9px]"
    />
    <p className="m-0 min-w-0 flex-1 wrap-anywhere">
      <span className="flex justify-between gap-2 font-semibold">
        {title}
        <span className="shrink-0 text-[13px] font-normal text-[#5f5f5f]">
          sekarang
        </span>
      </span>
      {body}
    </p>
  </div>
);

const Riwayat = ({
  k,
  sibuk,
  onHapus,
}: {
  k: KabarTerkirim;
  sibuk: boolean;
  onHapus: () => void;
}) => (
  <li className="flex flex-col items-start gap-0.5 border-t border-line py-3.5 wrap-anywhere">
    <span className="text-[15px] font-bold text-ink">{k.title}</span>
    <span className="text-[14px] leading-5 text-ink">{k.body}</span>
    <span className="mt-1 text-[13px] leading-[19px] text-ink-2">
      {formatDateTime(k.createdAt)} · {k.toLabel ?? "Semua pelajar"} · membuka{" "}
      {KABAR_BUKA[k.target]}
    </span>
    <span className="text-[13px] leading-[19px] text-ink-2">
      Notif: {k.pushSent} terkirim
      {k.pushFailed > 0 && `, ${k.pushFailed} gagal`}.{" "}
      {k.removed
        ? "Balon sudah dihapus."
        : `Balon: dilihat ${k.seen} dari ${k.recipients} orang.`}
    </span>
    {!k.removed && (
      <TextButton className="hit-44 mt-1.5" disabled={sibuk} onClick={onHapus}>
        Hapus balon
      </TextButton>
    )}
  </li>
);

// Admin › Kelola › Kirim pesan: one message, as a phone notification for
// devices that allow it and as Gegi's bubble on Rencana for everyone it is
// for. Nothing is sent before the confirm dialog.
const PesanManager = () => {
  const { data, isLoading, isError, kirim, mengirim, hapus, menghapus } =
    useKabarAdmin();
  const [teks, setTeks] = useState(KOSONG);
  const [ke, setKe] = useState("");
  const [target, setTarget] = useState<KabarTarget>("plan");
  const hitungId = useId();

  if (isLoading)
    return (
      <span className="text-[13px] font-semibold text-ink-2">Memuat…</span>
    );
  if (isError || !data)
    return (
      <span className="text-sm font-semibold text-bad" role="alert">
        Gagal memuat halaman ini.
      </span>
    );

  const satu = data.people.find((p) => p.id === ke);
  const tujuan = satu ? [satu] : data.people.filter((p) => !p.admin);
  const perangkat = tujuan.reduce((n, p) => n + p.devices, 0);
  const title = teks.title.trim();
  const body = teks.body.trim();
  const contoh = {
    title: title || "Judul pesan",
    body: body || "Isi pesan tampil di sini.",
    target,
  };
  const now = new Date();
  const malam = perangkat > 0 && (now.getHours() >= 21 || now.getHours() < 7);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const ok = await confirmDialog({
      title: `Kirim ke ${satu?.label ?? "semua pelajar"}?`,
      message: perangkat
        ? `Notif HP ke ${perangkat} perangkat dan balon Gegi ke ${tujuan.length} orang. Notif yang sudah terkirim tidak bisa ditarik.`
        : "Hanya balon Gegi, karena belum ada perangkat yang mengizinkan notif.",
      confirmLabel: "Kirim",
    });
    if (!ok) return;
    try {
      await kirim({ title, body, target, to: satu?.id ?? null });
      // Empty again, so the same message isn't sent twice by accident.
      setTeks(KOSONG);
    } catch {
      // Error toast is shown by useKabarAdmin.
    }
  };

  const hapusBalon = async (k: KabarTerkirim) => {
    const ok = await confirmDialog({
      title: "Hapus balon ini?",
      message:
        "Balonnya hilang dari aplikasi semua penerima. Notif yang sudah terkirim tetap ada di HP mereka.",
      confirmLabel: "Hapus balon",
      tone: "danger",
    });
    if (ok) hapus(k.id);
  };

  return (
    <div className="flex flex-col gap-8">
      <div className="grid gap-7 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-9">
        <form
          onSubmit={(e) => void submit(e)}
          className="flex flex-col gap-4 md:items-start"
        >
          <div className="relative w-full">
            <FieldLabel label="Judul">
              <Input
                value={teks.title}
                maxLength={JUDUL_MAKS}
                autoComplete="off"
                aria-describedby={`${hitungId}j`}
                onChange={(e) => setTeks({ ...teks, title: e.target.value })}
              />
            </FieldLabel>
            <Jumlah
              id={`${hitungId}j`}
              n={teks.title.length}
              dari={JUDUL_MAKS}
            />
          </div>
          <div className="relative w-full">
            <FieldLabel label="Isi pesan">
              <textarea
                value={teks.body}
                maxLength={ISI_MAKS}
                rows={5}
                aria-describedby={`${hitungId}i`}
                onChange={(e) => setTeks({ ...teks, body: e.target.value })}
                className={`${FIELD_CLASS} resize-y leading-6`}
              />
            </FieldLabel>
            <Jumlah id={`${hitungId}i`} n={teks.body.length} dari={ISI_MAKS} />
          </div>
          <FieldLabel label="Kirim ke" className="w-full">
            <Select
              value={satu?.id ?? ""}
              onChange={(e) => setKe(e.target.value)}
            >
              <option value="">Semua pelajar</option>
              {data.people.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label}
                  {p.admin && " (admin)"}
                </option>
              ))}
            </Select>
          </FieldLabel>
          <FieldLabel label="Kalau diketuk, buka" className="w-full">
            <Select
              value={target}
              onChange={(e) => setTarget(e.target.value as KabarTarget)}
            >
              {Object.entries(KABAR_BUKA).map(([id, nama]) => (
                <option key={id} value={id}>
                  {nama}
                </option>
              ))}
            </Select>
          </FieldLabel>
          <p
            aria-live="polite"
            className="m-0 w-full rounded-lg bg-sunken px-3.5 py-3 text-[14px] leading-5 text-ink-2"
          >
            {satu && !perangkat ? (
              <>
                <b className="text-ink">
                  {satu.label} belum mengizinkan notif.
                </b>{" "}
                Pesannya hanya tampil sebagai balon Gegi di Rencana.
              </>
            ) : (
              <>
                Notif HP ke <b className="text-ink">{perangkat} perangkat</b>{" "}
                yang mengizinkan, dan balon Gegi ke{" "}
                <b className="text-ink">{tujuan.length} orang</b> saat mereka
                membuka Rencana.
              </>
            )}
          </p>
          {malam && (
            <p className="m-0 w-full rounded-lg bg-warn-bg px-3.5 py-3 text-[14px] leading-5 font-semibold text-warn">
              Sekarang sudah malam. HP mereka bisa berbunyi, lebih baik kirim
              antara jam 07.00 dan 21.00.
            </p>
          )}
          <Button
            type="submit"
            variant="green"
            disabled={!title || !body || !tujuan.length || mengirim}
          >
            {mengirim ? "Mengirim…" : "Kirim pesan"}
          </Button>
        </form>

        <section aria-label="Contoh tampilan" className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <h2 className="m-0 text-[13px] font-semibold text-ink-2">
              Notif di HP, untuk yang mengizinkan
            </h2>
            <div className="rounded-2xl bg-[#33485c] px-3 py-4">
              <NotifContoh title={contoh.title} body={contoh.body} />
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <h2 className="m-0 text-[13px] font-semibold text-ink-2">
              Balon Gegi di Rencana, untuk semua yang dituju
            </h2>
            {/* A picture of the real bubble: nothing in it can be pressed. */}
            <div inert className="rounded-2xl bg-sunken px-3 pt-4 pb-6">
              <KabarIsi
                kabar={contoh}
                onBuka={target === "plan" ? undefined : () => {}}
              />
            </div>
          </div>
        </section>
      </div>

      <section className="flex flex-col gap-2.5">
        <h2 className={H2}>Sudah dikirim</h2>
        {data.sent.length ? (
          <ul aria-label="Sudah dikirim" className="m-0 list-none p-0">
            {data.sent.map((k) => (
              <Riwayat
                key={k.id}
                k={k}
                sibuk={menghapus}
                onHapus={() => void hapusBalon(k)}
              />
            ))}
          </ul>
        ) : (
          <p className="m-0 text-sm text-ink-2">Belum ada pesan.</p>
        )}
      </section>
    </div>
  );
};

export default PesanManager;
