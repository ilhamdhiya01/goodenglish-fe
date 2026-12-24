"""Membuat audio satu set TOEFL ITP, TOEIC, IELTS, atau TOEFL iBT dari naskahnya.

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
# ITP semua Amerika, seperti tes aslinya. Suaranya bergantian antar rekaman; yang
# membacakan pertanyaan selalu suara yang tidak pernah jadi pembicara.
SUARA = {"Man": ["am_michael", "am_fenrir"], "Woman": ["af_heart", "af_bella"]}
NARATOR = "am_puck"
# TOEIC memakai aksen Amerika dan Inggris. Tiap rekaman memakai satu baris:
# (pria, wanita, pria kedua, wanita kedua).
SUARA_TOEIC = [
    ("am_michael", "bf_emma", "bm_george", "af_bella"),
    ("bm_george", "af_heart", "am_fenrir", "bf_emma"),
    ("am_fenrir", "af_bella", "bm_george", "af_heart"),
    ("bm_george", "bf_emma", "am_michael", "af_heart"),
]
# IELTS terutama Inggris; TTS hanya punya dua suara Inggris, jadi pembicara
# ketiga dan Part 4 memakai suara Amerika. Urut Part 1-4, susunannya sama.
SUARA_IELTS = [
    ("bm_george", "bf_emma", "am_fenrir", "af_heart"),
    ("bm_george", "bf_emma", "am_fenrir", "af_heart"),
    ("bm_george", "bf_emma", "am_michael", "af_heart"),
    ("am_michael", "af_bella", "bm_george", "bf_emma"),
]
PENGUJI = "bf_emma"  # Speaking IELTS
# Speaking iBT: (Listen and Repeat, Interview). iBT semua Amerika, seperti ITP.
PENGUJI_IBT = ("af_heart", "am_michael")
# Bawaannya 185-235 kata per menit, terlalu cepat untuk tes ini; sasarannya
# 150-165. Tiap suara: (laju di TTS, atempo di ffmpeg). TTS paling lambat 0.8.
LAJU = {
    "am_michael": (0.85, 1.0),
    "am_fenrir": (0.8, 0.93),
    "af_heart": (0.8, 0.95),
    "af_bella": (0.8, 0.97),
    "am_puck": (0.8, 0.9),
    "bf_emma": (0.8, 0.95),
    "bm_george": (0.8, 1.0),
}
JEDA_GILIR, JEDA_KALIMAT = 0.45, 0.3
JEDA_PILIHAN = 0.9  # sebelum tiap pilihan yang dibacakan (TOEIC Part 1-2)
VOLUME = -20.0  # dB rata-rata

nama = sys.argv[1]
if nama.startswith("toeic") or nama in ("ibt-2", "ibt-3"):
    # Dengan laju ITP, Listening TOEIC melewati 47 menit, dan modul 1 kedua set
    # iBT ini melewati 20 menit. Hasilnya selaju ibt-1, sekitar 160 kata/menit.
    LAJU = {k: (tts, round(tempo * 1.06, 3)) for k, (tts, tempo) in LAJU.items()}
AKAR = Path.cwd()
KELUAR = AKAR / "public/simulasi" / nama
SIMPAN = AKAR / "docs/simulasi-tes/cek/suara"
KERJA = f"/tmp/audio-{nama}"


def jalan(*arg, **kw):
    return subprocess.run(arg, check=True, capture_output=True, text=True, **kw)


def naskah_itp():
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


def naskah_toeic():
    kode = f"""
      const L = {{}};
      for (const p of [1, 2, 3, 4]) L[p] = (await import("{AKAR}/lib/simulasi/set/{nama}/part" + p + ".ts"))["PART" + p];
      const {{ readFileSync }} = await import("node:fs");
      const isi = readFileSync("{AKAR}/lib/simulasi/tampilan-toeic.ts", "utf8");
      const petunjuk = Object.fromEntries([...isi.matchAll(/^  ([1-4]): "(Part .+)",$/gm)].map((m) => [m[1], m[2]]));
      console.log(JSON.stringify({{ L, petunjuk }}));"""
    d = json.loads(
        jalan("node", "--experimental-strip-types", "--no-warnings", "--input-type=module", "-e", kode).stdout
    )
    assert sorted(d["petunjuk"]) == ["1", "2", "3", "4"], "teks petunjuk tidak terbaca"
    hasil = {f"petunjuk-{p}.mp3": [(NARATOR, t)] for p, t in d["petunjuk"].items()}

    def pilihan(suara, q):
        return [(suara, f"{h}. {t}", JEDA_PILIHAN) for h, t in zip("ABCD", q["pilihan"])]

    for i, q in enumerate(d["L"]["1"]):
        suara = SUARA_TOEIC[i // 2 % 4][i % 2]
        hasil[q["audio"]] = [(NARATOR, f"Number {q['no']}. Look at the photo."), *pilihan(suara, q)]
    for i, q in enumerate(d["L"]["2"]):
        # Yang bertanya dan yang menjawab selalu beda suara.
        dua = SUARA_TOEIC[i // 2 % 4][:2]
        tanya, jawab = dua if i % 2 else dua[::-1]
        hasil[q["audio"]] = [(NARATOR, f"Number {q['no']}."), (tanya, q["tanya"]), *pilihan(jawab, q)]
    for i, r in enumerate(d["L"]["3"] + d["L"]["4"]):
        siapa = dict(zip(("Man", "Woman", "Man 2", "Woman 2"), SUARA_TOEIC[i % 4]))
        no = [q["no"] for q in r["soal"]]
        hasil[r["audio"]] = [
            (NARATOR, f"Questions {no[0]} through {no[-1]} refer to the following {r['rujukan']}."),
            *((siapa[b["oleh"]], b["teks"]) for b in r["naskah"]),
        ]
        for q in r["soal"]:
            hasil[q["audio"]] = [(NARATOR, f"Number {q['no']}. {q['tanya']}")]
    return hasil


def naskah_ielts():
    kode = f"""
      const L = [];
      for (const p of [1, 2, 3, 4]) L.push((await import("{AKAR}/lib/simulasi/set/{nama}/l" + p + ".ts"))["L" + p]);
      const {{ S }} = await import("{AKAR}/lib/simulasi/set/{nama}/s.ts");
      console.log(JSON.stringify({{ L, S }}));"""
    d = json.loads(
        jalan("node", "--experimental-strip-types", "--no-warnings", "--input-type=module", "-e", kode).stdout
    )
    hasil = {}
    for suara, part in zip(SUARA_IELTS, d["L"]):
        siapa = dict(zip(("Man", "Woman", "Man 2", "Woman 2"), suara))
        for r in part["rekaman"]:
            hasil[r["pengantar"]["audio"]] = [(NARATOR, r["pengantar"]["teks"])]
            hasil[r["audio"]] = [(siapa[b["oleh"]], b["teks"]) for b in r["naskah"]]
    S = d["S"]
    for q in [*(q for t in S["part1"] for q in t["soal"]), S["part2"]["pengantar"], *S["part3"]]:
        hasil[q["audio"]] = [(PENGUJI, q["teks"])]
    return hasil


def naskah_ibt():
    kode = f"""
      const L = [];
      for (const u of ["d1", "dm", "ds"]) L.push(...(await import("{AKAR}/lib/simulasi/set/{nama}/" + u + ".ts"))[u.toUpperCase()]);
      const {{ existsSync }} = await import("node:fs");
      const s = "{AKAR}/lib/simulasi/set/{nama}/s.ts";
      console.log(JSON.stringify({{ L, S: existsSync(s) ? (await import(s)).S : null }}));"""
    d = json.loads(
        jalan("node", "--experimental-strip-types", "--no-warnings", "--input-type=module", "-e", kode).stdout
    )
    # iBT tidak punya petunjuk yang dibacakan, jadi cek suaranya punya audio sendiri.
    hasil = {"contoh.mp3": [(NARATOR, "This is a sound check. If you can hear this clearly, you are ready to begin.")]}
    for i, k in enumerate(d["L"]):
        siapa = {n: s[i % 2] for n, s in SUARA.items()}
        siapa |= {f"{n} 2": s[(i + 1) % 2] for n, s in SUARA.items()}
        hasil[k["audio"]] = [(siapa[b["oleh"]], b["teks"]) for b in k["naskah"]]
    if d["S"]:
        for suara, tugas in zip(PENGUJI_IBT, ("ulang", "wawancara")):
            for q in d["S"][tugas]["soal"]:
                hasil[q["audio"]] = [(suara, q["teks"])]
    return hasil


def naskah():
    """Nama file -> [(suara, teks, jeda sebelumnya kalau bukan JEDA_GILIR)]."""
    if nama.startswith("ibt"):
        return naskah_ibt()
    if nama.startswith("ielts"):
        return naskah_ielts()
    return naskah_toeic() if nama.startswith("toeic") else naskah_itp()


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
    klip = [
        (ucap(s, p), (jeda[0] if jeda else True) if j == 0 else False, LAJU[s][1])
        for s, t, *jeda in baris
        for j, p in enumerate(potong(t))
    ]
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
        jeda = 0 if i == 0 else {True: JEDA_GILIR, False: JEDA_KALIMAT}.get(gilir, gilir)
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
    panjang = sum(len(b[1]) for b in baris) > 500
    jalur = [ucap(b[0], p) for b in baris for p in potong(b[1])] if panjang else [KELUAR / berkas]
    a = kata(" ".join(b[1] for b in baris))
    b = kata(" ".join(map(transkrip, jalur)))
    m = difflib.SequenceMatcher(None, a, b, autojunk=False)
    if m.ratio() < 0.9 and not panjang:
        # STT kadang berhenti di jeda; ulangi per potongan.
        b = kata(" ".join(transkrip(ucap(x[0], p)) for x in baris for p in potong(x[1])))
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
    print(f"{len(semua)} file, {baru} dibuat, {total:.0f} detik, {besar:.1f} MB")


main()
