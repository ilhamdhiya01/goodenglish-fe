// Penjaga untuk agent di .claude/agents/ (hook PreToolUse).
//   node jaga.mjs path <regex...>  file_path harus cocok salah satu regex;
//                                  awalan "!" berarti dilarang
//   node jaga.mjs git              Bash hanya boleh membaca Git
// Lokasi dihitung dari akar repo FE, misalnya "../goodenglish-be/src/x.ts".
// Kode keluar 2 = ditolak. Ini mencegah kekeliruan, bukan pengaman mutlak.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const GIT_BACA = ["status", "diff", "log", "show", "blame", "ls-files", "grep"];
const OPSI_BERNILAI = ["-C", "-c", "--git-dir", "--work-tree"];

const tolak = (alasan) => {
  console.error(`Ditolak: ${alasan}`);
  process.exit(2);
};

const cekPath = (file, aturan) => {
  if (!file) tolak("lokasi file tidak terbaca");
  const akar = fs.realpathSync(
    path.join(path.dirname(fileURLToPath(import.meta.url)), "../.."),
  );
  // File baru belum ada: tautan dicek dari folder terdekat yang sudah ada.
  let ada = path.resolve(akar, file);
  const sisa = [];
  while (!fs.existsSync(ada)) {
    sisa.unshift(path.basename(ada));
    ada = path.dirname(ada);
  }
  const lokasi = path.relative(akar, path.join(fs.realpathSync(ada), ...sisa));
  const cocok = (r) => new RegExp(r).test(lokasi);
  const larangan = aturan.filter((r) => r.startsWith("!"));
  const izin = aturan.filter((r) => !r.startsWith("!"));
  if (larangan.some((r) => cocok(r.slice(1))) || !izin.some(cocok))
    tolak(`${lokasi} di luar lingkup agent ini`);
};

const cekGit = (perintah) => {
  if (typeof perintah !== "string") tolak("perintah tidak terbaca");
  const kata = perintah.split(/[\s;&|()`"'$<>]+/).filter(Boolean);
  kata.forEach((k, i) => {
    const nama = path.basename(k);
    if (nama === "gh") tolak("gh hanya untuk koordinator");
    if (nama !== "git") return;
    let j = i + 1;
    while (kata[j]?.startsWith("-"))
      j += OPSI_BERNILAI.includes(kata[j]) ? 2 : 1;
    if (kata[j] && !GIT_BACA.includes(kata[j]))
      tolak(`git ${kata[j]} hanya untuk koordinator`);
  });
};

try {
  const { tool_input: masukan } = JSON.parse(fs.readFileSync(0, "utf8"));
  const [mode, ...aturan] = process.argv.slice(2);
  if (mode === "path") cekPath(masukan.file_path, aturan);
  else if (mode === "git") cekGit(masukan.command);
  else tolak(`mode "${mode}" tidak dikenal`);
} catch (e) {
  tolak(e.message);
}
