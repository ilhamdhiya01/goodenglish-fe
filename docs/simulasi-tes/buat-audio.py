"""Membuat audio Listening satu set TOEFL ITP dari naskahnya.

    python3 docs/simulasi-tes/buat-audio.py itp-1            buat yang berubah
    python3 docs/simulasi-tes/buat-audio.py itp-1 --cek      transkrip ulang dan bandingkan

Dijalankan dari root goodenglish-fe. Perlu Node 22+ dan container lokal
`goodenglish-be-tts-1` (port 8200, sekaligus dipakai untuk ffmpeg); untuk --cek
juga `goodenglish-be-stt-1` (port 8100). Hasilnya `public/simulasi/<set>/*.mp3`
dan `lib/simulasi/set/<set>/lama.ts`. Potongan suara disimpan di
`docs/simulasi-tes/cek/suara/` supaya kalimat yang sama tidak dibuat dua kali.
"""

import concurrent.futures as cf
import difflib
import hashlib
import json
import re
import subprocess
import sys
import urllib.request
import uuid
from pathlib import Path

TTS, STT = "http://127.0.0.1:8200/speak", "http://127.0.0.1:8100/api/transcribe"
WADAH = "goodenglish-be-tts-1"
# Semua Amerika, seperti tes aslinya. Suaranya bergantian antar rekaman; yang
# membacakan pertanyaan selalu suara yang tidak pernah jadi pembicara.
SUARA = {"Man": ["am_michael", "am_fenrir"], "Woman": ["af_heart", "af_bella"]}
NARATOR = "am_puck"
# Bawaannya 185-235 kata per menit, terlalu cepat untuk tes ini; sasarannya
# 150-165. Tiap suara: (laju di TTS, atempo di ffmpeg). TTS paling lambat 0.8.
LAJU = {
    "am_michael": (0.85, 1.0),
    "am_fenrir": (0.8, 0.93),
    "af_heart": (0.8, 0.95),
    "af_bella": (0.8, 0.97),
    "am_puck": (0.8, 0.9),
}
JEDA_GILIR, JEDA_KALIMAT = 0.45, 0.3
VOLUME = -20.0  # dB rata-rata

nama = sys.argv[1]
AKAR = Path.cwd()
KELUAR = AKAR / "public/simulasi" / nama
SIMPAN = AKAR / "docs/simulasi-tes/cek/suara"
KERJA = f"/tmp/audio-{nama}"


def jalan(*arg, **kw):
    return subprocess.run(arg, check=True, capture_output=True, text=True, **kw)


def naskah():
    """Nama file -> [(suara, teks)]."""
    kode = f"""
      const L = Object.values(await import("{AKAR}/lib/simulasi/set/{nama}/listening.ts"))[0];
      const {{ readFileSync }} = await import("node:fs");
      const isi = readFileSync("{AKAR}/lib/simulasi/tampilan-itp.ts", "utf8");
      const petunjuk = Object.fromEntries([...isi.split("TEKS_PETUNJUK")[1].matchAll(/^  ([ABC]): "(.+)",$/gm)].map((m) => [m[1], m[2]]));
      console.log(JSON.stringify({{ L, petunjuk }}));"""
    d = json.loads(
        jalan("node", "--experimental-strip-types", "--no-warnings", "--input-type=module", "-e", kode).stdout
    )
    assert sorted(d["petunjuk"]) == ["A", "B", "C"], "teks petunjuk tidak terbaca"
    hasil = {}
    for part, teks in d["petunjuk"].items():
        hasil[f"petunjuk-{part.lower()}.mp3"] = [(NARATOR, f"Part {part}."), (NARATOR, teks)]
    for i, r in enumerate(d["L"]):
        hasil[r["audio"]] = [
            (NARATOR if b["oleh"] == "Narrator" else SUARA[b["oleh"]][i % 2], b["teks"]) for b in r["naskah"]
        ]
        for q in r["soal"]:
            hasil[q["audio"]] = [(NARATOR, q["tanya"])]
    return hasil


def potong(teks, batas=450):
    """TTS menerima paling banyak 500 karakter; dipotong di akhir kalimat."""
    bagian = [""]
    for k in re.split(r"(?<=[.?!])\s+", teks):
        if bagian[-1] and len(bagian[-1]) + len(k) + 1 > batas:
            bagian.append("")
        bagian[-1] = f"{bagian[-1]} {k}".strip()
    assert all(len(b) <= 500 for b in bagian), teks[:60]
    return bagian


def ucap(suara, teks):
    kunci = hashlib.sha1(f"{suara}|{LAJU[suara][0]}|{teks}".encode()).hexdigest()[:20]
    berkas = SIMPAN / f"{kunci}.mp3"
    if not berkas.exists():
        r = urllib.request.Request(
            TTS,
            json.dumps({"text": teks, "voice": suara, "speed": LAJU[suara][0]}).encode(),
            {"content-type": "application/json"},
        )
        berkas.write_bytes(urllib.request.urlopen(r, timeout=180).read())
    return berkas


def rakit(berkas, baris):
    """Memangkas hening di ujung, menyamakan volume, lalu menyambung."""
    klip = [(ucap(s, p), j == 0, LAJU[s][1]) for s, t in baris for j, p in enumerate(potong(t))]
    tanda = hashlib.sha1(
        json.dumps([[k.name, *sisa] for k, *sisa in klip] + [JEDA_GILIR, JEDA_KALIMAT, VOLUME]).encode()
    ).hexdigest()
    catatan = SIMPAN / f"{nama}-{berkas}.txt"
    if (KELUAR / berkas).exists() and catatan.exists() and catatan.read_text() == tanda:
        return False
    hening = "silenceremove=start_periods=1:start_threshold=-45dB"
    pangkas = f"{hening},areverse,{hening},areverse"
    masuk, saring = [], []
    for i, (k, gilir, tempo) in enumerate(klip):
        jalan("docker", "cp", "-q", str(k), f"{WADAH}:{KERJA}/{k.name}")
        ukur = jalan(
            "docker", "exec", WADAH, "ffmpeg", "-hide_banner", "-i", f"{KERJA}/{k.name}",
            "-af", f"{pangkas},volumedetect", "-f", "null", "-",
        ).stderr
        naik = VOLUME - float(re.search(r"mean_volume: (-?[\d.]+)", ukur)[1])
        jeda = 0 if i == 0 else JEDA_GILIR if gilir else JEDA_KALIMAT
        masuk += ["-i", f"{KERJA}/{k.name}"]
        saring.append(
            f"[{i}]{pangkas},atempo={tempo},volume={naik:.1f}dB,alimiter=limit=0.89:level=false,adelay={int(jeda * 1000)}[s{i}]"
        )
    n = len(klip)
    sambung = "".join(f"[s{i}]" for i in range(n)) + f"concat=n={n}:v=0:a=1,apad=pad_dur=0.2[o]"
    jalan(
        "docker", "exec", WADAH, "ffmpeg", "-y", "-loglevel", "error", *masuk,
        "-filter_complex", ";".join([*saring, sambung]), "-map", "[o]",
        "-ar", "24000", "-ac", "1", "-b:a", "48k", f"{KERJA}/{berkas}",
    )
    jalan("docker", "cp", "-q", f"{WADAH}:{KERJA}/{berkas}", str(KELUAR / berkas))
    catatan.write_text(tanda)
    return True


def lama(berkas):
    jalan("docker", "cp", "-q", str(KELUAR / berkas), f"{WADAH}:{KERJA}/ukur-{berkas}")
    return round(
        float(
            jalan(
                "docker", "exec", WADAH, "ffprobe", "-v", "error", "-show_entries",
                "format=duration", "-of", "csv=p=0", f"{KERJA}/ukur-{berkas}",
            ).stdout
        ),
        3,
    )


def transkrip(jalur):
    batas = uuid.uuid4().hex
    isi = (
        f'--{batas}\r\nContent-Disposition: form-data; name="audio"; filename="a.mp3"\r\n'
        "Content-Type: audio/mpeg\r\n\r\n"
    ).encode() + jalur.read_bytes() + f"\r\n--{batas}--\r\n".encode()
    r = urllib.request.Request(STT, isi, {"content-type": f"multipart/form-data; boundary={batas}"})
    return json.loads(urllib.request.urlopen(r, timeout=300).read())["text"]


def kata(teks):
    return re.findall(r"[a-z0-9']+", teks.lower().replace("’", "'").replace("-", " "))


def cek(berkas, baris):
    # STT menerima paling lama 60 detik; rekaman panjang dicek per potongan.
    panjang = sum(len(t) for _, t in baris) > 500
    jalur = [ucap(s, p) for s, t in baris for p in potong(t)] if panjang else [KELUAR / berkas]
    a, b = kata(" ".join(t for _, t in baris)), kata(" ".join(map(transkrip, jalur)))
    m = difflib.SequenceMatcher(None, a, b, autojunk=False)
    beda = [f"{' '.join(a[i:j])!r} -> {' '.join(b[k:l])!r}" for o, i, j, k, l in m.get_opcodes() if o != "equal"]
    return m.ratio(), beda


def main():
    semua = naskah()
    if "--cek" in sys.argv:
        with cf.ThreadPoolExecutor(2) as ex:
            for f, (nilai, beda) in zip(semua, ex.map(lambda x: cek(*x), semua.items())):
                if beda:
                    print(f"{f} {nilai:.0%} " + " | ".join(beda))
        return
    KELUAR.mkdir(parents=True, exist_ok=True)
    SIMPAN.mkdir(parents=True, exist_ok=True)
    jalan("docker", "exec", WADAH, "mkdir", "-p", KERJA)
    try:
        with cf.ThreadPoolExecutor(3) as ex:
            baru = sum(ex.map(lambda x: rakit(*x), semua.items()))
            detik = dict(zip(semua, ex.map(lama, semua)))
    finally:
        jalan("docker", "exec", WADAH, "rm", "-rf", KERJA)
    for sisa in KELUAR.glob("*.mp3"):
        if sisa.name not in semua:
            print("tidak dipakai naskah, hapus sendiri kalau benar:", sisa)
    baris = "\n".join(f'  "{f}": {d:g},' for f, d in sorted(detik.items()))
    (AKAR / f"lib/simulasi/set/{nama}/lama.ts").write_text(
        'import type { LamaAudio } from "@/lib/simulasi/simulasi.types";\n\n'
        "// Dibuat oleh docs/simulasi-tes/buat-audio.py; jangan diubah dengan tangan.\n"
        f"export const LAMA: LamaAudio = {{\n{baris}\n}};\n"
    )
    besar = sum((KELUAR / f).stat().st_size for f in semua) / 1e6
    total = sum(detik.values())
    print(f"{len(semua)} file, {baru} dibuat, {total:.0f} detik, {besar:.1f} MB, jeda {(2100 - total) / 50:.1f} detik")


main()
