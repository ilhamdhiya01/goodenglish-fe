import { beforeEach, expect, it, vi } from "vitest";

import { idbTiruan } from "./idb-tiruan";

let idb: ReturnType<typeof idbTiruan>;
/** Modulnya dimuat ulang seperti setelah reload: memorinya kosong. */
const reload = async () => {
  vi.resetModules();
  return import("../rekaman");
};
const isi = (b?: Blob) =>
  new Promise((ok) => {
    const r = new FileReader();
    r.onload = () => ok(r.result);
    r.readAsText(b!);
  });
const b = (x: string) => {
  const blob = new Blob([x], { type: "audio/mp4" });
  // jsdom belum punya arrayBuffer().
  blob.arrayBuffer ??= async () => new TextEncoder().encode(x).buffer;
  return blob;
};

beforeEach(() => {
  idb = idbTiruan();
  vi.stubGlobal("indexedDB", idb.indexedDB);
});

it("keeps recordings through a reload, per account and exam", async () => {
  let r = await reload();
  expect(await r.simpanRekaman("ani", "x:1", 1, b("satu"))).toBe(true);
  await r.simpanRekaman("ani", "x:1", 10, b("sepuluh"));
  await r.simpanRekaman("ani", "x:12", 1, b("lain"));
  await r.simpanRekaman("budi", "x:1", 2, b("budi"));
  r = await reload();
  const m = await r.bacaRekaman("ani", "x:1");
  expect([...m.keys()].sort((x, y) => x - y)).toEqual([1, 10]);
  expect(m.get(1)!.type).toBe("audio/mp4");
  expect(await isi(m.get(10))).toBe("sepuluh");
});

it("deletes a scored exam only", async () => {
  const r = await reload();
  await r.simpanRekaman("ani", "x:1", 1, b("a"));
  await r.simpanRekaman("ani", "x:2", 1, b("b"));
  await r.hapusRekaman("ani", "x:1");
  expect((await r.bacaRekaman("ani", "x:1")).size).toBe(0);
  expect((await r.bacaRekaman("ani", "x:2")).size).toBe(1);
});

it("cleans what this account no longer needs", async () => {
  const r = await reload();
  await r.simpanRekaman("ani", "lama", 1, b("a"));
  await r.simpanRekaman("ani", "kini", 1, b("b"));
  await r.simpanRekaman("budi", "lama", 1, b("c"));
  await r.bersihkanRekaman("ani", ["kini"]);
  expect([...idb.isi.keys()]).toEqual(["ani|kini|1", "budi|lama|1"]);
});

it("says so when the device refuses, and keeps it until the page closes", async () => {
  let r = await reload();
  idb.keadaan.gagal = true;
  expect(await r.simpanRekaman("ani", "x", 1, b("a"))).toBe(false);
  expect(await isi((await r.bacaRekaman("ani", "x")).get(1))).toBe("a");
  await r.hapusRekaman("ani", "x");
  expect((await r.bacaRekaman("ani", "x")).size).toBe(0);
  await r.simpanRekaman("ani", "x", 1, b("a"));
  r = await reload();
  expect((await r.bacaRekaman("ani", "x")).size).toBe(0);
});
