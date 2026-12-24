import { beforeEach, expect, it, vi } from "vitest";

import axiosInstance from "@/lib/axios";

import {
  nilaiSpeaking,
  nilaiSpeakingIbt,
  nilaiWriting,
  nilaiWritingIbt,
} from "../simulasi.service";

vi.mock("@/lib/axios", () => ({ default: { post: vi.fn() } }));
const post = vi.mocked(axiosInstance.post);
beforeEach(() => void post.mockReset().mockResolvedValue({ data: "isi" }));

const kiriman = () => {
  const [url, isi] = post.mock.calls[0];
  return { url: url.replace(/^.*\/simulasi\//, ""), isi };
};

it("sends writing to the endpoint of its test", async () => {
  const ibt = { tugas: "email", soal: "a", jawaban: "" } as const;
  expect(await nilaiWritingIbt(ibt)).toBe("isi");
  expect(kiriman()).toEqual({ url: "ibt/writing", isi: ibt });
  post.mockClear();
  await nilaiWriting({ tugas: "task2", soal: "a", jawaban: "b" });
  expect(kiriman().url).toBe("ielts/writing");
});

it("sends only the recordings there are, named by question", async () => {
  const soal = [
    { jenis: "ulang", teks: "a", detik: 0 },
    { jenis: "wawancara", teks: "b", detik: 9 },
  ] as const;
  const isi = new Blob(["x"], { type: "audio/mp4" });
  await nilaiSpeakingIbt({ soal: [...soal], rekaman: [{ no: 2, isi }] });
  const { url, isi: form } = kiriman();
  expect(url).toBe("ibt/speaking");
  expect([...(form as FormData).keys()]).toEqual(["soal", "rekaman2"]);
  expect(JSON.parse((form as FormData).get("soal") as string)).toEqual(soal);
  expect(((form as FormData).get("rekaman2") as File).name).toBe(
    "rekaman2.m4a",
  );
  post.mockClear();
  await nilaiSpeaking({ soal: [], rekaman: [] });
  expect(kiriman().url).toBe("ielts/speaking");
});
