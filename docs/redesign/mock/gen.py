import json, os
R=os.path.dirname(os.path.abspath(__file__))+"/project/"
BAD="#b3261e"; INK="#2b3440"; INK2="#5d6b7a"; LINE="#e3e8ee"; ACC="#2f6fed"; EDGE="#2356bd"; TINT="#e8f0ff"; SUNK="#f5f7f9"; OK="#147a3b"; OKBG="#e2f5ea"
F="font-family: Nunito, system-ui, sans-serif"

def page(title, body, w=390, h=844):
    return f'''<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<title>{title}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Nunito:wght@500;600;700;800&display=swap">
<style>
body{{margin:0}}
a{{color:{EDGE}}}a:hover{{color:{INK}}}
button{{font: inherit}}
@keyframes ge-ring{{0%{{transform:scale(1);opacity:.55}}100%{{transform:scale(2);opacity:0}}}}
@keyframes ge-slide{{0%{{transform:translateX(-100%)}}100%{{transform:translateX(250%)}}}}
@keyframes ge-bar{{0%,100%{{transform:scaleY(.3)}}50%{{transform:scaleY(1)}}}}
@media (prefers-reduced-motion: reduce){{.ge-anim{{animation:none !important}}}}
</style>
</helmet>
<div style="width: {w}px; height: {h}px; box-sizing: border-box; position: relative; overflow: hidden; background: #ffffff; color: {INK}; {F}; font-size: 15px; line-height: 22px">
{body}
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{{"$preview":{{"width":{w},"height":{h}}}}}'>
class Component extends DCLogic {{
renderVals() {{
return {{}};
}}
}}
</script>
</body>
</html>
'''

def icon(d, size=22, color="currentColor", sw=2):
    return f'<svg aria-hidden="true" width="{size}" height="{size}" viewBox="0 0 24 24" fill="none" stroke="{color}" stroke-width="{sw}" stroke-linecap="round" stroke-linejoin="round">{d}</svg>'
I_SEARCH='<circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.5-3.5"></path>'
I_AI='<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"></path><path d="M19 16l.7 1.8L21.5 18.5l-1.8.7L19 21l-.7-1.8-1.8-.7 1.8-.7z"></path>'
I_CHEV='<path d="m9 6 6 6-6 6"></path>'
I_DOWN='<path d="m6 9 6 6 6-6"></path>'
I_GEAR='<path d="M4 7h10"></path><path d="M18 7h2"></path><circle cx="16" cy="7" r="2"></circle><path d="M4 17h2"></path><path d="M10 17h10"></path><circle cx="8" cy="17" r="2"></circle>'
I_SPK='<path d="M11 5 6 9H3v6h3l5 4z"></path><path d="M15.5 8.5a5 5 0 0 1 0 7"></path>'
I_CHECK='<path d="m5 12 5 5 9-10"></path>'
I_PLAN='<rect x="5" y="4" width="14" height="17" rx="2"></rect><path d="M9 9h6"></path><path d="M9 13h6"></path><path d="M9 17h3"></path>'
I_REV='<path d="M4 12a8 8 0 1 0 2.6-5.9"></path><path d="M4 4v4h4"></path>'
I_BOOK='<path d="M4 5h6a2 2 0 0 1 2 2v12a2 2 0 0 0-2-2H4z"></path><path d="M20 5h-6a2 2 0 0 0-2 2v12a2 2 0 0 1 2-2h6z"></path>'
I_GRAM='<path d="M5 7h14"></path><path d="M5 12h14"></path><path d="M5 17h9"></path>'
I_MORE='<rect x="4" y="4" width="6.5" height="6.5" rx="1.5"></rect><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"></rect><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"></rect><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"></rect>'
I_READ='<path d="M12 6v14"></path><path d="M4 5h5a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H4z"></path><path d="M20 5h-5a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h6z"></path><path d="M7 9h2"></path><path d="M15 9h2"></path>'
I_FILTER='<path d="M4 6h16"></path><path d="M7 12h10"></path><path d="M10 18h4"></path>'
I_X='<path d="M6 6l12 12"></path><path d="M18 6 6 18"></path>'

def topbar(done="0/5"):
    chip = "" if done is None else f'<a href="#" aria-label="Rencana hari ini, {done} langkah selesai" style="display: flex; align-items: center; justify-content: center; height: 32px; padding: 0 10px; border-radius: 16px; background: {SUNK}; color: {INK2}; font-size: 13px; font-weight: 700; text-decoration: none">Hari ini {done}</a>'
    return f'''<div style="height: 56px; box-sizing: border-box; padding: 0 12px 0 16px; display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid {LINE}">
<button type="button" style="display: flex; align-items: center; gap: 6px; height: 44px; padding: 0; border: 0; background: none; color: {INK}; font-weight: 700; font-size: 15px">Pre-intermediate · M1 {icon(I_DOWN,16,INK2)}</button>
<div style="display: flex; align-items: center; gap: 4px">
{chip}
<button type="button" aria-label="Cari kata" style="width: 44px; height: 44px; border: 0; background: none; color: {INK2}; display: flex; align-items: center; justify-content: center">{icon(I_SEARCH)}</button>
<button type="button" aria-label="Tanya AI" style="width: 44px; height: 44px; border: 0; background: none; color: {ACC}; display: flex; align-items: center; justify-content: center">{icon(I_AI)}</button>
</div>
</div>'''

def nav(active):
    items=[("Rencana",I_PLAN),("Ulang",I_REV),("Kosakata",I_BOOK),("Bacaan",I_READ),("Lainnya",I_MORE)]
    out=f'<nav aria-label="Menu utama" style="position: absolute; left: 0; right: 0; bottom: 0; height: 68px; box-sizing: border-box; display: flex; border-top: 1px solid {LINE}; background: #ffffff">'
    for n,i in items:
        c = ACC if n==active else INK2
        w = 800 if n==active else 600
        out+=f'<a href="#" style="flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px; color: {c}; font-size: 12px; font-weight: {w}; text-decoration: none">{icon(i,22,c)}{n}</a>'
    return out+'</nav>'

PRIMARY=f"height: 52px; border: 0; border-radius: 14px; background: {ACC}; color: #ffffff; font-weight: 800; font-size: 16px; width: 100%"

# ---------- Rencana ----------
def step_row(n, name, desc, last=False):
    b = "" if last else f"border-bottom: 1px solid {LINE};"
    return f'''<a href="#" style="display: flex; align-items: center; gap: 14px; min-height: 60px; padding: 8px 0; {b} color: {INK}; text-decoration: none">
<span style="width: 28px; height: 28px; border-radius: 14px; background: {SUNK}; color: {INK2}; font-size: 13px; font-weight: 800; display: flex; align-items: center; justify-content: center; flex: none">{n}</span>
<span style="flex: 1; display: flex; flex-direction: column"><span style="font-weight: 700">{name}</span><span style="font-size: 13px; line-height: 18px; color: {INK2}">{desc}</span></span>
{icon(I_CHEV,18,INK2)}
</a>'''

def rencana_body(dim=False):
    return f'''{topbar(None)}
<div style="padding: 20px 20px 0; display: flex; flex-direction: column; gap: 20px">
<div style="display: flex; align-items: flex-start; justify-content: space-between; gap: 12px">
<div style="display: flex; flex-direction: column; gap: 2px">
<span style="font-size: 13px; color: {INK2}; font-weight: 600">Kamis · Minggu 1 · Present Simple</span>
<h1 style="margin: 0; font-size: 24px; line-height: 30px; font-weight: 800">Kenalan &amp; rutinitas harian</h1>
</div>
<button type="button" aria-label="Atur minggu dan durasi" style="width: 44px; height: 44px; border: 1px solid {LINE}; border-radius: 12px; background: #ffffff; color: {INK2}; display: flex; align-items: center; justify-content: center; flex: none">{icon(I_GEAR,20)}</button>
</div>
<div style="display: flex; flex-direction: column; gap: 8px">
<div style="display: flex; justify-content: space-between; font-size: 13px; font-weight: 700; color: {INK2}"><span>0 dari 5 langkah · 25 menit</span><span>Streak 0 hari</span></div>
<div style="height: 8px; border-radius: 4px; background: {SUNK}; overflow: hidden"><div style="width: 4%; height: 8px; background: {ACC}"></div></div>
</div>
<div style="border-radius: 18px; background: {TINT}; padding: 18px; display: flex; flex-direction: column; gap: 14px">
<div style="display: flex; flex-direction: column; gap: 4px">
<span style="font-size: 13px; font-weight: 800; color: {EDGE}">Langkah 1 · sekarang</span>
<span style="font-size: 20px; line-height: 26px; font-weight: 800">Ulang 20 kartu</span>
<span style="font-size: 14px; line-height: 20px; color: {INK2}">Kartu yang jatuh tempo hari ini.</span>
</div>
<button type="button" style="{PRIMARY}">Mulai Ulang</button>
</div>
<div style="display: flex; flex-direction: column">
<span style="font-size: 13px; font-weight: 800; color: {INK2}; padding-bottom: 4px">Setelah itu</span>
{step_row(2,"Kata","Tandai 6 kata minggu ini")}
{step_row(3,"Masuk","Satu bacaan")}
{step_row(4,"Bentuk","10 soal grammar")}
{step_row(5,"Pakai","3 kalimat buatanmu, dicek AI", True)}
</div>
</div>
{nav("Rencana")}'''

open(R+"Main.dc.html","w").write(page("Usulan · Rencana", rencana_body()))

# ---------- Sheet Atur ----------
def seg(label, on=False):
    bg = TINT if on else "#ffffff"; c = EDGE if on else INK; bd = "#b9cdf7" if on else LINE
    return f'<button type="button" aria-pressed="{"true" if on else "false"}" style="flex: 1; height: 48px; border: 1px solid {bd}; border-radius: 12px; background: {bg}; color: {c}; font-weight: 700">{label}</button>'
sheet=f'''{rencana_body()}
<div style="position: absolute; inset: 0; background: rgba(27,34,43,0.45)"></div>
<div role="dialog" aria-label="Atur hari ini" style="position: absolute; left: 0; right: 0; bottom: 0; background: #ffffff; border-radius: 22px 22px 0 0; padding: 10px 20px 28px; display: flex; flex-direction: column; gap: 22px">
<div style="width: 40px; height: 4px; border-radius: 2px; background: {LINE}; align-self: center"></div>
<div style="display: flex; align-items: center; justify-content: space-between">
<h2 style="margin: 0; font-size: 20px; line-height: 26px; font-weight: 800">Atur hari ini</h2>
<button type="button" aria-label="Tutup" style="width: 44px; height: 44px; border: 0; background: none; color: {INK2}; display: flex; align-items: center; justify-content: center">{icon(I_X,20)}</button>
</div>
<div style="display: flex; flex-direction: column; gap: 8px">
<span style="font-size: 13px; font-weight: 800; color: {INK2}">Berapa lama hari ini?</span>
<div style="display: flex; gap: 8px">{seg("15 menit")}{seg("25 menit",True)}{seg("40 menit")}</div>
</div>
<div style="display: flex; flex-direction: column; gap: 8px">
<label for="minggu" style="font-size: 13px; font-weight: 800; color: {INK2}">Pindah minggu</label>
<div style="position: relative">
<select id="minggu" style="width: 100%; height: 52px; padding: 0 44px 0 14px; border: 1px solid {LINE}; border-radius: 12px; background: #ffffff; color: {INK}; font: inherit; font-weight: 700; appearance: none"><option>Minggu 1 · Kenalan &amp; rutinitas harian</option></select>
<span style="position: absolute; right: 14px; top: 17px; color: {INK2}">{icon(I_DOWN,18,INK2)}</span>
</div>
</div>
<div style="display: flex; flex-direction: column">
<a href="#" style="display: flex; align-items: center; justify-content: space-between; min-height: 48px; border-top: 1px solid {LINE}; color: {BAD}; font-weight: 700; text-decoration: none">Mulai ulang minggu ini {icon(I_CHEV,18,INK2)}</a>
<a href="#" style="display: flex; align-items: center; justify-content: space-between; min-height: 48px; border-top: 1px solid {LINE}; color: {INK}; font-weight: 700; text-decoration: none">Lihat checkpoint minggu ini {icon(I_CHEV,18,INK2)}</a>
<a href="#" style="display: flex; align-items: center; justify-content: space-between; min-height: 48px; border-top: 1px solid {LINE}; color: {INK}; font-weight: 700; text-decoration: none">Cara kerja Rencana {icon(I_CHEV,18,INK2)}</a>
</div>
</div>'''
open(R+"Atur.dc.html","w").write(page("Usulan · Panel Atur", sheet))

# ---------- Kosakata ----------
def word(w, ipa, kind, meaning, ex, exid, known=False):
    return f'''<article style="border: 1px solid {LINE}; border-radius: 18px; padding: 16px; display: flex; flex-direction: column; gap: 12px">
<div style="display: flex; align-items: center; justify-content: space-between">
<div style="display: flex; align-items: baseline; gap: 8px"><span style="font-size: 24px; line-height: 30px; font-weight: 800">{w}</span><span style="font-size: 13px; color: {INK2}">{ipa} · {kind}</span></div>
<button type="button" aria-label="Dengarkan {w}" style="width: 44px; height: 44px; border: 0; border-radius: 22px; background: {TINT}; color: {ACC}; display: flex; align-items: center; justify-content: center">{icon(I_SPK,20,ACC)}</button>
</div>
<span style="font-size: 16px; font-weight: 700">{meaning}</span>
<div style="display: flex; flex-direction: column; gap: 2px; padding: 10px 12px; border-radius: 12px; background: {SUNK}"><span style="font-weight: 600">{ex}</span><span style="font-size: 13px; line-height: 18px; color: {INK2}">{exid}</span></div>
<div style="display: flex; align-items: center; justify-content: space-between">
<a href="#" style="font-size: 14px; font-weight: 700; min-height: 44px; display: flex; align-items: center">Bentuk &amp; catatan</a>
<button type="button" style="height: 44px; padding: 0 18px; border: 1px solid {LINE}; border-radius: 12px; background: #ffffff; color: {INK}; font-weight: 700; display: flex; align-items: center; gap: 8px">{icon(I_CHECK,18,OK)} Hafal</button>
</div>
</article>'''
vocab=f'''{topbar()}
<div style="padding: 18px 20px 0; display: flex; flex-direction: column; gap: 16px">
<div style="display: flex; flex-direction: column; gap: 10px">
<button type="button" style="display: flex; align-items: center; gap: 6px; padding: 0; min-height: 44px; border: 0; background: none; color: {INK}; text-align: left"><span style="display: flex; flex-direction: column"><span style="font-size: 13px; color: {INK2}; font-weight: 600">Minggu 1 · 262 kata</span><span style="font-size: 22px; line-height: 28px; font-weight: 800">Kenalan &amp; rutinitas harian</span></span>{icon(I_DOWN,18,INK2)}</button>
<div style="display: flex; flex-direction: column; gap: 6px">
<div style="height: 8px; border-radius: 4px; background: {SUNK}; overflow: hidden"><div style="width: 3%; height: 8px; background: {ACC}"></div></div>
<span style="font-size: 13px; font-weight: 700; color: {INK2}">0 dari 262 hafal</span>
</div>
</div>
<div style="display: flex; gap: 8px">
<button type="button" style="flex: 1; height: 48px; border: 1px solid {LINE}; border-radius: 12px; background: #ffffff; color: {INK}; font-weight: 700">Tes cepat · 20 soal</button>
<button type="button" aria-label="Filter dan mode belajar" style="width: 48px; height: 48px; border: 1px solid {LINE}; border-radius: 12px; background: #ffffff; color: {INK2}; display: flex; align-items: center; justify-content: center">{icon(I_FILTER,20)}</button>
</div>
{word("be","/bi/","kata dasar","adalah / berada","I am a software developer.","Saya seorang software developer.")}
{word("have","/hæv/","kata dasar","punya / memiliki","I have two brothers.","Saya punya dua saudara laki-laki.")}
</div>
{nav("Kosakata")}'''
open(R+"Kosakata.dc.html","w").write(page("Usulan · Kosakata", vocab))

# ---------- Grammar ----------
def tab(label, on=False):
    c = INK if on else INK2; bg = "#ffffff" if on else "transparent"; w = 800 if on else 600
    sh = "box-shadow: 0 1px 3px rgba(27,34,43,0.12);" if on else ""
    return f'<button type="button" role="tab" aria-selected="{"true" if on else "false"}" style="flex: 1; height: 44px; padding: 0 6px; border: 0; border-radius: 10px; background: {bg}; {sh} color: {c}; font-size: 14px; font-weight: {w}; white-space: nowrap">{label}</button>'
def acc(n, title, body="", open_=False):
    head=f'''<button type="button" aria-expanded="{"true" if open_ else "false"}" style="display: flex; align-items: center; gap: 12px; width: 100%; min-height: 56px; padding: 6px 0; border: 0; background: none; color: {INK}; text-align: left">
<span style="width: 28px; height: 28px; border-radius: 14px; background: {ACC if open_ else SUNK}; color: {"#ffffff" if open_ else INK2}; font-size: 13px; font-weight: 800; display: flex; align-items: center; justify-content: center; flex: none">{n}</span>
<span style="flex: 1; font-weight: 700">{title}</span>{icon(I_DOWN if not open_ else '<path d="m6 15 6-6 6 6"></path>',18,INK2)}</button>'''
    return f'<div style="border-bottom: 1px solid {LINE}">{head}{body}</div>'
ex=lambda en,idn: f'<div style="display: flex; align-items: center; justify-content: space-between; gap: 8px"><span style="display: flex; flex-direction: column"><span style="font-weight: 700">{en}</span><span style="font-size: 13px; line-height: 18px; color: {INK2}">{idn}</span></span><button type="button" aria-label="Dengarkan" style="width: 44px; height: 44px; border: 0; background: none; color: {ACC}; display: flex; align-items: center; justify-content: center; flex: none">{icon(I_SPK,20,ACC)}</button></div>'
open_body=f'''<div style="padding: 0 0 14px 40px; display: flex; flex-direction: column; gap: 8px">
<span style="font-size: 14px; line-height: 20px; color: {INK2}">Kalimat tanpa kata kerja butuh be sebagai penghubung: perasaan, sifat, pekerjaan, lokasi.</span>
{ex("I'm tired.","Aku capek")}{ex("She's a nurse.","Dia perawat")}
</div>'''
grammar=f'''{topbar()}
<div style="padding: 18px 20px 0; display: flex; flex-direction: column; gap: 16px">
<button type="button" style="display: flex; align-items: center; gap: 6px; padding: 0; min-height: 44px; border: 0; background: none; color: {INK}; text-align: left"><span style="display: flex; flex-direction: column"><span style="font-size: 13px; color: {INK2}; font-weight: 600">Grammar · Mulai dari sini</span><span style="font-size: 22px; line-height: 28px; font-weight: 800">Kata bantu: be atau do?</span></span>{icon(I_DOWN,18,INK2)}</button>
<div style="border-radius: 16px; background: {OKBG}; padding: 14px 16px; display: flex; flex-direction: column; gap: 4px">
<span style="font-size: 13px; font-weight: 800; color: {OK}">Intinya</span>
<span style="font-weight: 700">Kata sifat, benda, atau tempat → be. Kata kerja biasa → tanpa be.</span>
</div>
<div role="tablist" style="display: flex; gap: 4px; padding: 4px; border-radius: 14px; background: {SUNK}">{tab("Penjelasan",True)}{tab("Jebakan")}</div>
<div style="display: flex; flex-direction: column">
{acc(1,"Diikuti kata sifat, benda, atau tempat → BE",open_body,True)}
{acc(2,"Diikuti kata kerja biasa → tanpa BE")}
{acc(3,"Diikuti kata kerja -ing → BE")}
{acc(4,"Negatif: ikuti kata bantunya")}
</div>
</div>
<div style="position: absolute; left: 0; right: 0; bottom: 68px; padding: 12px 20px; background: #ffffff; border-top: 1px solid {LINE}">
<button type="button" style="{PRIMARY}">Latihan soal · Set 1 dari 5</button>
</div>
{nav("Lainnya")}'''
open(R+"Grammar.dc.html","w").write(page("Usulan · Grammar", grammar))

# ---------- Sekarang (screenshots) ----------
for name,blob,t in [("SekarangRencana","4b60fea8b91897d329c8e0d1f3b3cfd9","Sekarang · Rencana"),("SekarangKosakata","3f6db90f383af92d70fd54a2b2907e5a","Sekarang · Kosakata"),("SekarangGrammar","5cf9178c4da277dae19782c04d6a1b30","Sekarang · Grammar")]:
    open(R+name+".dc.html","w").write(page(t, f'<img src="/_blob/{blob}" alt="Tangkapan layar {t}" style="width: 390px; height: 844px; display: block">'))

boards={}; order=[]
def B(f,x,y,title):
    boards[f]={"x":x,"y":y,"w":390,"h":844,"title":title}; order.append(f)
B("Main.dc.html",0,1300,"Usulan · Rencana")
B("Atur.dc.html",470,1300,"Usulan · Panel Atur")
B("Kosakata.dc.html",940,1300,"Usulan · Kosakata")
B("Grammar.dc.html",1410,1300,"Usulan · Grammar")
B("SekarangRencana.dc.html",0,0,"Sekarang · Rencana")
B("SekarangKosakata.dc.html",470,0,"Sekarang · Kosakata")
B("SekarangGrammar.dc.html",940,0,"Sekarang · Grammar")
notes={
 "t1":{"x":0,"y":-300,"text":"Sekarang","kind":"title1","maxW":1330},
 "t2":{"x":0,"y":1000,"text":"Usulan: lebih ringkas","kind":"title1","maxW":1800},
 "p1":{"x":1410,"y":0,"w":420,"fill":"blue","text":"Kenapa terasa ramai\n\n1. Sebelum sampai ke isi, ada 8–10 kontrol: pilih level, cari, Tanya AI, banner Hari ini, pindah minggu, durasi, filter.\n2. Hampir semua elemen punya garis tepi dan bayangan, jadi semuanya terlihat sama penting.\n3. Tiap baris punya tombol sendiri (5 tombol Buka di Rencana).\n4. Detail lanjutan (bentuk irregular, -ing, penjelasan panjang) langsung tampil semua."},
 "p2":{"x":1410,"y":600,"w":420,"fill":"green","text":"Prinsip usulan\n\n1. Satu tombol utama per layar.\n2. Pengaturan yang jarang dipakai masuk panel Atur / Filter.\n3. Garis tepi hanya untuk kartu isi; daftar cukup garis pemisah.\n4. Detail dibuka saat diminta: Bentuk & catatan, langkah grammar dilipat.\n5. Banner Hari ini jadi chip kecil di bar atas."},
}
json.dump({"v":3,"createdOnFiles":{"v":1,"at":"2026-12-03T03:30:00Z"},"title":"GoodEnglish — Mock HP lebih ringkas","launch":{"view":"canvas"},"pages":[],"boards":boards,"order":order,"notes":notes,"designSystems":[]}, open(R+"canvas.json","w"), ensure_ascii=False, indent=1)
print(sorted(os.listdir(R)))
