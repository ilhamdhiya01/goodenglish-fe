import { existsSync, readdirSync } from "node:fs";

import { describe, expect, it } from "vitest";

import { type IsiSet, SET_ITP } from "../daftar-set";
import { buatJadwal, periksaAudioItp } from "../jadwal-itp";
import { periksaSetItp, soalKembarItp } from "../periksa-itp";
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

it("has no question twice across the sets", async () => {
  const semua: IsiSet[] = await Promise.all(SET_ITP.map((s) => s.muat()));
  expect(soalKembarItp(semua.map((x) => x.set))).toEqual([]);
});
