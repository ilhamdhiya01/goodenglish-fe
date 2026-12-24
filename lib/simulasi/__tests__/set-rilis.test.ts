import { existsSync, readdirSync } from "node:fs";

import { describe, expect, it } from "vitest";

import {
  type IsiSet,
  SET_IBT,
  SET_IELTS,
  SET_ITP,
  SET_TOEIC,
} from "../daftar-set";
import { periksaAudioIbt } from "../jadwal-ibt";
import { buatJadwalIelts, periksaAudioIelts } from "../jadwal-ielts";
import { buatJadwal, periksaAudioItp } from "../jadwal-itp";
import { buatJadwalToeic, periksaAudioToeic } from "../jadwal-toeic";
import { periksaSetIbt, soalKembarIbt } from "../periksa-ibt";
import { periksaSetIelts, soalKembarIelts } from "../periksa-ielts";
import { periksaSetItp, soalKembarItp } from "../periksa-itp";
import { periksaSetToeic, soalKembarToeic } from "../periksa-toeic";
import { soalSpeaking } from "../soal-speaking";
import { CONTOH_SUARA_IBT } from "../tampilan-ibt";
import { soalBicaraIbt } from "../tulis-bicara-ibt";
import { alamatAudio } from "../unduh-audio";

// Set yang tampil di aplikasi (RENCANA.md bagian 6 nomor 1).
describe.each(SET_ITP.map((s) => [s.id, s] as const))("%s", (id, s) => {
  it("has the shape of the real test, and all its audio", async () => {
    const { set, lama } = await s.muat();
    expect(set.id).toBe(id);
    expect(periksaSetItp(set)).toEqual([]);
    expect(periksaAudioItp(set, lama)).toEqual([]);
    const dipakai = buatJadwal(set, lama)
      .langkah.flatMap((l) => l.audio ?? [])
      .sort();
    expect(
      dipakai.filter((f) => !existsSync("public" + alamatAudio(id, f))),
    ).toEqual([]);
    expect([...new Set(dipakai)]).toEqual(Object.keys(lama).sort());
    expect(readdirSync(`public/simulasi/${id}`).sort()).toEqual(
      Object.keys(lama).sort(),
    );
  });
});

describe.each(SET_TOEIC.map((s) => [s.id, s] as const))("%s", (id, s) => {
  it("has the shape of the real test, and all its audio and photos", async () => {
    const { set, lama } = await s.muat();
    expect(set.id).toBe(id);
    expect(periksaSetToeic(set)).toEqual([]);
    expect(periksaAudioToeic(set, lama)).toEqual([]);
    const audio = buatJadwalToeic(set, lama).langkah.flatMap(
      (l) => l.audio ?? [],
    );
    expect(Object.keys(lama).sort()).toEqual([...audio].sort());
    expect(readdirSync(`public/simulasi/${id}`).sort()).toEqual(
      [...audio, ...set.part1.map((q) => q.foto.berkas)].sort(),
    );
  });
});

describe.each(SET_IELTS.map((s) => [s.id, s] as const))("%s", (id, s) => {
  it("has the shape of the real test, and all its audio", async () => {
    const { set, lama } = await s.muat();
    expect(set.id).toBe(id);
    expect(periksaSetIelts(set)).toEqual([]);
    expect(periksaAudioIelts(set, lama)).toEqual([]);
    const audio = [
      ...buatJadwalIelts(set, lama).langkah.flatMap((l) => l.audio ?? []),
      ...soalSpeaking(set).map((s) => s.audio),
    ];
    expect(Object.keys(lama).sort()).toEqual([...audio].sort());
    expect(readdirSync(`public/simulasi/${id}`).sort()).toEqual(
      [...audio].sort(),
    );
  });
});

describe.each(SET_IBT.map((s) => [s.id, s] as const))("%s", (id, s) => {
  it("has the shape of the real test, and all its audio", async () => {
    const { set, lama } = await s.muat();
    expect(set.id).toBe(id);
    expect(periksaSetIbt(set)).toEqual([]);
    expect(periksaAudioIbt(set, lama)).toEqual([]);
    const { modul1, mudah, sulit } = set.listening;
    const audio = [
      ...[...modul1, ...mudah, ...sulit].map((k) => k.audio),
      ...soalBicaraIbt(set).map((s) => s.audio),
      CONTOH_SUARA_IBT,
    ].sort();
    expect(Object.keys(lama).sort()).toEqual(audio);
    expect(readdirSync(`public/simulasi/${id}`).sort()).toEqual(audio);
  });
});

it("has no question twice across the sets", async () => {
  const semua: IsiSet[] = await Promise.all(SET_ITP.map((s) => s.muat()));
  expect(soalKembarItp(semua.map((x) => x.set))).toEqual([]);
  const toeic = await Promise.all(SET_TOEIC.map((s) => s.muat()));
  expect(soalKembarToeic(toeic.map((x) => x.set))).toEqual([]);
  const ielts = await Promise.all(SET_IELTS.map((s) => s.muat()));
  expect(soalKembarIelts(ielts.map((x) => x.set))).toEqual([]);
  const ibt = await Promise.all(SET_IBT.map((s) => s.muat()));
  expect(soalKembarIbt(ibt.map((x) => x.set))).toEqual([]);
});
