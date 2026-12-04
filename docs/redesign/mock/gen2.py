import os, json
HERE=os.path.dirname(os.path.abspath(__file__))
exec(open(HERE+"/gen.py").read().replace("os.path.abspath(__file__)", repr(HERE+"/gen.py")))

I_BACK='<path d="m15 6-6 6 6 6"></path>'
I_MIC='<rect x="9" y="3" width="6" height="11" rx="3"></rect><path d="M5 11a7 7 0 0 0 14 0"></path><path d="M12 18v3"></path>'
I_SEND='<path d="M4 12 20 4l-5 16-3-7z"></path>'
I_PLAY='<path d="M8 5v14l11-7z"></path>'
I_DOTS='<circle cx="5" cy="12" r="1.4"></circle><circle cx="12" cy="12" r="1.4"></circle><circle cx="19" cy="12" r="1.4"></circle>'
I_PLUS='<path d="M12 5v14"></path><path d="M5 12h14"></path>'
BAD="#b3261e"; BADBG="#fdecea"

def wrap(inner, pad="18px 20px 0", gap=16):
    return f'<div style="padding: {pad}; display: flex; flex-direction: column; gap: {gap}px">{inner}</div>'
def h1(t, sub=""):
    s = f'<span style="font-size: 13px; color: {INK2}; font-weight: 600">{sub}</span>' if sub else ""
    return f'<div style="display: flex; flex-direction: column; gap: 2px">{s}<h1 style="margin: 0; font-size: 22px; line-height: 28px; font-weight: 800">{t}</h1></div>'
def lead(t): return f'<span style="font-size: 14px; line-height: 20px; color: {INK2}">{t}</span>'
def label(t): return f'<span style="font-size: 13px; font-weight: 800; color: {INK2}">{t}</span>'
def primary(t): return f'<button type="button" style="{PRIMARY}">{t}</button>'
def ghost(t, extra=""): return f'<button type="button" style="height: 48px; padding: 0 16px; border: 1px solid {LINE}; border-radius: 12px; background: #ffffff; color: {INK}; font-weight: 700; {extra}">{t}</button>'
def tabs(names, on=0): return f'<div role="tablist" style="display: flex; gap: 4px; padding: 4px; border-radius: 14px; background: {SUNK}">'+"".join(tab(n,i==on) for i,n in enumerate(names))+'</div>'
def row(title, sub="", right="", last=False):
    b = "" if last else f"border-bottom: 1px solid {LINE};"
    s = f'<span style="font-size: 13px; line-height: 18px; color: {INK2}">{sub}</span>' if sub else ""
    r = right or icon(I_CHEV,18,INK2)
    return f'<a href="#" style="display: flex; align-items: center; gap: 12px; min-height: 56px; padding: 8px 0; {b} color: {INK}; text-decoration: none"><span style="flex: 1; display: flex; flex-direction: column"><span style="font-weight: 700">{title}</span>{s}</span>{r}</a>'
def meta(t): return f'<span style="font-size: 13px; font-weight: 700; color: {INK2}; flex: none">{t}</span>'
def bar(pct): return f'<div style="height: 8px; border-radius: 4px; background: {SUNK}; overflow: hidden"><div style="width: {pct}%; height: 8px; background: {ACC}"></div></div>'
def focus(title, right=""):
    # Layar fokus: tanpa menu bawah, hanya tombol kembali.
    return f'''<div style="height: 56px; box-sizing: border-box; padding: 0 12px 0 4px; display: flex; align-items: center; gap: 4px; border-bottom: 1px solid {LINE}">
<button type="button" aria-label="Kembali" style="width: 44px; height: 44px; border: 0; background: none; color: {INK}; display: flex; align-items: center; justify-content: center">{icon(I_BACK)}</button>
<span style="flex: 1; font-weight: 800; font-size: 16px">{title}</span>{right}</div>'''
def iconbtn(i, name, color=None): return f'<button type="button" aria-label="{name}" style="width: 44px; height: 44px; border: 0; background: none; color: {color or INK2}; display: flex; align-items: center; justify-content: center; flex: none">{icon(i,20,color or INK2)}</button>'
def bottom(inner, nav_h=0): return f'<div style="position: absolute; left: 0; right: 0; bottom: {nav_h}px; padding: 12px 20px {16 if nav_h==0 else 12}px; background: #ffffff; border-top: 1px solid {LINE}; display: flex; flex-direction: column; gap: 8px">{inner}</div>'
def option(letter, text, state=""):
    bd, bg, c = LINE, "#ffffff", INK
    if state=="ok": bd, bg, c = "#7fcb9c", OKBG, OK
    if state=="pick": bd, bg, c = "#b9cdf7", TINT, EDGE
    return f'<button type="button" style="display: flex; align-items: center; gap: 12px; min-height: 56px; padding: 10px 14px; border: 1px solid {bd}; border-radius: 14px; background: {bg}; color: {INK}; text-align: left; width: 100%"><span style="width: 28px; height: 28px; border-radius: 14px; background: #ffffff; border: 1px solid {bd}; color: {c}; font-size: 13px; font-weight: 800; display: flex; align-items: center; justify-content: center; flex: none">{letter}</span><span style="font-weight: 700">{text}</span></button>'
def sheet(title, inner, base):
    return f'''{base}
<div style="position: absolute; inset: 0; background: rgba(27,34,43,0.45)"></div>
<div role="dialog" aria-label="{title}" style="position: absolute; left: 0; right: 0; bottom: 0; background: #ffffff; border-radius: 22px 22px 0 0; padding: 10px 20px 28px; display: flex; flex-direction: column; gap: 18px">
<div style="width: 40px; height: 4px; border-radius: 2px; background: {LINE}; align-self: center"></div>
<div style="display: flex; align-items: center; justify-content: space-between"><h2 style="margin: 0; font-size: 20px; line-height: 26px; font-weight: 800">{title}</h2>{iconbtn(I_X,"Tutup")}</div>
{inner}</div>'''
def segs(names, on=0): return '<div style="display: flex; gap: 8px">'+"".join(seg(n,i==on) for i,n in enumerate(names))+'</div>'
def say(en, idn, spk=True):
    s = iconbtn(I_SPK,"Dengarkan",ACC) if spk else ""
    return f'<div style="display: flex; align-items: center; justify-content: space-between; gap: 8px"><span style="display: flex; flex-direction: column"><span style="font-weight: 700">{en}</span><span style="font-size: 13px; line-height: 18px; color: {INK2}">{idn}</span></span>{s}</div>'
def card(inner, bg="#ffffff", bd=LINE, gap=10): return f'<div style="border: 1px solid {bd}; border-radius: 18px; background: {bg}; padding: 16px; display: flex; flex-direction: column; gap: {gap}px">{inner}</div>'

def playing(size, label="Jeda"):
    # Tombol saat suara diputar: dua cincin berdenyut dan batang gelombang.
    box=size*2
    ring=lambda d: f'<span class="ge-anim" aria-hidden="true" style="position: absolute; left: {size//2}px; top: {size//2}px; width: {size}px; height: {size}px; border-radius: {size}px; box-sizing: border-box; border: 2px solid {ACC}; animation: ge-ring 1.8s ease-out {d}s infinite"></span>'
    bars="".join(f'<span class="ge-anim" style="width: {max(4,size//14)}px; height: {h}px; border-radius: 4px; background: #ffffff; animation: ge-bar 0.9s ease-in-out {d}s infinite"></span>' for h,d in [(size*0.46,0),(size*0.3,0.15),(size*0.38,0.3),(size*0.22,0.45)])
    return f'<div style="position: relative; width: {box}px; height: {box}px; flex: none">{ring(0)}{ring(0.9)}<button type="button" aria-label="{label}" style="position: absolute; left: {size//2}px; top: {size//2}px; width: {size}px; height: {size}px; border: 0; border-radius: {size}px; background: {ACC}; display: flex; align-items: center; justify-content: center; gap: {max(3,size//18)}px">{bars}</button></div>'
def nowplaying(t): return f'<span style="font-size: 13px; font-weight: 800; color: {EDGE}">{t}</span>'

S={}  # nama file -> (judul, isi)

# ---- Kosakata: panel Filter ----
S["KosakataFilter"]=("Usulan · Kosakata · Filter", sheet("Filter & mode", f'''
<div style="display: flex; flex-direction: column; gap: 8px">{label("Tampilkan")}{segs(["Minggu ini","Semua minggu"])}</div>
<div style="display: flex; flex-direction: column; gap: 8px">{label("Mode belajar")}{segs(["Baca","Tutup arti","Tutup kata"])}</div>
<div style="display: flex; flex-direction: column; gap: 8px">{label("Jenis kata")}{segs(["Semua","Kata","Frasa","Kataku"])}</div>
<div style="display: flex; flex-direction: column">{row("Fokus tense minggu ini","Present Simple")}{row("Tambah kata sendiri","Masuk ke Kataku",icon(I_PLUS,18,INK2),True)}</div>''', vocab))

# ---- Ulang ----
S["Ulang"]=("Usulan · Ulang", f'''{topbar()}{wrap(f"""
{h1("Ulang hari ini","Kartu 3 dari 20")}{bar(12)}
{card(f'''<span style="font-size: 13px; font-weight: 700; color: {INK2}">Apa bahasa Inggrisnya?</span><span style="font-size: 24px; line-height: 30px; font-weight: 800">punya / memiliki</span><span style="font-size: 14px; color: {INK2}">Saya punya dua saudara laki-laki.</span>''', SUNK, SUNK, 8)}
<div style="display: flex; flex-direction: column; gap: 8px"><label for="jwb" style="font-size: 13px; font-weight: 800; color: {INK2}">Jawabanmu</label>
<div style="display: flex; gap: 8px"><input id="jwb" type="text" placeholder="Ketik di sini" style="flex: 1; height: 52px; padding: 0 14px; border: 1px solid {LINE}; border-radius: 12px; font: inherit; font-weight: 700; color: {INK}; min-width: 0"><button type="button" aria-label="Jawab dengan suara" style="width: 52px; height: 52px; border: 1px solid {LINE}; border-radius: 12px; background: #ffffff; display: flex; align-items: center; justify-content: center; flex: none">{icon(I_MIC,20,ACC)}</button></div></div>
""")}{bottom(primary("Periksa")+f'<a href="#" style="align-self: center; min-height: 44px; display: flex; align-items: center; font-weight: 700; font-size: 14px">Lupa, lihat jawaban</a>', 68)}{nav("Ulang")}''')

# ---- Latihan soal grammar (layar fokus) ----
S["LatihanSoal"]=("Usulan · Latihan soal", f'''{focus("Kata bantu · Set 1", meta("Soal 4 / 20"))}{wrap(f"""
{bar(20)}
<div style="display: flex; flex-direction: column; gap: 4px">{label("Tahap 1 · Pilih kalimat yang benar")}<span style="font-size: 20px; line-height: 26px; font-weight: 800">Kantor kami ada di lantai tiga.</span></div>
<div style="display: flex; flex-direction: column; gap: 10px">
{option("A","Our office on the third floor.")}{option("B","Our office is on the third floor.","ok")}{option("C","Our office are on the third floor.")}{option("D","Our office located on the third floor.")}
</div>
<div style="border-radius: 14px; background: {OKBG}; padding: 12px 14px; display: flex; flex-direction: column; gap: 2px"><span style="font-weight: 800; color: {OK}">Benar</span><span style="font-size: 14px; line-height: 20px">Sebelum keterangan tempat perlu be; subjek tunggal → is.</span></div>
""")}{bottom(primary("Soal berikutnya"))}''')

# ---- Tes cepat ----
S["TesCepat"]=("Usulan · Tes cepat", f'''{focus("Tes cepat · Minggu 1", meta("7 / 20"))}{wrap(f"""
{bar(35)}
<div style="display: flex; flex-direction: column; gap: 4px">{label("Apa artinya?")}<div style="display: flex; align-items: center; gap: 8px"><span style="font-size: 28px; line-height: 34px; font-weight: 800">commute</span>{iconbtn(I_SPK,"Dengarkan",ACC)}</div></div>
<div style="display: flex; flex-direction: column; gap: 10px">
{option("A","berangkat kerja","ok")}{option("B","berkomunikasi")}{option("C","berkomitmen")}{option("D","mengeluh")}
</div>
<div style="border-radius: 14px; background: {OKBG}; padding: 12px 14px; display: flex; flex-direction: column; gap: 2px"><span style="font-weight: 800; color: {OK}">Benar</span><span style="font-size: 14px; line-height: 20px">I commute by train every day.</span></div>
""")}{bottom(primary("Lanjut"))}''')

# ---- Skenario ----
def bubble(who, en, idn, me=False):
    al = "flex-end" if me else "flex-start"; bg = TINT if me else SUNK
    return f'<div style="align-self: {al}; max-width: 290px; display: flex; flex-direction: column; gap: 2px"><span style="font-size: 12px; font-weight: 700; color: {INK2}; align-self: {al}">{who}</span><div style="border-radius: 16px; background: {bg}; padding: 10px 14px; display: flex; flex-direction: column; gap: 2px"><span style="font-weight: 700">{en}</span><span style="font-size: 13px; line-height: 18px; color: {INK2}">{idn}</span></div></div>'
S["Skenario"]=("Usulan · Skenario", f'''{topbar()}{wrap(f"""
<button type="button" style="display: flex; align-items: center; gap: 6px; padding: 0; min-height: 44px; border: 0; background: none; color: {INK}; text-align: left"><span style="display: flex; flex-direction: column"><span style="font-size: 13px; color: {INK2}; font-weight: 600">Skenario · 1 dari 12</span><span style="font-size: 22px; line-height: 28px; font-weight: 800">Daily standup</span></span>{icon(I_DOWN,18,INK2)}</button>
{lead("Rapat harian tim engineering, 1 menit per orang.")}
{tabs(["Baca","Tutup arti","Jawab sendiri"])}
{bubble("Lead","OK, let's start. Rani, you're up.","Oke, mulai. Rani, giliranmu.")}
{bubble("Kamu","Sure. Yesterday I worked on the login bug.","Oke. Kemarin aku mengerjakan bug login.",True)}
{bubble("Lead","Any blockers?","Ada kendala?")}
""")}{bottom(f'<div style="display: flex; gap: 8px"><button type="button" style="flex: 1; height: 52px; border: 1px solid {LINE}; border-radius: 14px; background: #ffffff; color: {INK}; font-weight: 800; display: flex; align-items: center; justify-content: center; gap: 8px">{icon(I_PLAY,18,ACC)} Putar semua</button><button type="button" style="flex: 1; height: 52px; border: 0; border-radius: 14px; background: {ACC}; color: #ffffff; font-weight: 800">Main peran</button></div>', 68)}{nav("Lainnya")}''')

# ---- Main peran ----
S["MainPeran"]=("Usulan · Main peran", f'''{focus("Main peran · Daily standup", meta("Giliran 3 / 12"))}{wrap(f"""
<div style="border-radius: 14px; background: {SUNK}; padding: 12px 14px; display: flex; flex-direction: column; gap: 2px">{label("Misimu")}<span style="font-size: 14px; line-height: 20px">Laporkan pekerjaan kemarin, rencana hari ini, dan satu kendala.</span></div>
{bubble("Lead","Good morning. What did you work on yesterday?","")}
{bubble("Kamu","Yesterday I fix the login bug.","",True)}
<div style="align-self: flex-end; max-width: 290px; border-radius: 14px; background: {OKBG}; padding: 10px 14px; display: flex; flex-direction: column; gap: 2px"><span style="font-size: 13px; font-weight: 800; color: {OK}">Lebih tepat</span><span style="font-weight: 700">Yesterday I fixed the login bug.</span><span style="font-size: 13px; line-height: 18px; color: {INK2}">yesterday → bentuk lampau (fixed)</span></div>
{bubble("Lead","Nice. And what's your plan for today?","")}
""", gap=12)}{bottom(f'<div style="display: flex; align-items: center; gap: 8px"><input type="text" aria-label="Jawabanmu" placeholder="Tulis jawabanmu" style="flex: 1; height: 52px; padding: 0 14px; border: 1px solid {LINE}; border-radius: 14px; font: inherit; color: {INK}; min-width: 0"><button type="button" aria-label="Jawab dengan suara" style="width: 52px; height: 52px; border: 0; border-radius: 26px; background: {ACC}; color: #ffffff; display: flex; align-items: center; justify-content: center; flex: none">{icon(I_MIC,22,"#ffffff")}</button></div>')}''')

# ---- Bacaan: daftar ----
S["Bacaan"]=("Usulan · Bacaan", f'''{topbar()}{wrap(f"""
{h1("Bacaan","Pre-intermediate")}
{tabs(["Hari ini","Minggu ini","Selesai"])}
{card(f'''<span style="font-size: 13px; font-weight: 800; color: {EDGE}">Bacaan hari ini · 3 menit</span><span style="font-size: 20px; line-height: 26px; font-weight: 800">A Busy Morning at the Office</span>{lead("180 kata · 5 pertanyaan")}{primary("Mulai membaca")}''', TINT, TINT, 10)}
<div style="display: flex; flex-direction: column">{label("Lainnya")}
{row("My Weekend in Bandung","160 kata · belum dibaca")}{row("How I Get to Work","170 kata · skor 4/5",meta("Selesai"))}{row("A New Team Member","190 kata · belum dibaca","",True)}</div>
""")}{nav("Lainnya")}''')

# ---- Bacaan: dibuka, kata dipilih ----
baca_base=f'''{focus("A Busy Morning at the Office", iconbtn(I_DOTS,"Terjemahan dan ukuran huruf"))}{wrap(f"""
<p style="margin: 0; font-size: 17px; line-height: 28px">Rina usually arrives at the office at eight. This morning, she was late because of the <span style="background: {TINT}; border-radius: 4px; padding: 2px 0; font-weight: 700">traffic</span>. Her manager asked her to join a meeting at nine, so she had to prepare the report quickly.</p>
<p style="margin: 0; font-size: 17px; line-height: 28px">After the meeting, she replied to emails and helped a new team member with his first task.</p>
""")}'''
S["BacaanBuka"]=("Usulan · Bacaan · kata dipilih", f'''{baca_base}
<div role="dialog" aria-label="Arti kata" style="position: absolute; left: 0; right: 0; bottom: 0; background: #ffffff; border-top: 1px solid {LINE}; border-radius: 22px 22px 0 0; box-shadow: 0 -8px 24px rgba(27,34,43,0.12); padding: 10px 20px 24px; display: flex; flex-direction: column; gap: 14px">
<div style="width: 40px; height: 4px; border-radius: 2px; background: {LINE}; align-self: center"></div>
<div style="display: flex; align-items: center; justify-content: space-between"><div style="display: flex; align-items: baseline; gap: 8px"><span style="font-size: 24px; line-height: 30px; font-weight: 800">traffic</span><span style="font-size: 13px; color: {INK2}">/ˈtræfɪk/ · kata benda</span></div>{iconbtn(I_SPK,"Dengarkan",ACC)}</div>
<span style="font-size: 16px; font-weight: 700">lalu lintas, kemacetan</span>
{primary("Simpan ke Ulang")}</div>''')

# ---- Menyimak: Dengar & jawab ----
S["Menyimak"]=("Usulan · Menyimak", f'''{topbar()}{wrap(f"""
{h1("Menyimak","Pre-intermediate")}
{tabs(["Dengar & jawab","Dikte"])}
{card(f'''<span style="font-size: 13px; font-weight: 800; color: {EDGE}">Dialog · 1 menit</span><span style="font-size: 20px; line-height: 26px; font-weight: 800">At the station</span>
<div style="display: flex; flex-direction: column; align-items: center; gap: 4px">{playing(44)}{nowplaying("Sedang diputar")}</div>
<div style="display: flex; flex-direction: column; gap: 6px"><div style="height: 8px; border-radius: 4px; background: #ffffff; overflow: hidden"><div style="width: 30%; height: 8px; background: {ACC}"></div></div><div style="display: flex; justify-content: space-between; font-size: 13px; font-weight: 700; color: {INK2}"><span>0:18 / 1:02</span><span>Kecepatan 1×</span></div></div>''', TINT, TINT, 8)}
<div style="display: flex; flex-direction: column; gap: 10px">{label("Pertanyaan 1 dari 3")}<span style="font-size: 17px; line-height: 24px; font-weight: 800">When does the train leave?</span>
{option("A","At nine")}{option("B","At ten")}{option("C","At eleven")}</div>
""")}{nav("Lainnya")}''')

# ---- Dikte ----
S["Dikte"]=("Usulan · Dikte", f'''{focus("Dikte · Set 2", meta("Kalimat 3 / 8"))}{wrap(f"""
{bar(38)}
<div style="display: flex; flex-direction: column; align-items: center; gap: 8px">{playing(88)}{nowplaying("Sedang diputar · kalimat 3")}<div style="display: flex; gap: 8px; padding-top: 8px">{ghost("Ulangi")}{ghost("Lebih pelan")}</div></div>
<div style="display: flex; flex-direction: column; gap: 8px"><label for="dk" style="font-size: 13px; font-weight: 800; color: {INK2}">Tulis yang kamu dengar</label><textarea id="dk" rows="3" placeholder="Ketik kalimatnya di sini" style="padding: 12px 14px; border: 1px solid {LINE}; border-radius: 12px; font: inherit; font-weight: 600; color: {INK}; resize: none"></textarea></div>
""")}{bottom(primary("Periksa"))}''')

# ---- Pelafalan ----
def pair(a,b): return f'<div style="display: flex; gap: 8px"><button type="button" style="flex: 1; height: 48px; padding: 0 12px; border: 1px solid {LINE}; border-radius: 12px; background: #ffffff; color: {INK}; font-weight: 700; display: flex; align-items: center; justify-content: space-between">{a}{icon(I_SPK,18,ACC)}</button><button type="button" style="flex: 1; height: 48px; padding: 0 12px; border: 1px dashed {LINE}; border-radius: 12px; background: #ffffff; color: {INK2}; font-weight: 700; display: flex; align-items: center; justify-content: space-between">{b}{icon(I_SPK,18,INK2)}</button></div>'
S["Pelafalan"]=("Usulan · Pelafalan", f'''{topbar()}{wrap(f"""
<button type="button" style="display: flex; align-items: center; gap: 6px; padding: 0; min-height: 44px; border: 0; background: none; color: {INK}; text-align: left"><span style="display: flex; flex-direction: column"><span style="font-size: 13px; color: {INK2}; font-weight: 600">Pelafalan · 1 dari 6</span><span style="font-size: 22px; line-height: 28px; font-weight: 800">Bunyi sulit</span></span>{icon(I_DOWN,18,INK2)}</button>
{card(f'''<div style="display: flex; align-items: baseline; gap: 10px"><span style="font-size: 28px; line-height: 34px; font-weight: 800; color: {ACC}">/θ/ · /ð/</span><span style="font-weight: 800">th</span></div>{lead("Lidah menyentuh belakang gigi atas. Jangan diganti t atau d.")}
<div style="display: flex; gap: 8px; font-size: 13px; font-weight: 800; color: {INK2}"><span style="flex: 1">Benar</span><span style="flex: 1">Salah yang umum</span></div>
{pair("think","tink")}{pair("three","tree")}{pair("this","dis")}''', gap=10)}
""")}{nav("Lainnya")}''')

# ---- Kesalahan umum ----
def fix(bad, good, why): return f'<div style="display: flex; flex-direction: column; gap: 2px; padding: 12px 0; border-bottom: 1px solid {LINE}"><span style="color: {BAD}; text-decoration: line-through; font-size: 14px">{bad}</span><div style="display: flex; align-items: center; justify-content: space-between"><span style="font-weight: 800">{good}</span>{iconbtn(I_SPK,"Dengarkan",ACC)}</div><span style="font-size: 13px; line-height: 18px; color: {INK2}">{why}</span></div>'
S["Kesalahan"]=("Usulan · Kesalahan umum", f'''{topbar()}{wrap(f"""
{h1("Kesalahan umum","Pre-intermediate · 43 butir")}
{tabs(["Baca","Kuis · 43","Punyaku · 6"])}
<div style="display: flex; flex-direction: column">{label("Preposisi setelah kata kerja")}
{fix("Let's discuss about it.","Let's discuss it.","discuss tidak butuh about")}{fix("Can you explain me?","Can you explain it to me?","explain + hal + to + orang")}{fix("I'm waiting you.","I'm waiting for you.","wait + for + orang")}</div>
""")}{nav("Lainnya")}''')

# ---- Punyaku ----
S["Punyaku"]=("Usulan · Kesalahanku", f'''{topbar()}{wrap(f"""
{h1("Kesalahan umum","Catatan kesalahanmu sendiri")}
{tabs(["Baca","Kuis · 43","Punyaku · 6"],2)}
<div style="display: flex; gap: 8px">{seg("Masih salah · 6",True)}{seg("Sudah benar · 14")}</div>
<div style="display: flex; flex-direction: column">
{row("Yesterday I fix the login bug.","Tense · dari Main peran",meta("3×"))}{row("She don't like coffee.","am/is/are · dari Latihan soal",meta("2×"))}{row("I need an information.","a/an/the · dari Tanya AI",meta("1×"),True)}</div>
""")}{bottom(primary("Latih 6 kesalahan ini"), 68)}{nav("Lainnya")}''')

# ---- Progres ----
def stat(n, t): return f'<div style="flex: 1; border-radius: 14px; background: {SUNK}; padding: 12px 14px; display: flex; flex-direction: column"><span style="font-size: 24px; line-height: 30px; font-weight: 800">{n}</span><span style="font-size: 13px; color: {INK2}; font-weight: 600">{t}</span></div>'
def skill(name, pct): return f'<div style="display: flex; flex-direction: column; gap: 6px; padding: 10px 0"><div style="display: flex; justify-content: space-between; font-weight: 700"><span>{name}</span><span style="color: {INK2}">{pct}%</span></div>{bar(pct)}</div>'
S["Progres"]=("Usulan · Progres", f'''{topbar("3/5")}{wrap(f"""
{h1("Progres","Minggu ini")}
<div style="display: flex; gap: 8px">{stat("4","hari berturut")}{stat("86","kata hafal")}{stat("78%","jawaban benar")}</div>
<div style="display: flex; flex-direction: column">{label("Per keterampilan")}{skill("Kosakata",82)}{skill("Grammar",71)}{skill("Menyimak",64)}{skill("Bicara",58)}</div>
<div style="display: flex; flex-direction: column">{label("Perlu dilatih lagi")}{row("Memilih tense","62% benar dari 40 soal")}{row("In / On / At","68% benar dari 25 soal","",True)}</div>
""")}{nav("Lainnya")}''')

# ---- Cheat sheet ----
S["CheatSheet"]=("Usulan · Cheat sheet", f'''{topbar()}{wrap(f"""
{h1("Cheat sheet","Aturan ringkas untuk dibuka saat lupa")}
<div style="position: relative"><input type="search" aria-label="Cari aturan" placeholder="Cari aturan, mis. sudah, di, harus" style="width: 100%; box-sizing: border-box; height: 48px; padding: 0 14px 0 44px; border: 1px solid {LINE}; border-radius: 12px; background: {SUNK}; font: inherit; color: {INK}"><span style="position: absolute; left: 14px; top: 13px">{icon(I_SEARCH,20,INK2)}</span></div>
<div style="display: flex; flex-direction: column">
{row("Lima aturan dasar","5 aturan")}{row("Memilih am / is / are","6 aturan")}{row("Kapan pakai tense apa","9 aturan")}{row("Sudah, belum, pernah","5 aturan")}{row("Kalimat pasif (di-)","4 aturan")}{row("Membuat pertanyaan","6 aturan")}{row("a / an / the","5 aturan")}{row("to + V1 atau V-ing?","4 aturan","",True)}</div>
""")}{nav("Lainnya")}''')

# ---- Tanya AI ----
S["TanyaAI"]=("Usulan · Tanya AI", f'''{focus("Tanya AI", meta("Sisa 18")+iconbtn(I_DOTS,"Riwayat dan percakapan baru"))}{wrap(f"""
<div style="align-self: flex-end; max-width: 290px; border-radius: 16px; background: {TINT}; padding: 10px 14px; font-weight: 700">Apa bedanya sometime dan sometimes?</div>
<div style="max-width: 320px; display: flex; flex-direction: column; gap: 10px">
<span><b>Sometimes</b> artinya kadang-kadang. <b>Sometime</b> artinya suatu saat nanti.</span>
<div style="border-radius: 12px; background: {SUNK}; padding: 10px 12px; display: flex; flex-direction: column; gap: 6px">{say("I sometimes work from home.","Aku kadang kerja dari rumah.")}{say("Let's meet sometime next week.","Ayo ketemu suatu saat minggu depan.")}</div>
</div>
<div style="display: flex; flex-direction: column; gap: 8px">{label("Lanjutkan dengan")}{ghost("Beri 3 contoh lagi","text-align: left")}{ghost("Buatkan latihan singkat","text-align: left")}</div>
""")}{bottom(f'<div style="display: flex; align-items: center; gap: 8px"><input type="text" aria-label="Pertanyaanmu" placeholder="Tanya, atau tulis kalimatmu" style="flex: 1; height: 52px; padding: 0 14px; border: 1px solid {LINE}; border-radius: 14px; font: inherit; color: {INK}; min-width: 0"><button type="button" aria-label="Kirim" style="width: 52px; height: 52px; border: 0; border-radius: 26px; background: {ACC}; color: #ffffff; display: flex; align-items: center; justify-content: center; flex: none">{icon(I_SEND,22,"#ffffff")}</button></div>')}''')

# ---- Lainnya ----
def tile(name, sub): return f'<a href="#" style="border: 1px solid {LINE}; border-radius: 16px; padding: 14px; display: flex; flex-direction: column; gap: 2px; color: {INK}; text-decoration: none"><span style="font-weight: 800">{name}</span><span style="font-size: 13px; line-height: 18px; color: {INK2}">{sub}</span></a>'
S["Lainnya"]=("Usulan · Lainnya", f'''{topbar()}{wrap(f"""
{h1("Lainnya")}
<div style="display: flex; flex-direction: column; gap: 8px">{label("Latihan")}<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px">{tile("Grammar","Panduan & latihan soal")}{tile("Menyimak","Dengar & dikte")}{tile("Skenario","Percakapan & main peran")}{tile("Pelafalan","Bunyi & tekanan")}</div></div>
<div style="display: flex; flex-direction: column; gap: 8px">{label("Rujukan")}<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px">{tile("Kesalahan umum","Pola salah khas")}{tile("Cheat sheet","Aturan ringkas")}</div></div>
<div style="display: flex; flex-direction: column">{row("Progres","Laporan belajarmu")}{row("Tes penempatan & ujian level")}{row("Pengaturan","Tema, suara, ekspor & impor progres")}{row("Lihat panduan","",None,True)}</div>
""")}{nav("Lainnya")}''')

# ---- Pilih level ----
def lvl(name, sub, on=False):
    bd = "#b9cdf7" if on else LINE; bg = TINT if on else "#ffffff"
    r = icon(I_CHECK,20,ACC) if on else ""
    return f'<button type="button" aria-pressed="{"true" if on else "false"}" style="display: flex; align-items: center; justify-content: space-between; min-height: 60px; padding: 8px 14px; border: 1px solid {bd}; border-radius: 14px; background: {bg}; color: {INK}; text-align: left; width: 100%"><span style="display: flex; flex-direction: column"><span style="font-weight: 800">{name}</span><span style="font-size: 13px; color: {INK2}">{sub}</span></span>{r}</button>'
S["PilihLevel"]=("Usulan · Pilih level", sheet("Pilih level", f'''
<div style="display: flex; flex-direction: column; gap: 8px">{lvl("Pemula","8 minggu")}{lvl("Pre-intermediate","Minggu 1 dari 12",True)}{lvl("Intermediate","8 minggu")}{lvl("Upper","8 minggu")}</div>
<a href="#" style="align-self: center; min-height: 44px; display: flex; align-items: center; font-weight: 700; font-size: 14px">Belum yakin? Ikut tes penempatan</a>''', rencana_body()))

# ---- Cari kata ----
S["Cari"]=("Usulan · Cari kata", f'''<div style="height: 56px; box-sizing: border-box; padding: 0 12px 0 4px; display: flex; align-items: center; gap: 4px; border-bottom: 1px solid {LINE}">{iconbtn(I_BACK,"Kembali",INK)}<input type="search" aria-label="Cari kata di semua level" value="office" style="flex: 1; height: 44px; padding: 0 14px; border: 1px solid {LINE}; border-radius: 12px; background: {SUNK}; font: inherit; font-weight: 700; color: {INK}; min-width: 0"></div>{wrap(f"""
{label("3 hasil di semua level")}
<div style="display: flex; flex-direction: column">{row("office","kantor · Pre-intermediate · Minggu 3")}{row("office hours","jam kerja · Pre-intermediate · Minggu 3")}{row("head office","kantor pusat · Intermediate · Minggu 2","",True)}</div>
""")}''')

# ---- Ujian level ----
S["Ujian"]=("Usulan · Ujian level", f'''{focus("Ujian level · Pre-intermediate")}{wrap(f"""
{h1("Siap naik ke Intermediate?","40 soal · sekitar 25 menit")}
<div style="display: flex; flex-direction: column">{row("Kosakata","15 soal",meta("1"))}{row("Grammar","15 soal",meta("2"))}{row("Menyimak","10 soal",meta("3"),True)}</div>
<div style="border-radius: 14px; background: {SUNK}; padding: 12px 14px; font-size: 14px; line-height: 20px">Lulus dengan 80% di tiap bagian. Hasilnya menunjukkan bagian mana yang perlu diulang.</div>
""")}{bottom(primary("Mulai ujian"))}''')

# ---- Bacaan (disesuaikan dengan layar asli) ----
I_TR='<path d="M4 6h8"></path><path d="M8 4v2"></path><path d="M6 6c0 3 2 6 6 7"></path><path d="M11 6c0 3-2 6-6 7"></path><path d="m13 20 3.5-8 3.5 8"></path><path d="M14.3 17h4.4"></path>'
def u(w): return f'<span style="text-decoration: underline; text-decoration-color: {ACC}; text-decoration-thickness: 2px; text-underline-offset: 4px; font-weight: 700">{w}</span>'
def pact(open_=False):
    q=f"display: flex; align-items: center; gap: 6px; min-height: 44px; padding: 0; border: 0; background: none; color: {INK2}; font-size: 14px; font-weight: 700"
    return f'<div style="display: flex; gap: 20px"><button type="button" style="{q}">{icon(I_PLAY,16,INK2)} Putar</button><button type="button" aria-expanded="{"true" if open_ else "false"}" style="{q}; color: {EDGE if open_ else INK2}">{icon(I_TR,18,EDGE if open_ else INK2)} {"Tutup terjemahan" if open_ else "Terjemahan"}</button></div>'
P="margin: 0; font-size: 17px; line-height: 28px"
def baca_text(hl=""):
    ton = f'<span style="background: {TINT}; border-radius: 4px; padding: 2px 0">{u("tonight")}</span>' if hl else u("tonight")
    return f"""{focus("Bacaan harian · hari ini", iconbtn(I_PLAY,"Putar semua",ACC))}{wrap(f"""
{h1("The Magic of Stargazing","175 kata · ± 1 menit baca")}
<div style="display: flex; flex-direction: column"><p style="{P}">Have you ever looked up at the night sky and wondered what is out there? Stargazing is a wonderful hobby that connects us with the vast universe.</p>{pact()}</div>
<div style="display: flex; flex-direction: column"><p style="{P}">{u("If")} you want to try it {ton}, turn off your phone screen and {u("let")} your eyes adjust to the darkness.</p>{pact(True)}
<div style="border-radius: 12px; background: {TINT}; padding: 10px 14px; font-size: 14px; line-height: 21px">Jika Anda ingin mencobanya malam ini, matikan layar ponsel Anda dan biarkan mata Anda beradaptasi dengan kegelapan.</div></div>
""", gap=14)}"""
S["Bacaan"]=("Usulan · Bacaan", f"""{topbar()}{wrap(f"""
{h1("Bacaan","Pre-intermediate · Minggu 4")}
{card(f'''<span style="font-size: 13px; font-weight: 800; color: {EDGE}">Hari ini · 175 kata · ± 1 menit</span><span style="font-size: 20px; line-height: 26px; font-weight: 800">The Magic of Stargazing</span>{lead("Ketuk kata untuk melihat artinya, lalu jawab 5 soal.")}{primary("Mulai membaca")}''', TINT, TINT, 10)}
<div style="display: flex; flex-direction: column">{label("Bacaan harian sebelumnya")}
{row("The Busy Beekeeper","Kemarin · 124 kata",meta("Belum dibaca"))}{row("The Magic of Indoor Plants","Selasa, 1 Des · 140 kata",meta("Skor 4/5"))}{row("The Joy of Baking Bread","Senin, 30 Nov · 134 kata",meta("Belum dibaca"),True)}</div>
""")}{nav("Bacaan")}""")
S["BacaanTeks"]=("Usulan · Bacaan · membaca", baca_text()+bottom(primary("Selesai membaca · jawab 5 soal")))
S["BacaanBuka"]=("Usulan · Bacaan · kata dipilih", baca_text("x")+f'''
<div role="dialog" aria-label="Arti kata" style="position: absolute; left: 0; right: 0; bottom: 0; background: #ffffff; border-top: 1px solid {LINE}; border-radius: 22px 22px 0 0; box-shadow: 0 -8px 24px rgba(27,34,43,0.12); padding: 10px 20px 24px; display: flex; flex-direction: column; gap: 12px">
<div style="width: 40px; height: 4px; border-radius: 2px; background: {LINE}; align-self: center"></div>
<div style="display: flex; align-items: center; justify-content: space-between"><div style="display: flex; align-items: baseline; gap: 8px"><span style="font-size: 24px; line-height: 30px; font-weight: 800">tonight</span><span style="font-size: 13px; color: {INK2}">/təˈnaɪt/</span></div>{iconbtn(I_SPK,"Dengarkan",ACC)}</div>
<span style="font-size: 16px; font-weight: 700">malam ini</span>
<span style="font-size: 13px; font-weight: 700; color: {EDGE}">Kosakata minggu ini</span>
{primary("Simpan ke Ulang")}</div>''')
S["BacaanSoal"]=("Usulan · Bacaan · soal", f"""{focus("Soal pemahaman", meta("Soal 1 / 5"))}{wrap(f"""
{bar(20)}
<span style="font-size: 18px; line-height: 26px; font-weight: 800">What do you need to start stargazing according to the text?</span>
<div style="display: flex; flex-direction: column; gap: 10px">{option("A","An expensive telescope")}{option("B","A quiet spot away from city lights","ok")}{option("C","A professional camera")}{option("D","A map of the moon")}</div>
<div style="border-radius: 14px; background: {OKBG}; padding: 12px 14px; display: flex; flex-direction: column; gap: 2px"><span style="font-weight: 800; color: {OK}">Benar</span><span style="font-size: 14px; line-height: 20px">Teksnya: "Just find a quiet spot away from bright city lights."</span></div>
<a href="#" style="align-self: flex-start; min-height: 44px; display: flex; align-items: center; font-weight: 700; font-size: 14px">Lihat teksnya lagi</a>
""")}{bottom(primary("Soal berikutnya"))}""")

# ================= Disesuaikan dengan layar asli (3 Des) =================
def redmeta(t): return f'<span style="font-size: 13px; font-weight: 800; color: {BAD}; flex: none">{t}</span>'
def hint(t): return f'<span style="font-size: 13px; line-height: 18px; color: {INK2}">{t}</span>'
def field(ph, idv, val=""): return f'<input id="{idv}" type="text" placeholder="{ph}" value="{val}" style="height: 52px; padding: 0 14px; border: 1px solid {LINE}; border-radius: 12px; font: inherit; font-weight: 700; color: {INK}; min-width: 0; width: 100%; box-sizing: border-box">'
STAGES=["Pilihan ganda","Susun kata","Ketik isian"]

# ---- Ulang: tiga keadaan ----
def ulang_head(n): return f'<div style="display: flex; align-items: center; justify-content: space-between"><h1 style="margin: 0; font-size: 22px; line-height: 28px; font-weight: 800">Ulang hari ini</h1><div style="display: flex; align-items: center; gap: 2px">{meta(n+" lagi")}{iconbtn(I_DOTS,"Opsi: sertakan kartu kesalahan")}</div></div>{bar(8)}'
def grade(t, sub, kind):
    st = {"bad": f"border: 1px solid {BAD}; background: #ffffff; color: {BAD}", "mid": f"border: 1px solid {LINE}; background: #ffffff; color: {INK}", "ok": f"border: 0; background: {ACC}; color: #ffffff"}[kind]
    return f'<button type="button" style="flex: 1; height: 56px; border-radius: 14px; {st}; display: flex; flex-direction: column; align-items: center; justify-content: center; line-height: 18px"><span style="font-weight: 800">{t}</span><span style="font-size: 12px; font-weight: 600">{sub}</span></button>'
S["Ulang"]=("Usulan · Ulang · Inggris → Indonesia", f"""{topbar()}{wrap(f"""
{ulang_head("12")}
{card(f'''{hint("Pre-intermediate · minggu 1")}<div style="display: flex; align-items: center; gap: 10px"><span style="font-size: 36px; line-height: 44px; font-weight: 800">do</span>{iconbtn(I_SPK,"Dengarkan",ACC)}<span style="font-size: 14px; color: {INK2}">/du/</span></div>{lead("Ucapkan artinya dan satu kalimat, lalu buka.")}''', SUNK, SUNK, 8)}
""")}{bottom(primary("Buka jawaban"), 68)}{nav("Ulang")}""")
S["UlangJawaban"]=("Usulan · Ulang · jawaban", f"""{topbar()}{wrap(f"""
{ulang_head("12")}
{card(f'''{hint("do")}<span style="font-size: 30px; line-height: 38px; font-weight: 800">melakukan</span>{say("What do you do on weekends?","Kamu ngapain saja di akhir pekan?")}
<div style="border-top: 1px solid {LINE}; padding-top: 10px; display: flex; flex-direction: column; gap: 2px"><span style="font-size: 14px; color: {BAD}; text-decoration: line-through">You like coffee?</span><span style="font-weight: 700">Do you like coffee?</span></div>
<div style="display: flex; gap: 20px"><a href="#" style="min-height: 44px; display: flex; align-items: center; font-size: 14px; font-weight: 700">Penjelasan lengkap</a><a href="#" style="min-height: 44px; display: flex; align-items: center; font-size: 14px; font-weight: 700">Tanya AI</a></div>''', gap=10)}
""")}{bottom(f'<div style="display: flex; gap: 8px">{grade("Lupa","ulang besok","bad")}{grade("Ragu","ulang 4 hari","mid")}{grade("Ingat","14 hari","ok")}</div>', 68)}{nav("Ulang")}""")
S["UlangKetik"]=("Usulan · Ulang · Indonesia → Inggris", f"""{topbar()}{wrap(f"""
{ulang_head("12")}
{card(f'''{hint("Pre-intermediate · minggu 1 · apa bahasa Inggrisnya?")}<span style="font-size: 30px; line-height: 38px; font-weight: 800">melakukan</span>''', SUNK, SUNK, 8)}
<div style="display: flex; flex-direction: column; gap: 8px"><label for="uk" style="font-size: 13px; font-weight: 800; color: {INK2}">Jawabanmu</label>{field("Ketik kata Inggrisnya","uk")}</div>
""")}{bottom(primary("Periksa")+f'<a href="#" style="align-self: center; min-height: 44px; display: flex; align-items: center; font-weight: 700; font-size: 14px">Nggak tahu, lihat jawaban</a>', 68)}{nav("Ulang")}""")

# ---- Latihan soal: tiga tahap ----
def tilebtn(t, used=False):
    st = f"border: 1px dashed {LINE}; color: transparent; background: {SUNK}" if used else f"border: 1px solid {LINE}; color: {INK}; background: #ffffff"
    return f'<button type="button" style="height: 44px; padding: 0 14px; border-radius: 10px; {st}; font-weight: 700">{t}</button>'
S["LatihanSoal"]=("Usulan · Latihan soal · tahap 1", f"""{focus("Kata bantu · Set 1", meta("Soal 4 / 20"))}{wrap(f"""
{tabs(STAGES,0)}{bar(20)}
<div style="display: flex; flex-direction: column; gap: 4px">{label("Pilih kalimat yang benar")}<span style="font-size: 20px; line-height: 26px; font-weight: 800">Kantor kami ada di lantai tiga.</span></div>
<div style="display: flex; flex-direction: column; gap: 10px">{option("A","Our office on the third floor.")}{option("B","Our office is on the third floor.","ok")}{option("C","Our office are on the third floor.")}{option("D","Our office located on the third floor.")}</div>
<div style="border-radius: 14px; background: {OKBG}; padding: 12px 14px; display: flex; flex-direction: column; gap: 2px"><span style="font-weight: 800; color: {OK}">Benar</span><span style="font-size: 14px; line-height: 20px">Sebelum keterangan tempat perlu be; subjek tunggal → is.</span></div>
""", gap=14)}{bottom(primary("Soal berikutnya"))}""")
S["SusunKata"]=("Usulan · Latihan soal · tahap 2", f"""{focus("Kata bantu · Set 1", meta("Soal 1 / 20"))}{wrap(f"""
{tabs(STAGES,1)}{bar(5)}
<div style="display: flex; flex-direction: column; gap: 4px">{label("Susun kalimat Inggrisnya · need kata kerja")}<span style="font-size: 20px; line-height: 26px; font-weight: 800">Saya butuh laptop baru untuk bekerja.</span></div>
<div style="min-height: 60px; border-bottom: 2px solid {INK}; padding-bottom: 8px; display: flex; flex-wrap: wrap; gap: 8px; align-items: flex-end">{tilebtn("I")}{tilebtn("need")}</div>
<div style="display: flex; flex-wrap: wrap; gap: 8px">{tilebtn("for")}{tilebtn("needs")}{tilebtn("new")}{tilebtn("I",True)}{tilebtn("a")}{tilebtn("am")}{tilebtn("needing")}{tilebtn("need",True)}{tilebtn("laptop")}{tilebtn("work")}</div>
{hint("Ada beberapa kartu pengecoh yang tidak dipakai.")}
""", gap=14)}{bottom(primary("Periksa · 2 dari 7 kata"))}""")
S["KetikIsian"]=("Usulan · Latihan soal · tahap 3", f"""{focus("Kata bantu · Set 1", meta("Soal 1 / 20"))}{wrap(f"""
{tabs(STAGES,2)}{bar(5)}
<div style="display: flex; flex-direction: column; gap: 4px">{label("Isi bagian kosong · need kata kerja")}<span style="font-size: 22px; line-height: 30px; font-weight: 800">I ___ a new laptop for work.</span>{lead("Saya butuh laptop baru untuk bekerja.")}</div>
<div style="display: flex; flex-direction: column; gap: 8px"><label for="ki" style="font-size: 13px; font-weight: 800; color: {INK2}">Isi bagian kosong</label>{field("Ketik di sini","ki")}{hint("Tulis — kalau tidak perlu kata apa pun. Huruf besar dan singkatan tidak dihitung salah.")}</div>
""", gap=14)}{bottom(primary("Periksa"))}""")

# ---- Tes cepat: dengan kalimat contoh ----
S["TesCepat"]=("Usulan · Tes cepat", f"""{focus("Tes cepat · Minggu 4", meta("Soal 1 / 20"))}{wrap(f"""
{bar(5)}
<div style="display: flex; flex-direction: column; gap: 2px">{label("Apa arti kata ini?")}<span style="font-size: 30px; line-height: 38px; font-weight: 800">count on</span><span style="font-size: 15px; font-style: italic; color: {INK2}">You can count on me.</span></div>
<div style="display: flex; flex-direction: column; gap: 10px">{option("A","tetap tenang")}{option("B","mengandalkan","ok")}{option("C","berita / kabar")}{option("D","berharap (yang tak nyata)")}</div>
""")}{bottom(primary("Lanjut"))}""")

# ---- Menyimak: tiga tab, Dikte bertahap ----
MT=["Dikte","Dengar & jawab","Bunyi mirip"]
S["Menyimak"]=("Usulan · Menyimak · Dikte", f"""{topbar()}{wrap(f"""
{h1("Menyimak","Pre-intermediate · Minggu 4")}
{tabs(MT,0)}
<div style="display: flex; flex-direction: column; gap: 8px">{lvl("Tahap 1 · Pendek","Kalimat ≤ 7 kata, suara agak pelan")}{lvl("Tahap 2 · Sedang","Kalimat 8–12 kata, suara normal")}{lvl("Tahap 3 · Panjang & cepat","Ucapan cepat (gonna, wanna), suara normal/cepat",True)}</div>
{hint("10 kalimat dari Kosakata minggu 1–4 dan dialog Skenario. Tahap berikutnya terbuka kalau akurasimu ≥ 80%.")}
""")}{bottom(primary("Mulai tahap 3"), 68)}{nav("Lainnya")}""")
S["Dikte"]=("Usulan · Dikte · mendengar", f"""{focus("Dikte · Tahap 2", meta("Kalimat 1 / 10"))}{wrap(f"""
{bar(10)}
<div style="display: flex; flex-direction: column; align-items: center; gap: 8px">{playing(88)}{nowplaying("Sedang diputar")}<div style="display: flex; gap: 8px; padding-top: 8px">{ghost("Putar lagi")}{ghost("Pelan")}</div></div>
<div style="display: flex; flex-direction: column; gap: 8px"><label for="dk" style="font-size: 13px; font-weight: 800; color: {INK2}">Tulis yang kamu dengar</label>{field("Ketik kalimatnya di sini","dk")}{hint("Huruf besar, tanda baca, singkatan (I'm = I am) dan angka (5 = five) tidak dihitung salah.")}</div>
""")}{bottom(primary("Periksa"))}""")
def wchip(t, kind=""):
    if kind=="bad": return f'<span style="padding: 4px 8px; border-radius: 8px; background: {BADBG}; color: {BAD}; font-weight: 800">{t}</span>'
    if kind=="miss": return f'<span style="padding: 4px 8px; border-radius: 8px; background: {SUNK}; color: {INK2}; font-weight: 800">___</span>'
    return f'<span style="padding: 4px 0; font-weight: 700">{t}</span>'
S["DikteHasil"]=("Usulan · Dikte · hasil", f"""{focus("Dikte · Tahap 2", meta("Kalimat 1 / 10"))}{wrap(f"""
{bar(10)}
<div style="display: flex; align-items: baseline; gap: 10px"><span style="font-size: 36px; line-height: 44px; font-weight: 800">80%</span><span style="font-weight: 700; color: {INK2}">8 dari 10 kata benar</span></div>
{card(f'''<div style="display: flex; flex-wrap: wrap; gap: 6px; align-items: center; font-size: 17px">{wchip("I")}{wchip("usually")}{wchip("take")}{wchip("a","bad")}{wchip("bus")}{wchip("to")}{wchip("","miss")}{wchip("office")}{wchip("every")}{wchip("morning")}</div>{hint("Kata merah salah, ___ = ada yang terlewat.")}''', gap=12)}
<button type="button" style="display: flex; align-items: center; gap: 8px; min-height: 44px; padding: 0; border: 0; background: none; color: {EDGE}; font-weight: 700">{icon(I_PLAY,16,EDGE)} Dengar lagi</button>
""")}{bottom(f'<div style="display: flex; gap: 8px"><button type="button" style="flex: 1; height: 52px; border: 1px solid {LINE}; border-radius: 14px; background: #ffffff; color: {INK}; font-weight: 800">Lihat jawaban</button><button type="button" style="flex: 1; height: 52px; border: 0; border-radius: 14px; background: {ACC}; color: #ffffff; font-weight: 800">Coba lagi</button></div>')}""")
S["MenyimakDengar"]=("Usulan · Menyimak · Dengar & jawab", f"""{topbar()}{wrap(f"""
{h1("Menyimak","Pre-intermediate · Minggu 4")}
{tabs(MT,1)}
{card(f'''<span style="font-size: 13px; font-weight: 800; color: {EDGE}">Dialog · 1 menit</span><span style="font-size: 20px; line-height: 26px; font-weight: 800">At the station</span>
<div style="display: flex; flex-direction: column; align-items: center; gap: 4px">{playing(44)}{nowplaying("Sedang diputar")}</div>
<div style="display: flex; flex-direction: column; gap: 6px"><div style="height: 8px; border-radius: 4px; background: #ffffff; overflow: hidden"><div style="width: 30%; height: 8px; background: {ACC}"></div></div><div style="display: flex; justify-content: space-between; font-size: 13px; font-weight: 700; color: {INK2}"><span>0:18 / 1:02</span><span>Kecepatan 1×</span></div></div>''', TINT, TINT, 8)}
<div style="display: flex; flex-direction: column; gap: 10px">{label("Pertanyaan 1 dari 3")}<span style="font-size: 17px; line-height: 24px; font-weight: 800">When does the train leave?</span>{option("A","At nine")}{option("B","At ten")}{option("C","At eleven")}</div>
""")}{nav("Lainnya")}""")

# ---- Progres: tiga tab ----
PT=["Ringkasan","Rincian","Riwayat"]
def stat2(n, t): return f'<div style="border-radius: 14px; background: {SUNK}; padding: 12px 14px; display: flex; flex-direction: column"><span style="font-size: 26px; line-height: 32px; font-weight: 800">{n}</span><span style="font-size: 13px; line-height: 18px; color: {INK2}; font-weight: 600">{t}</span></div>'
SH=["#eef1f4","#c9dafc","#7da6ff","#2f6fed"]
def heat():
    cells=""
    for r in range(7):
        for c in range(12):
            v = 0 if c<6 else (c*7+r*3+c*r)%4
            if c==11 and r>3: v=0
            cells+=f'<span style="width: 20px; height: 20px; border-radius: 5px; background: {SH[v]}"></span>'
    return f'<div role="img" aria-label="Kalender aktivitas 12 minggu terakhir" style="display: grid; grid-template-columns: repeat(12, 20px); gap: 6px; justify-content: space-between">{cells}</div>'
S["Progres"]=("Usulan · Progres · Ringkasan", f"""{topbar()}{wrap(f"""
{h1("Progres")}
{tabs(PT,0)}
<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px">{stat2("0","hari berturut-turut")}{stat2("580","menit, 7 hari terakhir")}{stat2("1317","kata hafal")}{stat2("0","kartu jatuh tempo hari ini")}</div>
<div style="display: flex; flex-direction: column">{label("Fokus minggu ini")}{row("Latih Memilih tense","Akurasimu 76% dari 452 soal")}{row("Betulkan kesalahan Tense","15 kesalahan aktif di Kesalahanku")}{row("Latih bunyi vokal panjang · pendek","Baru 40% benar dari 5 soal","",True)}</div>
<div style="display: flex; flex-direction: column; gap: 10px">{label("Kalender aktivitas · 12 minggu terakhir")}{heat()}</div>
""", gap=14)}{nav("Lainnya")}""")
def acc_row(name, pct, n): return f'<a href="#" style="display: flex; flex-direction: column; gap: 6px; padding: 10px 0; color: {INK}; text-decoration: none"><span style="display: flex; justify-content: space-between; font-weight: 700"><span>{name}</span><span style="color: {INK2}">{pct}% · {n} soal</span></span>{bar(pct)}</a>'
def min_row(name, m, pct): return f'<div style="display: flex; align-items: center; gap: 10px; min-height: 32px"><span style="width: 84px; font-weight: 700; flex: none">{name}</span><div style="flex: 1">{bar(pct)}</div><span style="width: 72px; text-align: right; font-size: 13px; font-weight: 700; color: {INK2}; flex: none">{m} menit</span></div>'
S["ProgresRincian"]=("Usulan · Progres · Rincian", f"""{topbar()}{wrap(f"""
{h1("Progres")}
{tabs(PT,1)}
<div style="display: flex; flex-direction: column">{label("Akurasi per topik grammar · ketuk untuk berlatih")}{acc_row("Kata sambung",20,5)}{acc_row("In / On / At",60,5)}{acc_row("Memilih tense",76,452)}{acc_row("Bertanya",93,120)}{acc_row("Kata bantu",95,40)}</div>
<div style="display: flex; flex-direction: column; gap: 4px">{label("Menit belajar per skill · 7 hari terakhir")}{min_row("Kosakata",436,100)}{min_row("Grammar",68,16)}{min_row("Bacaan",19,5)}{min_row("Menyimak",6,2)}{min_row("Bicara",2,1)}</div>
{hint("Di bawahnya: grafik Kata hafal per minggu dan Retensi Ulang.")}
""", gap=14)}{nav("Lainnya")}""")
S["ProgresRiwayat"]=("Usulan · Progres · Riwayat", f"""{topbar()}{wrap(f"""
{h1("Progres")}
{tabs(PT,2)}
<div style="display: flex; flex-direction: column">{label("Ujian akhir level")}{row("Pemula · 20 Nov 2026","Kosakata 12/15 · Grammar 11/15 · Menyimak 6/10",redmeta("73% · belum lulus"))}{row("Pemula · 18 Nov 2026","Kosakata 13/15 · Grammar 8/15 · Menyimak 8/10",redmeta("73% · belum lulus"),True)}</div>
<div style="display: flex; flex-direction: column">{label("Checkpoint mingguan")}{row("Pre-intermediate · minggu 6","Tes cepat 5/20 · main peran 0 menit",meta("Belum lolos"))}{row("Pre-intermediate · minggu 3","Tes cepat belum dicoba · main peran 20 menit",meta("Belum lolos"))}{row("Pemula · minggu 2","Tes cepat 20/20 · main peran 0 menit",meta("Belum lolos"),True)}</div>
<div style="display: flex; flex-direction: column">{label("Tes penempatan")}{row("30 Nov 2026","Hasil: Pemula minggu 1",meta(""),True)}</div>
""", gap=14)}{nav("Lainnya")}""")

# ---- Lainnya: kelompok seperti aslinya ----
S["Lainnya"]=("Usulan · Lainnya", f"""{topbar()}{wrap(f"""
{h1("Lainnya")}
<div style="display: flex; flex-direction: column">{label("Latihan")}{row("Menyimak","Dikte, dengar & jawab, bunyi mirip")}{row("Grammar","Panduan & latihan soal")}{row("Skenario","Percakapan & main peran","",True)}</div>
<div style="display: flex; flex-direction: column">{label("Rujukan")}{row("Pelafalan")}{row("Kesalahan umum")}{row("Cheat sheet","","",True)}</div>
<div style="display: flex; flex-direction: column">{label("Kamu")}{row("Progres")}{row("Tes penempatan")}{row("Pengaturan","Tema, suara, ekspor & impor progres","",True)}</div>
""", gap=12)}{nav("Lainnya")}""")

# ================= Layar pelengkap (3 Des, sore) =================
def opt2(letter, text, state=""):
    bd, bg, c, tag = LINE, "#ffffff", INK, ""
    if state=="ok": bd, bg, c, tag = "#7fcb9c", OKBG, OK, "Benar"
    if state=="bad": bd, bg, c, tag = "#f0b4ae", BADBG, BAD, "Pilihanmu"
    t = f'<span style="font-size: 12px; font-weight: 800; color: {c}">{tag}</span>' if tag else ""
    return f'<button type="button" style="flex: 1; min-height: 88px; padding: 12px; border: 1px solid {bd}; border-radius: 16px; background: {bg}; color: {INK}; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px"><span style="font-size: 22px; font-weight: 800">{text}</span>{t}</button>'
def listen(t): return f'<button type="button" style="flex: 1; height: 48px; padding: 0 14px; border: 1px solid {LINE}; border-radius: 12px; background: #ffffff; color: {INK}; font-weight: 700; display: flex; align-items: center; justify-content: space-between">{t}{icon(I_SPK,18,ACC)}</button>'
def two(a, b): return f'<div style="display: flex; gap: 8px"><button type="button" style="flex: 1; height: 52px; border: 1px solid {LINE}; border-radius: 14px; background: #ffffff; color: {INK}; font-weight: 800">{a}</button><button type="button" style="flex: 1; height: 52px; border: 0; border-radius: 14px; background: {ACC}; color: #ffffff; font-weight: 800">{b}</button></div>'
def score(n, sub):
    fs, lh = (44, 52) if len(n) <= 10 else (28, 36)
    return f'<div style="display: flex; flex-direction: column; align-items: center; gap: 2px; padding: 12px 0; text-align: center"><span style="font-size: {fs}px; line-height: {lh}px; font-weight: 800">{n}</span><span style="font-weight: 700; color: {INK2}">{sub}</span></div>'

# ---- Menyimak: Bunyi mirip ----
S["BunyiMirip"]=("Usulan · Bunyi mirip", f"""{focus("Bunyi mirip · Tahap 1", meta("Soal 1 / 20"))}{wrap(f"""
{bar(5)}
<div style="display: flex; flex-direction: column; align-items: center; gap: 8px">{playing(72)}<div style="display: flex; gap: 8px">{ghost("Putar lagi")}{ghost("Pelan")}</div></div>
<div style="display: flex; flex-direction: column; gap: 10px">{label("Kata mana yang kamu dengar?")}<div style="display: flex; gap: 10px">{opt2("A","seat","bad")}{opt2("B","sheet","ok")}</div></div>
<div style="display: flex; flex-direction: column; gap: 8px">{label("Bandingkan bunyinya")}<div style="display: flex; gap: 8px">{listen("sheet")}{listen("seat")}</div></div>
""")}{bottom(primary("Lanjut"))}""")

# ---- Ulang: tiga keadaan lagi ----
S["UlangLupa"]=("Usulan · Ulang · belum tahu", f"""{topbar()}{wrap(f"""
{ulang_head("12")}
{card(f'''<span style="font-size: 13px; font-weight: 800; color: {BAD}">Belum tahu. Ini jawabannya.</span>{hint("melakukan")}<div style="display: flex; align-items: center; gap: 10px"><span style="font-size: 36px; line-height: 44px; font-weight: 800">do</span>{iconbtn(I_SPK,"Dengarkan",ACC)}<span style="font-size: 14px; color: {INK2}">/du/</span></div>{say("What do you do on weekends?","Kamu ngapain saja di akhir pekan?",False)}
<div style="display: flex; gap: 20px"><a href="#" style="min-height: 44px; display: flex; align-items: center; font-size: 14px; font-weight: 700">Penjelasan lengkap</a><a href="#" style="min-height: 44px; display: flex; align-items: center; font-size: 14px; font-weight: 700">Tanya AI</a></div>''', gap=8)}
""")}{bottom(primary("Lanjut")+f'<span style="align-self: center; font-size: 13px; color: {INK2}; font-weight: 600">Muncul lagi besok, mulai dari awal</span>', 68)}{nav("Ulang")}""")
S["UlangSalah"]=("Usulan · Ulang · kartu kesalahan", f"""{topbar()}{wrap(f"""
{ulang_head("9")}
{card(f'''{hint("Kesalahanmu · dari Ujian")}<span style="font-size: 13px; font-weight: 800; color: {BAD}">Bagian yang ditandai salah</span><span style="font-size: 24px; line-height: 32px; font-weight: 800">pulang-pergi kerja = <span style="color: {BAD}; text-decoration: underline wavy {BAD}; text-underline-offset: 5px">comute</span></span><a href="#" style="min-height: 44px; display: flex; align-items: center; font-size: 14px; font-weight: 700">Lihat aturannya</a>''', SUNK, SUNK, 6)}
<div style="display: flex; flex-direction: column; gap: 8px"><label for="us" style="font-size: 13px; font-weight: 800; color: {INK2}">Tulis versi yang benar</label><div style="display: flex; gap: 8px">{field("Ketik di sini","us")}<button type="button" aria-label="Jawab dengan suara" style="width: 52px; height: 52px; border: 1px solid {LINE}; border-radius: 12px; background: #ffffff; display: flex; align-items: center; justify-content: center; flex: none">{icon(I_MIC,20,ACC)}</button></div></div>
""")}{bottom(primary("Periksa"), 68)}{nav("Ulang")}""")
S["UlangDikte"]=("Usulan · Ulang · kartu dikte", f"""{topbar()}{wrap(f"""
{ulang_head("11")}
{card(f'''{hint("Kesalahanmu · dari Dikte")}<div style="display: flex; flex-direction: column; align-items: center; gap: 8px">{playing(60)}<div style="display: flex; gap: 8px">{ghost("Putar lagi")}{ghost("Pelan")}</div></div>''', SUNK, SUNK, 6)}
<div style="display: flex; flex-direction: column; gap: 8px"><label for="ud" style="font-size: 13px; font-weight: 800; color: {INK2}">Tulis yang kamu dengar</label>{field("Ketik kalimatnya di sini","ud")}</div>
""")}{bottom(primary("Periksa"), 68)}{nav("Ulang")}""")

# ---- Layar hasil ----
S["TesCepatHasil"]=("Usulan · Tes cepat · hasil", f"""{focus("Tes cepat · Minggu 4")}{wrap(f"""
{score("17 / 20","Lolos · butuh 16 benar")}
<div style="display: flex; flex-direction: column">{label("Yang masih salah")}{row("count on","mengandalkan")}{row("put off","menunda")}{row("run out of","kehabisan","",True)}</div>
""")}{bottom(two("Ulangi tes","Selesai"))}""")
S["LatihanHasil"]=("Usulan · Latihan soal · hasil", f"""{focus("Kata bantu · Set 1")}{wrap(f"""
{score("18 / 20","Pilihan ganda · akurasi 90%")}
<div style="border-radius: 14px; background: {OKBG}; padding: 12px 14px; display: flex; flex-direction: column; gap: 2px"><span style="font-weight: 800; color: {OK}">Tahap 2 terbuka</span><span style="font-size: 14px; line-height: 20px">Akurasimu sudah di atas 80%. Lanjut ke Susun kata.</span></div>
<div style="display: flex; flex-direction: column">{label("Yang masih salah")}{row("She doesn't agree.","Kamu memilih: She isn't agree.")}{row("Are they at the office?","Kamu memilih: Do they at the office?","",True)}</div>
""")}{bottom(two("20 soal baru","Lanjut tahap 2"))}""")
S["MainPeranHasil"]=("Usulan · Main peran · ringkasan", f"""{focus("Ringkasan · Daily standup")}{wrap(f"""
<div style="border-radius: 14px; background: {OKBG}; padding: 12px 14px; display: flex; flex-direction: column; gap: 2px"><span style="font-weight: 800; color: {OK}">Misi tercapai</span><span style="font-size: 14px; line-height: 20px">Kamu melaporkan pekerjaan kemarin, rencana hari ini, dan satu kendala.</span></div>
<div style="display: flex; flex-direction: column">{label("3 koreksi · tersimpan ke Kesalahanku")}
{fix("Yesterday I fix the login bug.","Yesterday I fixed the login bug.","yesterday → bentuk lampau")}{fix("I will working on the report.","I will work on the report.","setelah will → kata kerja dasar")}{fix("I have a problem in database.","I have a problem with the database.","problem + with")}</div>
""")}{bottom(two("Lihat transkrip","Selesai"))}""")
S["SkenarioRiwayat"]=("Usulan · Riwayat main peran", f"""{focus("Riwayat main peran")}{wrap(f"""
{hint("Sesi yang sudah selesai, lengkap dengan transkrip dan ringkasannya. Menyimpan 50 sesi terakhir.")}
<div style="display: flex; flex-direction: column">{row("Daily standup","Hari ini · 12 giliran · 3 koreksi",meta("Tercapai"))}{row("Ordering food","Kemarin · 6 giliran · 1 koreksi",meta("Tercapai"))}{row("Job interview","Senin, 30 Nov · 12 giliran · 5 koreksi",meta("Belum"),True)}</div>
""")}""")

# ---- Grammar: tab Jebakan; Kesalahan: Kuis; Cheat sheet: aturan ----
S["GrammarJebakan"]=("Usulan · Grammar · Jebakan", f"""{topbar()}{wrap(f"""
<button type="button" style="display: flex; align-items: center; gap: 6px; padding: 0; min-height: 44px; border: 0; background: none; color: {INK}; text-align: left"><span style="display: flex; flex-direction: column"><span style="font-size: 13px; color: {INK2}; font-weight: 600">Grammar · Mulai dari sini</span><span style="font-size: 22px; line-height: 28px; font-weight: 800">Kata bantu: be atau do?</span></span>{icon(I_DOWN,18,INK2)}</button>
<div role="tablist" style="display: flex; gap: 4px; padding: 4px; border-radius: 14px; background: {SUNK}">{tab("Penjelasan")}{tab("Jebakan",True)}</div>
<div style="display: flex; flex-direction: column">{fix("I am agree.","I agree.","agree kata kerja → tanpa be")}{fix("She is live in Bogor.","She lives in Bogor.","live kata kerja → tanpa be, tambah -s")}{fix("I don't busy.","I'm not busy.","busy kata sifat → be + not")}{fix("I am work now.","I'm working now.","be + kata kerja harus -ing")}</div>
""")}{bottom(primary("Latihan soal · Set 1 dari 5"), 68)}{nav("Lainnya")}""")
S["KesalahanKuis"]=("Usulan · Kesalahan umum · Kuis", f"""{focus("Kuis kesalahan umum", meta("Soal 1 / 10"))}{wrap(f"""
{bar(10)}
<span style="font-size: 20px; line-height: 26px; font-weight: 800">Mana kalimat yang benar?</span>
<div style="display: flex; flex-direction: column; gap: 10px">{option("A","I'd like to make a complaint.","ok")}{option("B","I want to make a complaint to you.")}</div>
<div style="border-radius: 14px; background: {OKBG}; padding: 12px 14px; display: flex; flex-direction: column; gap: 2px"><span style="font-weight: 800; color: {OK}">Benar</span><span style="font-size: 14px; line-height: 20px">I'd like to lebih sopan daripada I want to, dan complaint tidak perlu "to you".</span></div>
""")}{bottom(primary("Soal berikutnya"))}""")
def pola(w, p, en, idn): return f'<div style="display: flex; flex-direction: column; gap: 2px; padding: 10px 0; border-bottom: 1px solid {LINE}"><span style="display: flex; justify-content: space-between; gap: 8px"><span style="font-weight: 800">{w}</span><span style="font-weight: 700; color: {EDGE}">{p}</span></span><span style="font-size: 14px; line-height: 20px">{en}</span><span style="font-size: 13px; line-height: 18px; color: {INK2}">{idn}</span></div>'
S["CheatAturan"]=("Usulan · Cheat sheet · aturan", f"""{focus("Kalimat pasif (di-)")}{wrap(f"""
{lead("Pakai pasif kalau yang penting barangnya atau kejadiannya, bukan siapa yang melakukan. Polanya selalu be + V3.")}
<div style="display: flex; flex-direction: column">{pola("Sekarang","am/is/are + V3","The shirts are made in Bandung.","Kaus itu dibuat di Bandung.")}{pola("Sedang","am/is/are being + V3","Your order is being packed.","Pesananmu sedang dikemas.")}{pola("Lampau","was/were + V3","The shirt was printed yesterday.","Kausnya dicetak kemarin.")}{pola("Akan","will be + V3","It will be sent tomorrow.","Itu akan dikirim besok.")}{pola("Sudah","has/have been + V3","The order has been sent.","Pesanannya sudah dikirim.")}</div>
<div style="display: flex; flex-direction: column; gap: 4px"><span style="font-weight: 800">Aturan 1. be ikut waktu, V3 tetap.</span>{hint("Yang berubah hanya be. Tanpa be, artinya jadi aktif.")}</div>
""", gap=14)}""")

# ---- Pengaturan, Tema, Suara ----
S["Pengaturan"]=("Usulan · Pengaturan", f"""{focus("Pengaturan")}{wrap(f"""
<div style="display: flex; flex-direction: column">{label("Tampilan & suara")}{row("Tema","Buku tulis")}{row("Suara pengucap","Heart · wanita · US · kecepatan normal","",True)}</div>
<div style="display: flex; flex-direction: column">{label("Data belajar")}{row("Ekspor progres","Simpan cadangan ke file")}{row("Impor progres","Pulihkan dari file cadangan","",True)}</div>
<div style="display: flex; flex-direction: column">{label("Bantuan")}{row("Lihat panduan","Tur singkat cara memakai aplikasi","",True)}</div>
""")}""")
def radio(name, sub, cols, on=False):
    bd = "#b9cdf7" if on else LINE; bg = TINT if on else "#ffffff"
    dot = f'<span style="width: 20px; height: 20px; border-radius: 10px; border: 2px solid {ACC if on else INK2}; display: flex; align-items: center; justify-content: center; flex: none">{f"<span style=\"width: 10px; height: 10px; border-radius: 5px; background: {ACC}\"></span>" if on else ""}</span>'
    sw = "".join(f'<span style="width: 18px; height: 18px; border-radius: 9px; background: {c}; border: 1px solid {LINE}; margin-left: -6px"></span>' for c in cols)
    return f'<button type="button" role="radio" aria-checked="{"true" if on else "false"}" style="display: flex; align-items: center; gap: 12px; min-height: 60px; padding: 8px 14px; border: 1px solid {bd}; border-radius: 14px; background: {bg}; color: {INK}; text-align: left; width: 100%">{dot}<span style="flex: 1; display: flex; flex-direction: column"><span style="font-weight: 800">{name}</span><span style="font-size: 13px; line-height: 18px; color: {INK2}">{sub}</span></span><span style="display: flex; padding-left: 6px">{sw}</span></button>'
S["Tema"]=("Usulan · Tema", f"""{focus("Tema")}{wrap(f"""
<div role="radiogroup" aria-label="Tema" style="display: flex; flex-direction: column; gap: 8px">{radio("Terang","Putih bersih dengan aksen biru",["#ffffff","#2b3440","#2f6fed"])}{radio("Gelap","Nyaman untuk belajar malam hari",["#14181e","#e7eaf0","#7da6ff"])}{radio("Retro","Krem dan cokelat, seperti poster lama",["#f3e9d2","#2e211b","#3d736b"])}{radio("Buku tulis","Kertas bergaris dan tulisan tangan",["#fffdf7","#2b3440","#35548f"],True)}{radio("Ikuti sistem","Gelap atau Terang, mengikuti HP-mu",["#ffffff","#14181e","#7da6ff"])}</div>
""")}""")
S["Suara"]=("Usulan · Suara pengucap", f"""{focus("Suara pengucap")}{wrap(f"""
<div style="display: flex; flex-direction: column; gap: 8px"><label for="sv" style="font-size: 13px; font-weight: 800; color: {INK2}">Suara</label><div style="position: relative"><select id="sv" style="width: 100%; height: 52px; padding: 0 44px 0 14px; border: 1px solid {LINE}; border-radius: 12px; background: #ffffff; color: {INK}; font: inherit; font-weight: 700; appearance: none"><option>Heart · wanita · US</option></select><span style="position: absolute; right: 14px; top: 17px">{icon(I_DOWN,18,INK2)}</span></div></div>
<div style="display: flex; flex-direction: column; gap: 8px">{label("Kecepatan bicara")}<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px">{seg("Pelan")}{seg("Agak pelan")}{seg("Normal",True)}{seg("Cepat")}</div></div>
<button type="button" style="display: flex; align-items: center; gap: 8px; min-height: 44px; padding: 0; border: 0; background: none; color: {EDGE}; font-weight: 700">{icon(I_PLAY,16,EDGE)} Dengar contoh</button>
<div style="border-radius: 14px; background: {OKBG}; padding: 12px 14px; display: flex; flex-direction: column; gap: 2px"><span style="font-weight: 800; color: {OK}">Siap dipakai</span><span style="font-size: 14px; line-height: 20px">Suara dibuat langsung di HP-mu. Diunduh sekali (± 90 MB), lalu tersimpan.</span></div>
""")}""")

# ---- Tema dengan pratinjau ----
def radio_s(name, cols, on=False):
    bd = "#b9cdf7" if on else LINE; bg = TINT if on else "#ffffff"
    dot = f'<span style="width: 20px; height: 20px; border-radius: 10px; border: 2px solid {ACC if on else INK2}; display: flex; align-items: center; justify-content: center; flex: none">{f"<span style=\"width: 10px; height: 10px; border-radius: 5px; background: {ACC}\"></span>" if on else ""}</span>'
    sw = "".join(f'<span style="width: 18px; height: 18px; border-radius: 9px; background: {c}; border: 1px solid {LINE}; margin-left: -6px"></span>' for c in cols)
    return f'<button type="button" role="radio" aria-checked="{"true" if on else "false"}" style="display: flex; align-items: center; gap: 12px; height: 52px; padding: 0 14px; border: 1px solid {bd}; border-radius: 14px; background: {bg}; color: {INK}; text-align: left; width: 100%">{dot}<span style="flex: 1; font-weight: 800">{name}</span><span style="display: flex; padding-left: 6px">{sw}</span></button>'
BK="#35693f"; BKL="#c9bfa5"
preview=f"""<div aria-label="Pratinjau tema Buku tulis" style="border: 2px solid {BKL}; border-radius: 6px; background: #fffdf7 repeating-linear-gradient(#fffdf7 0 31px, #dfe6f5 31px 32px); box-shadow: 4px 4px 0 #e2dac6; padding: 14px 16px 16px; display: flex; flex-direction: column; gap: 6px; font-family: 'Patrick Hand', cursive; color: #2b3440">
<span style="font-size: 13px; letter-spacing: 1.5px; color: {BK}">PRE-INTERMEDIATE · MINGGU 1</span>
<div style="display: flex; align-items: center; gap: 10px"><span style="font-family: Caveat, cursive; font-size: 38px; line-height: 40px; font-weight: 700">have</span><span style="width: 34px; height: 34px; border-radius: 17px; background: #fdec8b; border: 2px solid #2b3440; display: flex; align-items: center; justify-content: center">{icon(I_SPK,16,"#2b3440")}</span><span style="font-size: 16px">/hæv/</span></div>
<span style="font-size: 19px">punya / memiliki</span>
<span style="font-size: 17px; color: #5d6b7a">I have two brothers.</span>
<div style="display: flex; gap: 10px; padding-top: 6px"><span style="height: 40px; padding: 0 18px; border-radius: 6px; background: {BK}; color: #ffffff; font-size: 18px; display: flex; align-items: center; box-shadow: 3px 3px 0 #cfc7b0">Hafal</span><span style="height: 40px; padding: 0 16px; border-radius: 6px; background: #fffdf7; border: 2px solid #2b3440; font-size: 18px; display: flex; align-items: center; box-shadow: 3px 3px 0 #cfc7b0">Tes cepat</span></div>
</div>"""
S["Tema"]=("Usulan · Tema", f"""{focus("Tema")}{wrap(f"""
<div role="radiogroup" aria-label="Tema" style="display: flex; flex-direction: column; gap: 8px">{radio_s("Terang",["#ffffff","#2b3440","#2f6fed"])}{radio_s("Gelap",["#14181e","#e7eaf0","#7da6ff"])}{radio_s("Retro",["#f3e9d2","#2e211b","#3d736b"])}{radio_s("Buku tulis",["#fffdf7","#2b3440",BK],True)}{radio_s("Ikuti sistem",["#ffffff","#14181e","#7da6ff"])}</div>
<div style="display: flex; flex-direction: column; gap: 10px">{label("Pratinjau · Buku tulis")}{preview}{hint("Kertas bergaris dan tulisan tangan, seperti buku catatan. Tema langsung dipakai saat dipilih.")}</div>
""")}""")

# ---- Suara pengucap dengan visual contoh ----
S["Suara"]=("Usulan · Suara pengucap", f"""{focus("Suara pengucap")}{wrap(f"""
<div style="display: flex; flex-direction: column; gap: 8px"><label for="sv" style="font-size: 13px; font-weight: 800; color: {INK2}">Suara</label><div style="position: relative"><select id="sv" style="width: 100%; height: 52px; padding: 0 44px 0 14px; border: 1px solid {LINE}; border-radius: 12px; background: #ffffff; color: {INK}; font: inherit; font-weight: 700; appearance: none"><option>Heart · wanita · US</option></select><span style="position: absolute; right: 14px; top: 17px">{icon(I_DOWN,18,INK2)}</span></div></div>
<div style="display: flex; flex-direction: column; gap: 8px">{label("Kecepatan bicara")}<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px">{seg("Pelan")}{seg("Agak pelan")}{seg("Normal",True)}{seg("Cepat")}</div></div>
<div style="border-radius: 18px; background: {TINT}; padding: 8px 16px 18px; display: flex; flex-direction: column; align-items: center; gap: 6px">
{playing(72,"Putar contoh lagi")}
{nowplaying("Sedang memutar contoh")}
<span style="font-size: 18px; line-height: 26px; font-weight: 800; text-align: center">Hi! Let's practice English together.</span>
<span style="font-size: 13px; color: {INK2}; font-weight: 600">Heart · wanita · US · kecepatan normal</span>
</div>
<div style="display: flex; align-items: flex-start; gap: 8px">{icon(I_CHECK,18,OK)}<span style="font-size: 13px; line-height: 18px; color: {INK2}"><b style="color: {OK}">Siap dipakai.</b> Suara dibuat langsung di HP-mu. Diunduh sekali (± 90 MB), lalu tersimpan.</span></div>
""")}""")

# ---- Token, panduan awal, unduh suara ----
S["Token"]=("Usulan · Masukkan token", f"""<div style="height: 844px; box-sizing: border-box; padding: 0 24px 40px; display: flex; flex-direction: column; justify-content: center; gap: 28px">
<div style="display: flex; flex-direction: column; gap: 6px"><span style="font-size: 34px; line-height: 40px; font-weight: 800">Good<span style="color: {ACC}">English</span></span><span style="font-size: 15px; color: {INK2}; font-weight: 600">Belajar bahasa Inggris sedikit setiap hari.</span></div>
<div style="display: flex; flex-direction: column; gap: 10px">
<label for="tk" style="font-size: 20px; line-height: 26px; font-weight: 800">Masukkan token akses</label>
<input id="tk" type="text" placeholder="ge_..." autocomplete="off" style="height: 56px; padding: 0 16px; border: 2px solid {ACC}; border-radius: 14px; font: inherit; font-size: 17px; font-weight: 700; color: {INK}; letter-spacing: 0.5px">
{hint("Token diberikan oleh admin. Progres belajarmu tersimpan di token ini, jadi bisa dilanjutkan dari perangkat lain.")}
</div>
{primary("Masuk")}
</div>""")
def dots(n, on): return '<div style="display: flex; gap: 6px; align-items: center">'+"".join(f'<span style="width: {18 if i==on else 6}px; height: 6px; border-radius: 3px; background: {ACC if i==on else LINE}"></span>' for i in range(n))+'</div>'
def coach(title, text, on, first=False):
    back = "" if first else f'<button type="button" style="height: 48px; padding: 0 18px; border: 1px solid {LINE}; border-radius: 12px; background: #ffffff; color: {INK}; font-weight: 700">Kembali</button>'
    return f"""<div role="dialog" aria-label="{title}" style="position: absolute; left: 0; right: 0; bottom: 0; background: #ffffff; border-radius: 22px 22px 0 0; padding: 18px 20px 24px; display: flex; flex-direction: column; gap: 12px; box-shadow: 0 -8px 24px rgba(27,34,43,0.18)">
<div style="display: flex; align-items: center; justify-content: space-between">{dots(7,on)}<button type="button" style="min-height: 44px; padding: 0; border: 0; background: none; color: {INK2}; font-weight: 700; font-size: 14px">Lewati panduan</button></div>
<h2 style="margin: 0; font-size: 20px; line-height: 26px; font-weight: 800">{title}</h2>
<span style="font-size: 15px; line-height: 22px; color: {INK2}">{text}</span>
<div style="display: flex; gap: 8px; padding-top: 4px">{back}<button type="button" style="flex: 1; height: 48px; border: 0; border-radius: 12px; background: {ACC}; color: #ffffff; font-weight: 800">Lanjut</button></div></div>"""
DIM="rgba(27,34,43,0.55)"
S["Onboard1"]=("Usulan · Panduan awal · 1", f"""{rencana_body()}<div style="position: absolute; inset: 0; background: {DIM}"></div>{coach("Selamat datang di GoodEnglish","Panduan singkat ini menunjukkan tempat-tempat penting. Bisa dilewati kapan saja, dan bisa dibuka lagi dari Lainnya › Pengaturan.",0,True)}""")
S["Onboard2"]=("Usulan · Panduan awal · 2", f"""{rencana_body()}
<div style="position: absolute; left: 0; right: 0; top: 0; height: 228px; background: {DIM}"></div><div style="position: absolute; left: 0; right: 0; top: 426px; bottom: 0; background: {DIM}"></div><div style="position: absolute; left: 0; width: 10px; top: 228px; height: 198px; background: {DIM}"></div><div style="position: absolute; right: 0; width: 10px; top: 228px; height: 198px; background: {DIM}"></div>
<div aria-hidden="true" style="position: absolute; left: 10px; right: 10px; top: 228px; height: 198px; border: 3px solid #ffffff; border-radius: 24px; box-sizing: border-box"></div>
{coach("Langkah hari ini","Mulai dari sini setiap hari. Kerjakan langkahnya berurutan; tombol birunya membawamu ke latihan berikutnya.",1)}""")
def suara_page(panel, note):
    return f"""{focus("Suara pengucap")}{wrap(f"""
<div style="display: flex; flex-direction: column; gap: 8px"><label for="sv" style="font-size: 13px; font-weight: 800; color: {INK2}">Suara</label><div style="position: relative"><select id="sv" style="width: 100%; height: 52px; padding: 0 44px 0 14px; border: 1px solid {LINE}; border-radius: 12px; background: #ffffff; color: {INK}; font: inherit; font-weight: 700; appearance: none"><option>Heart · wanita · US</option></select><span style="position: absolute; right: 14px; top: 17px">{icon(I_DOWN,18,INK2)}</span></div></div>
<div style="display: flex; flex-direction: column; gap: 8px">{label("Kecepatan bicara")}<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px">{seg("Pelan")}{seg("Agak pelan")}{seg("Normal",True)}{seg("Cepat")}</div></div>
{panel}{note}
""")}"""
I_DL='<path d="M12 4v11"></path><path d="m7 11 5 5 5-5"></path><path d="M5 20h14"></path>'
S["SuaraUnduh"]=("Usulan · Suara · sedang diunduh", suara_page(f"""<div style="border-radius: 18px; background: {TINT}; padding: 22px 16px; display: flex; flex-direction: column; align-items: center; gap: 12px">
<span style="width: 64px; height: 64px; border-radius: 32px; background: #ffffff; display: flex; align-items: center; justify-content: center">{icon(I_DL,28,ACC)}</span>
<span style="font-size: 18px; line-height: 24px; font-weight: 800">Mengunduh suara AI… 42%</span>
<div role="progressbar" aria-label="Unduhan suara AI" aria-valuenow="42" aria-valuemin="0" aria-valuemax="100" style="width: 100%; height: 8px; border-radius: 4px; background: #ffffff; overflow: hidden"><div style="width: 42%; height: 8px; border-radius: 4px; background: {ACC}"></div></div>
<span style="font-size: 13px; line-height: 18px; color: {INK2}; font-weight: 600; text-align: center">Diunduh sekali (± 90 MB), lalu tersimpan di HP-mu.</span>
</div>""", ""))
S["SuaraGagal"]=("Usulan · Suara · gagal dimuat", suara_page(f"""<div style="border-radius: 18px; background: {BADBG}; padding: 22px 16px; display: flex; flex-direction: column; align-items: center; gap: 10px">
<span style="font-size: 18px; line-height: 24px; font-weight: 800; color: {BAD}">Suara gagal dimuat</span>
<span style="font-size: 14px; line-height: 20px; text-align: center">Periksa koneksi internetmu, lalu coba putar contoh lagi.</span>
<button type="button" style="height: 48px; padding: 0 20px; border: 0; border-radius: 12px; background: {ACC}; color: #ffffff; font-weight: 800; display: flex; align-items: center; gap: 8px">{icon(I_PLAY,16,"#ffffff")} Putar contoh lagi</button>
</div>""", ""))

# ---- Kartu unduhan suara (muncul sendiri setelah masuk) ----
def toast(inner, role="status"):
    return f'<div role="{role}" style="position: absolute; left: 16px; right: 16px; bottom: 84px; background: #ffffff; border: 1px solid {LINE}; border-radius: 16px; box-shadow: 0 8px 24px rgba(27,34,43,0.18); padding: 14px 16px; display: flex; flex-direction: column; gap: 10px">{inner}</div>'
closeb = lambda name: f'<button type="button" aria-label="{name}" style="width: 44px; height: 44px; margin: -10px -10px -10px 0; border: 0; background: none; color: {INK2}; display: flex; align-items: center; justify-content: center; flex: none">{icon(I_X,18,INK2)}</button>'
S["ToastUnduh"]=("Usulan · Kartu unduh suara", rencana_body()+toast(f"""<div style="display: flex; align-items: flex-start; gap: 12px"><span style="width: 36px; height: 36px; border-radius: 18px; background: {TINT}; display: flex; align-items: center; justify-content: center; flex: none">{icon(I_DL,18,ACC)}</span><div style="flex: 1; display: flex; flex-direction: column; gap: 2px"><span style="font-weight: 800">Mengunduh suara AI… 42%</span><span style="font-size: 13px; line-height: 18px; color: {INK2}">± 90 MB, sekali saja. Aplikasi tetap bisa dipakai.</span></div>{closeb("Sembunyikan (unduhan tetap jalan)")}</div>
<div role="progressbar" aria-label="Unduhan suara AI" aria-valuenow="42" aria-valuemin="0" aria-valuemax="100" style="height: 8px; border-radius: 4px; background: {SUNK}; overflow: hidden"><div style="width: 42%; height: 8px; border-radius: 4px; background: {ACC}"></div></div>"""))
S["ToastSiap"]=("Usulan · Kartu suara siap", rencana_body()+toast(f"""<div style="display: flex; align-items: center; gap: 12px"><span style="width: 36px; height: 36px; border-radius: 18px; background: {OKBG}; display: flex; align-items: center; justify-content: center; flex: none">{icon(I_CHECK,18,OK)}</span><span style="flex: 1; font-weight: 800">Suara AI siap dipakai.</span></div>"""))
S["ToastGagal"]=("Usulan · Kartu unduh gagal", rencana_body()+toast(f"""<div style="display: flex; align-items: flex-start; gap: 12px"><div style="flex: 1; display: flex; flex-direction: column; gap: 2px"><span style="font-weight: 800; color: {BAD}">Suara AI gagal diunduh</span><span style="font-size: 13px; line-height: 18px; color: {INK2}">Periksa koneksi internetmu.</span></div>{closeb("Tutup")}</div>
<button type="button" style="height: 44px; border: 0; border-radius: 12px; background: {ACC}; color: #ffffff; font-weight: 800">Coba lagi</button>""", "alert"))

# ---- Suara: tanpa panel unduhan, cukup satu baris status ----
def sample_idle(): return f"""<div style="border-radius: 18px; background: {SUNK}; padding: 20px 16px; display: flex; flex-direction: column; align-items: center; gap: 8px">
<span aria-hidden="true" style="width: 64px; height: 64px; border-radius: 32px; background: #ffffff; border: 1px solid {LINE}; display: flex; align-items: center; justify-content: center">{icon(I_PLAY,24,INK2)}</span>
<span style="font-size: 18px; line-height: 26px; font-weight: 800; text-align: center; color: {INK2}">Hi! Let's practice English together.</span>
<span style="font-size: 13px; color: {INK2}; font-weight: 600">Heart · wanita · US · kecepatan normal</span>
</div>"""
S["SuaraUnduh"]=("Usulan · Suara · belum siap", suara_page(sample_idle(), f'<div style="display: flex; align-items: flex-start; gap: 8px">{icon(I_DL,18,INK2)}<span style="font-size: 13px; line-height: 18px; color: {INK2}"><b style="color: {INK}">Suara masih diunduh · 42%.</b> Contoh bisa diputar setelah selesai.</span></div>'))
S["SuaraGagal"]=("Usulan · Suara · gagal", suara_page(sample_idle(), f'<div style="display: flex; align-items: center; justify-content: space-between; gap: 12px"><span style="font-size: 13px; line-height: 18px; color: {INK2}"><b style="color: {BAD}">Suara gagal dimuat.</b> Periksa koneksi internetmu.</span><a href="#" style="min-height: 44px; display: flex; align-items: center; font-weight: 800; font-size: 14px; flex: none">Coba lagi</a></div>'))

# ---- Pasang aplikasi: tiga tempat ----
I_PHONE='<rect x="7" y="3" width="10" height="18" rx="2.5"></rect><path d="M11 17.5h2"></path>'
S["Onboard7"]=("Usulan · Panduan awal · 7 (pasang)", f"""{rencana_body()}<div style="position: absolute; inset: 0; background: {DIM}"></div>
<div role="dialog" aria-label="Pengaturan dan pasang aplikasi" style="position: absolute; left: 0; right: 0; bottom: 0; background: #ffffff; border-radius: 22px 22px 0 0; padding: 18px 20px 24px; display: flex; flex-direction: column; gap: 12px; box-shadow: 0 -8px 24px rgba(27,34,43,0.18)">
<div style="display: flex; align-items: center; justify-content: space-between; min-height: 44px">{dots(7,6)}</div>
<h2 style="margin: 0; font-size: 20px; line-height: 26px; font-weight: 800">Pengaturan</h2>
<span style="font-size: 15px; line-height: 22px; color: {INK2}">Di Lainnya › Pengaturan kamu bisa ganti tema, pilih suara, dan mengekspor progres untuk cadangan. Panduan ini juga bisa dibuka lagi dari sana.</span>
<div style="border-radius: 14px; background: {SUNK}; padding: 12px 14px; display: flex; align-items: flex-start; gap: 12px"><span style="flex: none; padding-top: 2px">{icon(I_PHONE,22,ACC)}</span><span style="display: flex; flex-direction: column; font-size: 14px; line-height: 20px"><span><b>GoodEnglish bisa dipasang di HP-mu.</b> Bisa dibuka langsung dari layar utama, seperti aplikasi biasa.</span><span style="display: flex; align-items: center; gap: 12px; flex-wrap: wrap"><a href="#" style="min-height: 44px; display: flex; align-items: center; font-weight: 800">Pasang sekarang</a><span style="font-size: 13px; color: {INK2}">atau nanti dari Pengaturan</span></span></span></div>
<div style="display: flex; gap: 8px; padding-top: 4px"><button type="button" style="height: 48px; padding: 0 18px; border: 1px solid {LINE}; border-radius: 12px; background: #ffffff; color: {INK}; font-weight: 700">Kembali</button><button type="button" style="flex: 1; height: 48px; border: 0; border-radius: 12px; background: {ACC}; color: #ffffff; font-weight: 800">Selesai</button></div></div>""")
install_card=f"""<div style="border: 1px solid {LINE}; border-radius: 16px; padding: 14px; display: flex; flex-direction: column; gap: 12px">
<div style="display: flex; align-items: flex-start; gap: 12px"><span style="width: 40px; height: 40px; border-radius: 12px; background: {TINT}; display: flex; align-items: center; justify-content: center; flex: none">{icon(I_PHONE,22,ACC)}</span><div style="flex: 1; display: flex; flex-direction: column; gap: 2px"><span style="font-weight: 800">Pasang GoodEnglish di HP-mu</span><span style="font-size: 13px; line-height: 18px; color: {INK2}">Buka langsung dari layar utama, tanpa mengetik alamat lagi.</span></div></div>
<div style="display: flex; gap: 8px"><button type="button" style="flex: 1; height: 44px; border: 1px solid {LINE}; border-radius: 12px; background: #ffffff; color: {INK}; font-weight: 700">Nanti saja</button><button type="button" style="flex: 1; height: 44px; border: 2px solid {ACC}; border-radius: 12px; background: #ffffff; color: {EDGE}; font-weight: 800">Pasang</button></div></div>
"""
rb=rencana_body()
mark='<div style="border-radius: 18px; background: '+TINT+'; padding: 18px;'
assert rb.count(mark)==1
rb=rb.replace(mark, install_card+mark).replace("Kamis · Minggu 1","Jumat · Minggu 1").replace("Streak 0 hari","Streak 1 hari")
# daftar di bawah dipotong supaya muat
cut=rb.index(step_row(4,"Bentuk","10 soal grammar")); end=rb.index("</div>\n</div>\n<nav")
rb=rb[:cut]+rb[end:]
S["RencanaPasang"]=("Usulan · Ajakan pasang · hari kedua", rb)
S["Pengaturan"]=("Usulan · Pengaturan", f"""{focus("Pengaturan")}{wrap(f"""
<div style="display: flex; flex-direction: column">{label("Tampilan & suara")}{row("Tema","Buku tulis")}{row("Suara pengucap","Heart · wanita · US · kecepatan normal","",True)}</div>
<div style="display: flex; flex-direction: column">{label("Aplikasi")}{row("Pasang aplikasi","Buka GoodEnglish dari layar utama HP","",True)}</div>
<div style="display: flex; flex-direction: column">{label("Data belajar")}{row("Ekspor progres","Simpan cadangan ke file")}{row("Impor progres","Pulihkan dari file cadangan","",True)}</div>
<div style="display: flex; flex-direction: column">{label("Bantuan")}{row("Lihat panduan","Tur singkat cara memakai aplikasi","",True)}</div>
""", gap=12)}""")

# ---- Pasang aplikasi di iPhone (Safari tidak punya dialog pasang) ----
I_SHARE='<path d="M12 3v12"></path><path d="m8 7 4-4 4 4"></path><path d="M7 11H5v9h14v-9h-2"></path>'
I_ADD='<rect x="4" y="4" width="16" height="16" rx="3"></rect><path d="M12 8v8"></path><path d="M8 12h8"></path>'
def istep(n, text, ic=""):
    right = f'<span style="width: 40px; height: 40px; border-radius: 10px; background: {SUNK}; display: flex; align-items: center; justify-content: center; flex: none">{icon(ic,20,ACC)}</span>' if ic else ""
    return f'<div style="display: flex; align-items: center; gap: 12px; min-height: 56px; border-bottom: 1px solid {LINE}"><span style="width: 28px; height: 28px; border-radius: 14px; background: {TINT}; color: {EDGE}; font-size: 13px; font-weight: 800; display: flex; align-items: center; justify-content: center; flex: none">{n}</span><span style="flex: 1; font-weight: 700">{text}</span>{right}</div>'
t=S["Onboard7"][1]
a='>Pasang sekarang</a><span style="font-size: 13px; color: '+INK2+'">atau nanti dari Pengaturan</span>'
assert t.count(a)==1
S["Onboard7iOS"]=("Usulan · Panduan awal · 7 · iPhone", t.replace(a,'>Cara memasang</a><span style="font-size: 13px; color: '+INK2+'">lewat Safari, 4 langkah</span>'))
t=S["RencanaPasang"][1]
assert t.count(">Pasang</button>")==1
S["RencanaPasangIOS"]=("Usulan · Ajakan pasang · iPhone", t.replace(">Pasang</button>",">Cara memasang</button>"))
S["PasangIOS"]=("Usulan · Cara memasang di iPhone", sheet("Pasang di iPhone", f"""
<div style="display: flex; flex-direction: column">{istep(1,"Buka GoodEnglish di Safari")}{istep(2,"Ketuk tombol Bagikan di bawah layar",I_SHARE)}{istep(3,"Pilih “Tambahkan ke Layar Utama”",I_ADD)}{istep(4,"Ketuk Tambah di kanan atas")}</div>
{hint("Setelah dipasang, buka GoodEnglish dari ikon di layar utama. Kamu mungkin diminta memasukkan token sekali lagi.")}
{primary("Mengerti")}""", S["Pengaturan"][1]))

# ===================== Tahap 0: mock final (cocok dengan fitur asli) =====================
def tt(sub, title, chev=True):
    c = icon(I_DOWN,18,INK2) if chev else ""
    return f'<button type="button" style="display: flex; align-items: center; gap: 6px; padding: 0; min-height: 44px; border: 0; background: none; color: {INK}; text-align: left"><span style="display: flex; flex-direction: column"><span style="font-size: 13px; color: {INK2}; font-weight: 600">{sub}</span><span style="font-size: 22px; line-height: 28px; font-weight: 800">{title}</span></span>{c}</button>'
def pills(names, on=()):
    out='<div style="display: flex; flex-wrap: wrap; gap: 8px">'
    for n in names:
        a = n in on
        out+=f'<button type="button" aria-pressed="{"true" if a else "false"}" style="height: 40px; padding: 0 14px; border: 1px solid {"#b9cdf7" if a else LINE}; border-radius: 20px; background: {TINT if a else "#ffffff"}; color: {EDGE if a else INK}; font-weight: 700; font-size: 14px">{"✓ " if a else ""}{n}</button>'
    return out+'</div>'
def note(t, tone="sunk"):
    bg = {"sunk": SUNK, "ok": OKBG, "bad": BADBG, "tint": TINT}[tone]
    return f'<div style="border-radius: 14px; background: {bg}; padding: 12px 14px; font-size: 14px; line-height: 20px">{t}</div>'
def okbox(head, body, bad=False):
    c = BAD if bad else OK
    return f'<div style="border-radius: 14px; background: {BADBG if bad else OKBG}; padding: 12px 14px; display: flex; flex-direction: column; gap: 2px"><span style="font-weight: 800; color: {c}">{head}</span><span style="font-size: 14px; line-height: 20px">{body}</span></div>'
def textbtn(t, color=None): return f'<a href="#" style="min-height: 44px; display: inline-flex; align-items: center; font-size: 14px; font-weight: 700; color: {color or EDGE}">{t}</a>'
def chip(t): return f'<span style="padding: 2px 8px; border-radius: 6px; background: {SUNK}; color: {INK2}; font-size: 12px; font-weight: 700">{t}</span>'
I_LOCK='<rect x="5" y="11" width="14" height="10" rx="2"></rect><path d="M8 11V8a4 4 0 0 1 8 0v3"></path>'
I_TRASH='<path d="M4 7h16"></path><path d="M9 7V4h6v3"></path><path d="M6 7l1 13h10l1-13"></path>'
I_ARCH='<rect x="3" y="4" width="18" height="5" rx="1"></rect><path d="M5 9v11h14V9"></path><path d="M10 13h4"></path>'
I_STOP='<rect x="6" y="6" width="12" height="12" rx="2"></rect>'
SCREEN_BOTTOM = 68

# ---------------- Rencana ----------------
def step_done(n, name, desc): return f'<a href="#" style="display: flex; align-items: center; gap: 14px; min-height: 60px; padding: 8px 0; border-bottom: 1px solid {LINE}; color: {INK2}; text-decoration: none"><span style="width: 28px; height: 28px; border-radius: 14px; background: {OKBG}; display: flex; align-items: center; justify-content: center; flex: none">{icon(I_CHECK,16,OK)}</span><span style="flex: 1; display: flex; flex-direction: column"><span style="font-weight: 700">{name}</span><span style="font-size: 13px">{desc}</span></span><span style="font-size: 13px; font-weight: 700; color: {OK}">Selesai</span></a>'
def step_extra(n, name, desc, extra): return f'<div style="display: flex; flex-direction: column; border-bottom: 1px solid {LINE}">{step_row(n,name,desc,True)}<div style="padding: 0 0 8px 42px">{extra}</div></div>'
def rencana_head(day="Kamis", streak="0", done="1", sub=""):
    return f'''<div style="display: flex; align-items: flex-start; justify-content: space-between; gap: 12px"><div style="display: flex; flex-direction: column; gap: 2px"><span style="font-size: 13px; color: {INK2}; font-weight: 600">{day} · Minggu 1 · Present Simple</span><h1 style="margin: 0; font-size: 24px; line-height: 30px; font-weight: 800">Kenalan &amp; rutinitas harian</h1></div><button type="button" aria-label="Atur minggu dan durasi" style="width: 44px; height: 44px; border: 1px solid {LINE}; border-radius: 12px; background: #ffffff; color: {INK2}; display: flex; align-items: center; justify-content: center; flex: none">{icon(I_GEAR,20)}</button></div>
<div style="display: flex; flex-direction: column; gap: 8px"><div style="display: flex; justify-content: space-between; font-size: 13px; font-weight: 700; color: {INK2}"><span>{done} dari 5 langkah{sub}</span><span>Streak {streak} hari</span></div>{bar(int(done)*20)}</div>'''
S["RencanaLanjut"]=("Usulan · Rencana · daftar lengkap", f"""{topbar(None)}{wrap(f"""
{rencana_head(done="1",sub=" · 25 menit")}
<div style="display: flex; flex-direction: column">
{step_done(1,"Ulang","20 kartu selesai")}
{step_extra(2,"Kata · 2/6","Tandai 6 kata minggu ini", textbtn("Semua kata minggu ini sudah ditandai · lewati", INK2))}
{step_extra(3,"Masuk","Satu bacaan", textbtn("Tidak ada bahan? Satu set Dikte →"))}
{step_row(4,"Bentuk · 0/10","10 soal grammar topik minggu ini")}
{step_row(5,"Pakai · 0/3","3 kalimat buatanmu, dicek AI",True)}
</div>
""", pad="12px 20px 0", gap=14)}{nav("Rencana")}""")
S["RencanaPakai"]=("Usulan · Rencana · Pakai & ujian", f"""{topbar(None)}{wrap(f"""
<div id="pakai" style="display: flex; flex-direction: column; gap: 10px">{label("Pakai · 0/3 kalimat hari ini")}{lead("Tulis kalimatmu sendiri dalam bahasa Inggris, bebas tentang apa saja. Ketiganya dicek sekaligus.")}
{"".join(f'<textarea aria-label="Kalimat {i}" rows="2" placeholder="Kalimat {i}" style="padding: 12px 14px; border: 1px solid {LINE}; border-radius: 12px; font: inherit; resize: none"></textarea>' for i in (1,2,3))}
{ghost("Cek dengan AI","width: 100%")}</div>
<div style="display: flex; flex-direction: column; gap: 6px; border-top: 1px solid {LINE}; padding-top: 16px">{label("Ujian akhir level · Pre-intermediate")}<div style="display: flex; gap: 10px; align-items: flex-start">{icon(I_LOCK,18,INK2)}<span style="font-size: 14px; line-height: 20px; color: {INK2}">Terbuka saat 80% kata level ini sudah hafal (sekarang 0%), atau di minggu 12 bila sudah 50% hafal.</span></div></div>
""")}{nav("Rencana")}""")
def req(ok, t, wajib=False, link=True):
    m = icon(I_CHECK,16,OK) if ok else f'<span style="width: 16px; text-align: center; color: {INK2}; font-weight: 800">–</span>'
    r = "" if ok or not link else textbtn("Kerjakan →")
    return f'<div style="display: flex; align-items: center; gap: 10px; min-height: 48px; border-bottom: 1px solid {LINE}">{m}<span style="flex: 1; font-size: 14px; line-height: 20px; font-weight: 600">{t}{" (wajib)" if wajib else ""}</span>{r}</div>'
S["RencanaCheckpoint"]=("Usulan · Rencana · checkpoint (Sabtu–Senin)", f"""{topbar(None)}{wrap(f"""
{rencana_head(day="Sabtu",done="0")}
<div style="display: flex; flex-direction: column; gap: 4px">{label("Checkpoint minggu ini · minggu 1")}
{req(True,"Kosakata: Tes cepat minggu ini ≥ 16/20")}{req(False,"Grammar: tahap ketik ≥ 80% dari 10 soal")}{req(False,"Menyimak: satu set Dikte ≥ 80%")}{req(False,"Tugas nyata: main peran + ringkasan",True)}</div>
<div style="display: flex; flex-direction: column; gap: 8px"><label for="rk" style="font-size: 13px; font-weight: 800; color: {INK2}">Ringkasan tugas nyata (60–100 kata, bahasa Inggris)</label><textarea id="rk" rows="3" style="padding: 12px 14px; border: 1px solid {LINE}; border-radius: 12px; font: inherit; resize: none"></textarea><span style="font-size: 13px; color: {INK2}; font-weight: 600">0 kata</span></div>
{hint("Belum lulus: 3 syarat belum terpenuhi. Boleh diulang besok, atau tetap lanjut.")}
""", gap=14)}{bottom(ghost("Simpan ringkasan","width: 100%; opacity: .5"), 68)}{nav("Rencana")}""")
S["RencanaSelesai"]=("Usulan · Rencana · selesai hari ini", f"""{topbar(None)}{wrap(f"""
{rencana_head(done="5")}
<div style="border-radius: 18px; background: {OKBG}; padding: 18px; display: flex; flex-direction: column; gap: 4px"><span style="font-size: 20px; line-height: 26px; font-weight: 800">Selesai untuk hari ini.</span><span style="font-size: 14px; color: {INK2}">Sampai besok.</span></div>
<div style="display: flex; flex-direction: column">{step_done(1,"Ulang","20 kartu")}{step_done(2,"Kata","6 kata")}{step_done(3,"Masuk","Satu bacaan")}{step_done(4,"Bentuk","10 soal")}{step_done(5,"Pakai","3 kalimat")}</div>
""")}{nav("Rencana")}""")

# ---------------- Kosakata ----------------
def vform(): return f'<div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap">{chip("Irregular")}<span style="font-size: 14px; font-weight: 700">do → did → done</span><span style="font-size: 13px; color: {INK2}">· -ing: doing</span>{iconbtn(I_SPK,"Dengarkan bentuknya",ACC)}</div>'
def wactions(extra=""): return f'<div style="display: flex; flex-wrap: wrap; gap: 4px 18px">{textbtn("Tutup penjelasan")}{textbtn("Kalimatku")}{textbtn("Tanya AI")}{extra}</div>'
S["KosakataKartu"]=("Usulan · Kosakata · kartu dibuka", f"""{topbar()}{wrap(f"""
<article style="border: 1px solid {LINE}; border-radius: 18px; padding: 16px; display: flex; flex-direction: column; gap: 10px">
<div style="display: flex; align-items: center; justify-content: space-between"><div style="display: flex; align-items: baseline; gap: 8px"><span style="font-size: 24px; line-height: 30px; font-weight: 800">do</span><span style="font-size: 13px; color: {INK2}">/du/ · kata dasar</span></div>{iconbtn(I_SPK,"Dengarkan do",ACC)}</div>
{vform()}
<span style="font-size: 16px; font-weight: 700">melakukan / mengerjakan</span>
<div style="padding: 10px 12px; border-radius: 12px; background: {SUNK}; display: flex; flex-direction: column; gap: 2px"><span style="font-weight: 600">What do you do on weekends?</span><span style="font-size: 13px; color: {INK2}">Kamu ngapain saja di akhir pekan?</span></div>
<span style="font-size: 13px; color: {INK2}">Lebih natural: get done</span>
{wactions()}
<div style="border-top: 1px solid {LINE}; padding-top: 10px; display: flex; flex-direction: column; gap: 8px">{label("Inti")}<span style="font-size: 14px; line-height: 20px">Do dipakai sebagai kata kerja utama (melakukan) dan sebagai kata bantu untuk tanya dan negatif.</span>{label("Jebakan umum")}{fix("You like coffee?","Do you like coffee?","tanya kata kerja biasa → Do + S + V1")}{label("Lihat juga")}{pills(["make","does","did"])}</div>
</article>
""")}{bottom(f'<button type="button" style="{PRIMARY}">Tandai hafal</button>', 68)}{nav("Kosakata")}""")
S["KosakataBukti"]=("Usulan · Kosakata · bukti hafal", f"""{topbar()}{wrap(f"""
<article style="border: 2px solid {ACC}; border-radius: 18px; padding: 16px; display: flex; flex-direction: column; gap: 12px">
<span style="font-size: 13px; font-weight: 800; color: {EDGE}">Sebelum ditandai hafal</span>
<span style="font-size: 22px; line-height: 28px; font-weight: 800">melakukan / mengerjakan</span>
<div style="display: flex; flex-direction: column; gap: 6px"><label for="pf" style="font-size: 13px; font-weight: 800; color: {INK2}">Ketik kata Inggrisnya</label>{field("Ketik kata/ungkapan Inggrisnya…","pf","do")}{hint('Diawali "d".')}</div>
{okbox("✓ Tepat!","Kata ini ditandai hafal dan masuk ke Ulang.")}
<div style="display: flex; gap: 18px">{textbtn("Pakai suara")}{textbtn("Batal", INK2)}</div>
</article>
""")}{bottom(primary("Cek"), 68)}{nav("Kosakata")}""")
S["KosakataKataku"]=("Usulan · Kosakata · ubah Kataku", sheet("Kataku · Ubah kata", f"""
<div style="display: flex; flex-direction: column; gap: 6px"><label for="k1" style="font-size: 13px; font-weight: 800; color: {INK2}">Kata / frasa (Inggris) *</label>{field("","k1","traffic")}</div>
<div style="display: flex; flex-direction: column; gap: 6px"><label for="k2" style="font-size: 13px; font-weight: 800; color: {INK2}">Arti *</label>{field("","k2","lalu lintas, kemacetan")}</div>
<div style="display: flex; gap: 8px"><div style="flex: 1; display: flex; flex-direction: column; gap: 6px"><label for="k3" style="font-size: 13px; font-weight: 800; color: {INK2}">Lafal (opsional)</label>{field("/ˈtræfɪk/","k3")}</div><div style="flex: 1; display: flex; flex-direction: column; gap: 6px"><label for="k4" style="font-size: 13px; font-weight: 800; color: {INK2}">Minggu</label>{field("","k4","Minggu 4")}</div></div>
<div style="display: flex; flex-direction: column; gap: 6px"><label for="k5" style="font-size: 13px; font-weight: 800; color: {INK2}">Contoh kalimat (opsional, sangat disarankan)</label>{field("","k5","The traffic is bad today.")}</div>
{label("Jenis")}{pills(["Kata benda","Kata kerja","Kata sifat","Frasa"],("Kata benda",))}
{primary("Simpan")}""", vocab))
S["KosakataTes"]=("Usulan · Kosakata · mode tes & bandingkan", f"""{topbar()}{wrap(f"""
<span style="font-size: 13px; font-weight: 700; color: {INK2}">Mode tes · arti disembunyikan</span>
<article style="border: 1px solid {LINE}; border-radius: 18px; padding: 16px; display: flex; flex-direction: column; gap: 10px"><div style="display: flex; align-items: center; justify-content: space-between"><span style="font-size: 24px; font-weight: 800">have</span>{iconbtn(I_SPK,"Dengarkan have",ACC)}</div><button type="button" style="min-height: 56px; border: 1px dashed {INK2}; border-radius: 12px; background: #ffffff; color: {INK2}; font-weight: 700">Tebak artinya dulu, lalu klik untuk lihat</button></article>
{label("Bandingkan · bacaan, tidak perlu dihafal")}
<article style="border: 1px solid {LINE}; border-radius: 18px; padding: 16px; display: flex; flex-direction: column; gap: 8px"><span style="font-size: 18px; font-weight: 800">sometime vs sometimes</span><span style="font-size: 14px; line-height: 20px">sometime = suatu saat nanti · sometimes = kadang-kadang</span>{say("I sometimes work from home.","Aku kadang kerja dari rumah.")}</article>
""")}{nav("Kosakata")}""")
S["KosakataKosong"]=("Usulan · Kosakata · kosong", f"""{topbar()}{wrap(f"""
{tt("Minggu 1 · 262 kata","Kenalan &amp; rutinitas harian")}
<span style="font-size: 13px; font-weight: 700; color: {INK2}">Filter: Kataku (pribadi)</span>
<div style="border-radius: 18px; border: 1px dashed {LINE}; padding: 24px 18px; text-align: center; font-size: 14px; line-height: 20px; color: {INK2}">Belum ada kartu pribadi. Simpan kata dari Bacaan dengan "Simpan ke Ulang".</div>
""")}{nav("Kosakata")}""")
def wkrow(n, t, s, tr, on=False): return f'<button type="button" style="display: flex; align-items: center; gap: 12px; width: 100%; min-height: 56px; padding: 6px 12px; border: 0; border-radius: 12px; background: {TINT if on else "#ffffff"}; color: {INK}; text-align: left"><span style="flex: 1; display: flex; flex-direction: column"><span style="font-weight: 800">{n} · {t}</span><span style="font-size: 13px; color: {INK2}">{s}</span></span>{meta(tr)}</button>'
S["KosakataMinggu"]=("Usulan · Kosakata · pilih minggu", sheet("Pilih minggu", f"""<div style="display: flex; flex-direction: column">{wkrow(1,"Kenalan &amp; rutinitas harian","Present Simple","0/262",True)}{wkrow(2,"Rumah, makanan &amp; belanja","Present Continuous","0/240")}{wkrow(3,"Kerja, kantor &amp; meeting","Past Simple","0/251")}{wkrow(4,"Small talk, perasaan &amp; opini","Future: will &amp; going to","0/233")}{wkrow(13,"Minggu tambahan","—","segera")}</div>""", vocab))
S["KosakataFilter"]=("Usulan · Kosakata · Mode & jenis", sheet("Mode & jenis", f'''
<div style="display: flex; flex-direction: column; gap: 8px">{label("Tampilkan")}{segs(["Minggu ini","Semua minggu"])}</div>
<div style="display: flex; flex-direction: column">{label("Mode belajar")}
{row("Mode tes · sembunyikan arti","Tebak dulu, lalu buka",'<span role="switch" aria-checked="false" style="width: 44px; height: 26px; border-radius: 13px; background: '+LINE+'"></span>')}
{row("Inggris → Indo","Ketuk untuk membalik arah",'<span role="switch" aria-checked="false" style="width: 44px; height: 26px; border-radius: 13px; background: '+LINE+'"></span>')}
{row("Sembunyikan yang hafal","",'<span role="switch" aria-checked="true" style="width: 44px; height: 26px; border-radius: 13px; background: '+ACC+'"></span>',True)}</div>
<div style="display: flex; flex-direction: column; gap: 8px">{label("Jenis kata")}{pills(["Semua · 262","Kata · 180","Frasa · 60","Kataku · 3"],("Semua · 262",))}</div>
{row("Fokus tense minggu ini","Present Simple","",True)}''', vocab))

# ---------------- Ulang ----------------
S["UlangHampir"]=("Usulan · Ulang · hampir benar", f"""{topbar()}{wrap(f"""
{ulang_head("12")}
{card(f'''{hint("Pre-intermediate · minggu 1 · apa bahasa Inggrisnya?")}<span style="font-size: 30px; line-height: 38px; font-weight: 800">melakukan</span>''', SUNK, SUNK, 8)}
<div style="display: flex; flex-direction: column; gap: 8px"><label for="uh" style="font-size: 13px; font-weight: 800; color: {INK2}">Jawabanmu</label>{field("","uh","doo")}</div>
{okbox("Hampir. Kamu menulis doo","Jawabannya do. Ejaannya perlu diperhatikan.")}
""")}{bottom(primary("Lanjut")+f'<span style="align-self: center; font-size: 13px; color: {INK2}; font-weight: 600">Muncul lagi dalam 2 hari</span>', 68)}{nav("Ulang")}""")
S["UlangKuis"]=("Usulan · Ulang · kuis pengganti", f"""{topbar()}{wrap(f"""
<h1 style="margin: 0; font-size: 22px; line-height: 28px; font-weight: 800">Ulang hari ini</h1>
<div style="display: flex; flex-direction: column; gap: 4px">{label("Kuis pengganti ulang · soal 1 dari 5")}<span style="font-size: 20px; line-height: 26px; font-weight: 800">Mana kalimat yang benar?</span></div>
<div style="display: flex; flex-direction: column; gap: 10px">{option("A","I'd like to make a complaint.","ok")}{option("B","I want to make a complaint to you.")}</div>
{okbox("Benar","I'd like to lebih sopan, dan complaint tidak perlu “to you”.")}
""")}{bottom(primary("Soal berikutnya"), 68)}{nav("Ulang")}""")
S["UlangSelesai"]=("Usulan · Ulang · selesai", f"""{topbar()}{wrap(f"""
<h1 style="margin: 0; font-size: 22px; line-height: 28px; font-weight: 800">Ulang hari ini</h1>
<div style="border-radius: 18px; background: {OKBG}; padding: 18px; display: flex; flex-direction: column; gap: 4px"><span style="font-size: 20px; line-height: 26px; font-weight: 800">Selesai untuk hari ini</span><span style="font-size: 14px; line-height: 20px">20 kartu diulang. Besok ada 8 kartu.</span></div>
""")}{bottom(primary("Ke Kosakata minggu ini →"), 68)}{nav("Ulang")}""")

# ---------------- Grammar ----------------
S["GrammarLanjutan"]=("Usulan · Grammar · lipatan", f"""{topbar()}{wrap(f"""
{tt("Grammar · Lanjut","Modal")}
<div style="display: flex; flex-direction: column">{acc(1,"Lanjutan · menebak, dan modal untuk masa lampau")}{acc(2,"Latihan cepat · ubah, ucapkan, lalu buka")}</div>
<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px">{"".join(f'<button type="button" style="min-height: 88px; padding: 12px; border: 1px solid {LINE}; border-radius: 14px; background: #ffffff; text-align: left; display: flex; flex-direction: column; gap: 6px"><span style="font-weight: 700; color: {INK}">{a}</span><span style="font-size: 13px; font-weight: 700; color: {EDGE}">{b}</span></button>' for a,b in [("Dia (pr) bisa menyetir.","klik untuk lihat jawaban"),("Boleh aku duduk di sini?","Can I sit here?"),("Aku harus bangun pagi besok.","klik untuk lihat jawaban"),("Sebaiknya kamu istirahat.","klik untuk lihat jawaban")])}</div>
""")}{bottom(primary("Latihan soal · Set 1 dari 5"), 68)}{nav("Lainnya")}""")
def setbtn(no, t, d, tot, on=False): return f'<button type="button" aria-pressed="{"true" if on else "false"}" style="display: flex; flex-direction: column; gap: 6px; width: 100%; padding: 12px 14px; border: 1px solid {"#b9cdf7" if on else LINE}; border-radius: 14px; background: {TINT if on else "#ffffff"}; text-align: left"><span style="display: flex; justify-content: space-between; font-weight: 800; color: {EDGE if on else INK}"><span>{no} · {t}</span><span style="font-size: 13px; color: {INK2}">{d}/{tot}</span></span>{bar(int(d*100/tot))}</button>'
S["GrammarLatihan"]=("Usulan · Grammar · pilih set", f"""{focus("Latihan soal · Modal")}{wrap(f"""
<div style="display: flex; flex-direction: column; gap: 8px">{setbtn("SET 1","Can / could",12,30,True)}{setbtn("SET 2","Must / have to",0,30)}{setbtn("SET 3","Should / might / may",0,30)}{setbtn("SET 4","Campuran &amp; menebak",0,30)}{setbtn("SET 5","Should have / could have",0,30)}</div>
{hint("Can / could. Bisa, boleh, dan minta tolong. 30 soal di set ini, 20 per sesi, yang sudah benar tidak diulang.")}
{tabs(STAGES,0)}
<div style="display: flex; justify-content: space-between; align-items: center"><span style="font-size: 13px; color: {INK2}; font-weight: 600">Dijawab 12 · akurasi 83% · dikuasai 10</span>{textbtn("reset", INK2)}</div>
""", gap=14)}{bottom(primary("Mulai 20 soal"))}""")

def gscreen(sub, title, inner): return f"""{topbar()}{wrap(f"""{tt("Grammar · "+sub, title)}{inner}""", gap=14)}{bottom(primary("Latihan soal"), 68)}{nav("Lainnya")}"""
def tbl(rows): return '<div style="display: flex; flex-direction: column">'+"".join(f'<div style="display: flex; flex-direction: column; gap: 2px; padding: 10px 0; border-bottom: 1px solid {LINE}"><span style="display: flex; justify-content: space-between; gap: 8px"><span style="font-weight: 800">{a}</span><span style="font-weight: 700; color: {EDGE}; text-align: right">{b}</span></span><span style="font-size: 14px; color: {INK2}">{c}</span></div>' for a,b,c in rows)+'</div>'
S["GTense"]=("Usulan · Grammar · Memilih tense", gscreen("Mulai dari sini","Memilih tense dalam 3 pertanyaan", f"""{okbox("Intinya","Dengar penanda waktunya dulu: yesterday → past, now → continuous, every day → simple, tomorrow → will/going to.")}{tbl([("1 · Kapan?","past / present / future","Sudah lewat → past. Sekarang / biasanya → present. Nanti → future."),("2 · Kebiasaan atau sedang?","simple / continuous","Kebiasaan → simple. Sedang berlangsung → continuous."),("3 · Rencana atau spontan?","going to / will","Sudah direncanakan → going to. Diputuskan saat itu → will.")])}{textbtn("Tabel semua tense level ini ↓")}"""))
S["GBeen"]=("Usulan · Grammar · Was / Have / Been", gscreen("Lanjut","Was / Have / Been", f"""{okbox("Intinya","Selesai di masa lampau → was. Dari dulu sampai sekarang → have been. Sudah, hasilnya terasa sekarang → have + V3.")}
<div style="display: flex; flex-direction: column; gap: 10px">{label("Garis waktu · dari kiri (dulu) ke kanan (sekarang)")}{"".join(f'<div style="display: flex; flex-direction: column; gap: 4px"><span style="font-size: 13px; font-weight: 800; color: {EDGE}">{a}</span><div style="height: 8px; border-radius: 4px; background: {SUNK}; position: relative"><div style="position: absolute; left: {l}%; width: {w}%; height: 8px; border-radius: 4px; background: {ACC}"></div></div>{say(e,"",True)}</div>' for a,l,w,e in [("was · selesai di masa lampau",10,25,"I was sick yesterday."),("have been · dari dulu, masih sampai sekarang",30,70,"I've been sick since Monday."),("have + V3 · hasilnya terasa sekarang",85,15,"I've finished the report.")])}</div>"""))
S["GConj"]=("Usulan · Grammar · Kata sambung", gscreen("Lanjut","Kata sambung", f"""{okbox("Intinya","Pilih kata sambung dari fungsinya: menambah, kontras, alasan, tujuan, urutan, waktu.")}{tbl([("Menambah","and · also · too","Menyambung ide yang searah · +5 lainnya"),("Kontras","but · although · however","Dua hal yang berlawanan · +6 lainnya"),("Alasan &amp; akibat","because · so · as","Kenapa, dan apa hasilnya · +3 lainnya"),("Tujuan","so that · in order to","Supaya / untuk apa")])}"""))
S["GIrr"]=("Usulan · Grammar · Kata kerja tak beraturan", gscreen("Lanjut","Kata kerja tak beraturan", f"""{okbox("Intinya","Lampau biasa → V2. Setelah have/has/had atau be → V3.")}{label("Paling sering")}<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px">{"".join(f'<div style="border: 1px solid {LINE}; border-radius: 12px; padding: 10px 12px; display: flex; flex-direction: column"><span style="font-weight: 800">{a}</span><span style="font-size: 13px; font-weight: 700; color: {EDGE}">{b}</span><span style="font-size: 12px; color: {INK2}">{c}</span></div>' for a,b,c in [("go","went → gone","pergi"),("see","saw → seen","lihat"),("make","made → made","membuat"),("take","took → taken","ambil"),("buy","bought → bought","membeli"),("write","wrote → written","menulis")])}</div>"""))
S["GNum"]=("Usulan · Grammar · Angka", gscreen("Referensi","Angka", f"""{okbox("Intinya","Menghitung → cardinal. Urutan, tanggal, lantai → ordinal. Tahun dipotong dua-dua.")}{tbl([("Tanggal","the 17th of August","seventeenth"),("Tahun","2015","twenty fifteen"),("Harga","Rp 250.000","two hundred and fifty thousand rupiah"),("Telepon","0812","oh-eight-one-two"),("Desimal","2,5","two point five")])}"""))
S["GPrep"]=("Usulan · Grammar · In / On / At", gscreen("Lanjut","In / On / At", f"""{okbox("Intinya","Dari luas ke sempit: in (luas) → on (permukaan, hari) → at (titik tepat).")}{tbl([("Waktu · in","March · 2024 · the morning","bulan, tahun, bagian hari"),("Waktu · on","Monday · May 5th","hari dan tanggal"),("Waktu · at","7 o'clock · night","jam dan momen"),("Tempat · in / on / at","the room · the table · the door","ruang · permukaan · titik")])}"""))
S["GThit"]=("Usulan · Grammar · This / It", gscreen("Mulai dari sini","This / It", f"""{okbox("Intinya","Menunjuk atau memperkenalkan → this is. Membicarakan lagi, atau cuaca/waktu/jarak → it is.")}{tbl([("Dekat · satu / banyak","This is my bag. · These are my bags.",""),("Jauh · satu / banyak","That is my car. · Those are my cars.",""),("Cuaca","It's raining.","Lagi hujan."),("Jarak","It's ten minutes from here.","Sepuluh menit dari sini.")])}"""))
S["GIstilah"]=("Usulan · Grammar · Istilah", f"""{topbar()}{wrap(f"""{tt("Grammar · Referensi","Istilah (S, V1…)")}{lead("Singkatan yang dipakai di panduan dan latihan.")}{tbl([("S","Subjek","pelaku: I, she, my brother"),("V1","Kata kerja bentuk dasar","go, eat, work"),("V2","Bentuk lampau","went, ate, worked"),("V3","Bentuk ke-3","gone, eaten, worked"),("Be","am / is / are / was / were","kata bantu untuk sifat, tempat, -ing"),("Kata bantu","do / does / did / have / modal","untuk tanya dan negatif")])}""")}{nav("Lainnya")}""")
S["GAsk"]=("Usulan · Grammar · Bertanya", f"""{topbar()}{wrap(f"""{tt("Grammar · Mulai dari sini","Bertanya")}{okbox("Intinya","Kata bantu pindah ke depan subjek. Tanpa kata bantu, pakai do / does / did.")}{label("Pilih rumus untuk dibedah pelan-pelan")}{"".join(row(a,b) for a,b in [("R1 · Yes/No dengan be","Are you busy?"),("R2 · Yes/No dengan do","Do you like coffee?"),("R3 · Wh- + kata bantu","Where do you work?"),("R4 · Wh- sebagai subjek","Who called you?")])}""", gap=12)}{bottom(primary("Latihan soal"), 68)}{nav("Lainnya")}""")

# ---------------- Tes ----------------
S["TesCepat"]=("Usulan · Tes cepat", f"""{focus("Tes cepat · Minggu 4", meta("Soal 1 / 20"))}{wrap(f"""
{bar(5)}
<div style="display: flex; flex-direction: column; gap: 2px">{label("Apa arti kata ini?")}<span style="font-size: 30px; line-height: 38px; font-weight: 800">count on</span><span style="font-size: 15px; font-style: italic; color: {INK2}">You can count on me.</span></div>
<div style="display: flex; flex-direction: column; gap: 10px">{option("A","tetap tenang")}{option("B","mengandalkan","ok")}{option("C","berita / kabar")}{option("D","berharap (yang tak nyata)")}</div>
{okbox("✓ Benar","")}
""")}{bottom(primary("Soal berikutnya"))}""")
S["TesCepatHasil"]=("Usulan · Tes cepat · hasil", f"""{focus("Tes cepat · Minggu 4")}{wrap(f"""
{score("17 / 20","Bagus. Kata minggu ini sudah cukup kuat.")}
<div style="display: flex; flex-direction: column">{label("Yang salah")}{row("count on","mengandalkan",meta(""))}{row("put off","menunda",meta(""))}{row("run out of","kehabisan",meta(""),True)}</div>
""")}{bottom(primary("Ulangi tes"))}""")
S["TesSambutan"]=("Usulan · Tes penempatan · sambutan", f"""<div style="height: 844px; box-sizing: border-box; padding: 40px 24px 28px; display: flex; flex-direction: column; gap: 16px">
<h1 style="margin: 0; font-size: 26px; line-height: 32px; font-weight: 800">Mulai dari level yang pas</h1>
{lead("Ikuti tes penempatan singkat: 10 soal per level (kosakata, grammar, dan menyimak), ± 3 menit per level. Siapkan suara (speaker atau earphone).")}
{note("Tes dimulai dari level paling dasar. Kalau jawabanmu ≥ 70% benar, kamu lanjut ke 10 soal level berikutnya; kalau tidak, tes selesai. Tes ini tidak menandai kata apa pun sebagai hafal.")}
<div style="flex: 1"></div>{primary("Mulai tes")}<button type="button" style="height: 48px; border: 1px solid {LINE}; border-radius: 14px; background: #ffffff; color: {INK}; font-weight: 800">Pilih level sendiri</button></div>""")
S["TesSoal"]=("Usulan · Tes · soal (pilih lalu Lanjut)", f"""{focus("Tes penempatan · Pemula · Kosakata", iconbtn(I_X,"Keluar dari tes")).replace(f'<button type="button" aria-label="Kembali" style="width: 44px; height: 44px; border: 0; background: none; color: {INK}; display: flex; align-items: center; justify-content: center">{icon(I_BACK)}</button>','<span style="width: 12px"></span>',1)}{wrap(f"""
<div style="display: flex; justify-content: space-between; font-size: 13px; font-weight: 700; color: {INK2}"><span>Soal 1 dari 10</span></div>{bar(10)}
<div style="display: flex; flex-direction: column; gap: 2px">{label("Apa arti kata ini?")}<div style="display: flex; align-items: center; gap: 8px"><span style="font-size: 30px; line-height: 38px; font-weight: 800">rust</span>{iconbtn(I_SPK,"Dengarkan",ACC)}</div></div>
<div style="display: flex; flex-direction: column; gap: 10px">{option("A","dingin","pick")}{option("B","cokelat karat")}{option("C","menderita")}{option("D","putih gading")}</div>
{hint("Jawaban baru dinilai di akhir tes.")}
""")}{bottom(primary("Lanjut"))}""")
S["TesAntar"]=("Usulan · Tes penempatan · antar level", f"""{focus("Tes penempatan")}{wrap(f"""
{score("Level Pemula lolos","8 dari 10 benar")}
{lead("Lanjut ke 10 soal Pre-intermediate untuk melihat apakah kamu bisa mulai lebih tinggi.")}
""")}{bottom(two("Lihat hasil sekarang","Lanjut ke Pre-intermediate"))}""")
S["TesHasil"]=("Usulan · Tes penempatan · hasil", f"""{focus("Tes penempatan")}{wrap(f"""
{h1("Hasil: Pre-intermediate · minggu 1")}{lead("Kamu lolos Pemula dan belum stabil di Pre-intermediate, jadi mulai dari awal Pre-intermediate.")}
<div style="display: flex; flex-direction: column">{label("Per level")}{row("Pemula","lolos",meta("8/10"))}{row("Pre-intermediate","",meta("5/10"),True)}</div>
<div style="display: flex; flex-direction: column">{label("Paling kuat / perlu dilatih")}{row("Kosakata","",meta("paling kuat"))}{row("Menyimak","",meta("perlu dilatih"),True)}</div>
""")}{bottom(two("Pilih lain","Mulai di sini"))}""")
S["UjianHasil"]=("Usulan · Ujian level · hasil", f"""{focus("Ujian akhir level · Pemula")}{wrap(f"""
{score("Belum lulus · 73%","Butuh 80% untuk lulus")}
<div style="display: flex; flex-direction: column">{label("Skor per bagian")}{row("Kosakata","",meta("12/15"))}{row("Grammar","",meta("11/15"))}{row("Menyimak","di bawah 60%",redmeta("6/10"),True)}</div>
<div style="display: flex; flex-direction: column">{label("Latihan yang disarankan")}{row("Dikte tahap 1","Menyimak","")}{row("Memilih tense","Grammar","",True)}</div>
{hint("Jawaban yang salah sudah masuk ke Buku kesalahanku.")}
""")}{bottom(primary("Tutup"))}""")

# ---------------- Bacaan ----------------
def rdcard(lbl, title, st): return f'<a href="#" style="display: flex; align-items: center; gap: 12px; min-height: 64px; padding: 8px 0; border-bottom: 1px solid {LINE}; color: {INK}; text-decoration: none"><span style="flex: 1; display: flex; flex-direction: column"><span style="font-size: 13px; color: {INK2}; font-weight: 600">{lbl}</span><span style="font-weight: 800">{title}</span></span>{meta(st)}</a>'
S["Bacaan"]=("Usulan · Bacaan", f"""{topbar()}{wrap(f"""
{h1("Bacaan","Pre-intermediate · minggu 4")}
{card(f'''<span style="font-size: 13px; font-weight: 800; color: {EDGE}">Hari ini · 175 kata · ± 1 menit</span><span style="font-size: 20px; line-height: 26px; font-weight: 800">The Magic of Stargazing</span>{lead("Ketuk kata untuk melihat artinya, lalu jawab 5 soal.")}{primary("Mulai membaca")}''', TINT, TINT, 10)}
<div style="display: flex; flex-direction: column">{label("Bacaan harian sebelumnya")}{rdcard("Kemarin · 124 kata","The Busy Beekeeper","Belum dibaca")}{rdcard("Selasa, 1 Des · 140 kata","The Magic of Indoor Plants","Selesai")}</div>
<div style="display: flex; flex-direction: column">{label("Minggu 4 · minggu ini")}{rdcard("Teks 1 · 120–150 kata","A New Job","Belum dibaca")}{rdcard("Teks 2 · 150–180 kata","Weekend Plans","Belum dibaca")}</div>
""", gap=14)}{nav("Bacaan")}""")
S["BacaanBuka"]=("Usulan · Bacaan · kata dipilih", baca_text("x")+f'''
<div role="dialog" aria-label="Arti kata" style="position: absolute; left: 0; right: 0; bottom: 0; background: #ffffff; border-top: 1px solid {LINE}; border-radius: 22px 22px 0 0; box-shadow: 0 -8px 24px rgba(27,34,43,0.12); padding: 10px 20px 24px; display: flex; flex-direction: column; gap: 10px">
<div style="width: 40px; height: 4px; border-radius: 2px; background: {LINE}; align-self: center"></div>
<div style="display: flex; align-items: center; justify-content: space-between"><div style="display: flex; align-items: baseline; gap: 8px"><span style="font-size: 24px; line-height: 30px; font-weight: 800">tonight</span><span style="font-size: 13px; color: {INK2}">/təˈnaɪt/</span></div>{iconbtn(I_SPK,"Dengarkan",ACC)}</div>
<span style="font-size: 16px; font-weight: 700">malam ini</span>
<span style="font-size: 13px; font-weight: 700; color: {INK2}">Kosakata · Pre-intermediate minggu 4</span>
<div style="border-radius: 12px; background: {SUNK}; padding: 10px 12px; font-size: 14px; line-height: 20px">If you want to try it tonight, turn off your phone screen.</div>
{primary("Simpan ke Ulang")}</div>''')
S["BacaanTersimpan"]=("Usulan · Bacaan · kata tersimpan", baca_text("x")+f'''
<div role="dialog" aria-label="Arti kata" style="position: absolute; left: 0; right: 0; bottom: 0; background: #ffffff; border-top: 1px solid {LINE}; border-radius: 22px 22px 0 0; box-shadow: 0 -8px 24px rgba(27,34,43,0.12); padding: 10px 20px 24px; display: flex; flex-direction: column; gap: 10px">
<div style="width: 40px; height: 4px; border-radius: 2px; background: {LINE}; align-self: center"></div>
<div style="display: flex; align-items: center; justify-content: space-between"><div style="display: flex; align-items: baseline; gap: 8px"><span style="font-size: 24px; line-height: 30px; font-weight: 800">wander</span><span style="font-size: 13px; color: {INK2}">/ˈwɒndə/</span></div>{iconbtn(I_SPK,"Dengarkan",ACC)}</div>
<span style="font-size: 16px; font-weight: 700">mengembara, melayang (pikiran)</span>
<span style="font-size: 13px; font-weight: 700; color: {INK2}">Arti dari AI</span>
{okbox("✓ Disimpan","Disimpan sebagai kartu pribadi. Muncul di Ulang besok.")}</div>''')
def rq(n, total, q, opts, last=False, picked=None, kind="mc"):
    if kind=="mc": body='<div style="display: flex; flex-direction: column; gap: 10px">'+"".join(option(chr(65+i),o,"pick" if picked==i else "") for i,o in enumerate(opts))+'</div>'
    elif kind=="bs": body=f'<div style="display: flex; gap: 10px">{opt2("","Benar","")}{opt2("","Salah","")}</div>'.replace('<span style="font-size: 22px; font-weight: 800">','<span style="font-size: 18px; font-weight: 800">')
    else: body=f'<div style="display: flex; flex-direction: column; gap: 8px"><label for="fw" style="font-size: 13px; font-weight: 800; color: {INK2}">Jawabanmu</label>{field("Ketik katanya dari teks","fw")}</div>'
    btn = primary("Periksa jawaban") if last else primary("Soal berikutnya")
    return f"""{focus("Soal pemahaman", meta(f"Soal {n} / {total}"))}{wrap(f"""{bar(n*20)}<span style="font-size: 18px; line-height: 26px; font-weight: 800">{q}</span>{body}{hint("Jawaban dinilai sekaligus setelah soal terakhir.")}{textbtn("Lihat teksnya lagi")}""")}{bottom(btn)}"""
S["BacaanSoal"]=("Usulan · Bacaan · soal pilihan", rq(1,5,"What do you need to start stargazing according to the text?",["An expensive telescope","A quiet spot away from city lights","A professional camera","A map of the moon"],picked=1))
S["BacaanSoalBS"]=("Usulan · Bacaan · soal benar/salah", rq(4,5,"Stargazing needs an expensive telescope.",[],kind="bs"))
S["BacaanSoalKata"]=("Usulan · Bacaan · soal cari kata (terakhir)", rq(5,5,"Find the word in the text that means “sangat luas”.",[],last=True,kind="fw"))
def rres(n, q, ok, ans, why): return f'<div style="display: flex; flex-direction: column; gap: 2px; padding: 10px 0; border-bottom: 1px solid {LINE}"><span style="font-size: 13px; font-weight: 800; color: {OK if ok else BAD}">{n}. {"✓ Benar." if ok else "✕ Kurang tepat."}</span><span style="font-weight: 700">{q}</span><span style="font-size: 13px; line-height: 18px; color: {INK2}">{ans}{" · " + why if why else ""}</span></div>'
S["BacaanHasil"]=("Usulan · Bacaan · hasil", f"""{focus("The Magic of Stargazing")}{wrap(f"""
{score("Skor 4 / 5","Bacaan selesai")}
<div style="display: flex; flex-direction: column">{rres(1,"What do you need to start stargazing?",True,"A quiet spot away from city lights","Teksnya: find a quiet spot.")}{rres(2,"What are constellations?",True,"Bright patterns in the sky","")}{rres(3,"Who should turn off their phone?",False,"Jawabannya: you","Paragraf 4.")}</div>
""")}{bottom(two("Baca lagi","Kembali ke daftar"))}""")

# ---------------- Menyimak ----------------
def stagerow(n, t, d, on=False, locked=False):
    r = icon(I_LOCK,18,INK2) if locked else (icon(I_CHECK,20,ACC) if on else "")
    sub = "Terbuka setelah akurasi ≥ 80% di tahap sebelumnya." if locked else d
    return f'<button type="button" role="radio" aria-checked="{"true" if on else "false"}" {"disabled" if locked else ""} style="display: flex; align-items: center; justify-content: space-between; gap: 10px; min-height: 60px; padding: 8px 14px; border: 1px solid {"#b9cdf7" if on else LINE}; border-radius: 14px; background: {TINT if on else ("#ffffff" if not locked else SUNK)}; color: {INK if not locked else INK2}; text-align: left; width: 100%"><span style="display: flex; flex-direction: column"><span style="font-weight: 800">Tahap {n} · {t}</span><span style="font-size: 13px; color: {INK2}">{sub}</span></span>{r}</button>'
S["Menyimak"]=("Usulan · Menyimak · Dikte", f"""{topbar()}{wrap(f"""
{h1("Menyimak","Pre-intermediate · minggu 4")}
{tabs(MT,0)}
<div role="radiogroup" aria-label="Tahap" style="display: flex; flex-direction: column; gap: 8px">{stagerow(1,"Pendek","Kalimat ≤ 7 kata, suara agak pelan")}{stagerow(2,"Sedang","Kalimat 8–12 kata, suara normal",True)}{stagerow(3,"Panjang &amp; cepat","",locked=True)}</div>
{hint("10 kalimat dari Kosakata minggu 1–4 dan dialog Skenario. Boleh diputar ulang sesukamu.")}
""")}{bottom(primary("Mulai tahap 2"), 68)}{nav("Lainnya")}""")
S["Dikte"]=("Usulan · Dikte · mendengar", f"""{focus("Dikte · Tahap 2", textbtn("Ganti tahap"))}{wrap(f"""
<div style="display: flex; justify-content: space-between; font-size: 13px; font-weight: 700; color: {INK2}"><span>Kalimat 1 / 10</span><span>diputar ulang 2×</span></div>{bar(10)}
<div style="display: flex; flex-direction: column; align-items: center; gap: 8px">{playing(88,"Putar lagi")}{nowplaying("Sedang diputar")}<div style="display: flex; gap: 8px; padding-top: 8px">{ghost("Putar lagi")}{ghost("Pelan")}</div></div>
<div style="display: flex; flex-direction: column; gap: 8px"><label for="dk" style="font-size: 13px; font-weight: 800; color: {INK2}">Tulis yang kamu dengar</label>{field("Tulis yang kamu dengar…","dk")}{hint("Huruf besar, tanda baca, singkatan (I'm = I am) dan angka (5 = five) tidak dihitung salah.")}</div>
""")}{bottom(primary("Periksa"))}""")
S["DikteHasil"]=("Usulan · Dikte · hasil kalimat", f"""{focus("Dikte · Tahap 2", textbtn("Ganti tahap"))}{wrap(f"""
<div style="display: flex; justify-content: space-between; font-size: 13px; font-weight: 700; color: {INK2}"><span>Kalimat 1 / 10</span></div>{bar(10)}
<div style="display: flex; align-items: baseline; gap: 10px"><span style="font-size: 36px; line-height: 44px; font-weight: 800">80%</span><span style="font-weight: 700; color: {INK2}">8 dari 10 kata benar</span></div>
{card(f'''<div style="display: flex; flex-wrap: wrap; gap: 6px; align-items: center; font-size: 17px">{wchip("I")}{wchip("usually")}{wchip("take")}{wchip("a","bad")}{wchip("bus")}{wchip("to")}{wchip("","miss")}{wchip("office")}{wchip("every")}{wchip("morning")}</div>{hint("Kata merah salah, ___ = ada yang terlewat. Dengar lagi lalu coba sekali lagi.")}''', gap=12)}
""")}{bottom(two("Lihat jawaban","Coba lagi"))}""")
S["MenyimakHasilSet"]=("Usulan · Menyimak · hasil set", f"""{focus("Hasil set · tahap 2")}{wrap(f"""
{score("Akurasi 86%","82 dari 95 kata benar")}
{okbox("Tahap 3 terbuka","Akurasimu ≥ 80% di tahap ini.")}
<div style="display: flex; flex-direction: column">{"".join(f'<div style="display: flex; align-items: center; gap: 10px; min-height: 52px; border-bottom: 1px solid {LINE}"><span style="flex: 1; font-size: 14px; font-weight: 600">{s}</span>{meta(p)}{iconbtn(I_SPK,"Dengarkan",ACC)}</div>' for s,p in [("I usually take a bus to the office.","80%"),("She's working from home today.","100%"),("We had a meeting at nine.","100%")])}</div>
""")}{bottom(two("Set baru","Lanjut ke tahap 3"))}""")
S["MenyimakDengar"]=("Usulan · Menyimak · Dengar & jawab", f"""{topbar()}{wrap(f"""
{tabs(MT,1)}
<div style="display: flex; align-items: center; justify-content: space-between"><span style="font-size: 13px; font-weight: 800; color: {EDGE}">Tahap 1 · soal 1/2 · percakapan</span>{textbtn("Ganti tahap")}</div>
{card(f'''<span style="font-size: 20px; line-height: 26px; font-weight: 800">At the station</span><div style="display: flex; align-items: center; gap: 12px">{playing(44,"Putar lagi")}<div style="display: flex; gap: 8px">{ghost("Putar lagi")}{ghost("Pelan")}</div></div>''', TINT, TINT, 10)}
<div style="display: flex; flex-direction: column; gap: 10px"><span style="font-size: 17px; line-height: 24px; font-weight: 800">1. When does the train leave?</span>{option("A","At nine")}{option("B","At ten","pick")}{option("C","At eleven")}{option("D","At noon")}</div>
{hint("Ada 3 soal. Jawab semuanya, lalu periksa.")}
""", gap=14)}{bottom(primary("Periksa jawaban"), 68)}{nav("Lainnya")}""")
S["MenyimakDengarCek"]=("Usulan · Dengar & jawab · setelah diperiksa", f"""{topbar()}{wrap(f"""
<div style="display: flex; flex-direction: column; gap: 10px"><span style="font-size: 17px; line-height: 24px; font-weight: 800">1. When does the train leave?</span>{option("B","At ten","ok")}{okbox("✓ Benar.","Disebut “ten o'clock”.")}</div>
<div style="display: flex; flex-direction: column; gap: 10px"><span style="font-size: 17px; line-height: 24px; font-weight: 800">2. How many tickets?</span>{option("C","Three","bad".replace("bad",""))}{okbox("✕ Kurang tepat.","Jawabannya: Two. Disebut “two tickets, please”.",True)}</div>
<div style="display: flex; flex-direction: column">{label("Transkrip · At the station")}{say("A: When does the train to Bandung leave?","",True)}{say("B: At ten o'clock.","",True)}</div>
""", gap=14)}{bottom(primary("Soal berikutnya"), 68)}{nav("Lainnya")}""")
S["BunyiHasil"]=("Usulan · Bunyi mirip · hasil", f"""{focus("Hasil set · Bunyi mirip")}{wrap(f"""
{score("Akurasi 75%","15 dari 20 benar")}
<div style="display: flex; flex-direction: column">{label("Per bunyi")}{row("/iː/ vs /ɪ/ · sheet, seat","4/6",meta("Perlu latihan"))}{row("/θ/ vs /t/ · think, tink","5/6",meta(""))}{row("/v/ vs /f/ · van, fan","6/8",meta(""),True)}</div>
{textbtn("Perlu latihan → Pelafalan")}
""")}{bottom(primary("Set baru"))}""")

# ---------------- Skenario & Main peran ----------------
def bub(who, en, idn="", me=False, hidden=False):
    al = "flex-end" if me else "flex-start"; bg = TINT if me else SUNK
    lab = who + (" · giliranmu" if me and who == "You" else "")
    inner = f'<span style="font-weight: 700">{en}</span>' + (f'<span style="font-size: 13px; line-height: 18px; color: {INK2}">{idn}</span>' if idn else "")
    if hidden: inner = f'<span style="font-size: 14px; font-weight: 700; color: {EDGE}">Jawab dengan suaramu, lalu buka</span>'
    return f'<div style="align-self: {al}; max-width: 300px; display: flex; flex-direction: column; gap: 2px"><span style="font-size: 12px; font-weight: 700; color: {INK2}; align-self: {al}">{lab}</span><div style="display: flex; align-items: center; gap: 4px; border-radius: 16px; background: {bg}; padding: 8px 6px 8px 14px"><div style="display: flex; flex-direction: column; gap: 2px; flex: 1">{inner}</div>{iconbtn(I_SPK,"Dengarkan",ACC)}</div></div>'
S["Skenario"]=("Usulan · Skenario", f"""{topbar()}{wrap(f"""
{tt("Skenario · Pre-intermediate · levelmu","Daily standup")}
{lead("Rapat harian tim engineering, 1 menit per orang.")}
{pills(["Terjemahan","Sembunyikan baris You","Jawab sendiri"],("Terjemahan",))}
{bub("Lead","OK, let's start. Rani, you're up.","Oke, mulai. Rani, giliranmu.")}
{bub("You","Sure. Yesterday I worked on the login bug.","Oke. Kemarin aku mengerjakan bug login.",True)}
{bub("Lead","Any blockers?","Ada kendala?")}
""", gap=12)}{bottom(f'<div style="display: flex; gap: 8px"><button type="button" style="flex: 1; height: 52px; border: 1px solid {LINE}; border-radius: 14px; background: #ffffff; color: {INK}; font-weight: 800; display: flex; align-items: center; justify-content: center; gap: 8px">{icon(I_PLAY,18,ACC)} Putar semua</button><button type="button" style="flex: 1; height: 52px; border: 0; border-radius: 14px; background: {ACC}; color: #ffffff; font-weight: 800">Main peran</button></div>', 68)}{nav("Lainnya")}""")
S["SkenarioBawah"]=("Usulan · Skenario · bawah, mode Sembunyikan baris You", f"""{topbar()}{wrap(f"""
{bub("You","No blockers. I'll finish it today.","Tidak ada. Aku selesaikan hari ini.",True,True)}
<div style="display: flex; flex-direction: column; gap: 8px">{label("Frasa kunci · pakai ulang di situasi lain")}{pills(["I'm working on …","No blockers.","I'll finish it today."])}</div>
<div style="display: flex; flex-direction: column">{label("Variasi · Dia / Kamu")}{tbl([("Dia","Any updates?",""),("Kamu","Yes, I fixed the login bug.",""),("Dia","Do you need help?",""),("Kamu","Not right now, thanks.","")])}</div>
<div style="display: flex; flex-direction: column">{label("Riwayat main peran")}{row("Daily standup","Kemarin · 12 giliran",meta("Tercapai"))}{row("Lihat semua (3)","","",True)}</div>
""", gap=14)}{nav("Lainnya")}""")
S["MainPeranSiap"]=("Usulan · Main peran · persiapan", f"""{focus("Main peran · Memesan di kafe")}{wrap(f"""
{card(f'''{label("Misimu")}<span style="font-size: 18px; line-height: 24px; font-weight: 800">Pesan 2 minuman dan tanya total harganya.</span>{"".join(f'<div style="display: flex; gap: 10px; align-items: center"><span style="width: 24px; height: 24px; border-radius: 12px; border: 1px solid {LINE}; font-size: 12px; font-weight: 800; display: flex; align-items: center; justify-content: center">{i}</span><span style="font-size: 14px">{s}</span></div>' for i,s in [(1,"Pesan minuman pertama"),(2,"Pesan minuman kedua"),(3,"Tanya total harganya")])}{hint("Selama sesi AI tidak mengoreksi; koreksi muncul di rangkuman akhir.")}''', TINT, TINT, 8)}
<div style="display: flex; flex-direction: column">{row("AI berperan sebagai","a cashier at a busy coffee shop",meta(""))}{row("Kamu berperan sebagai","a customer",meta(""),True)}</div>
<div style="display: flex; flex-direction: column; gap: 8px">{label("Frasa kunci · coba pakai")}{pills(["Can I have …, please?","For here or to go?","How much is it?"])}</div>
{row("Pengaturan","Penuh · 12 giliran · teks AI tampil · Normal","",True)}
""", gap=14)}{bottom(primary("Mulai main peran")+f'<span style="align-self: center; font-size: 13px; color: {INK2}; font-weight: 600">Sisa 3 dari 3 sesi hari ini</span>')}""")
S["MainPeranAtur"]=("Usulan · Main peran · pengaturan", sheet("Pengaturan", f"""
<div style="display: flex; flex-direction: column; gap: 8px">{label("Panjang sesi")}{segs(["Penuh · 12 giliran","Pendek · 6 giliran"])}</div>
{row("Tampilkan teks ucapan AI","",'<span role="switch" aria-checked="true" style="width: 44px; height: 26px; border-radius: 13px; background: '+ACC+'"></span>',True)}
<div style="display: flex; flex-direction: column; gap: 8px">{label("Kecepatan suara AI (sama dengan Suara pengucap)")}<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px">{seg("Pelan")}{seg("Agak pelan")}{seg("Normal",True)}{seg("Cepat")}</div></div>
{hint("Mikrofon siap. Jawab dengan suara atau ketik.")}""", S["MainPeranSiap"][1]))
def composer(): return f'''<div style="position: absolute; left: 0; right: 0; bottom: 0; padding: 10px 16px 14px; background: #ffffff; border-top: 1px solid {LINE}; display: flex; flex-direction: column; gap: 8px">
<div style="display: flex; align-items: flex-end; gap: 8px"><textarea aria-label="Jawabanmu" rows="1" placeholder="Ketik jawabanmu" style="flex: 1; min-height: 48px; padding: 12px 14px; border: 1px solid {LINE}; border-radius: 14px; font: inherit; resize: none"></textarea><button type="button" aria-label="Kirim" style="width: 48px; height: 48px; border: 1px solid {LINE}; border-radius: 24px; background: #ffffff; display: flex; align-items: center; justify-content: center; flex: none">{icon(I_SEND,20,ACC)}</button><button type="button" aria-label="Bicara" style="width: 56px; height: 56px; border: 0; border-radius: 28px; background: {ACC}; display: flex; align-items: center; justify-content: center; flex: none">{icon(I_MIC,24,"#ffffff")}</button></div>
<div style="display: flex; align-items: center; gap: 8px"><button type="button" style="height: 36px; padding: 0 12px; border: 1px solid {LINE}; border-radius: 18px; background: #ffffff; font-weight: 700; font-size: 13px; color: {INK}">Bantuan ▾</button><button type="button" style="height: 36px; padding: 0 12px; border: 1px solid {LINE}; border-radius: 18px; background: #ffffff; font-weight: 700; font-size: 13px; color: {INK}">EN ▾</button></div></div>'''
S["MainPeran"]=("Usulan · Main peran · obrolan", f"""{focus("Memesan di kafe", meta("Giliran 3 / 12")+textbtn("Selesai"))}{wrap(f"""
<button type="button" style="display: flex; align-items: center; gap: 10px; min-height: 48px; padding: 0 14px; border: 0; border-radius: 12px; background: {SUNK}; color: {INK}; text-align: left"><span style="flex: 1; font-size: 14px; font-weight: 700">Misi: 1 dari 3 langkah</span>{icon(I_CHEV,16,INK2)}</button>
{bub("AI","Hi! What can I get for you?","")}
{bub("Kamu","I want two latte.","")}
{bub("AI","Sure. Anything else?","")}
<span style="font-size: 13px; color: {INK2}; font-weight: 600">AI sedang menjawab…</span>
""", gap=10)}{composer()}""")
S["MainPeranMisi"]=("Usulan · Main peran · misi", sheet("Misi", f"""
<div style="display: flex; flex-direction: column; gap: 8px">{"".join(f'<div style="display: flex; gap: 10px; align-items: center; min-height: 40px"><span style="width: 24px; height: 24px; border-radius: 12px; background: {OKBG if d else "#ffffff"}; border: 1px solid {LINE}; display: flex; align-items: center; justify-content: center">{icon(I_CHECK,14,OK) if d else ""}</span><span style="font-size: 15px; font-weight: 600">{s}</span></div>' for d,s in [(1,"Pesan minuman pertama"),(0,"Pesan minuman kedua"),(0,"Tanya total harganya")])}</div>
{row("Tampilkan teks ucapan AI","",'<span role="switch" aria-checked="true" style="width: 44px; height: 26px; border-radius: 13px; background: '+ACC+'"></span>',True)}""", S["MainPeran"][1]))
S["MainPeranHasil"]=("Usulan · Main peran · rangkuman", f"""{focus("Rangkuman · Memesan di kafe")}{wrap(f"""
{okbox("Misi belum tercapai","Bagus! Kamu berhasil memesan dengan jelas.",False).replace(OKBG,SUNK).replace("color: "+OK,"color: "+INK)}
<div style="display: flex; gap: 8px">{chip("Durasi 2 mnt 05 dtk")}{chip("1 giliran bicara")}</div>
<div style="display: flex; flex-direction: column">{label("Koreksi")}{fix("I want two latte","I want two lattes","Benda jamak pakai -s: two lattes.")}</div>
<div style="display: flex; flex-direction: column; gap: 6px">{label("Lebih natural")}<span style="font-size: 14px; color: {INK2}">I want two lattes</span>{say("→ Can I have two lattes, please?","",True)}</div>
{textbtn("Lihat transkrip (3 baris)")}
""", gap=12)}{bottom(two("Coba skenario lain","Ulangi skenario ini")+f'<a href="#" style="align-self: center; min-height: 36px; display: flex; align-items: center; font-weight: 700; font-size: 14px">Riwayat main peran</a>')}""")
S["SkenarioRiwayat"]=("Usulan · Riwayat main peran", f"""{focus("Riwayat main peran")}{wrap(f"""
<div style="display: flex; flex-direction: column; border-bottom: 1px solid {LINE}; padding-bottom: 12px; gap: 8px">{row("Memesan di kafe","Hari ini · 2 mnt · 1 giliran",meta("Belum"),True)}<span style="font-size: 14px; line-height: 20px; color: {INK2}">Bagus! Kamu berhasil memesan dengan jelas.</span>{ghost("Main lagi","align-self: flex-start")}</div>
<div style="display: flex; flex-direction: column">{row("Daily standup","Kemarin · 6 mnt · 12 giliran",meta("Tercapai"))}{row("Job interview","Senin, 30 Nov · 9 mnt · 12 giliran",meta("Tercapai"),True)}</div>
{hint("Menyimpan 3 sesi terakhir (maksimal 50).")}
""")}""")

# ---------------- Kesalahan, Pelafalan, Cheat sheet ----------------
S["Kesalahan"]=("Usulan · Kesalahan umum · Baca", f"""{topbar()}{wrap(f"""
{tt("Kesalahan umum","Pre-intermediate")}
{tabs(["Baca","Kuis · 43","Punyaku · 2"],0)}
<div style="display: flex; flex-direction: column">{label("Preposisi setelah kata kerja")}{fix("Let's discuss about it.","Let's discuss it.","discuss tidak butuh about")}{fix("Can you explain me?","Can you explain it to me?","explain + hal + to + orang")}</div>
""", gap=12)}{nav("Lainnya")}""")
S["KesalahanKuis"]=("Usulan · Kesalahan umum · Kuis", f"""{topbar()}{wrap(f"""
{tt("Kesalahan umum","Pre-intermediate")}
{tabs(["Baca","Kuis · 43","Punyaku · 2"],1)}
<div style="display: flex; justify-content: space-between; font-size: 13px; font-weight: 700; color: {INK2}"><span>Mana yang benar?</span><span>benar 3/4 · soal 5/43</span></div>
<div style="display: flex; flex-direction: column; gap: 10px">{option("A","I'd like to make a complaint.","ok")}{option("B","I want to make a complaint to you.")}</div>
{okbox("✓ Benar.","I'd like to lebih sopan, dan complaint tidak perlu “to you”.")}
""", gap=12)}{bottom(primary("Soal berikutnya →"), 68)}{nav("Lainnya")}""")
def mcard(cat, src, wrong, right, why): return f'''<div style="display: flex; flex-direction: column; gap: 6px; padding: 12px 0; border-bottom: 1px solid {LINE}"><div style="display: flex; align-items: center; gap: 8px">{chip(cat)}<span style="font-size: 12px; color: {INK2}; font-weight: 600">{src}</span></div><span style="color: {BAD}; text-decoration: line-through; font-size: 14px">{wrong}</span><div style="display: flex; align-items: center; justify-content: space-between"><span style="font-weight: 800">{right}</span>{iconbtn(I_SPK,"Dengarkan",ACC)}</div><span style="font-size: 13px; color: {INK2}">{why}</span><div style="display: flex; gap: 16px; align-items: center">{textbtn("Pelajari aturannya")}<span style="flex: 1"></span>{iconbtn(I_ARCH,"Arsipkan")}{iconbtn(I_TRASH,"Hapus")}</div></div>'''
S["Punyaku"]=("Usulan · Kesalahanku", f"""{topbar()}{wrap(f"""
{tt("Kesalahan umum","Pre-intermediate")}
{tabs(["Baca","Kuis · 43","Punyaku · 2"],2)}
<div style="display: flex; gap: 8px">{stat2("2","kesalahan aktif")}{stat2("0","sudah dikuasai")}</div>
<div style="display: flex; flex-direction: column; gap: 2px">{label("Kategori terbanyak")}{min_row("Aturan dasar",1,100).replace(" menit","")}{min_row("Tense",1,100).replace(" menit","")}</div>
<div style="display: flex; align-items: center; justify-content: space-between">{meta("2 kesalahan · Aktif")}<button type="button" style="height: 40px; padding: 0 14px; border: 1px solid {LINE}; border-radius: 20px; background: #ffffff; font-weight: 700; color: {INK}; display: flex; align-items: center; gap: 6px">{icon(I_FILTER,16,INK2)} Filter</button></div>
<div style="display: flex; flex-direction: column">{mcard("Aturan dasar","Grammar · 12 Nov · terjadi 2 kali","She go to school.","She goes to school.","He/she/it pakai -s.")}{mcard("Tense","Main peran · 12 Nov · terjadi 3 kali","Yesterday I fix the bug.","Yesterday I fixed the bug.","yesterday → bentuk lampau")}</div>
""", gap=12)}{nav("Lainnya")}""")
def selrow(lbl, val): return f'<div style="display: flex; flex-direction: column; gap: 6px"><label style="font-size: 13px; font-weight: 800; color: {INK2}">{lbl}</label><div style="height: 52px; padding: 0 14px; border: 1px solid {LINE}; border-radius: 12px; display: flex; align-items: center; justify-content: space-between; font-weight: 700">{val}{icon(I_DOWN,18,INK2)}</div></div>'
S["PunyakuFilter"]=("Usulan · Kesalahanku · filter", sheet("Filter", f"""{selrow("Kategori","Semua kategori")}{selrow("Sumber","Semua sumber")}<div style="display: flex; flex-direction: column; gap: 8px">{label("Status")}{segs(["Aktif","Dikuasai","Diarsipkan"])}</div>""", S["Punyaku"][1]))
def pron(sec, inner): return f"""{topbar()}{wrap(f"""{tt("Pelafalan",sec)}{inner}""", gap=12)}{nav("Lainnya")}"""
def tiles(ws): return '<div style="display: flex; flex-wrap: wrap; gap: 8px">'+"".join(f'<button type="button" style="height: 44px; padding: 0 12px; border: 1px solid {LINE}; border-radius: 12px; background: #ffffff; font-weight: 700; color: {INK}; display: flex; align-items: center; gap: 8px">{w}{icon(I_SPK,16,ACC)}</button>' for w in ws)+'</div>'
S["PelafalanEd"]=("Usulan · Pelafalan · Akhiran -ed", pron("Akhiran -ed", f"""{card(f'''<span style="font-size: 26px; font-weight: 800; color: {ACC}">-ed = /t/</span>{hint("setelah bunyi tak bersuara: p, k, s, sh, ch, f")}{textbtn("Dengar semua")}{tiles(["stopped","worked","missed","washed"])}''', gap=8)}{card(f'''<span style="font-size: 26px; font-weight: 800; color: {ACC}">-ed = /d/</span>{hint("setelah bunyi bersuara")}{tiles(["played","called","cleaned"])}''', gap=8)}"""))
S["PelafalanTekanan"]=("Usulan · Pelafalan · Tekanan kata", pron("Tekanan kata", f"""{hint("Huruf KAPITAL = suku kata yang ditekan (lebih keras, panjang, nada tinggi).")}{card(f'''<span style="font-weight: 800">Kata benda 2 suku kata: tekanan biasanya di depan</span>{tiles(["TA ble","OF fice","PRO blem","MEE ting"])}''', gap=8)}{card(f'''<span style="font-weight: 800">Kata kerja 2 suku kata: tekanan biasanya di belakang</span>{tiles(["re CORD","pro JECT","de CIDE"])}''', gap=8)}"""))
S["PelafalanIntonasi"]=("Usulan · Pelafalan · Intonasi", pron("Intonasi", f"""{card(f'''<span style="font-weight: 800">Pertanyaan ya/tidak → naik di akhir ↗</span>{say("Are you coming?","",True)}{say("Is it far?","",True)}''', gap=6)}{card(f'''<span style="font-weight: 800">Pertanyaan Wh- → turun di akhir ↘</span>{say("Where do you work?","",True)}''', gap=6)}"""))
S["PelafalanCepat"]=("Usulan · Pelafalan · Ucapan cepat", pron("Ucapan cepat", f"""{"".join(card(f'<div style="display: flex; justify-content: space-between; align-items: center"><span style="font-weight: 800">{a}</span>{iconbtn(I_SPK,"Dengarkan",ACC)}</div><span style="font-size: 14px; color: {INK2}">terdengar: {b}</span>', gap=4) for a,b in [("going to","gonna"),("want to","wanna"),("got to","gotta"),("Did you eat?","didja eat?")])}"""))
S["PelafalanMentok"]=("Usulan · Pelafalan · Saat mentok", pron("Saat mentok", f"""{"".join(card(f'<span style="font-weight: 800">{a}</span>{say(b,c,True)}', gap=4) for a,b,c in [("Minta diulang","Sorry, could you say that again?","Maaf, bisa diulang?"),("Minta pelan","Could you speak more slowly?","Bisa lebih pelan?"),("Mengulur waktu","Let me think for a second.","Sebentar, aku pikir dulu."),("Tidak tahu kata","What's the word for …?","Apa ya kata untuk …?")])}"""))
S["CheatSheet"]=("Usulan · Cheat sheet", f"""{topbar()}{wrap(f"""
{h1("Cheat sheet","Aturan ringkas untuk dibuka saat lupa")}
<button type="button" style="display: flex; align-items: center; justify-content: space-between; height: 52px; padding: 0 14px; border: 1px solid {LINE}; border-radius: 12px; background: #ffffff; color: {INK}; font-weight: 700"><span><span style="color: {INK2}; font-weight: 600">Isi · </span>Kalimat pasif (di-)</span>{icon(I_DOWN,18,INK2)}</button>
<span style="font-size: 18px; font-weight: 800">Kalimat pasif (di-)</span>
{lead("Pakai pasif kalau yang penting barangnya atau kejadiannya. Polanya selalu be + V3.")}
{tbl([("Sekarang","am/is/are + V3","The shirts are made in Bandung."),("Lampau","was/were + V3","The shirt was printed yesterday."),("Sudah","has/have been + V3","The order has been sent.")])}
<div style="display: flex; flex-direction: column; gap: 6px"><span style="font-weight: 800">Aturan 1. be ikut waktu, V3 tetap.</span>{hint("Kenapa: yang berubah hanya be. Tanpa be, artinya jadi aktif.")}{say("✓ The shirt is made in Bandung.","",True)}</div>
""", gap=12)}{nav("Lainnya")}""")
S["CheatIsi"]=("Usulan · Cheat sheet · isi", sheet("Isi", f"""<div style="display: flex; flex-direction: column">{"".join(row(t,"","",i==7) for i,t in enumerate(["Lima aturan dasar","Memilih am / is / are &amp; it / they","Kapan pakai tense apa","Sudah, belum, pernah","Kalimat pasif (di-)","Membuat pertanyaan","a / an / the","to + V1 atau V-ing?"]))}</div>""", S["CheatSheet"][1]))

# ---------------- Progres & Tanya AI ----------------
def bars(vals): return '<div role="img" aria-label="Kata hafal per minggu" style="height: 120px; display: flex; align-items: flex-end; gap: 6px; border-bottom: 1px solid '+LINE+'">'+"".join(f'<span style="flex: 1; height: {v}%; background: {ACC}; border-radius: 4px 4px 0 0"></span>' for v in vals)+'</div>'
S["ProgresRincian"]=("Usulan · Progres · Rincian", f"""{topbar()}{wrap(f"""
{h1("Progres")}
{tabs(PT,1)}
<div style="display: flex; flex-direction: column">{label("Akurasi per topik grammar · ketuk untuk berlatih")}{acc_row("Kata sambung",20,5)}{acc_row("In / On / At",60,5)}{acc_row("Memilih tense",76,452)}</div>
<div style="display: flex; flex-direction: column; gap: 6px">{label("Kata hafal per minggu · 12 minggu")}{bars([0,0,0,0,0,0,0,0,4,100,10,0])}</div>
<div style="display: flex; flex-direction: column; gap: 4px">{label("Menit belajar per skill · 7 hari")}{min_row("Kosakata",436,100)}{min_row("Grammar",68,16)}</div>
""", gap=14)}{nav("Lainnya")}""")
def ai_head(): return f'''<div style="height: 56px; box-sizing: border-box; padding: 0 8px 0 16px; display: flex; align-items: center; gap: 4px; border-bottom: 1px solid {LINE}"><span style="flex: 1; font-weight: 800; font-size: 17px">Tanya AI</span>{meta("Sisa 18")}{iconbtn(I_DOTS,"Menu Tanya AI")}{iconbtn(I_X,"Tutup")}</div>'''
def ai_input(stop=False, chipw=""):
    btn = f'<button type="button" aria-label="{"Berhenti" if stop else "Kirim"}" style="width: 52px; height: 52px; border: 0; border-radius: 26px; background: {INK if stop else ACC}; display: flex; align-items: center; justify-content: center; flex: none">{icon(I_STOP if stop else I_SEND,20,"#ffffff")}</button>'
    return bottom(chipw+f'<div style="display: flex; align-items: center; gap: 8px"><input type="text" aria-label="Pertanyaanmu" placeholder="Tanya, atau tulis kalimatmu" style="flex: 1; height: 52px; padding: 0 14px; border: 1px solid {LINE}; border-radius: 14px; font: inherit; min-width: 0">{btn}</div>')
S["TanyaAI"]=("Usulan · Tanya AI · menjawab", f"""{ai_head()}{wrap(f"""
<div style="align-self: flex-end; max-width: 290px; border-radius: 16px; background: {TINT}; padding: 10px 14px; font-weight: 700">Apa bedanya sometime dan sometimes?</div>
<div style="max-width: 330px; display: flex; flex-direction: column; gap: 10px"><span><b>Sometimes</b> artinya kadang-kadang. <b>Sometime</b> artinya suatu saat nanti.</span><div style="border-radius: 12px; background: {SUNK}; padding: 10px 12px">{say("I sometimes work from home.","Aku kadang kerja dari rumah.")}</div><span style="color: {INK2}">▍</span></div>
""")}{ai_input(True)}""")
S["TanyaAIKosong"]=("Usulan · Tanya AI · kosong", f"""{ai_head()}{wrap(f"""
{lead("Tanya apa saja soal bahasa Inggris dan materi GoodEnglish, atau tulis kalimat bahasa Inggrismu untuk dicek.")}
<div style="display: flex; flex-direction: column; gap: 8px">{ghost("Apa arti have di kalimat contohnya?","text-align: left; height: auto; min-height: 48px; padding: 10px 14px")}{ghost("Beri 3 contoh kalimat dengan have","text-align: left; height: auto; min-height: 48px; padding: 10px 14px")}</div>
""")}{ai_input(False, f'<div style="display: flex; align-items: center; gap: 8px; border-radius: 12px; background: {SUNK}; padding: 4px 4px 4px 12px"><span style="flex: 1; font-size: 13px; font-weight: 700">Kata: have · punya</span>{iconbtn(I_X,"Lepas kata")}</div>')}""")
S["TanyaAIRiwayat"]=("Usulan · Tanya AI · riwayat", f"""<div style="height: 56px; box-sizing: border-box; padding: 0 8px 0 4px; display: flex; align-items: center; gap: 4px; border-bottom: 1px solid {LINE}">{iconbtn(I_BACK,"Kembali",INK)}<span style="flex: 1; font-weight: 800; font-size: 17px">Riwayat</span>{iconbtn(I_X,"Tutup")}</div>{wrap(f"""<div style="display: flex; flex-direction: column">{"".join(f'<div style="display: flex; align-items: center; gap: 8px; min-height: 60px; border-bottom: 1px solid {LINE}"><span style="flex: 1; display: flex; flex-direction: column"><span style="font-weight: 700">{a}</span><span style="font-size: 13px; color: {INK2}">{b}</span></span>{iconbtn(I_TRASH,"Hapus percakapan")}</div>' for a,b in [("Apa bedanya sometime dan sometimes?","Hari ini"),("Kenapa pakai does?","Kemarin"),("Cek kalimat: She go to school","Senin, 30 Nov")])}</div>""")}""")
S["TanyaAIHabis"]=("Usulan · Tanya AI · kuota habis", f"""{ai_head().replace("Sisa 18","Sisa 0")}{wrap(f"""
<div style="align-self: flex-end; max-width: 290px; border-radius: 16px; background: {TINT}; padding: 10px 14px; font-weight: 700">Kenapa pakai does?</div>
<div style="max-width: 330px">Karena subjeknya he/she/it, kata bantunya does.</div>
<div style="border-radius: 14px; background: {BADBG}; padding: 10px 14px; display: flex; align-items: center; gap: 8px"><span style="flex: 1; font-size: 14px; line-height: 20px"><b style="color: {BAD}">Jawaban terputus.</b> AI sedang tidak bisa menjawab.</span>{textbtn("Coba lagi")}</div>
""")}{bottom(f'<div style="border-radius: 14px; background: {SUNK}; padding: 12px 14px; font-size: 14px; line-height: 20px"><b>Kuota hari ini habis.</b> Bisa bertanya lagi besok.</div>')}""")

# ---------------- Kerangka ----------------
S["TokenSalah"]=("Usulan · Masukkan token · salah", S["Token"][1].replace('border: 2px solid '+ACC,'border: 2px solid '+BAD).replace('placeholder="ge_..."','placeholder="ge_..." value="ge_salah123"').replace('{hint','{hint').replace('Token diberikan oleh admin.','<b style="color: '+BAD+'">Token tidak dikenal. Periksa lagi, lalu coba lagi.</b><br>Token diberikan oleh admin.'))
def lvlp(name, sub, pct, on=False, locked=False):
    bd = "#b9cdf7" if on else LINE; bg = TINT if on else ("#ffffff" if not locked else SUNK)
    note2 = f'<span style="font-size: 12px; color: {INK2}">Lulus ujian akhir level sebelumnya dulu</span>' if locked else bar(pct)
    return f'<button type="button" {"disabled" if locked else ""} style="display: flex; flex-direction: column; gap: 6px; padding: 10px 14px; border: 1px solid {bd}; border-radius: 14px; background: {bg}; color: {INK if not locked else INK2}; text-align: left; width: 100%"><span style="display: flex; justify-content: space-between; width: 100%"><span style="font-weight: 800">{name}</span><span style="font-size: 13px; font-weight: 700; color: {INK2}">{sub}</span></span>{note2}</button>'
S["PilihLevel"]=("Usulan · Pilih level", sheet("Pilih level", f"""<div style="display: flex; flex-direction: column; gap: 8px">{lvlp("Pemula","412/480 hafal",86)}{lvlp("Pre-intermediate","0/1890 hafal",0,True)}{lvlp("Intermediate","segera",0,locked=True)}{lvlp("Upper","segera",0,locked=True)}</div>""", rencana_body()))
S["Cari"]=("Usulan · Cari kata", f"""<div style="height: 56px; box-sizing: border-box; padding: 0 12px 0 4px; display: flex; align-items: center; gap: 4px; border-bottom: 1px solid {LINE}">{iconbtn(I_BACK,"Tutup pencarian",INK)}<input type="search" aria-label="Cari kata di semua level" value="office" style="flex: 1; height: 44px; padding: 0 14px; border: 1px solid {LINE}; border-radius: 12px; background: {SUNK}; font: inherit; font-weight: 700; color: {INK}; min-width: 0">{textbtn("hapus", INK2)}</div>{wrap(f"""
<div style="display: flex; align-items: center; justify-content: space-between">{pills(["Level ini","Semua level"],("Semua level",))}{meta("3 hasil")}</div>
<div style="display: flex; flex-direction: column">{row("office · kata benda","kantor · Pre-intermediate · M3")}{row("office hours · frasa","jam kerja · Pre-intermediate · M3")}{row("head office · kata benda","kantor pusat · Intermediate · M2","",True)}</div>
{hint("Ketuk hasil untuk melompat ke katanya.")}
""")}""")
S["Pengaturan"]=("Usulan · Pengaturan", f"""{focus("Pengaturan")}{wrap(f"""
<div style="display: flex; flex-direction: column">{label("Tampilan &amp; suara")}{row("Tema","Buku tulis")}{row("Suara pengucap","Heart · wanita · US · kecepatan normal","",True)}</div>
<div style="display: flex; flex-direction: column">{label("Aplikasi &amp; data")}{row("Pasang aplikasi","Buka GoodEnglish dari layar utama HP")}{row("Ekspor progres","Simpan cadangan ke file")}{row("Impor progres","Pulihkan dari file cadangan","",True)}</div>
<div style="display: flex; flex-direction: column">{label("Bantuan &amp; akun")}{row("Lihat panduan","Tur singkat cara memakai aplikasi")}{row("Dashboard admin","Hanya untuk admin")}<a href="#" style="display: flex; align-items: center; min-height: 56px; color: {BAD}; font-weight: 800; text-decoration: none">Keluar</a></div>
""", gap=12)}""")
S["Terbatas"]=("Usulan · Token dengan ≤ 4 menu", f"""<div style="height: 56px; box-sizing: border-box; padding: 0 8px 0 16px; display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid {LINE}"><button type="button" style="display: flex; align-items: center; gap: 6px; height: 44px; padding: 0; border: 0; background: none; color: {INK}; font-weight: 700; font-size: 15px">Pemula · M1 {icon(I_DOWN,16,INK2)}</button><div style="display: flex; align-items: center; gap: 2px">{iconbtn(I_SEARCH,"Cari kata")}{iconbtn(I_DOTS,"Pengaturan")}</div></div>{wrap(f"""{h1("Kosakata","Token terbatas: 3 menu, tanpa Tanya AI")}{lead("Tanpa menu Lainnya. Pengaturan dibuka dari ⋯ di bar atas.")}""")}
<nav aria-label="Menu utama" style="position: absolute; left: 0; right: 0; bottom: 0; height: 68px; box-sizing: border-box; display: flex; border-top: 1px solid {LINE}; background: #ffffff">{"".join(f'<a href="#" style="flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px; color: {ACC if n=="Kosakata" else INK2}; font-size: 12px; font-weight: {800 if n=="Kosakata" else 600}; text-decoration: none">{icon(i,22,ACC if n=="Kosakata" else INK2)}{n}</a>' for n,i in [("Rencana",I_PLAN),("Ulang",I_REV),("Kosakata",I_BOOK)])}</nav>""")
for k in ["Ujian","CheatAturan"]: S.pop(k, None)

for name,(title,body) in S.items():
    html=page(title, body)
    if name=="Tema": html=html.replace("family=Nunito:wght@500;600;700;800","family=Nunito:wght@500;600;700;800&family=Caveat:wght@700&family=Patrick+Hand")
    open(R+name+".dc.html","w").write(html)

ROWS=[("Kerangka",["Token","TokenSalah","Onboard1","Onboard2","Onboard7","Onboard7iOS","Lainnya","Terbatas","Cari","PilihLevel"]),
 ("Pengaturan",["Pengaturan","Tema","Suara","SuaraUnduh","SuaraGagal","ToastUnduh","ToastSiap","ToastGagal","PasangIOS"]),
 ("Rencana",["Main","Atur","RencanaLanjut","RencanaPakai","RencanaCheckpoint","RencanaSelesai","RencanaPasang","RencanaPasangIOS"]),
 ("Kosakata",["Kosakata","KosakataFilter","KosakataMinggu","KosakataKartu","KosakataBukti","KosakataKataku","KosakataTes","KosakataKosong"]),
 ("Ulang",["Ulang","UlangJawaban","UlangKetik","UlangHampir","UlangLupa","UlangSalah","UlangDikte","UlangKuis","UlangSelesai"]),
 ("Grammar",["Grammar","GrammarJebakan","GrammarLanjutan","GrammarLatihan","LatihanSoal","SusunKata","KetikIsian","LatihanHasil"]),
 ("Grammar · panduan khusus",["GTense","GBeen","GConj","GIrr","GNum","GPrep","GThit","GIstilah","GAsk"]),
 ("Tes",["TesCepat","TesCepatHasil","TesSambutan","TesSoal","TesAntar","TesHasil","UjianHasil"]),
 ("Bacaan",["Bacaan","BacaanTeks","BacaanBuka","BacaanTersimpan","BacaanSoal","BacaanSoalBS","BacaanSoalKata","BacaanHasil"]),
 ("Menyimak",["Menyimak","Dikte","DikteHasil","MenyimakHasilSet","MenyimakDengar","MenyimakDengarCek","BunyiMirip","BunyiHasil"]),
 ("Skenario & Main peran",["Skenario","SkenarioBawah","MainPeranSiap","MainPeranAtur","MainPeran","MainPeranMisi","MainPeranHasil","SkenarioRiwayat"]),
 ("Kesalahan umum · Pelafalan · Cheat sheet",["Kesalahan","KesalahanKuis","Punyaku","PunyakuFilter","Pelafalan","PelafalanEd","PelafalanTekanan","PelafalanIntonasi","PelafalanCepat","PelafalanMentok","CheatSheet","CheatIsi"]),
 ("Progres · Tanya AI",["Progres","ProgresRincian","ProgresRiwayat","TanyaAI","TanyaAIKosong","TanyaAIRiwayat","TanyaAIHabis"])]
TITLES={"Main":"Usulan · Rencana","Atur":"Usulan · Panel Atur","Kosakata":"Usulan · Kosakata","Grammar":"Usulan · Grammar"}
keepB={k:v for k,v in boards.items() if k.startswith("Sekarang")}
boards.clear(); boards.update(keepB); order[:]=list(keepB)
notes.clear()
notes["t1"]={"x":0,"y":-300,"text":"Sekarang","kind":"title1","maxW":1330}
P1="Kenapa terasa ramai\n\n1. Sebelum sampai ke isi, ada 8–10 kontrol.\n2. Hampir semua elemen bergaris tebal dan berbayang, jadi semuanya terlihat sama penting.\n3. Tiap baris punya tombol sendiri.\n4. Detail lanjutan langsung tampil semua."
P2="Prinsip usulan\n\n1. Satu tombol utama per layar.\n2. Pengaturan yang jarang dipakai masuk panel.\n3. Garis tepi hanya untuk kartu isi; daftar cukup garis pemisah.\n4. Detail dibuka saat diminta.\n5. Layar latihan tanpa menu bawah.\n6. Logika fitur tidak berubah."
notes["p1"]={"x":1410,"y":0,"w":420,"fill":"blue","text":P1}
notes["p2"]={"x":1880,"y":0,"w":420,"fill":"green","text":P2}
y=1300
for idx,(name,items) in enumerate(ROWS):
    notes[f"r{idx}"]={"x":0,"y":y-260,"text":name,"kind":"title1","maxW":470*len(items)-80}
    for i,n in enumerate(items):
        B(n+".dc.html",i*470,y,S[n][0] if n in S else TITLES[n])
    y+=844+120+260
json.dump({"v":3,"createdOnFiles":{"v":1,"at":"2026-12-03T03:30:00Z"},"title":"GoodEnglish — Mock HP lebih ringkas","launch":{"view":"canvas"},"pages":[],"boards":boards,"order":order,"notes":notes,"designSystems":[]}, open(R+"canvas.json","w"), ensure_ascii=False, indent=1)
print(len(boards), "boards")
