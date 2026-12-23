import json,os,glob,copy,re
from base import *
OUT={}   # file -> (page, title, html)
def lk(t,k): return ("Main" if k=="Beranda" and t.d else k+t.sfx)+".dc.html"
def add(pg,key,title,t,body,bg=PAPER,h=None):
    if h and not t.d: t=copy.copy(t);t.h=h   # layar HP yang digulir digambar utuh
    OUT[lk(t,key)]=(pg,title,t,page(t,title,body,bg))

# Alamat unggahan public/brand/gegi-*.webp di kanvas
GEGI={
  "menyimak":"/_blob/1b05f0720bfea5b0ebce452787e3ec8a",
  "bicara":"/_blob/3ac3b18f771e0f3b31d6c8aecb734b43",
  "sedih":"/_blob/d8591f92465d97e76d4587c0e3168642",
  "biasa":"/_blob/ef68405155234767436c789461df3556",
  "senang":"/_blob/a75f37f0ff172d35b398396edb78aff6",
}
TES={
"Itp":dict(n="TOEFL ITP",for_="Kampus dan beasiswa dalam negeri",parts=[("Listening",35),("Structure",25),("Reading",55)],tot="115 menit",soal="140 soal",
  goals=[("Beasiswa S2 dalam negeri","500","LPDP 2026"),("Beasiswa S3 dalam negeri","530","LPDP 2026"),("Rekrutmen BUMN","500","KAI 2025, S1/D4"),("Syarat kampus","Isi sendiri","Tiap kampus berbeda"),("Latihan saja","Tanpa target","")],
  hint=("Target 500 kira-kira sama dengan","30 benar di Listening, 24 di Structure, dan 30 di Reading."),
  rows=[("Listening","Listening Comprehension","50 soal","35 menit","30 percakapan pendek, 2 percakapan panjang, 3 kuliah"),("Structure","Structure &amp; Written Expression","40 soal","25 menit","15 kalimat rumpang, 25 cari bagian yang salah"),("Reading","Reading Comprehension","50 soal","55 menit","5 bacaan akademik")],
  rules=["Audio diputar satu kali. Pertanyaannya hanya terdengar.","Bagian yang sudah lewat tidak bisa dibuka lagi.","Jawaban salah tidak mengurangi nilai."],first="ItpListening"),
"Toeic":dict(n="TOEIC",for_="Lamaran kerja dan karier",parts=[("Listening",45),("Reading",75)],tot="120 menit",soal="200 soal",
  goals=[("Rekrutmen S1/D4","500","KAI 2025"),("Rekrutmen D3","345","KAI 2025"),("Rekrutmen SMA/SMK","260","KAI 2025"),("Lamaran atau kenaikan jabatan","Isi sendiri","Tiap perusahaan berbeda"),("Latihan saja","Tanpa target","")],
  hint=("Skor TOEIC berjalan dari","10 sampai 990: Listening 495 dan Reading 495."),
  rows=[("Listening","Listening","100 soal","45 menit","Foto 6, tanya–respons 25, percakapan 39, pembicaraan 30"),("Reading","Reading","100 soal","75 menit","Kalimat rumpang 30, teks rumpang 16, bacaan 54")],
  rules=["Audio diputar satu kali, soal berganti sendiri.","Di Reading, soal bisa ditandai dan ditinjau lagi.","Jawaban salah tidak mengurangi nilai."],first="ToeicFoto"),
"Ielts":dict(n="IELTS",for_="Kuliah, kerja, pindah negara",parts=[("Listening",32),("Reading",60),("Writing",60),("Speaking",14)],tot="±2 jam 45 menit",soal="4 bagian",
  goals=[("S2 luar negeri","6,5","LPDP 2026 · versi Academic"),("S3 luar negeri","7,0","LPDP 2026 · versi Academic"),("S2 dalam negeri","6,0","LPDP 2026 · versi Academic"),("Visa kerja Australia","6 di tiap bagian","Competent English · Academic atau General"),("Pindah ke Kanada","6,0 di tiap bagian","Express Entry CLB 7 · versi General Training"),("Latihan saja","Tanpa target","")],
  hint=("Academic untuk kuliah, General Training","untuk kerja atau pindah negara. Yang berbeda hanya Reading dan Writing."),
  rows=[("Listening","Listening","40 soal","32 menit","4 rekaman, termasuk 2 menit untuk memeriksa"),("Reading","Academic Reading","40 soal","60 menit","3 teks panjang"),("Writing","Academic Writing","2 tugas","60 menit","Jelaskan grafik, lalu tulis esai"),("Speaking","Speaking","3 bagian","11–14 menit","Wawancara, bicara 2 menit, diskusi")],
  rules=["Audio diputar satu kali.","Salah eja dan kelebihan kata dihitung salah.","Writing dan Speaking dinilai AI, jadi hasilnya perkiraan."],first="IeltsListening"),
"Ibt":dict(n="TOEFL iBT",for_="Kuliah dan beasiswa luar negeri",parts=[("Reading",30),("Listening",29),("Writing",23),("Speaking",8)],tot="±90 menit",soal="120 soal",
  goals=[("S2 luar negeri","4,5","LPDP 2026 · setara 80 di skala lama"),("S3 luar negeri","5","LPDP 2026 · setara 94 di skala lama"),("S2 atau S3 dalam negeri","4","LPDP 2026 · setara 61–70 di skala lama"),("Latihan saja","Tanpa target","")],
  hint=("Format baru sejak Januari 2026","memakai skala 1 sampai 6, bukan 0 sampai 120."),
  rows=[("Reading","Reading","50 soal","30 menit","Lengkapi kata, teks sehari-hari, bacaan akademik"),("Listening","Listening","47 soal","25–29 menit","Pilih respons, percakapan, pengumuman, kuliah"),("Writing","Writing","12 soal","23 menit","Susun kalimat, email, diskusi kelas"),("Speaking","Speaking","11 soal","8 menit","Ulangi kalimat, wawancara")],
  rules=["Audio diputar satu kali. Boleh mencatat.","Reading dan Listening punya 2 modul. Modul 2 bisa lebih mudah atau lebih sulit, tergantung hasil modul 1. Modul 1 tidak bisa dibuka lagi.","Writing dan Speaking dinilai AI, jadi hasilnya perkiraan."],first="IbtWords"),
}
IKON={"Listening":"head","Structure":"gram","Reading":"book","Writing":"pen","Speaking":"mic"}
def disc(t,n): 
    o="ETS" if n!="IELTS" else "British Council, IDP, atau Cambridge"
    return tx(f"Simulasi untuk latihan. Tidak dibuat atau disetujui oleh {o}.",12,17,500,INK3)

for d in (True,False):
    t=T(d);S=t.sfx
    # ================= UMUM =================
    def tesrow(k,last,score,target):
        v=TES[k]
        sc=col(0,tx(score,15 if target else 14,20,t.x if target else 500,INK if target else INK2),tx(target,12.5 if d else 13,18,500,INK2),st="align-items: flex-end; text-align: right; flex: none")
        nm=col(0,tx(v["n"],18 if d else 17,24,t.x),tx(v["for_"],13.5 if d else 14,19,500,INK2))
        b=bar(t,v["parts"],166,30 if d else 26,mn=32)
        bd="" if last else f"border-bottom: 1px solid {LINE};"
        if d:
            return f'<a href="{lk(t,k+("Paket" if target else "Tujuan"))}" style="display: grid; grid-template-columns: 250px minmax(0, 1fr) 150px 20px; align-items: center; gap: 28px; padding: 19px 0; {bd} color: {INK}; text-decoration: none">{nm}{b}{sc}{ic("r",18,INK2)}</a>'
        return f'<a href="{lk(t,k+("Paket" if target else "Tujuan"))}" style="display: flex; flex-direction: column; gap: 10px; padding: 14px 0; {bd} color: {INK}; text-decoration: none">{row(10,f"""<div style="flex: 1; min-width: 0">{nm}</div>""",sc)}{b}</a>'
    legend="".join(f'<span style="display: flex; align-items: center; gap: 6px"><span style="width: 12px; height: 12px; border-radius: 3px; background: {SK[n][0]}; border: 1px solid {SK[n][1]}40; box-sizing: border-box"></span>{n}</span>' for n in SK)
    resume=f'<div style="display: flex; {"align-items: center" if d else "flex-direction: column"}; gap: {20 if d else 12}px; padding: {"16px 20px" if d else "14px 16px"}; border: 1px solid {ALINE}; border-radius: {t.R}px; background: #fbf4ef"><div style="flex: 1; min-width: 0">'+col(2,tx("TOEFL ITP Set 2, tinggal Reading",17,23,t.x),tx("Listening dan Structure sudah selesai kemarin. Sisa 50 soal, 55 menit." if d else "Sisa 50 soal, 55 menit.",14,20,500,INK2))+f'</div>{btn(t,"Lanjutkan",lk(t,"ItpReading"),"cta",full=not d)}</div>'
    rows=tesrow("Itp",0,"Skor 490–500","1 dari 3 set selesai")+tesrow("Toeic",0,"Belum dicoba","")+tesrow("Ielts",0,"Belum dicoba","")+tesrow("Ibt",1,"Belum dicoba","")
    kepala_=col(4,tx("Simulasi tes",26 if d else 24,32,t.x,tag="h1"),tx("Jumlah soal, urutan, dan waktunya mengikuti tes asli.",15,22,500,INK2))
    body=col(22 if d else 16,
        kepala_,
        resume,
        f'<div style="display: flex; flex-direction: column">{row(16,tx("Panjang bilah = lama tes, angkanya menit",13,18,600,INK2),f"""<div style="display: flex; gap: 14px; font-size: 13px; color: {INK2}; font-weight: 600">{legend}</div>""",st=f"justify-content: space-between; padding-bottom: 6px; border-bottom: 1px solid {LINE}") if d else ""}{rows}</div>')
    add("umum","Beranda",f"Halaman depan",t,app(t,body))
    v=TES["Itp"];mulai=btn(t,"Mulai",lk(t,"ItpTujuan"),"cta",full=not d)
    satu=f'<div style="display: flex; flex-direction: column; gap: {18 if d else 14}px; padding: {"20px 24px" if d else "16px"}; border: 1px solid {LINE}; border-radius: {t.R}px; background: {SURF}">{row(20,f"""<div style="flex: 1; min-width: 0">{col(1,tx(v["n"],18,25,t.x,tag="h2"),tx(v["for_"],14,20,500,INK2))}</div>""",mulai if d else "")}{bar(t,v["parts"],None,34)}{tx(f"""3 set · {v["soal"]} · {v["tot"]} tiap set""",14,20,500,INK2)}{"" if d else mulai}</div>'
    add("umum","BerandaItp","Halaman depan saat rilis pertama, baru TOEFL ITP",t,app(t,col(22 if d else 16,kepala_,satu,st="max-width: 720px" if d else "")))

    # cek suara
    gambar=lambda mood,z=96: f'<img src="{GEGI[mood]}" data-gegi="{mood}" alt="" width="{z}" height="{z}" style="width: {z}px; height: {z}px; flex: none; display: block">'
    step=lambda n,a,b,x,c=ACC: f'<div style="display: flex; align-items: center; gap: 14px; padding: 14px 0; border-top: 1px solid {LINE}"><span style="color: {c}">{ic(n,22)}</span><div style="flex: 1; min-width: 0">{col(0,tx(a,15,21,t.x),tx(b,13.5,19,500,INK2))}</div>{x}</div>'
    def suara(pg,key,title,nama,sect,sub,cta,nx,simpan=None,judul="Cek suara dulu",ket="Waktu belum berjalan. Setelah mulai, audio tidak bisa diulang.",gegi="menyimak",langkah=None,mati=False):
        simpan=simpan or step("check","Audio sudah tersimpan","Koneksi putus tidak menghentikan ujian.","")
        lg=langkah or step("vol","Putar contoh suara","Atur volume sampai jelas.",btn(t,"Putar",kind="line",sm=True,icon=ic("play",15)))+step("head","Pakai earphone kalau ada","Supaya suaranya lebih jelas.","")+simpan
        cs=col(20,gambar(gegi),col(6,tx(judul,24,30,t.x,tag="h1"),tx(ket,15,22,500,INK2),st="align-items: center; text-align: center"),f'<div style="width: 100%">{lg}</div>',st="align-items: center; width: 100%")
        f=f'<span aria-disabled="true" style="flex: 1; width: 100%; height: {44 if d else 52}px; box-sizing: border-box; border: 1px solid {LINE}; border-radius: {t.r}px; background: {SUNK}; color: {INK3}; font-size: {15 if d else 16}px; font-weight: 700; display: flex; align-items: center; justify-content: center">{cta}</span>' if mati else btn(t,cta,nx,"main",full=True)
        if d: b=f'<div style="flex: 1; display: flex; align-items: center; justify-content: center"><div style="width: 480px; display: flex; flex-direction: column; gap: 20px">{cs}{f if not mati else row(0,f)}</div></div>'
        else: b=f'<div style="padding: 36px 20px 0">{cs}</div>'
        add(pg,key,title,t,exam(t,nama,sect,"",b,"" if d else f,sub=sub))
    suara("umum","CekSuara","Cek suara sebelum Listening","TOEFL ITP","Section 1 · Listening","50 soal, 35 menit","Mulai Listening",lk(t,"ItpPutar"))

    # selesai satu bagian
    def done(n,m,s,st): 
        return f'<div style="display: flex; align-items: center; gap: 14px; padding: 13px 0; border-top: 1px solid {LINE}"><span style="width: 28px; height: 28px; border-radius: 14px; flex: none; box-sizing: border-box; border: 1px solid {INK2 if st=="done" else ACC if st=="now" else LINE}; background: {INK2 if st=="done" else SURF}; color: #ffffff; display: flex; align-items: center; justify-content: center">{ic("check",15) if st=="done" else ""}</span><div style="flex: 1">{col(0,tx(n,15,21,t.x),tx(s,13.5,19,500,INK2))}</div>{tx(m,14,20,600,INK2)}</div>'
    pc=col(18,col(6,tx("Listening selesai",24,30,t.x,tag="h1"),tx("Boleh istirahat. Waktu Structure baru berjalan setelah ditekan Mulai.",15,22,500,INK2)),bar(t,TES["Itp"]["parts"],None,34,1),
        f'<div>{done("Listening","35 menit","48 dari 50 terjawab","done")}{done("Structure &amp; Written Expression","25 menit","40 soal, berikutnya","now")}{done("Reading","55 menit","50 soal","")}</div>')
    bt=btn(t,"Mulai Structure",lk(t,"ItpWritten"),"main",full="flex"); bl=btn(t,"Lanjut nanti",lk(t,"Beranda"),"line",full="flex")
    if d: b=f'<div style="flex: 1; display: flex; align-items: center; justify-content: center"><div style="width: 520px; display: flex; flex-direction: column; gap: 22px">{pc}{row(10,bl,bt)}</div></div>'
    else: b=f'<div style="padding: 32px 20px 0">{pc}</div>'
    add("umum","AntarBagian","Jeda antar bagian",t,exam(t,"TOEFL ITP","Antar bagian","",b,"" if d else bl+bt,sub="1 dari 3 bagian selesai"))

    # keluar: di atas layar structure
    def dialog(under,judul="Keluar dari simulasi?",ket="Waktu tetap berjalan seperti di tes asli. Jawabanmu tersimpan. Structure masih bisa dilanjutkan dalam 14 menit 32 detik.",ya="Keluar",nx="Beranda",batal="Lanjut mengerjakan",mood="sedih",jenis="danger",balik="ItpWritten"):
        bt=(btn(t,batal,lk(t,balik),"line")+btn(t,ya,lk(t,nx),jenis)) if d else col(10,btn(t,ya,lk(t,nx),jenis,full=True),btn(t,batal,lk(t,balik),"line",full=True))
        box=f'<div role="alertdialog" aria-label="{judul}" style="width: 100%; max-width: 420px; box-sizing: border-box; padding: 20px {24 if d else 18}px; border: 1px solid {LINE}; border-radius: {10}px; background: {SURF}; display: flex; flex-direction: column; gap: 16px"><div style="display: flex; align-items: flex-start; gap: 14px">{gambar(mood,64)}{col(6,tx(judul,18,24,700,tag="h2"),tx(ket,15,21,500,INK2),st="padding-top: 4px")}</div>{f"""<div style="display: flex; justify-content: flex-end; gap: 10px">{bt}</div>""" if d else bt}</div>'
        return under+f'<div style="position: absolute; inset: 0; background: rgba(31,30,29,0.4); display: flex; align-items: center; justify-content: center; padding: 0 16px">{box}</div>'

    # ================= TUJUAN + PAKET tiap tes =================
    for k,v in TES.items():
        pg=k.lower()
        def goal(i,g):
            on=i==0;n,tg,src=g
            return f'<button type="button" aria-pressed="{"true" if on else "false"}" style="width: 100%; box-sizing: border-box; min-height: {62 if d else 66}px; padding: 10px 16px; display: flex; align-items: center; gap: 14px; text-align: left; border: 1px solid {ALINE if on else LINE}; border-radius: {t.r}px; background: {TINT if on else SURF}; cursor: pointer"><span style="width: 20px; height: 20px; flex: none; box-sizing: border-box; border-radius: 10px; border: {6 if on else 1}px solid {ACC if on else CTL}; background: {SURF}"></span><span style="flex: 1; min-width: 0; display: flex; flex-direction: column">{tx(n,15,21,t.x)}{tx(src,13,18,500,INK2) if src else ""}</span>{tx(tg,15 if len(tg)>5 else 20,24 if len(tg)>5 else 26,t.x,EDGE if on else INK if tg[0].isdigit() else INK2,st="text-align: right; max-width: 130px")}</button>'
        gl=col(8,*[goal(i,g) for i,g in enumerate(v["goals"])])
        hb=f'<div style="padding: 14px 16px; border-radius: {t.r}px; background: {SUNK}">{tx(v["hint"][0]+" "+v["hint"][1],14,21,500,INK)}</div>'
        vr=col(8,tx("Versi tes",14,20,700),row(8,*[f'<button type="button" aria-pressed="{"true" if i==0 else "false"}" style="flex: 1; min-height: 48px; border: 1px solid {ALINE if i==0 else LINE}; border-radius: {t.r}px; background: {TINT if i==0 else SURF}; color: {EDGE if i==0 else INK}; font-size: 15px; font-weight: 700; cursor: pointer">{x}</button>' for i,x in enumerate(["Academic","General Training"])]),tx("Sudah dipilihkan dari tujuanmu.",13,18,500,INK2)) if k=="Ielts" else ""
        cek=tx("Syarat bisa berubah. Cek lagi di situs resminya sebelum mendaftar.",13,18,500,INK2)
        if k=="Ibt": cek=col(8,cek,tx("Untuk visa Australia, tesnya TOEFL iBT Australia, bukan yang ini. Kamu bisa berlatih lewat IELTS.",13,18,500,INK2))
        hd=col(4,tx(f'{v["n"]} untuk apa?',26 if d else 24,32,t.x,tag="h1"),tx("Tujuan menentukan target skor dan versi tesmu. Bisa diganti kapan saja." if k=="Ielts" else "Tujuan menentukan target skormu, soalnya tetap sama. Bisa diganti kapan saja.",15,22,500,INK2))
        nx=lk(t,k+"Paket")
        if d: b=col(22,hd,f'<div style="display: grid; grid-template-columns: minmax(0, 1fr) 320px; gap: 40px; align-items: start">{gl}{col(14,vr,hb,cek,btn(t,"Pakai tujuan ini",nx,"cta",full=True))}</div>',st="max-width: 940px")
        else: b=col(14,hd,gl,vr,hb,cek)
        add(pg,k+"Tujuan","1 · Tujuan",t,app(t,b,v["n"],lk(t,"Beranda"),btn(t,"Pakai tujuan ini",nx,"cta",full=True),f' &nbsp;/&nbsp; {v["n"]}'),h=1060 if k=="Ielts" else 850)
        # paket
        def prow(i,r):
            sk,n,s,m,x=r
            return f'<div style="display: flex; gap: 14px; padding: {13 if d else 11}px 0; border-top: 1px solid {LINE}"><span style="width: {42 if d else 40}px; height: {42 if d else 40}px; flex: none; border-radius: {t.r}px; background: {SK[sk][0]}; color: {SK[sk][1]}; display: flex; align-items: center; justify-content: center">{ic(IKON[sk],20)}</span><div style="flex: 1; min-width: 0">{col(1,tx(n,15.5 if d else 15,21,t.x),tx(x,13.5,19,500,INK2))}</div>{col(1,tx(m,15 if d else 14,21,700,st="white-space: nowrap"),tx(s,13.5,19,500,INK2),st="align-items: flex-end; text-align: right; flex: none")}</div>'
        isi=f'<div>{"".join(prow(i,r) for i,r in enumerate(v["rows"]))}</div>'
        def mode(on,a,s): return f'<button type="button" aria-pressed="{"true" if on else "false"}" style="flex: 1; min-width: 0; box-sizing: border-box; min-height: 60px; padding: 9px 14px; text-align: left; border: 1px solid {ALINE if on else LINE}; border-radius: {t.r}px; background: {TINT if on else SURF}; cursor: pointer; display: flex; flex-direction: column">{tx(a,15,21,t.x,EDGE if on else INK)}{tx(s,13,18,500,INK2)}</button>'
        md=(col if d else row)(8,mode(1,"Ujian penuh",v["tot"]),mode(0,"Per bagian","Pilih satu bagian"),st="" if d else "align-items: stretch")
        ru=col(8,*[f'<div style="display: flex; gap: 10px; font-size: 14px; line-height: 20px; color: {INK2}"><span style="padding-top: 2px; color: {INK}">{ic("check",16)}</span><span>{r}</span></div>' for r in v["rules"]])
        go=lk(t,"CekSuara") if k=="Itp" else lk(t,"IbtWords") if k=="Ibt" else lk(t,k+"Suara")
        g0=v["goals"][0]
        ps=pilihset(t,1,["490–500","Belum","Belum"]) if k=="Itp" else pilihset(t,0,["Belum"]*3)
        ns=2 if k=="Itp" else 1
        ttl=col(4,tx("Pilih set",26 if d else 24,32,t.x,tag="h1"),row(8,tx(f'Target {g0[1]} · {g0[0]}',15,22,500,INK2),f'<a href="{lk(t,k+"Tujuan")}" style="min-height: 44px; min-width: 44px; margin: -11px 0; display: inline-flex; align-items: center; font-size: 14px; font-weight: 600; color: {EDGE}">Ganti</a>'))
        def isiset(ps,cta,extra="",lihat=""):
            if d: return col(24,ttl,f'<div style="display: grid; grid-template-columns: minmax(0, 1fr) 300px; gap: 48px; align-items: start">{col(16,ps,isi,disc(t,v["n"]))}{col(18,extra,md,col(10,btn(t,cta,go,"cta",full=True),lihat),"" if extra else ru)}</div>',st="max-width: 960px")
            return col(14,ttl,ps,extra,isi,"" if extra else ru,disc(t,v["n"]))
        b=isiset(ps,f"Mulai Set {ns}")
        add(pg,k+"Paket","2 · Pilih set",t,app(t,b,v["n"],lk(t,k+"Tujuan"),col(10,md,btn(t,f"Mulai Set {ns}",go,"cta",full=True)),f' &nbsp;/&nbsp; {v["n"]}'),h=1000 if len(v["rows"])>3 else 860)
        if k=="Itp":
            hb=f'<div style="padding: 14px 16px; border-radius: {t.r}px; background: {SUNK}">'+col(4,tx("Ketiga set sudah selesai",15,21,t.x),tx("Mau set baru? Hubungi admin. Set lama boleh diulang, dan skornya ditandai “ulangan” karena soalnya sudah pernah kamu lihat.",14,21,500,INK2))+'</div>'
            b=isiset(pilihset(t,0,["490–500","507–520","517–530"]),"Ulangi Set 1",hb,btn(t,"Lihat hasil Set 1",lk(t,"ItpHasil"),"line",full=True if d else "flex"))
            add(pg,"ItpSetHabis","2b · Semua set selesai",t,app(t,b,v["n"],lk(t,k+"Tujuan"),col(10,md,row(10,btn(t,"Lihat hasil",lk(t,"ItpHasil"),"line",full="flex"),btn(t,"Ulangi Set 1",go,"cta",full="flex"))),f' &nbsp;/&nbsp; {v["n"]}'),h=860)

    # ================= ITP =================
    q=["He has already finished the report.","He plans to work on the report tonight.","He needs more time to read the report.","He would rather write the report with someone."]
    for key,ttl_,play in (("ItpPutar","3a · Listening, audio diputar",True),("ItpListening","3b · Listening, waktu menjawab",False)):
        if play: info=[tx("Playing",19,26,t.x,st="text-align: center"),tx("Plays once. The question is spoken, not written.",14.5,21,500,INK2,st="text-align: center")]
        else: info=[tx("Choose your answer",19,26,t.x,st="text-align: center"),f'<div style="width: 220px; align-self: center"><div style="height: 6px; border-radius: 3px; background: {LINE}"><div style="width: 58%; height: 6px; border-radius: 3px; background: {ACC}"></div></div></div>',tx("Next question in 7 seconds",13.5,19,600,INK2,st="text-align: center; font-variant-numeric: tabular-nums")]
        ph=col(20,f'<div style="align-self: center">{orb(96,play)}</div>',col(10,*info,st="min-height: 88px"))
        ops=col(10,*[opt(t,"ABCD"[i],x,i==1 and not play) for i,x in enumerate(q)])
        if d: b=f'<div style="flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 28px"><div style="width: 560px">{ph}</div><div style="width: 560px">{ops}</div></div>'
        else: b=f'<div style="flex: 1; padding: 40px 20px 0; display: flex; flex-direction: column; gap: 28px; box-sizing: border-box">{ph}{ops}</div>'
        add("itp",key,ttl_,t,exam(t,"TOEFL ITP","Section 1 · Listening, Part A" if d else "Part A · 12 of 50",(tx("Question 12 of 50",14,20,600,INK2,st="padding-right: 14px") if d else "")+timer(t,"27:31" if play else "27:10"),b,prog=24,sub="Listening"))

    # written expression
    def u(l,s,on=False): return f'<button type="button" aria-pressed="{"true" if on else "false"}" aria-label="{l}: {s}" style="display: inline-flex; flex-direction: column; align-items: center; vertical-align: top; min-height: {58 if d else 54}px; padding: 2px 6px; border: 0; border-radius: 6px; background: {TINT if on else "transparent"}; cursor: pointer; font-size: inherit; line-height: inherit; font-weight: inherit"><span style="border-bottom: 2px solid {ACC if on else INK}; line-height: 1.35">{s}</span><span style="font-size: 14px; line-height: 20px; font-weight: 700; color: {EDGE if on else INK2}">{l}</span></button>'
    sen=f'Honeybees communicate {u("A","the location")} of food {u("B","to one another")} by {u("C","perform",1)} a series of {u("D","movements")}<span style="margin-left: -6px">.</span>'
    we_=lambda sen: col(26 if d else 20,tx("Choose the underlined part that is incorrect.",15,22,600,INK2),f'<p style="margin: 0; font-size: {25 if d else 21}px; line-height: {1.75 if d else 1.7}; font-weight: 600">{sen}</p>')
    sen40=f'Ancient builders {u("A","were able")} to move {u("B","heavily",1)} stones {u("C","without")} the use of {u("D","modern machines")}<span style="margin-left: -6px">.</span>'
    nav=lambda: btn(t,"Back" if d else "",kind="line",icon=ic("l",17),sm=False)
    f_itp=lambda nxt,a,z,dn,cur: (f'<div style="flex: 1; min-width: 0">{nums(t,a,z,dn,cur,size=30)}</div>{btn(t,"Back",kind="line")}{btn(t,"Next",nxt)}' if d else f'{btn(t,"",kind="line",icon=ic("grid",18)+f"{cur} / {z}")}<span style="flex: 1"></span><a href="#" aria-label="Back" style="width: 52px; height: 52px; box-sizing: border-box; border: 1px solid {LINE}; border-radius: 6px; display: flex; align-items: center; justify-content: center; color: {INK}">{ic("l",20)}</a>{btn(t,"Next",nxt)}')
    def tulis(sen,sisa,f):
        b=f'<div style="flex: 1; display: flex; align-items: center; justify-content: center"><div style="width: 800px">{we_(sen)}</div></div>' if d else f'<div style="padding: 36px 20px 0">{we_(sen)}</div>'
        return exam(t,"TOEFL ITP","Section 2 · Written Expression" if d else "Written Expression",timer(t,sisa),b,f,prog=60,sub="Structure")
    slb=lk(t,"SelesaiBagian")
    ex=tulis(sen,"14:32",f_itp(slb,16,33,range(16,24),24) if d else f_itp(slb,16,40,[],24))
    ex40=tulis(sen40,"6:04",f_itp(slb,23,40,[n for n in range(23,41) if n not in (31,34,37)],40))
    add("itp","ItpWritten","4 · Written Expression",t,ex)
    add("umum","Keluar","Keluar di tengah ujian",t,dialog(ex))
    add("umum","SelesaiBagian","Selesai sebelum waktunya habis",t,dialog(ex40,"Selesaikan Structure?","4 soal belum dijawab dan waktumu masih 6 menit. Setelah selesai, bagian ini tidak bisa dibuka lagi.","Selesaikan","ItpReading","Periksa lagi","biasa","cta"))

    # reading
    P=["Along many tropical coasts, the boundary between land and sea is not a beach but a forest. Mangrove trees grow in mud that is flooded twice a day by salt water, a setting in which most plants would quickly die. Their survival depends on roots that do far more than hold the tree in place.",
       "In waterlogged mud there is almost no oxygen, so the roots of several mangrove species rise above the surface like a crowd of pencils. Small pores on these upright roots take in air at low tide and pass it down to the parts that remain buried. Other species send arching roots out from the trunk, which <b style='font-weight: 700; background: #f6e6c0'>brace</b> the tree against waves and shifting ground.",
       "The same tangle of roots slows the water that moves through it. As the current weakens, fine particles sink and collect, and over many years the shoreline may advance toward the sea. Young fish shelter among the roots, where larger hunters cannot follow, and many of the species caught far offshore spend their first months there."]
    def pas(sz,lh): return "".join(f'<p style="margin: 0 0 14px; font-size: {sz}px; line-height: {lh}px; font-weight: 500">{x}</p>' for x in P)
    gut="".join(f'<span style="position: absolute; left: 0; top: {top}px; font-size: 12px; line-height: 28px; color: {INK2}; font-weight: 600">{n}</span>' for n,top in [("Line",0),(5,28*4),(10,28*9+14),(15,28*14+28)])
    rq=["support","decorate","replace","surround"]
    qh=lambda: col(12,tx("The word “brace” in line 10 is closest in meaning to" if d else "The word “brace” in paragraph 2 is closest in meaning to",17 if d else 16,25 if d else 23,t.x if not d else 600),*[opt(t,"ABCD"[i],x,i==0,None if d else 46) for i,x in enumerate(rq)])
    if d: b=f'<article style="width: 640px; flex: none; box-sizing: border-box; padding: 26px 36px 0 32px; overflow: auto; border-right: 1px solid {LINE}; background: {SURF}">{tx("Questions 12–21",14,20,600,INK2,st="display: block; padding-bottom: 14px")}<div style="position: relative; padding-left: 44px">{gut}{pas(16,28)}</div></article><section style="flex: 1; padding: 26px 32px">{qh()}</section>'
    else: b=f'<article style="flex: 1; min-height: 0; overflow: auto; padding: 16px 20px 0; background: {SURF}">{tx("Questions 12–21",13,18,600,INK2,st="display: block; padding-bottom: 8px")}{pas(16,25)[pas(16,25).index("<p",5):]}</article>{panel(t,"Question 16",qh())}'
    add("itp","ItpReading","5 · Reading",t,exam(t,"TOEFL ITP","Section 3 · Reading",timer(t,"41:08"),b,f_itp(lk(t,"ItpHasil"),1,18,range(1,16),16) if d else f_itp(lk(t,"ItpHasil"),1,50,[],16),prog=32,sub="Passage 2 of 5"))

    # ================= HASIL =================
    def hasil(k,lo,hi,mn,mx,tg,ll,ht,head,note,secs,next_,key=None,judul="Hasil",tujuan="",atas="Perkiraan skor Set 1",patok="Target",rinci="Per bagian",lagi=None):
        v=TES[k];pc=lambda x:(x-mn)/(mx-mn)*100;fmt=lambda x:str(x).replace(".",",")
        scale="" if tg is None else f'<div style="position: relative; height: 58px"><div style="position: absolute; left: 0; right: 0; top: 24px; height: 10px; border-radius: 5px; background: {LINE}"></div><div style="position: absolute; left: {pc(lo):.1f}%; width: {max(pc(hi)-pc(lo),2.5):.1f}%; top: 24px; height: 10px; border-radius: 5px; background: {ACC}"></div><div style="position: absolute; left: {pc(tg):.1f}%; top: 17px; width: 2px; height: 24px; background: {INK}"></div><span style="position: absolute; left: {pc(tg):.1f}%; top: -4px; transform: translateX(-50%); font-size: 13px; line-height: 18px; font-weight: 700; white-space: nowrap">{patok} {fmt(tg)}</span><span style="position: absolute; left: 0; top: 40px; font-size: 12px; line-height: 16px; color: {INK2}">{mn}</span><span style="position: absolute; right: 0; top: 40px; font-size: 12px; line-height: 16px; color: {INK2}">{mx}</span></div>'
        def sec(s):
            n,sk,raw,val,frac,low=s[:6];jen=s[6];tgb=s[7] if len(s)>7 else None
            return f'<div style="padding: {12 if d else 10}px 0; border-top: 1px solid {LINE}; display: flex; flex-direction: column; gap: 7px"><div style="display: flex; align-items: baseline; gap: 10px">{tx(n,15,21,t.x,st="flex: 1")}{tx(raw,13.5,19,500,INK2)}{tx(val,16,22,t.x,st="min-width: 72px; text-align: right")}</div><div style="height: 8px; border-radius: 4px; background: {LINE}"><div style="width: {frac}%; height: 8px; border-radius: 4px; background: {ACC if low else "#a9a498"}"></div></div>{tx(jen,13,18,500,INK2)}{f"""<span style="font-size: 13px; line-height: 18px; font-weight: 700; color: {OKC if tgb[1] else BAD}">{"✓" if tgb[1] else "✕"} {tgb[0]}</span>""" if tgb else ""}{f"""<a href="{lk(t,k+'Nilai')}" style="align-self: flex-start; font-size: 14px; line-height: 20px; font-weight: 700; color: {INK}; text-decoration: underline; text-underline-offset: 3px">Lihat catatan AI</a>""" if k in ("Ielts","Ibt") and n in ("Writing","Speaking") else ""}</div>'
        big=col(2,tx(atas,14.5,20,600,INK2),tx(f"{fmt(lo)}–{fmt(hi)}",60 if d else 50,66 if d else 56,800,tag="h1",st="letter-spacing: -0.02em; font-variant-numeric: tabular-nums"),tx(head,17 if d else 16,24,t.x))
        up=f'<div style="padding: 14px 16px; border-radius: {t.r}px; background: {TINT}">{tx(ht,14.5,21,500,INK)}</div>'
        se=f'<div>{"".join(sec(s) for s in secs)}</div>'
        lg_=lagi or ("Kerjakan Set 2",k+"Paket");act=[btn(t,lg_[0],lk(t,lg_[1]),"line",full="flex"),btn(t,"Lihat pembahasan",lk(t,"Pembahasan"),"main",full="flex")]
        if d: b=f'<div style="display: grid; grid-template-columns: 400px minmax(0, 1fr); gap: 56px; align-items: start; max-width: 960px">{col(22,big,scale,row(10,*act),tx(note,13,19,500,INK2))}{col(16,tx(rinci,17,23,700,tag="h2"),se,up)}</div>'
        else: b=col(13,big,scale,up,se,tx(note,12.5,17,500,INK2))
        add(k.lower(),key or k+"Hasil",f"{next_} · {judul}",t,app(t,b,"Hasil "+v["n"],lk(t,"Beranda"),row(10,*act),f' &nbsp;/&nbsp; {v["n"]} &nbsp;/&nbsp; Hasil'),h=1000 if len(secs)>3 else None)
    hasil("Itp",490,500,310,677,500,"","Paling cepat naik lewat <b>Structure</b>. Kalau dari 22 jadi 27 benar, perkiraannya jadi 507–520.","Tinggal sedikit lagi ke target","Dihitung dengan tabel resmi buku latihan ETS. Skor tes asli bisa lebih tinggi atau lebih rendah.",
        [("Listening","Listening","27 dari 50 benar","48–49",54,0,"Part A 17/30 · Part B 4/7 · Part C 6/13"),("Structure","Structure","22 dari 40 benar","48–49",55,1,"Structure 10/15 · Written Expression 12/25"),("Reading","Reading","31 dari 50 benar","51–52",62,0,"Kosakata 10/14 · Rincian 12/20 · Kesimpulan 9/16")],6)
    hasil("Itp",50,52,31,68,50,"","Paling banyak salah di <b>Written Expression</b>, terutama soal bentuk kata.","Patokan untuk target 500 tercapai","Target 500 berarti rata-rata 50 di tiap bagian. Skor total hanya keluar di ujian penuh. Dihitung dengan tabel resmi buku latihan ETS; skor tes asli bisa berbeda.",
        [("Structure","Structure","11 dari 15 benar","73%",73,0,"Kata hubung 4/5 · Klausa 3/5 · Susunan kata 4/5"),("Written Expression","Structure","14 dari 25 benar","56%",56,1,"Bentuk kata 4/9 · Kata kerja 6/8 · Kata depan 4/8")],7,"ItpHasilBagian","Hasil, mode per bagian",atas="Perkiraan skor Structure, Set 2",patok="Patokan",rinci="Per jenis soal",lagi=("Bagian lain","PilihBagian"))
    hasil("Toeic",205,275,5,495,250,"","Paling banyak salah di <b>Part 7</b>, terutama teks ganda dan tiga.","Patokan ada di dalam rentang ini","Target 500 berarti rata-rata 250 di tiap bagian. Skor total hanya keluar di ujian penuh. ETS tidak menerbitkan tabel skor TOEIC, jadi pegang jumlah benarnya.",
        [("Part 5","Reading","20 dari 30 benar","67%",67,0,"Bentuk kata 7/10 · Kata kerja 6/9 · Kosakata 7/11"),("Part 6","Reading","11 dari 16 benar","69%",69,0,"Isi rumpang 9/12 · Pilih kalimat 2/4"),("Part 7","Reading","23 dari 54 benar","43%",43,1,"Teks tunggal 15/29 · Teks ganda dan tiga 8/25")],7,"ToeicSatuBagian","Hasil, mode per bagian",atas="Perkiraan skor Reading, Set 2",patok="Patokan",rinci="Per part",lagi=("Bagian lain","ToeicPaket"))
    hasil("Toeic",465,610,10,990,500,"","Paling cepat naik lewat <b>Reading</b>, terutama Part 7: 23 dari 54 benar.","Target ada di dalam rentang ini","ETS tidak menerbitkan tabel skor TOEIC, jadi rentangnya sengaja lebar. Pegang jumlah benarnya.",
        [("Listening","Listening","62 dari 100 benar","260–335",62,0,"Part 1 5/6 · Part 2 18/25 · Part 3 23/39 · Part 4 16/30"),("Reading","Reading","54 dari 100 benar","205–275",54,1,"Part 5 20/30 · Part 6 11/16 · Part 7 23/54")],6)
    hasil("Ielts",6,6.5,1,9,6.5,"","Paling rendah di <b>Writing</b>. Mulai dari catatan AI: gagasan sudah jelas, tetapi kalimat antar paragraf belum tersambung.","Batas atasnya menyentuh target","Writing dan Speaking dinilai AI memakai kriteria resmi IELTS. Hasilnya perkiraan, bukan band resmi.",
        [("Listening","Listening","29 dari 40 benar","6,5–7",73,0,"Isian 17/22 · Pilihan ganda 7/10 · Mencocokkan 5/8"),("Reading","Reading","26 dari 40 benar","6–6,5",65,0,"True/False 8/10 · Mencocokkan 9/16 · Isian 9/14"),("Writing","Writing","2 tugas","5,5–6",58,1,"Part 1 5,5 · Part 2 6"),("Speaking","Speaking","3 bagian","6–6,5",63,0,"Kelancaran 6 · Kosakata 6 · Grammar 6 · Pelafalan 6,5")],7)
    hasil("Ibt",4,4.5,1,6,4.5,"","Paling cepat naik lewat <b>Listening</b>: 21 dari 35 benar, paling banyak salah di Academic Talk.","Setara 72–94 di skala lama 0–120","Tabel skor iBT tidak diterbitkan, jadi Reading dan Listening memakai rentang kasar. Writing dan Speaking dinilai AI.",
        [("Reading","Reading","26 dari 35, jalur sulit","4,5–5",74,0,"Complete the Words 16/20 · Daily Life 3/5 · Academic 7/10"),("Listening","Listening","21 dari 35, jalur sulit","4–4,5",60,1,"Response 8/11 · Conversation 6/8 · Announcement 3/4 · Talk 4/12"),("Writing","Writing","12 soal","4–4,5",65,0,"Build a Sentence 8/10 · Email 4/5 · Discussion 3/5"),("Speaking","Speaking","11 soal","4–4,5",65,0,"Listen and Repeat 4/5 · Interview 3/5, rata-rata")],7)
    hasil("Ielts",6,6.5,1,9,6.5,"","Paling banyak salah di <b>mencocokkan judul</b>. Baca kalimat pertama dan terakhir tiap paragraf dulu.","Batas atasnya menyentuh target","Band total hanya keluar di ujian penuh. Rentangnya dihitung dari patokan resmi IELTS; band tes asli bisa berbeda.",
        [("Mencocokkan","Reading","9 dari 16 benar","56%",56,1,"Judul 3/7 · Informasi 6/9"),("Isian","Reading","9 dari 14 benar","64%",64,0,"Kalimat 5/8 · Ringkasan 4/6"),("True/False/Not Given","Reading","8 dari 10 benar","80%",80,0,"True 3/3 · False 3/4 · Not given 2/3")],7,"IeltsSatuBagian","Hasil, mode per bagian",atas="Perkiraan band Reading, Set 2",rinci="Per jenis soal",lagi=("Bagian lain","IeltsPaket"))
    hasil("Ibt",4,4.5,1,6,4.5,"","Paling banyak salah di <b>Academic Talk</b>. Catat dulu garis besarnya sambil mendengarkan.","Batas atasnya menyentuh target","Band total hanya keluar di ujian penuh. Tabel skor iBT tidak diterbitkan, jadi rentangnya kasar.",
        [("Choose a Response","Listening","8 dari 11 benar","73%",73,0,"Modul 1 6/8 · Modul 2 2/3"),("Conversation","Listening","6 dari 8 benar","75%",75,0,"Modul 1 3/4 · Modul 2 3/4"),("Announcement","Listening","3 dari 4 benar","75%",75,0,"Modul 1 3/4"),("Academic Talk","Listening","4 dari 12 benar","33%",33,1,"Modul 1 2/4 · Modul 2 2/8")],7,"IbtSatuBagian","Hasil, mode per bagian",atas="Perkiraan band Listening, Set 2",rinci="Per jenis soal",lagi=("Bagian lain","IbtPaket"))

    # ================= TOEIC =================
    W,H=(620,414) if d else (350,234)
    foto=f'''<svg role="img" aria-label="Ruang rapat kosong: kursi tersusun mengelilingi meja panjang" width="{W}" height="{H}" viewBox="0 0 620 414" style="display: block; border-radius: {t.r}px">
<rect width="620" height="414" fill="#dcd6c8"/><rect y="286" width="620" height="128" fill="#b7a688"/>
<rect x="44" y="44" width="236" height="150" fill="#f7f5ee"/><rect x="54" y="54" width="104" height="130" fill="#b9d0df"/><rect x="166" y="54" width="104" height="130" fill="#c7dae6"/><path d="M54 150 104 118 158 146V184H54zM166 140 214 122 270 152V184H166z" fill="#8fa88f"/>
<rect x="350" y="52" width="216" height="128" rx="4" fill="#ffffff"/><rect x="350" y="176" width="216" height="8" fill="#9d988b"/><path d="M376 86h92M376 106h130M376 126h70" stroke="#8d9aa5" stroke-width="5" stroke-linecap="round"/>
<g fill="#52606b"><rect x="146" y="204" width="62" height="74" rx="8"/><rect x="246" y="204" width="62" height="74" rx="8"/><rect x="346" y="204" width="62" height="74" rx="8"/><rect x="446" y="204" width="62" height="74" rx="8"/></g>
<path d="M96 262h428l52 60H44z" fill="#9a6a45"/><path d="M44 322h532v16H44z" fill="#6f4a2f"/><path d="M84 338h20v70H84zM516 338h20v70h-20z" fill="#5b3c26"/>
<path d="M256 278h76l8 24h-92z" fill="#e9e6dd"/><rect x="404" y="276" width="18" height="24" rx="3" fill="#f7f5ee"/>
<g fill="#3e4a54"><rect x="150" y="320" width="76" height="94" rx="10"/><rect x="272" y="320" width="76" height="94" rx="10"/><rect x="394" y="320" width="76" height="94" rx="10"/></g></svg>'''
    abcd=lambda n,on: f'<div style="display: grid; grid-template-columns: repeat({n}, minmax(0, 1fr)); gap: 10px">'+"".join(f'<button type="button" aria-label="Pilihan {x}" aria-pressed="{"true" if i==on else "false"}" style="height: {60 if d else 64}px; border: 1px solid {ALINE if i==on else LINE}; border-radius: {t.r}px; background: {TINT if i==on else SURF}; color: {EDGE if i==on else INK}; font-size: 20px; font-weight: 700; cursor: pointer">{x}</button>' for i,x in enumerate("ABCD"[:n]))+'</div>'
    s1=tx("Four statements, played once",15.5,22,t.x);s2=tx("Choose the one that best describes the photo. You have 5 seconds after the last statement.",14,20,500,INK2)
    st=row(22,orb(60),col(2,s1,s2)) if d else col(18,orb(84),col(4,s1,s2,st="text-align: center"),st="align-items: center")
    if d: b=f'<div style="flex: 1; display: flex; align-items: center; justify-content: center"><div style="width: 620px; display: flex; flex-direction: column; gap: 22px">{foto}{st}{abcd(4,2)}</div></div>'
    else: b=f'<div style="flex: 1; box-sizing: border-box; padding: 24px 20px 0; display: flex; flex-direction: column; gap: 28px">{col(28,foto,st)}{abcd(4,2)}</div>'
    add("toeic","ToeicFoto","3 · Listening, Part 1 (foto)",t,exam(t,"TOEIC","Listening · Part 1" if d else "Part 1 · 3 of 100",(tx("Question 3 of 100",14,20,600,INK2,st="padding-right: 14px") if d else "")+timer(t,"43:20"),b,prog=3,sub="Listening"))
    # part 7
    ml=[("To","All second-floor staff"),("From","Dana Whitlock, Facilities"),("Date","March 4"),("Subject","Carpet replacement")]
    mt=["The carpet on the second floor will be replaced on Thursday, March 13, and Friday, March 14. Please remove personal items from under your desk by 5:00 P.M. on Wednesday. Boxes are available in the mail room.","During the work, second-floor staff may use the training room or work from home. If you prefer the training room, reply to this message by Monday so that we can arrange enough tables.","The elevator will be reserved for the crew each morning until 10:00. Visitors should be directed to the stairs near reception."]
    if not d: mt=mt[:2]
    mail=f'<div style="border: 1px solid {LINE}; border-radius: {t.r}px; background: {SURF}; overflow: hidden"><div style="padding: 12px 18px; background: {SUNK}; display: grid; grid-template-columns: 64px minmax(0, 1fr); gap: 2px 10px; font-size: 14px; line-height: 21px">'+"".join(f'<span style="color: {INK2}">{a}</span><span style="font-weight: 600">{b_}</span>' for a,b_ in ml)+f'</div><div style="padding: 16px 18px 4px">'+"".join(f'<p style="margin: 0 0 12px; font-size: {16 if d else 15.5}px; line-height: {26 if d else 24}px">{x}</p>' for x in mt)+'</div></div>'
    tq=["Return their office keys","Clear the space under their desks","Move their own desks","Pick up a parking permit"]
    mark=f'<button type="button" aria-pressed="true" style="height: 44px; padding: 0 12px; display: flex; align-items: center; gap: 8px; border: 1px solid #e3a83a; border-radius: {t.r}px; background: {WARNBG}; color: {WARN}; font-size: 14px; font-weight: 700; cursor: pointer">{ic("flag",16)}{"Mark item for review" if d else "Marked"}</button>'
    tqh=lambda: col(12,tx("147",15,20,700,INK2) if d else "",tx("What are employees asked to do by Wednesday?",17 if d else 16,24,600 if d else 800),*[opt(t,"ABCD"[i],x,i==1,None if d else 46) for i,x in enumerate(tq)])
    rf=(f'{mark}<span style="flex: 1"></span>{btn(t,"Review",lk(t,"ToeicTinjau"),"line",icon=ic("grid",17))}{btn(t,"Back",kind="line")}{btn(t,"Next",lk(t,"ToeicTinjau"))}' if d else f'{btn(t,"Review",lk(t,"ToeicTinjau"),"line")}<span style="flex: 1"></span><a href="#" aria-label="Back" style="width: 52px; height: 52px; box-sizing: border-box; border: 1px solid {LINE}; border-radius: 6px; display: flex; align-items: center; justify-content: center; color: {INK}">{ic("l",20)}</a>{btn(t,"Next",lk(t,"ToeicTinjau"))}')
    if d: b=f'<div style="width: 640px; flex: none; box-sizing: border-box; padding: 26px 32px 0; overflow: auto; border-right: 1px solid {LINE}">{tx("Questions 147–148 refer to the following e-mail.",15,22,600,INK2,st="display: block; padding-bottom: 14px")}{mail}</div><section style="flex: 1; padding: 26px 32px">{tqh()}</section>'
    else: b=f'<div style="flex: 1; min-height: 0; overflow: auto; padding: 14px 16px 0">{tx("Questions 147–148 refer to the following e-mail.",13.5,19,600,INK2,st="display: block; padding-bottom: 10px")}{mail}</div>{panel(t,"Question 147",tqh(),mark)}'
    add("toeic","ToeicBaca","4 · Reading, Part 7",t,exam(t,"TOEIC","Reading · Part 7",jam(t,"38:45"),b,rf,prog=47,sub="Question 147 of 200"))
    # tinjau
    dn=[i for i in range(101,176) if i not in (109,122,123,151,168)];fl=(118,147,162)
    kn=[(str(len(dn)),"answered"),(str(100-len(dn)),"unanswered"),("3","marked")]
    sm=f'<div style="display: flex; gap: {36 if d else 0}px; {"" if d else "justify-content: space-between"}">'+"".join(f'<div style="display: flex; align-items: baseline; gap: 7px">{tx(a,28 if d else 24,34,800)}{tx(b_,14.5,20,600,INK2)}</div>' for a,b_ in kn)+'</div>'
    fil=row(8,*[f'<button type="button" aria-pressed="{"true" if i==0 else "false"}" style="height: 40px; padding: 0 14px; border-radius: 20px; border: 1px solid {ALINE if i==0 else LINE}; background: {TINT if i==0 else SURF}; color: {EDGE if i==0 else INK}; font-size: 14px; font-weight: 700; white-space: nowrap; cursor: pointer">{x}</button>' for i,x in enumerate(["All","Unanswered","Marked"])])
    g=nums(t,101,200,dn,176,fl,38 if d else 44,20 if d else 7)
    rv=col(20 if d else 14,row(20,f'<div style="flex: 1">{sm}</div>',fil) if d else col(14,sm,fil),g)
    rf2=btn(t,"Back to question 176",lk(t,"ToeicBaca"),"line",full="" if d else "flex")+('<span style="flex: 1"></span>' if d else "")+btn(t,"Finish Reading" if d else "Finish",lk(t,"ToeicSelesai"))
    b=f'<div style="flex: 1; box-sizing: border-box; padding: {"44px 140px 0" if d else "18px 16px 0"}; overflow: hidden">{rv}</div>'
    tj=exam(t,"TOEIC","Reading · Review" if d else "Review",jam(t,"12:06"),b,rf2,prog=75,sub="Questions 101–200")
    add("toeic","ToeicTinjau","5 · Review",t,tj,h=1080)
    add("toeic","ToeicSelesai","Selesai lebih cepat, konfirmasi",t,dialog(tj,"Selesaikan Reading?",f"{100-len(dn)} soal belum dijawab dan waktumu masih 12 menit. Setelah selesai, bagian ini tidak bisa dibuka lagi.","Selesaikan","ToeicHasil","Periksa lagi","biasa","main","ToeicTinjau"),h=1080)

    # ================= IELTS =================
    def inp(n,val="",w=170,cur=False): return f'<label style="display: inline-flex; align-items: center; gap: 6px"><span style="font-size: 13px; font-weight: 700; color: {INK2}">{n}</span><input type="text" aria-label="Jawaban nomor {n}" value="{val}" style="width: {w}px; height: {38 if d else 44}px; box-sizing: border-box; padding: 0 10px; border: {2 if cur else 1}px solid {ACC if cur else CTL}; border-radius: {t.r}px; background: {SURF}; font-size: 16px; font-weight: 600"></label>'
    fr=[("Name","Helen <b>Marsh</b>"),("Room",f'the {inp(1,"garden",130 if d else 96)} Room'),("Date",f'{inp(2,"14 June",130)}'),("Number of people",f'about {inp(3,"",90,True)}'),("Equipment",f'a projector and a {inp(4,"",130 if d else 110)}'),("Total cost",f'£ {inp(5,"",90)}')]
    form=f'<div style="border: 1px solid {LINE}; border-radius: {t.R}px; background: {SURF}; overflow: hidden"><div style="padding: 14px {24 if d else 16}px; background: {SUNK}; font-size: 16px; font-weight: 700">Riverside Community Centre: room booking</div>'+"".join(f'<div style="display: grid; grid-template-columns: {190 if d else 96}px minmax(0, 1fr); align-items: center; gap: 12px; min-height: {58 if d else 56}px; box-sizing: border-box; padding: 6px {24 if d else 16}px; border-top: 1px solid {LINE}"><span style="color: {INK2}; font-size: {15 if d else 14}px; line-height: 19px">{a}</span><span style="display: flex; align-items: center; gap: 7px; flex-wrap: wrap">{x}</span></div>' for a,x in fr)+'</div>'
    ins=col(3,tx("Questions 1–5",17,23,t.x),tx("Complete the form. Write ONE WORD AND/OR A NUMBER for each answer.",15,22,500,INK2))
    au=row(16,orb(48),tx("Playing, once only",14.5,20,600,INK2))
    # navigasi khas IELTS: semua bagian di bawah
    def inav(parts,cur,dn): 
        o=""
        for i,(lab,a,z) in enumerate(parts):
            if a<=cur<=z: o+=f'<div style="display: flex; align-items: center; gap: 10px; min-width: 0">{tx(lab,14,20,700)}{nums(t,a,z,dn,cur,size=30 if d else 36)}</div>'
            else: o+=f'<a href="#" style="height: 40px; padding: 0 14px; display: flex; align-items: center; gap: 8px; border: 1px solid {LINE}; border-radius: {t.r}px; font-size: 14px; font-weight: 600; color: {INK}; text-decoration: none; white-space: nowrap">{lab}<span style="color: {INK2}">{len([x for x in dn if a<=x<=z])} of {z-a+1}</span></a>'
        return f'<div style="flex: 1; min-width: 0; display: flex; align-items: center; justify-content: {"space-between" if d else "flex-start"}; gap: 10px; overflow: hidden">{o}</div>'
    # panah dan Review: di tes asli panahnya melayang di atas kaki halaman; di sini masuk kaki supaya tidak menutupi jawaban
    def ikaki(tinjau):
        p=lambda i,l: f'<a href="#" aria-label="{l}" style="width: 44px; height: 44px; flex: none; box-sizing: border-box; border: 1px solid {LINE}; border-radius: {t.r}px; background: {SURF}; display: flex; align-items: center; justify-content: center; color: {INK}">{ic(i,20)}</a>'
        return p("l","Previous question")+p("r","Next question")+btn(t,"Review",lk(t,tinjau),"line",icon=ic("check",17))
    def ielts(sect,wkt,b,ft,kotak,sub,low=False):
        tm=timer(t,wkt,low) if wkt else ""
        return exam(t,"IELTS",sect,"" if d else tm,b,ft,sub=sub,tengah=tm if d else "",kotak=kotak if d else None)
    LP=[("Part 1",1,10),("Part 2",11,20),("Part 3",21,30),("Part 4",31,40)]
    ltab=lambda lab,a,z,dn,cur,akhir="",n=4: f'<div style="flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 10px"><div style="display: flex; gap: 6px">'+"".join(f'<a href="#" style="flex: 1; height: 44px; display: flex; align-items: center; justify-content: center; border-radius: 6px; background: {TINT if x==lab else "transparent"}; color: {EDGE if x==lab else INK2}; font-size: 13.5px; font-weight: 700; text-decoration: none; white-space: nowrap">{x}</a>' for x in [p[0] for p in LP[:n]])+f'{akhir}</div>{nums(t,a,z,dn,cur,size=44)}</div>'
    if d: b=f'<div style="flex: 1; display: flex; justify-content: center; padding-top: 40px"><div style="width: 760px; display: flex; flex-direction: column; gap: 20px">{row(20,f"""<div style="flex: 1">{ins}</div>""",au,st="align-items: flex-start")}{form}</div></div>'
    else: b=f'<div style="flex: 1; padding: 16px 16px 0; display: flex; flex-direction: column; gap: 14px; overflow: hidden">{au}{ins}{form}</div>'
    add("ielts","IeltsListening","3 · Listening, isi formulir",t,ielts("Listening","28:40",b,inav(LP,3,[1,2])+ikaki("IeltsPeriksa") if d else ltab("Part 1",1,10,[1,2],3,btn(t,"Review",lk(t,"IeltsPeriksa"),"line",sm=True)),("Part 1","Listen and answer questions 1–10."),"Question 3 of 40"))
    # reading
    IP=[("A","For most of the nineteenth century, a sailor who wished to know the exact time had to be able to see the shore. In busy ports a large ball, painted red or black, was raised to the top of a mast shortly before one o’clock and dropped at the hour. Captains waiting in the harbour watched for the moment it began to fall and set their clocks by it."),
        ("B","The reason was navigation rather than punctuality. A ship’s position east or west could be worked out by comparing local time with the time at a fixed place, so a clock that ran even a few seconds wrong could put a vessel kilometres off course. Time balls were not the only signal in use. Some ports fired a gun, but sound travels slowly, and a crew far out in the bay heard it late."),
        ("C","The system had its own weaknesses. Fog hid the ball, and strong wind sometimes prevented it from being raised at all. Once radio signals could carry the hour across an ocean, the balls lost their purpose. A few are still dropped each day, mainly for visitors.")]
    ip=lambda sz,lh: "".join(f'<div style="display: flex; gap: 12px; margin-bottom: 14px"><span style="font-weight: 800; font-size: {sz}px; line-height: {lh}px">{a}</span><p style="margin: 0; font-size: {sz}px; line-height: {lh}px">{x}</p></div>' for a,x in IP)
    hl=lambda s: s.replace("sound travels slowly, and a crew far out in the bay heard it late","<span style='position: relative; background: #f6e6c0'>"+f"""<span role='menu' style='position: absolute; left: 0; bottom: calc(100% + 6px); display: flex; border: 1px solid {CTL}; border-radius: 6px; background: {SURF}; box-shadow: 0 4px 14px rgba(31,30,29,0.16); white-space: nowrap'><span role='menuitem' style='height: 44px; padding: 0 14px; display: flex; align-items: center; font-size: 14px; font-weight: 700'>Highlight</span><span role='menuitem' style='height: 44px; padding: 0 14px; display: flex; align-items: center; border-left: 1px solid {LINE}; font-size: 14px; font-weight: 700'>Add note</span></span>"""+"sound travels slowly, and a crew far out in the bay heard it late</span>")
    tf=[("18","Time balls were dropped at the same hour in every port.",2),("19","A gun was less accurate than a ball for ships far from land.",0),("20","Bad weather could stop a time ball from being used.",None)]
    def tfng(n,s,on): return col(9,f'<div style="display: flex; gap: 10px; font-size: {16 if d else 15.5}px; line-height: 23px; font-weight: {600 if d else 700}"><span style="color: {INK2}">{n}</span><span>{s}</span></div>',f'<div role="group" aria-label="Jawaban nomor {n}" style="display: grid; grid-template-columns: 1fr 1fr 1.300fr; gap: 8px">'+"".join(f'<button type="button" aria-pressed="{"true" if i==on else "false"}" style="height: 44px; border: 1px solid {ALINE if i==on else LINE}; border-radius: {t.r}px; background: {TINT if i==on else SURF}; color: {EDGE if i==on else INK}; font-size: 14.5px; font-weight: 700; cursor: pointer; white-space: nowrap">{x}</button>' for i,x in enumerate(["True","False","Not given"]))+'</div>')
    RP=[("Part 1",1,13),("Part 2",14,26),("Part 3",27,40)]
    tl=lambda: f'<h2 style="margin: 0 0 14px; font-size: {22 if d else 19}px; line-height: 28px; font-weight: {t.x}">The ball that told the time</h2>'
    if d: b=f'<article style="width: 660px; flex: none; box-sizing: border-box; padding: 26px 36px 0 32px; overflow: auto; background: {SURF}; border-right: 1px solid {LINE}">{tl()}{hl(ip(16,27))}</article><section style="flex: 1; padding: 26px 32px; display: flex; flex-direction: column; gap: 24px">{col(3,tx("Questions 18–20",17,23,700),tx("Choose <b>True</b> if the statement agrees with the text, <b>False</b> if it contradicts the text, or <b>Not given</b> if the text does not say.",15,22,500,INK2))}{"".join(tfng(*x) for x in tf)}</section>'
    else: b=f'<article style="flex: 1; min-height: 0; overflow: auto; padding: 16px 20px 0; background: {SURF}">{tl()}{hl(ip(16,25))}</article>{panel(t,"Questions 18–20 · True, False, Not given",tfng(*tf[1]))}'
    add("ielts","IeltsReading","4 · Academic Reading",t,ielts("Academic Reading","36:12",b,inav(RP,19,list(range(1,14))+[14,15,16,17,18,19])+ikaki("IeltsTinjau") if d else ltab("Part 2",14,26,[14,15,16,17,18],19,btn(t,"Review",lk(t,"IeltsTinjau"),"line",sm=True),3),("Part 2","Read the text and answer questions 14–26."),"Question 19 of 40"))
    # writing
    cw,ch=(500,250) if d else (350,190)
    X=lambda i:52+i*(cw-90)/3;Y=lambda v:ch-30-v*(ch-52)/80
    ser=[("Kereta",[22,31,46,64],ACC,-10),("Bus",[58,51,40,33],"#33485c",16)]
    ch_s=f'<svg role="img" aria-label="Grafik garis: Train naik dari 22 ke 64 persen, Bus turun dari 58 ke 33 persen, 1995 sampai 2025" width="{cw}" height="{ch}" viewBox="0 0 {cw} {ch}" style="display: block">'+"".join(f'<path d="M44 {Y(v)}H{cw-8}" stroke="{LINE}" stroke-width="1"/><text x="36" y="{Y(v)+4}" text-anchor="end" font-size="12" fill="{INK2}">{v}%</text>' for v in (0,20,40,60,80))+"".join(f'<text x="{X(i)}" y="{ch-8}" text-anchor="middle" font-size="12" fill="{INK2}">{y}</text>' for i,y in enumerate((1995,2005,2015,2025)))
    for (n,vs,c,dy),en in zip(ser,("Train","Bus")): ch_s+=f'<polyline points="{" ".join(f"{X(i)},{Y(v)}" for i,v in enumerate(vs))}" fill="none" stroke="{c}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><text x="{X(3)}" y="{Y(vs[3])+dy}" text-anchor="end" font-size="14" font-weight="700" fill="{c}">{en}</text>'
    ch_s+='</svg>'
    tabs=lambda a: f'<div style="display: flex; gap: 6px">'+"".join(f'<a href="#" aria-current="{"true" if i==a else "false"}" style="height: 44px; padding: 0 14px; display: flex; align-items: center; border-radius: {t.r}px; border: 1px solid {ALINE if i==a else LINE}; background: {TINT if i==a else SURF}; color: {EDGE if i==a else INK}; font-size: 14px; font-weight: 700; text-decoration: none">{x}</a>' for i,x in enumerate(["Part 1","Part 2"]))+'</div>'
    pr=col(10,tx("The chart shows the share of commuters in one city who travelled by train and by bus between 1995 and 2025.",16 if d else 15,24 if d else 22,600),tx("Summarise the information by selecting and reporting the main features, and make comparisons where relevant."+("" if d else " Write at least 150 words."),15 if d else 14,22 if d else 20,500,INK2))
    es="The line chart compares how people in one city travelled to work by train and by bus from 1995 to 2025.\n\nOverall, the two forms of transport moved in opposite directions. Train use rose throughout the period and became the more common choice, while the share of bus users fell steadily.\n\nIn 1995, more than half of commuters took the bus, compared with only 22 percent who went by train."
    if not d: es=es[:215]+"…" if False else es.split("\n\n")[0]+"\n\n"+es.split("\n\n")[1]
    wc=len(es.split())
    ta=lambda h: f'<textarea aria-label="Jawaban Part 1" style="width: 100%; height: {h}; flex: 1; box-sizing: border-box; padding: 16px 18px; border: 1px solid {CTL}; border-radius: {t.r}px; background: {SURF}; font-size: 16px; line-height: 26px; resize: none">{es}</textarea>'
    wcnt=tx(f'<b style="font-weight: 700">{wc}</b> words · minimum 150',14,20,500,INK2,st="font-variant-numeric: tabular-nums")
    if d: b=f'<section style="width: 600px; flex: none; box-sizing: border-box; padding: 26px 32px; display: flex; flex-direction: column; gap: 18px; border-right: 1px solid {LINE}">{pr}<div style="border: 1px solid {LINE}; border-radius: 10px; background: {SURF}; padding: 16px">{ch_s}</div></section><section style="flex: 1; min-width: 0; box-sizing: border-box; padding: 26px 32px; display: flex; flex-direction: column; gap: 12px">{ta("auto")}{wcnt}</section>'
    else: b=f'<div style="flex: 1; box-sizing: border-box; padding: 12px 16px; display: flex; flex-direction: column; gap: 16px; overflow: hidden">{tabs2(t,["Task","Your answer"],0,"Task or answer")}{pr}<div style="border: 1px solid {LINE}; border-radius: 6px; background: {SURF}; padding: 6px 0; display: flex; justify-content: center; overflow: hidden">{ch_s}</div></div>'
    add("ielts","IeltsWriting","5 · Academic Writing",t,ielts("Academic Writing","47:55",b,(tabs(0)+'<span style="flex: 1"></span>'+btn(t,"Finish Writing",lk(t,"IeltsBicara"))) if d else tabs(0)+f'<span style="flex: 1"></span>{tx(f"{wc} words",14,20,600,INK2)}{btn(t,"Finish",lk(t,"IeltsBicara"),sm=True)}',("Part 1","You should spend about 20 minutes on this task. Write at least 150 words."),"Part 1, about 20 minutes"))
    # speaking
    cue=f'<div style="border: 1px solid {LINE}; border-radius: {t.R}px; background: {SURF}; padding: {28 if d else 20}px; display: flex; flex-direction: column; gap: 12px">{tx("Describe a place in your town that you would show to a visitor.",22 if d else 19,30 if d else 26,t.x)}{tx("You should say:",15.5,22,500,INK2)}<ul style="margin: 0; padding-left: 20px; font-size: 16px; line-height: 28px"><li>where it is</li><li>what people do there</li><li>how often you go</li></ul>{tx("and explain why you would choose this place.",16,24)}</div>'
    rec=col(14,f'<a href="{lk(t,"IeltsHasil")}" aria-label="Stop recording" data-anim style="width: 76px; height: 76px; border-radius: 38px; background: {BAD}; color: #ffffff; display: flex; align-items: center; justify-content: center; animation: rec-pulse 2s infinite">{ic("stop",26)}</a>',tx("1:14",38,44,800,st="font-variant-numeric: tabular-nums"),merekam("Recording, stops at 2:00"),st="align-items: center; text-align: center")
    nt=f'<div style="padding: 14px 16px; border-radius: {t.r}px; background: {SUNK}">{tx("Your notes",13,18,700,INK2,st="display: block")}{tx("old harbour · weekend market · sunset, grilled fish · go twice a month",15,22,500)}</div>'
    sb=btn(t,"Finish speaking",lk(t,"IeltsHasil"),"main",full=not d)
    if d: b=f'<div style="flex: 1; display: grid; grid-template-columns: minmax(0, 1fr) 380px; gap: 56px; align-items: center; padding: 0 120px">{col(16,cue,nt)}{col(24,rec,sb)}</div>'
    else: b=f'<div style="flex: 1; box-sizing: border-box; padding: 18px 16px; display: flex; flex-direction: column; justify-content: space-between">{col(12,cue,nt)}{rec}</div>'
    add("ielts","IeltsSpeaking","6 · Speaking, Part 2",t,exam(t,"IELTS","Speaking · Part 2" ,f'<div style="display: flex; gap: 5px; padding-right: 6px">'+"".join(f'<span aria-hidden="true" style="width: {26 if d else 18}px; height: 6px; border-radius: 3px; background: {ACC if i<2 else LINE}"></span>' for i in range(3))+'</div>',b,"" if d else sb,sub="Part 2 of 3"))

    # ================= iBT =================
    # Complete the Words: paruh akhir tiap kata kedua hilang
    para="Most people think of glass as fragile, yet it can last for thousands of years."
    ws=[("Archaeologists",0),("ha","ve"),("found",0),("sm","all"),("beads",0),("th","at"),("still",0),("sh","ine"),("after",0),("cent","uries"),("under",0),("t","he"),("ground.",0),("Gl","ass"),("does",0),("n","ot"),("rust,",0),("a","nd"),("water",0),("har","dly"),("changes",0),("its color.",0)]
    para2="Thin layers may form on the surface, however, and these can split the light into bright bands. Museums often leave such layers in place, because removing them would take away part of the object’s history."
    fill={"ve":"ve","all":"all","at":"at","ine":"i"}
    o="";n=0
    for a,r in ws:
        if not r: o+=f'<span>{a}</span>';continue
        v=fill.get(r,"");cur=r=="ine"
        cells="".join(f'<span style="width: {17 if d else 15}px; height: {28 if d else 25}px; box-sizing: border-box; border-bottom: 2px solid {ACC if cur else INK2}; background: {TINT if cur else SUNK}; display: inline-flex; align-items: center; justify-content: center; border-radius: 3px 3px 0 0">{v[i] if i<len(v) else ""}</span>' for i in range(len(r)))
        o+=f'<span style="display: inline-flex; align-items: center; gap: 2px"><span>{a}</span>{cells}</span>'
    cw_=f'<div style="font-size: {21 if d else 17}px; line-height: {40 if d else 32}px; font-weight: 500">{para} <span style="display: inline-flex; flex-wrap: wrap; column-gap: {8 if d else 6}px; row-gap: {8 if d else 7}px; align-items: center">{o}</span> {para2}</div>'
    keys="" 
    if not d:
        for r_ in ("qwertyuiop","asdfghjkl","zxcvbnm"): keys+='<div style="display: flex; justify-content: center; gap: 5px">'+"".join(f'<span style="flex: 0 1 32px; height: 42px; border-radius: 6px; background: {SURF}; display: flex; align-items: center; justify-content: center; font-size: 19px">{c}</span>' for c in r_)+'</div>'
        keys=f'<div aria-hidden="true" style="flex: none; padding: 9px 4px 26px; background: #d8d5cc; display: flex; flex-direction: column; gap: 8px">{keys}</div>'
    ttl=col(4,tx("Fill in the missing letters",19 if d else 17,26,t.x),tx("Questions 1–10",14.5,20,500,INK2))
    ibnav=lambda q,nx: (f'{tx(q,14,20,600,INK2)}{timer(t,"15:24")}<span style="width: 8px"></span>{btn(t,"Back",kind="line",sm=True)}{btn(t,"Next",nx,sm=True)}' if d else timer(t,"15:24"))
    def hf(nx,back=True):
        kb_=f'<a href="#" aria-label="Back" style="width: 52px; height: 52px; box-sizing: border-box; border: 1px solid {LINE}; border-radius: 6px; display: flex; align-items: center; justify-content: center; color: {INK}">{ic("l",20)}</a>' if back else ""
        return f'<span style="flex: 1"></span>{kb_}{btn(t,"Next",nx)}'
    if d: b=f'<div style="flex: 1; display: flex; justify-content: center; padding-top: 72px"><div style="width: 760px; display: flex; flex-direction: column; gap: 26px">{ttl}{cw_}</div></div>'
    else: b=f'<div style="flex: 1; padding: 18px 20px 0; display: flex; flex-direction: column; gap: 14px; overflow: hidden">{ttl}{cw_}</div>'
    add("ibt","IbtWords","3 · Reading, Complete the Words",t,exam(t,"TOEFL iBT","Reading · Module 1" if d else "Complete the Words",ibnav("4 of 35",lk(t,"IbtDaily")) if d else timer(t,"15:24"),b,"" if d else hf(lk(t,"IbtDaily")),prog=11,sub="Reading, 4 of 35")+("" if d else kb()))
    # listen and choose
    lq=["Yes, I left it on your desk.","It starts at nine, I think.","No, the printer is upstairs.","She teaches chemistry."]
    sp=col(20,orb(96,False),col(6,tx("Choose the best response",19,26,t.x),tx("The question has ended. It cannot be played again.",14.5,21,500,INK2)),st="align-items: center; text-align: center")
    ops=col(10,*[opt(t,"ABCD"[i],x,i==0) for i,x in enumerate(lq)])
    if d: b=f'<div style="flex: 1; display: grid; grid-template-columns: 1fr 1fr; gap: 64px; align-items: center; padding: 0 110px">{sp}{ops}</div>'
    else: b=f'<div style="flex: 1; box-sizing: border-box; padding: 40px 20px 0; display: flex; flex-direction: column; gap: 28px">{sp}{ops}</div>'
    add("ibt","IbtListening","4 · Listening, Choose a Response",t,exam(t,"TOEFL iBT","Listening · Module 1" if d else "Choose a Response",(f'{tx("5 of 32",14,20,600,INK2)}{timer(t,"0:14")}<span style="width: 8px"></span>{btn(t,"Next",lk(t,"IbtKuliah"),sm=True)}' if d else timer(t,"0:14")),b,"" if d else hf(lk(t,"IbtKuliah"),False),prog=16,sub="Listening, 5 of 32"))
    # email
    sc=col(12,tx("You borrowed a camera from the campus media centre for a class project. Today you noticed that the battery cover is missing.",16 if d else 15,25 if d else 22,600),tx("Write an email to Ms. Alvarez, who runs the centre. In your email, do the following:",15 if d else 14.5,22,500,INK2),f'<ul style="margin: 0; padding-left: 20px; font-size: {15.5 if d else 15}px; line-height: {26 if d else 23}px"><li>Explain what you found</li><li>Say what you have already tried</li><li>Ask what you should do next</li></ul>',tx("Write as much as you can and in complete sentences.",15 if d else 14.5,22,500,INK2))
    em="Dear Ms. Alvarez,\n\nI borrowed a camera from the media centre on Monday for my film class. When I took it out of the bag this morning, I noticed that the battery cover was missing."
    if d: em+="\n\nI have already looked in the bag and in the classroom where we were filming, but I could not find it. "
    ec=len(em.split())
    ed=f'<div style="flex: 1; min-height: 0; border: 1px solid {CTL}; border-radius: {t.r}px; background: {SURF}; display: flex; flex-direction: column; overflow: hidden"><div style="padding: 11px 18px; border-bottom: 1px solid {LINE}; font-size: 14.5px; line-height: 23px"><span style="color: {INK2}">To</span>&nbsp; Ms. Alvarez<br><span style="color: {INK2}">Subject</span>&nbsp; Missing battery cover</div><textarea aria-label="Isi email" style="flex: 1; min-height: 0; box-sizing: border-box; width: 100%; border: 0; padding: 14px 18px; background: transparent; font-size: 16px; line-height: 26px; resize: none">{em}</textarea></div>'
    ew=tx(f'<b style="font-weight: 700">{ec}</b> words',14,20,500,INK2)
    if d: b=f'<section style="width: 500px; flex: none; box-sizing: border-box; padding: 32px; border-right: 1px solid {LINE}">{sc}</section><section style="flex: 1; box-sizing: border-box; padding: 32px; display: flex; flex-direction: column; gap: 12px">{ed}{ew}</section>'
    else: b=f'<div style="flex: 1; min-height: 0; box-sizing: border-box; padding: 16px; display: flex; flex-direction: column; gap: 14px">{tabs2(t,["Task","Your answer"],1,"Task or answer")}{ed}</div>'
    add("ibt","IbtEmail","5 · Writing, Write an Email",t,exam(t,"TOEFL iBT","Writing · Write an Email" if d else "Write an Email",(f'{tx("11 of 12",14,20,600,INK2)}{timer(t,"0:48",True)}<span style="width: 8px"></span>{btn(t,"Next",lk(t,"IbtDiskusi"),sm=True)}' if d else timer(t,"0:48",True)),b,"" if d else f'{ew}<span style="flex: 1"></span>{btn(t,"Next",lk(t,"IbtDiskusi"))}',prog=91,sub="Writing, 11 of 12")+("" if d else kb()))
    # interview
    dots=row(8,*[f'<span aria-hidden="true" style="width: 34px; height: 6px; border-radius: 3px; background: {ACC if i<2 else LINE}"></span>' for i in range(4)],st="justify-content: center")
    iv=col(26 if d else 22,col(8,dots,tx("Question 2 of 4",14.5,20,600,INK2,st="text-align: center")),tx("Speak now",22,28,t.x),rekam(t,"0:27","Recording, stops at 0:00"),tx("Answer the interviewer’s question. You have 45 seconds.",14.5,21,500,INK2,st="text-align: center; max-width: 400px"),st="align-items: center")
    b=f'<div style="flex: 1; display: flex; align-items: center; justify-content: center; padding: 0 20px">{iv}</div>'
    add("ibt","IbtInterview","6 · Speaking, Interview, menjawab",t,exam(t,"TOEFL iBT","Speaking · Take an Interview" if d else "Take an Interview","",b,"",prog=82,sub="Speaking, 9 of 11"))

    exec(open('baru.py').read())

# ---------- tulis + kanvas ----------
os.makedirs("project",exist_ok=True)
for f in glob.glob("project/*.html"): os.remove(f)
pages=[("umum","Alur umum"),("itp","TOEFL ITP"),("toeic","TOEIC"),("ielts","IELTS"),("ibt","TOEFL iBT")]
ORD={"umum":["Beranda","BerandaBerjalan","BerandaItp","IsiTarget","PilihBagian","CekSuara","Unduh","UnduhGagal","CekMikrofon","Petunjuk","AntarBagian","Keluar","SelesaiBagian","KembaliAudio","WaktuHabis","DaftarNomor","Pembahasan"],
"itp":["ItpTujuan","ItpPaket","ItpSetHabis","ItpPutar","ItpListening","ItpKuliah","ItpKuliahTanya","ItpStructure","ItpWritten","ItpReading","ItpTeks","ItpHasil","ItpHasilBagian"],
"toeic":["ToeicTujuan","ToeicPaket","ToeicSuara","ToeicFoto","ToeicRespons","ToeicPercakapan","ToeicRumpang","ToeicTeks","ToeicBaca","ToeicTinjau","ToeicSelesai","ToeicHasil","ToeicSatuBagian"],
"ielts":["IeltsTujuan","IeltsPaket","IeltsSuara","IeltsListening","IeltsDenah","IeltsPeriksa","IeltsJudul","IeltsReading","IeltsUmum","IeltsTinjau","IeltsSelesai","IeltsWriting","IeltsSurat","IeltsEsai","IeltsBicara","IeltsJawab","IeltsSiap","IeltsSpeaking","IeltsHasil","IeltsHasilBagian","IeltsSatuBagian","IeltsNilai"],
"ibt":["IbtTujuan","IbtPaket","IbtWords","IbtDaily","IbtAkademik","IbtSelesai","IbtModul","IbtSuara","IbtListening","IbtPercakapan","IbtKuliah","IbtSusun","IbtEmail","IbtDiskusi","IbtDengarUlang","IbtUlang","IbtDengarTanya","IbtInterview","IbtHasil","IbtSatuBagian","IbtNilai"]}
ST={"umum":"Digambar dengan TOEFL ITP dan IELTS, tetapi berlaku untuk semua tes. Bilah berwarna memakai skala yang sama, jadi lama tiap tes langsung terbanding. Saat rilis pertama hanya TOEFL ITP yang tampil. Daftar nomor hanya ada di HP; di desktop nomornya di bawah layar.",
"itp":"Aturannya meniru tes kertas, susunan layarnya buatan sendiri: pertanyaan Listening tidak ditulis, pilihan jawabannya terlihat sejak awal, dan bacaan memakai nomor baris. Di HP nomor baris berubah, jadi soalnya menyebut paragraf. Di kuliah, soal yang sedang ditanyakan diberi bingkai, dan di HP layar pindah sendiri ke sana.",
"toeic":"Desktop meniru versi komputer menurut buku panduan 2026: timer di kanan atas bisa disembunyikan, Mark item for review di kiri bawah, Review, Back, dan Next di kanan bawah. Part 4 memakai layar yang sama dengan Part 3. Gambar rapat ini ilustrasi sementara; soal jadinya memakai foto.",
"ielts":"Desktop dicocokkan dengan tes latihan resmi IDP: kotak petunjuk di atas, teks di kiri dan soal di kanan, nomor soal tiap Part di bawah, lalu halaman Review sebelum selesai. Timer di tengah atas menurut penjelasan IDP, karena tes latihannya tidak memakai waktu; warnanya berubah di 10 menit terakhir. Panahnya masuk kaki halaman supaya tidak menutupi jawaban. Pilihan ganda, isian, dan jawaban singkat memakai bentuk yang sudah ada di layar lain. Setelah audio terakhir ada 2 menit untuk memeriksa Listening.",
"ibt":"Soal berjalan satu per satu. Isi, perintah, dan susunan kiri-kanan dicocokkan dengan contoh resmi ETS. Di Listening, jamnya per soal dan tidak ada tombol kembali. Letak persis Next dan timer tidak ada di dokumen resminya. Tes aslinya memakai foto pembicara, gambar tempat, dan video pewawancara; di sini memakai bola suara. Conversation, Announcement, dan Talk memakai satu bentuk layar. Di Reading dan Writing, timer berubah warna saat sisa waktu di bawah 1 menit."}
B={};N={};order=[]
for gi,(pid,name) in enumerate(pages):
    top=gi*2800
    for di,(t,y) in enumerate(((T(True),top),(T(False),top+1300))):
        x=0;no=0
        for k in ORD[pid]:
            f=lk(t,k)
            if f not in OUT: assert t.d and k in('DaftarNomor','ItpTeks'),f; continue
            no+=1;p,ti,tt,src=OUT[f];assert p==pid,(f,p)
            if pid!='umum': ti=f'{no} · '+re.sub(r'^\d+[ab]? · ','',ti)
            open("project/"+f,"w").write(src)
            B[f]=dict(x=x,y=y,w=tt.w,h=tt.h,title=ti+(" · desktop" if t.d else " · HP"),is_interactive=True);order.append(f);x+=t.w+80
        N[f"{pid}-{t.sfx}"]=dict(x=0,y=y-260,text=f"{name} · {'desktop' if t.d else 'HP'}",kind="title1",maxW=1800)
    N[pid+"-cat"]=dict(x=x+20,y=top+1300,w=420,text=ST[pid],fill="orange")
assert len(OUT)==len(order),set(OUT)-set(order)
json.dump(dict(v=3,createdOnFiles=dict(v=1,at="2026-12-23T10:30:00Z"),title="GoodEnglish — Mock simulasi tes",launch=dict(view="canvas"),pages=[],boards=B,order=order,notes=N,designSystems=[]),open("project/canvas.json","w"),ensure_ascii=False,indent=1)
import re
for f in order:
    s=open("project/"+f).read()
    for h in re.findall(r'href="([A-Za-z]+\.dc\.html)"',s): assert h in OUT,(f,h)
print(len(order),"layar")
