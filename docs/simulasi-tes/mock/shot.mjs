// Memotret tiap layar ke shots/ dan melaporkan isi yang terpotong.
// Pakai: node shot.mjs [regex nama layar]
import { chromium } from "@playwright/test";
import fs from "fs";

process.chdir(import.meta.dirname);
fs.mkdirSync("shots", { recursive: true });
const filter = new RegExp(process.argv[2] ?? "");
const files = fs
  .readdirSync("project")
  .filter((f) => f.endsWith(".html") && filter.test(f));
const browser = await chromium.launch();
const bad = [];

const findClipped = () =>
  [...document.querySelectorAll("x-dc > div *")]
    .filter((e) => !e.closest("svg"))
    .flatMap((e) => {
      const s = getComputedStyle(e);
      const label = `${e.tagName} ${(e.textContent ?? "").trim().slice(0, 40)}`;
      const out = [];
      if (s.overflow === "hidden" && e.scrollHeight > e.clientHeight + 2)
        out.push(`tinggi +${e.scrollHeight - e.clientHeight} ${label}`);
      if (
        e.clientWidth > 0 &&
        s.display !== "inline" &&
        e.scrollWidth > e.clientWidth + 2
      )
        out.push(`lebar +${e.scrollWidth - e.clientWidth} ${label}`);
      return out;
    })
    .slice(0, 6);

const run = async (list) => {
  const page = await browser.newPage();
  for (const f of list) {
    const desktop = /D\.dc|Main/.test(f);
    await page.setViewportSize(
      desktop ? { width: 1280, height: 800 } : { width: 390, height: 1200 },
    );
    await page.goto(`file://${process.cwd()}/project/${f}`, {
      waitUntil: "networkidle",
    });
    // Di kanvas gambar Gegi memakai alamat unggahan; di sini diambil dari aplikasi.
    await page.evaluate(
      async (dir) => {
        for (const img of document.querySelectorAll("img[data-gegi]")) {
          img.src = `${dir}/gegi-${img.dataset.gegi}.webp`;
          await img.decode();
        }
      },
      new URL("../../../public/brand", import.meta.url).href,
    );
    const clipped = await page.evaluate(findClipped);
    if (clipped.length) bad.push([f, ...clipped].join("\n   "));
    await page
      .locator("x-dc > div")
      .first()
      .screenshot({ path: `shots/${f.replace(".dc.html", ".png")}` });
  }
  await page.close();
};

const workers = 6;
await Promise.all(
  Array.from({ length: workers }, (_, i) =>
    run(files.filter((_f, j) => j % workers === i)),
  ),
);
await browser.close();
console.log(`${files.length} layar`);
console.log(bad.join("\n") || "tidak ada yang terpotong");
