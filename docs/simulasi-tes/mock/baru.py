# Layar tambahan; dijalankan di dalam loop gen.py (t, d, dan pembantunya sudah ada).
def tengah(w,x,pad="36px 20px 0"):
    return f'<div style="flex: 1; display: flex; align-items: center; justify-content: center"><div style="width: {w}px">{x}</div></div>' if d else f'<div style="flex: 1; box-sizing: border-box; padding: {pad}">{x}</div>'
def belah(kiri,kanan,lw=640,label="",extra=""):
    """Desktop: teks kiri, soal kanan. HP: teks di atas, panel soal di bawah."""
    if d: return f'<div style="width: {lw}px; flex: none; box-sizing: border-box; padding: 26px 32px 0; overflow: hidden; border-right: 1px solid {LINE}; background: {SURF}">{kiri}</div><section style="flex: 1; min-width: 0; box-sizing: border-box; padding: 26px 32px">{kanan}</section>'
    return f'<div style="flex: 1; min-height: 0; overflow: hidden; box-sizing: border-box; padding: 16px 20px 0; background: {SURF}">{kiri}</div>{panel(t,label,kanan,extra)}'
def kaki(sect,href,akhir="Next",tinjau=True):
    kb_=f'<a href="#" aria-label="Back" style="width: 52px; height: 52px; box-sizing: border-box; border: 1px solid {LINE}; border-radius: 6px; display: flex; align-items: center; justify-content: center; color: {INK}">{ic("l",20)}</a>'
    rv_=btn(t,"Review",lk(t,"ToeicTinjau"),"line") if tinjau else ""
    if d: return f'{tandai}<span style="flex: 1"></span>{btn(t,"Review",lk(t,"ToeicTinjau"),"line",icon=ic("grid",17))}{btn(t,"Back",kind="line")}{btn(t,akhir,href)}'
    return f'{rv_}<span style="flex: 1"></span>{kb_}{btn(t,akhir,href)}'
def ibt(key,no,sect,hp,q,wkt,b,nx,sub,back=False,low=False,foot=None,kbd=False,title=None,h=None):
    kn=(f'{tx(q,14,20,600,INK2)}{timer(t,wkt,low) if wkt else ""}<span style="width: 8px"></span>{btn(t,"Back",kind="line",sm=True) if back else ""}{btn(t,"Next",nx,sm=True) if nx else ""}' if d else (timer(t,wkt,low) if wkt else ""))
    ft="" if d or not nx else (foot or hf(nx,back))
    s_=exam(t,"TOEFL iBT",sect if d else hp,kn,b,ft,sub=sub)+(kb() if kbd and not d else "")
    add("ibt",key,title or hp,t,s_,h=h)
    return s_
def para_(ps,sz=16,lh=27): return "".join(f'<p style="margin: 0 0 14px; font-size: {sz}px; line-height: {lh if d else lh-2}px">{x}</p>' for x in ps)
def surat(rows_,ps):
    return f'<div style="border: 1px solid {LINE}; border-radius: {t.r}px; background: {SURF}; overflow: hidden"><div style="padding: 12px 18px; background: {SUNK}; display: grid; grid-template-columns: 64px minmax(0, 1fr); gap: 2px 10px; font-size: 14px; line-height: 21px">'+"".join(f'<span style="color: {INK2}">{a}</span><span style="font-weight: 600">{x}</span>' for a,x in rows_)+f'</div><div style="padding: 16px 18px 4px">{para_(ps,16 if d else 15.5,26)}</div></div>'
def tulis(isi,label,h="auto"):
    return f'<textarea aria-label="{label}" style="width: 100%; flex: 1; min-height: 0; box-sizing: border-box; padding: 14px 18px; border: 1px solid {CTL}; border-radius: {t.r}px; background: {SURF}; font-size: 16px; line-height: 26px; resize: none">{isi}</textarea>'
def ops_(xs,on=None,h=None): return col(10 if d else 8,*[opt(t,"ABCD"[i],x,i==on,h) for i,x in enumerate(xs)])
kata=lambda s: len(s.split())
soalnya=lambda s: tx(s,17 if d else 16,25 if d else 23,600 if d else 800)

# ================= ALUR UMUM =================
lanjut=f'<div style="display: flex; {"align-items: center" if d else "flex-direction: column"}; gap: {20 if d else 12}px; padding: {"16px 20px" if d else "14px 16px"}; border: 1px solid #e3a83a; border-radius: {t.R}px; background: {WARNBG}"><div style="flex: 1; min-width: 0">'+col(2,tx("Structure masih berjalan",17,23,t.x),tx("TOEFL ITP Set 2. Sisa 9 menit 10 detik, 29 dari 40 soal terjawab." if d else "TOEFL ITP Set 2. Sisa 9 menit 10 detik.",14,20,500,INK2))+f'</div>{btn(t,"Lanjutkan",lk(t,"ItpWritten"),"cta",full=not d)}</div>'
add("umum","BerandaBerjalan","Halaman depan, waktu masih berjalan",t,app(t,body.replace(resume,lanjut)))

pil=v0=TES["Itp"]
goals_=[]
for i,(n,tg_,src) in enumerate(v0["goals"]):
    on=i==3
    kepala=f'<span style="width: 20px; height: 20px; flex: none; box-sizing: border-box; border-radius: 10px; border: {6 if on else 1}px solid {ACC if on else CTL}; background: {SURF}"></span><span style="flex: 1; min-width: 0; display: flex; flex-direction: column">{tx(n,15,21,t.x)}{tx(src,13,18,500,INK2) if src else ""}</span>'
    nilai="" if on else tx(tg_,15 if len(tg_)>5 else 20,26,t.x,INK if tg_[0].isdigit() else INK2)
    isi_=f'<div style="padding: 0 16px 14px 50px">{col(6,tx("Skor yang diminta",14,20,700),field(t,"475","Skor yang diminta",120),tx("Isi antara 310 dan 677.",13,18,500,INK2))}</div>' if on else ""
    goals_.append(f'<div style="border: 1px solid {ALINE if on else LINE}; border-radius: {t.r}px; background: {TINT if on else SURF}"><div style="min-height: {60 if d else 64}px; box-sizing: border-box; padding: 10px 16px; display: flex; align-items: center; gap: 14px">{kepala}{nilai}</div>{isi_}</div>')
hd_=col(4,tx("TOEFL ITP untuk apa?",26 if d else 24,32,t.x,tag="h1"),tx("Tujuan menentukan target skormu, soalnya tetap sama. Bisa diganti kapan saja.",15,22,500,INK2))
if d: b=col(22,hd_,f'<div style="display: grid; grid-template-columns: minmax(0, 1fr) 320px; gap: 40px; align-items: start">{col(8,*goals_)}{btn(t,"Pakai target 475",lk(t,"ItpPaket"),"cta",full=True)}</div>',st="max-width: 940px")
else: b=col(14,hd_,col(8,*goals_))
add("umum","IsiTarget","Tujuan, isi target sendiri",t,app(t,b,"TOEFL ITP",lk(t,"Beranda"),btn(t,"Pakai target 475",lk(t,"ItpPaket"),"cta",full=True),' &nbsp;/&nbsp; TOEFL ITP'))

def bagian(i,r):
    sk,n,s,m,x=r;on=i==1
    return f'<button type="button" aria-pressed="{"true" if on else "false"}" style="width: 100%; box-sizing: border-box; display: flex; align-items: center; gap: 14px; padding: 13px 16px; text-align: left; border: 1px solid {ALINE if on else LINE}; border-radius: {t.r}px; background: {TINT if on else SURF}; cursor: pointer"><span style="width: 20px; height: 20px; flex: none; box-sizing: border-box; border-radius: 10px; border: {6 if on else 1}px solid {ACC if on else CTL}; background: {SURF}"></span><span style="flex: 1; min-width: 0">{col(1,tx(n,15.5 if d else 15,21,t.x),tx(x,13.5,19,500,INK2))}</span>{col(1,tx(m,15 if d else 14,21,700,st="white-space: nowrap"),tx(s,13.5,19,500,INK2),st="align-items: flex-end; flex: none")}</button>'
def pakai(on,a,s): return f'<button type="button" aria-pressed="{"true" if on else "false"}" style="flex: 1; min-width: 0; box-sizing: border-box; min-height: 60px; padding: 9px 14px; text-align: left; border: 1px solid {ALINE if on else LINE}; border-radius: {t.r}px; background: {TINT if on else SURF}; cursor: pointer; display: flex; flex-direction: column">{tx(a,15,21,t.x,EDGE if on else INK)}{tx(s,13,18,500,INK2)}</button>'
md_=(col if d else row)(8,pakai(0,"Ujian penuh","115 menit"),pakai(1,"Per bagian","25 menit"),st="" if d else "align-items: stretch")
tt_=col(4,tx("Pilih set",26 if d else 24,32,t.x,tag="h1"),tx("Target 500 · Beasiswa S2 dalam negeri",15,22,500,INK2))
br_=col(8,tx("Bagian yang dikerjakan",15,21,700),*[bagian(i,r) for i,r in enumerate(v0["rows"])])
nb_=tx("Waktunya sama dengan ujian penuh. Hasilnya hanya skor bagian ini, bukan skor total.",14,21,500,INK2)
if d: b=col(24,tt_,f'<div style="display: grid; grid-template-columns: minmax(0, 1fr) 300px; gap: 48px; align-items: start">{col(18,pilihset(t,1,["490–500","Belum","Belum"]),br_)}{col(18,md_,btn(t,"Mulai Structure",lk(t,"ItpStructure"),"cta",full=True),nb_)}</div>',st="max-width: 960px")
else: b=col(16,tt_,pilihset(t,1,["490–500","Belum","Belum"]),br_,nb_)
add("umum","PilihBagian","Pilih satu bagian",t,app(t,b,"TOEFL ITP",lk(t,"ItpPaket"),col(10,md_,btn(t,"Mulai Structure",lk(t,"ItpStructure"),"cta",full=True)),' &nbsp;/&nbsp; TOEFL ITP'))

unduh=f'<div style="display: flex; flex-direction: column; gap: 8px; padding: 14px 0; border-top: 1px solid {LINE}">{row(14,tx("Mengunduh audio",15,21,t.x,st="flex: 1"),tx("4,1 dari 7 MB",14,20,600,INK2))}<div role="progressbar" aria-label="Audio terunduh" aria-valuenow="59" aria-valuemin="0" aria-valuemax="100" style="height: {14 if d else 8}px; border-radius: 7px; background: {SUNK}; overflow: hidden"><div style="width: 59%; height: 100%; border-radius: 7px; background: {ACC}"></div></div></div>'
suara("umum","Unduh","Cek suara, audio sedang diunduh","TOEFL ITP","Section 1 · Listening","50 soal, 35 menit","Mulai Listening","#",simpan=unduh,mati=True)
gagal=step("alert","Audio belum terunduh","Koneksinya terputus di 4,1 dari 7 MB.",btn(t,"Coba lagi",lk(t,"Unduh"),"line",sm=True),BAD)
suara("umum","UnduhGagal","Cek suara, unduhan gagal","TOEFL ITP","Section 1 · Listening","50 soal, 35 menit","Mulai Listening","#",simpan=gagal,gegi="sedih",mati=True)
mic=step("mic","Coba rekam 5 detik","Ucapkan apa saja, lalu dengarkan hasilnya.",btn(t,"Rekam",kind="line",sm=True))+step("vol","Dengarkan rekamanmu","Kalau terlalu pelan, dekatkan mikrofonnya.",btn(t,"Putar",kind="line",sm=True,icon=ic("play",15)))+step("check","Mikrofon sudah diizinkan","Kalau ditolak, izinkan lagi di pengaturan browser.","")
suara("umum","CekMikrofon","Cek mikrofon sebelum Speaking","IELTS","Speaking","3 bagian, 11–14 menit","Mulai Speaking",lk(t,"IeltsBicara"),judul="Cek mikrofon dulu",ket="Waktu belum berjalan. Cari tempat yang tenang.",gegi="bicara",langkah=mic)

def singkat(key,title,sect,sub,gegi,judul,ket,isi,tombol):
    x=col(20,gambar(gegi),col(6,tx(judul,24,30,t.x,tag="h1"),tx(ket,15,22,500,INK2),st="align-items: center; text-align: center"),isi,st="align-items: center")
    if d: b=tengah(480,col(22,x,row(10,*tombol)))
    else: b=f'<div style="flex: 1; box-sizing: border-box; padding: 40px 20px 0">{x}</div>'
    return exam(t,"TOEFL ITP",sect,"",b,"" if d else "".join(tombol),sub=sub)
baris=lambda a,x: f'<div style="display: flex; justify-content: space-between; gap: 14px; padding: 13px 0; border-top: 1px solid {LINE}">{tx(a,15,21,500,INK2)}{tx(x,15,21,700)}</div>'
add("umum","KembaliAudio","Kembali ke Listening yang berjalan",t,singkat("","","Section 1 · Listening","Sisa 24 menit","menyimak","Audio terus berjalan","Kamu keluar selama 3 menit. Seperti di tes asli, audionya tidak menunggu.",f'<div style="width: 100%">{baris("Lanjut dari","Soal 19")}{baris("Terlewat","Soal 13–18")}</div>',[btn(t,"Lanjut ke soal 19",lk(t,"ItpPutar"),"main",full="flex")]))
add("umum","WaktuHabis","Waktu satu bagian habis",t,singkat("","","Section 2 · Structure","Selesai","biasa","Waktu Structure habis","Jawabanmu sudah tersimpan. Bagian ini tidak bisa dibuka lagi.",f'<div style="width: 100%">{baris("Terjawab","36 dari 40")}{baris("Berikutnya","Reading, 50 soal, 55 menit")}</div>',[btn(t,"Istirahat dulu",lk(t,"Beranda"),"line",full="flex"),btn(t,"Mulai Reading",lk(t,"ItpReading"),"main",full="flex")]))

x=col(26,orb(96),col(8,tx("Part 2 directions",22,28,t.x),tx("You will hear a question or statement and three responses. Each is played once and is not written on the screen. Choose the best response, A, B, or C.",16,25),tx("You do not lose points for wrong answers. Part 2 starts when the directions end.",14.5,21,500,INK2)),st="align-items: center; text-align: center")
add("umum","Petunjuk","Petunjuk sebelum tiap part",t,exam(t,"TOEIC","Listening · Part 2" if d else "Part 2 directions",timer(t,"41:36"),tengah(520,x,"72px 24px 0"),"",sub="Listening"))

# daftar nomor: di HP memakai Sheet; di desktop nomornya sudah ada di kaki halaman
if not d:
    dalam=col(14,row(16,*[f'<span style="display: flex; align-items: baseline; gap: 6px">{tx(a,20,26,800)}{tx(x,14,20,600,INK2)}</span>' for a,x in (("23","answered"),("17","unanswered"))]),nums(t,1,40,[i for i in range(1,26) if i not in(9,24)],24,(),44,7))
    lembar=f'<div style="position: absolute; inset: 0; background: rgba(31,30,29,0.4); display: flex; align-items: flex-end"><div role="dialog" aria-label="Question list" style="width: 100%; box-sizing: border-box; padding: 10px 20px 28px; border-radius: 10px 10px 0 0; background: {SURF}"><div aria-hidden="true" style="width: 40px; height: 4px; border-radius: 2px; background: {LINE}; margin: 0 auto 6px"></div><div style="display: flex; align-items: center; justify-content: space-between; margin-right: -10px">{tx("Structure &amp; Written Expression",19,26,800)}{icb(t,"x","Close",lk(t,"ItpWritten"))}</div>{dalam}</div></div>'
    add("umum","DaftarNomor","Daftar nomor soal",t,ex+lembar)

# pembahasan
naskah=f'<div style="padding: 14px 16px; border-radius: {t.r}px; background: {SUNK}">{col(6,tx("Naskah",14,20,700,INK2),tx("<b>Woman:</b> Have you finished the report for Professor Lin?",15,22),tx("<b>Man:</b> Not yet, but I’ve kept tonight free for it.",15,22),tx("<b>Question:</b> What does the man mean?",15,22))}</div>'
putar=row(14,orb(56,False),col(1,tx("Dengarkan lagi",15.5,22,t.x),tx("Di pembahasan boleh diulang sesering apa pun.",13.5,19,500,INK2)))
bahas=col(8,optr(t,"A",q[0],"dimmed"),optr(t,"B",q[1],"correct"),optr(t,"C",q[2],"wrong","Dia belum selesai menulis, bukan butuh waktu untuk membaca."),optr(t,"D",q[3],"dimmed"))
arti=col(4,tx("Kenapa B",15,21,700),tx("“I’ve kept tonight free for it” artinya dia sengaja mengosongkan malam ini untuk laporan itu.",15,23,500,INK))
saring=row(8,*[f'<button type="button" aria-pressed="{"true" if i==0 else "false"}" style="height: 44px; padding: 0 14px; border-radius: 22px; border: 1px solid {ALINE if i==0 else LINE}; background: {TINT if i==0 else SURF}; color: {EDGE if i==0 else INK}; font-size: 14px; font-weight: 700; white-space: nowrap; cursor: pointer">{x}</button>' for i,x in enumerate(["Yang salah, 60","Semua, 140"])])
kp=col(12,tx("Pembahasan Set 1",26 if d else 22,30,t.x,tag="h1"),saring)
nv=row(10,btn(t,"Sebelumnya",kind="line",full="flex"),btn(t,"Berikutnya",kind="main",full="flex"))
no_=tx("Listening, Part A · Soal 12",15,21,700,INK2)
if d: b=col(22,kp,f'<div style="display: grid; grid-template-columns: 400px minmax(0, 1fr); gap: 48px; align-items: start">{col(16,no_,putar,naskah)}{col(16,bahas,arti,row(10,btn(t,"Sebelumnya",kind="line"),btn(t,"Berikutnya",kind="main")))}</div>',st="max-width: 960px")
else: b=col(16,kp,no_,putar,naskah,bahas,arti)
add("umum","Pembahasan","Pembahasan per soal",t,app(t,b,"Hasil TOEFL ITP",lk(t,"ItpHasil"),nv,' &nbsp;/&nbsp; TOEFL ITP &nbsp;/&nbsp; Pembahasan'),h=960)

# ================= ITP =================
rump=lambda s: s.replace("___",f'<span aria-label="blank" style="display: inline-block; width: {110 if d else 84}px; border-bottom: 2px solid {INK}">&nbsp;</span>')
kal=lambda s: f'<p style="margin: 0; font-size: {23 if d else 20}px; line-height: {1.6}; font-weight: 600">{rump(s)}</p>'
x=col(26 if d else 22,tx("Choose the word or phrase that best completes the sentence.",15,22,600,INK2),kal("___ the invention of the telescope, astronomers relied on the naked eye to follow the planets."),ops_(["Before","It was before","Before that","When before"],0))
fs=(f'<div style="flex: 1; min-width: 0">{nums(t,1,18,range(1,8),8,size=30)}</div>{btn(t,"Back",kind="line")}{btn(t,"Next",lk(t,"ItpWritten"))}' if d else f_itp(lk(t,"ItpWritten"),1,40,[],8))
add("itp","ItpStructure","Structure",t,exam(t,"TOEFL ITP","Section 2 · Structure" if d else "Structure",timer(t,"20:46"),tengah(760,x),fs,sub="Structure &amp; Written Expression"))
G=[("38",["Why some bridges sway","How bridges are inspected","The history of steel","The cost of repairs"]),("39",["Heavy trucks","People walking in step","Rising water","Loose bolts"]),("40",["It was closed for a time","It was moved upstream","It was painted again","It was made shorter"]),("41",["Visit a bridge","Read a chapter","Build a model","Watch a film"])]
def grup(n,xs,on=None): return col(6,tx(n,15,21,700,INK2),*[f'<button type="button" aria-pressed="{"true" if i==on else "false"}" style="width: 100%; min-height: 44px; box-sizing: border-box; padding: 7px 12px; display: flex; align-items: center; gap: 10px; text-align: left; border: 1px solid {ALINE if i==on else LINE}; border-radius: {t.r}px; background: {TINT if i==on else SURF}; font-size: 15px; line-height: 20px; font-weight: {t.b}; cursor: pointer"><span style="font-size: 13px; font-weight: 700; color: {EDGE if i==on else INK2}; width: 14px">{"ABCD"[i]}</span>{x_}</button>' for i,x_ in enumerate(xs)])
kt=col(2,tx("Playing: talk 1 of 3",17,23,t.x),tx("Plays once. Four spoken questions follow.",14.5,21,500,INK2))
if d: b=f'<div style="flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 26px"><div style="width: 900px">{row(20,orb(64),kt)}</div><div style="width: 900px; display: grid; grid-template-columns: 1fr 1fr; gap: 22px 32px">{"".join(grup(*g) for g in G)}</div></div>'
else: b=f'<div style="flex: 1; box-sizing: border-box; padding: 20px">{col(20,row(16,orb(60),kt),*[grup(*g) for g in G])}</div>'
add("itp","ItpKuliah","Listening, percakapan panjang dan kuliah",t,exam(t,"TOEFL ITP","Section 1 · Listening, Part C" if d else "Part C · 38–41 of 50",(tx("Questions 38–41 of 50",14,20,600,INK2,st="padding-right: 14px") if d else "")+timer(t,"9:12"),b,sub="Listening"),h=1130)
# soal 39 sedang ditanyakan: diberi bingkai; di HP layar pindah sendiri, kepala audio tetap terlihat
def sorot(n,xs,on=None):
    ini=n=="39"
    return f'<div {'aria-current="true" ' if ini else ""}style="box-sizing: border-box; margin: 0 -12px; padding: 8px 11px 11px; border: 1px solid {ACC if ini else "transparent"}; border-radius: {t.R}px">{grup(n,xs,on)}</div>'
kt=col(6,tx("Question 39",17,23,t.x),f'<div style="width: {220 if d else 200}px; height: 6px; border-radius: 3px; background: {LINE}"><div style="width: 58%; height: 6px; border-radius: 3px; background: {ACC}"></div></div>',tx("Next question in 9 seconds",13.5,19,600,INK2,st="font-variant-numeric: tabular-nums"))
Gs="".join(sorot(*g,1 if g[0] in ("38","39") else None) for g in G)
if d: b=f'<div style="flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 18px"><div style="width: 900px">{row(20,orb(64,False),kt)}</div><div style="width: 900px; display: grid; grid-template-columns: 1fr 1fr; gap: 6px 32px">{Gs}</div></div>'
else: b=f'<div style="flex: none; padding: 14px 20px; border-bottom: 1px solid {LINE}; background: {PAPER}">{row(16,orb(60,False),kt)}</div><div style="flex: 1; min-height: 0; overflow: hidden; box-sizing: border-box; padding: 0 20px"><div style="margin-top: -166px; display: flex; flex-direction: column; gap: 4px">{Gs}</div></div>'
add("itp","ItpKuliahTanya","Listening, kuliah, soal 39 sedang ditanyakan",t,exam(t,"TOEFL ITP","Section 1 · Listening, Part C" if d else "Part C · 39 of 50",(tx("Question 39 of 50",14,20,600,INK2,st="padding-right: 14px") if d else "")+timer(t,"7:48"),b,sub="Listening"))
if not d:
    buka=f'<section style="flex: none; border-top: 1px solid {CTL}; padding: 4px 16px; background: {PAPER}"><div style="display: flex; align-items: center; min-height: 48px">{tx("Question 16 · your answer: A",14,20,700,INK2,st="flex: 1")}<button type="button" aria-label="Show question" aria-expanded="false" style="width: 44px; height: 44px; margin-right: -10px; border: 0; background: transparent; display: flex; align-items: center; justify-content: center; color: {INK}">{ic("up",20)}</button></div></section>'
    b=f'<article style="flex: 1; min-height: 0; overflow: hidden; padding: 16px 20px 0; background: {SURF}">{tx("Questions 12–21",13,18,600,INK2,st="display: block; padding-bottom: 8px")}{pas(16,25)}</article>{buka}'
    add("itp","ItpTeks","Reading, soal ditutup",t,exam(t,"TOEFL ITP","Section 3 · Reading",timer(t,"40:21"),b,f_itp(lk(t,"ItpHasil"),1,50,[],16),sub="Passage 2 of 5"))

# ================= TOEIC =================
suara("toeic","ToeicSuara","Cek suara","TOEIC","Listening","100 soal, sekitar 45 menit","Mulai Listening",lk(t,"ToeicFoto"))
x=col(28,col(18,orb(96),col(6,tx("Playing",19,26,t.x),tx("A question and three responses, played once. You have 5 seconds to answer.",14.5,21,500,INK2)),st="align-items: center; text-align: center"),abcd(3,None) if d else "")
b=tengah(620,x) if d else f'<div style="flex: 1; box-sizing: border-box; padding: 40px 20px 0; display: flex; flex-direction: column; gap: 28px">{x}{abcd(3,None)}</div>'
add("toeic","ToeicRespons","Listening, Part 2 (3 pilihan)",t,exam(t,"TOEIC","Listening · Part 2" if d else "Part 2 · 14 of 100",(tx("Question 14 of 100",14,20,600,INK2,st="padding-right: 14px") if d else "")+timer(t,"39:52"),b,sub="Listening"))
RM=[("Room","Seats","Per hour"),("Maple","8","$20"),("Cedar","14","$35"),("Oak","30","$60"),("Birch","50","$90")]
grafik=f'<div style="border: 1px solid {LINE}; border-radius: {t.r}px; background: {SURF}; overflow: hidden">'+"".join(f'<div style="display: grid; grid-template-columns: 1.4fr 1fr 1fr; padding: {9 if d else 7}px 16px; {"background: "+SUNK+"; font-weight: 700" if i==0 else "border-top: 1px solid "+LINE}; font-size: 15px; line-height: 21px"><span>{a}</span><span>{c}</span><span>{e}</span></div>' for i,(a,c,e) in enumerate(RM))+'</div>'
T3=[("62","What is the woman planning?",["A training session","A retirement dinner","A product launch","A job interview"],0),("63","Look at the graphic. How much will the woman pay per hour?",["$20","$35","$60","$90"],None),("64","What will the man do next?",["Send a confirmation","Check a calendar","Order refreshments","Call a technician"],None)]
au3=row(16,orb(56),col(1,tx("Playing",16,22,t.x),tx("One conversation, three questions. Played once.",14,20,500,INK2)))
if d:
    def tiga(n,s,xs,on): return col(8,f'<div style="display: flex; gap: 10px; font-size: 16px; line-height: 23px; font-weight: 600"><span style="color: {INK2}">{n}</span><span>{s}</span></div>',f'<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px">{"".join(opt(t,"ABCD"[i],x_,i==on,44) for i,x_ in enumerate(xs))}</div>')
    b=f'<div style="width: 460px; flex: none; box-sizing: border-box; padding: 40px 32px; border-right: 1px solid {LINE}">{col(28,au3,col(10,tx("Questions 62–64 refer to the following price list.",15,22,600,INK2),grafik))}</div><section style="flex: 1; padding: 40px 32px">{col(28,*[tiga(*z) for z in T3])}</section>'
else:
    n,s_,xs,on=T3[1]
    b=f'<div style="flex: 1; box-sizing: border-box; padding: 14px 16px; display: flex; flex-direction: column; gap: 14px">{au3}{grafik}{tabs2(t,["62 ✓","63","64"],1,"Questions 62 to 64")}{soalnya(s_)}{ops_(xs,on,50)}</div>'
add("toeic","ToeicPercakapan","Listening, Part 3 dan 4 (dengan grafik)",t,exam(t,"TOEIC","Listening · Part 3" if d else "Part 3 · 62–64 of 100",(tx("Questions 62–64 of 100",14,20,600,INK2,st="padding-right: 14px") if d else "")+timer(t,"18:05"),b,sub="Listening"))
tandai=f'<button type="button" aria-pressed="false" style="height: 44px; padding: 0 12px; display: flex; align-items: center; gap: 8px; border: 1px solid {LINE}; border-radius: {t.r}px; background: {SURF}; color: {INK}; font-size: 14px; font-weight: 700; cursor: pointer">{ic("flag",16)}{"Mark item for review" if d else "Mark for review"}</button>'
x=col(24 if d else 20,row(10,tx("108",16,22,700,INK2,st="flex: 1"),"" if d else tandai),kal("The new scheduling software has ___ reduced the time needed to plan each shift."),ops_(["significant","significantly","significance","signify"],1))
add("toeic","ToeicRumpang","Reading, Part 5 (timer disembunyikan)",t,exam(t,"TOEIC","Reading · Part 5",jam(t,"",False),tengah(760,x,"16px 20px 0"),kaki("",lk(t,"ToeicTeks")),sub="Question 108 of 200"))
bl=lambda n,on=False: f'<span style="display: inline-block; min-width: 64px; padding: 0 8px; box-sizing: border-box; text-align: center; border-bottom: 2px solid {ACC if on else INK2}; background: {TINT if on else "transparent"}; color: {EDGE if on else INK2}; font-weight: 700; line-height: 22px">{n}</span>'
nt6=surat([("To","All members"),("From","Northgate Fitness"),("Subject","Pool closure")],[f'Beginning May 2, the pool will be closed for two weeks {bl(131)} the heating system is replaced. {bl(132,1)}. During this period, members may use the pool at our Elm Street branch at no {bl(133)} cost.',f'Please bring your membership card, as staff there will need to {bl(134)} it.'])
kn6=col(12,tx("132",15,20,700,INK2) if d else "",tx("Choose the sentence that best fits the blank.",15,22,600,INK2),ops_(["The work should be finished by May 16","Our trainers are certified every year","The pool was built ten years ago","Please return your locker key"],0,None if d else 46))
add("toeic","ToeicTeks","Reading, Part 6",t,exam(t,"TOEIC","Reading · Part 6",jam(t,"58:20"),belah(tx("Questions 131–134 refer to the following e-mail.",14.5,21,600,INK2,st="display: block; padding-bottom: 12px")+nt6,kn6,640,"Question 132",tandai.replace("Mark for review","Mark")),kaki("",lk(t,"ToeicBaca")),sub="Question 132 of 200"))

# ================= IELTS =================
suara("ielts","IeltsSuara","Cek suara","IELTS","Listening","40 soal, sekitar 32 menit","Mulai Listening",lk(t,"IeltsListening"))
mw,mh=(560,400) if d else (358,256)
huruf=[("A",96,84),("B",214,58),("C",356,70),("D",470,112),("E",452,268),("F",300,322),("G",116,290)]
denah=f'<svg role="img" aria-label="Denah taman dengan danau di tengah, pintu masuk di selatan, dan tujuh lokasi berhuruf A sampai G" width="{mw}" height="{mh}" viewBox="0 0 560 400" style="display: block"><rect width="560" height="400" rx="10" fill="#edf1e6"/><path d="M280 400V330C280 250 130 270 110 200S190 90 280 90s190 40 170 120S280 250 280 330" fill="none" stroke="#d9cdb2" stroke-width="16" stroke-linecap="round"/><ellipse cx="282" cy="178" rx="104" ry="52" fill="#c3d9e4" stroke="#8fb3c4" stroke-width="2"/><text x="282" y="184" text-anchor="middle" font-size="17" font-weight="700" fill="#274058">Lake</text><g fill="#a9bd97"><circle cx="40" cy="150" r="20"/><circle cx="66" cy="182" r="16"/><circle cx="520" cy="190" r="20"/><circle cx="500" cy="352" r="18"/><circle cx="60" cy="360" r="20"/></g><rect x="232" y="374" width="96" height="26" fill="#1f1e1d"/><text x="280" y="393" text-anchor="middle" font-size="15" font-weight="700" fill="#ffffff">Entrance</text><text x="528" y="36" text-anchor="middle" font-size="16" font-weight="700" fill="#5f5e58">N ↑</text>'+"".join(f'<rect x="{x_-17}" y="{y_-17}" width="34" height="34" rx="6" fill="#ffffff" stroke="#1f1e1d" stroke-width="2"/><text x="{x_}" y="{y_+7}" text-anchor="middle" font-size="19" font-weight="700" fill="#1f1e1d">{h_}</text>' for h_,x_,y_ in huruf)+'</svg>'
tm=[(15,"boat hire","C"),(16,"café",""),(17,"bird hide",""),(18,"picnic area","")]
bd_="".join(f'<div style="display: flex; align-items: center; gap: 12px; padding: {7 if d else 5}px 0; border-top: 1px solid {LINE}">{tx(str(n),15,21,700,INK2,st="width: 24px")}{tx(s_,16,22,600,st="flex: 1")}{pilih_(t,a_,92,f"Answer {n}")}</div>' for n,s_,a_ in tm)
in_=col(3,tx("Questions 15–18",17,23,t.x),tx("Label the map. Choose the correct letter, A–G.",15,22,500,INK2))
siap=f'<div style="display: flex; align-items: center; gap: 12px">{orb(48,False)}{col(0,tx("Read the questions",15,21,t.x),tx("The recording starts in 0:21",14,20,600,INK2,st="font-variant-numeric: tabular-nums"))}</div>'
if d: b=f'<div style="flex: 1; display: grid; grid-template-columns: 560px minmax(0, 1fr); gap: 48px; align-items: start; padding: 40px 80px 0">{denah}{col(20,siap,in_,f"<div>{bd_}</div>")}</div>'
else: b=f'<div style="flex: 1; box-sizing: border-box; padding: 14px 16px 0; display: flex; flex-direction: column; gap: 12px; overflow: hidden">{siap}{in_}{denah}<div>{bd_}</div></div>'
add("ielts","IeltsDenah","Listening, denah dan mencocokkan",t,ielts("Listening","22:10",b,inav(LP,15,list(range(1,16)))+ikaki("IeltsPeriksa") if d else ltab("Part 2",11,20,range(11,16),15,btn(t,"Review",lk(t,"IeltsPeriksa"),"line",sm=True)),("Part 2","Listen and answer questions 11–20."),"Question 15 of 40"),h=880)
jd=[("i","A signal visible from the water"),("ii","Why seconds mattered at sea"),("iii","The cost of building towers"),("iv","The decline of a public signal"),("v","A dispute between ports")]
dj=f'<div style="padding: 12px 16px; border-radius: {t.r}px; background: {SUNK}; font-size: 15px; line-height: {24 if d else 22}px">'+"".join(f'<div style="display: flex; gap: 10px"><span style="width: 22px; font-weight: 700; color: {INK2}">{a}</span><span>{x_}</span></div>' for a,x_ in jd)+'</div>'
pj=lambda n,p_,a_: f'<div style="display: flex; align-items: center; gap: 12px; padding: 6px 0">{tx(str(n),15,21,700,INK2,st="width: 24px")}{tx("Paragraph "+p_,16,22,600,st="flex: 1")}{pilih_(t,a_,92,f"Answer {n}")}</div>'
kj=col(12,tx("Questions 14–16",17,23,700) if d else "",tx("Choose the correct heading for each paragraph.",15,21,500,INK2),dj,f'<div>{pj(14,"A","i")}{pj(15,"B","")}{pj(16,"C","") if d else ""}</div>')
add("ielts","IeltsJudul","Reading, mencocokkan judul",t,ielts("Academic Reading","41:30",belah(tl()+ip(16,27 if d else 25),kj,660,"Questions 14–16"),inav(RP,15,list(range(1,15)))+ikaki("IeltsTinjau") if d else ltab("Part 2",14,26,[14],15,btn(t,"Review",lk(t,"IeltsTinjau"),"line",sm=True),3),("Part 2","Read the text and answer questions 14–26."),"Question 15 of 40"))
PU=[("A","Bike store","Residents may keep one bicycle in the store free of charge. Ask at the front desk for a numbered tag. Bicycles without a tag are removed at the end of each month."),("B","Laundry room","Machines take cards only. The room is locked at 10 p.m., so please collect your clothes before then."),("C","Parcels","Deliveries are held at the front desk for five days. Bring photo identification when you collect them. A neighbour may collect for you with a signed note.")]
tu=f'<h2 style="margin: 0 0 14px; font-size: {22 if d else 19}px; line-height: 28px; font-weight: {t.x}">Hartley House: notices for residents</h2>'+"".join(f'<div style="padding: 12px 0; border-top: 1px solid {LINE}">{tx(f"{a}&nbsp;&nbsp;{h_}",16,24,800,st="display: block")}{tx(x_,16,26 if d else 25)}</div>' for a,h_,x_ in PU)
def huruf_(n,s_,on): return col(9,f'<div style="display: flex; gap: 10px; font-size: {16 if d else 15.5}px; line-height: 23px; font-weight: {600 if d else 700}"><span style="color: {INK2}">{n}</span><span>{s_}</span></div>',f'<div role="group" aria-label="Answer {n}" style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px">'+"".join(f'<button type="button" aria-pressed="{"true" if i==on else "false"}" style="height: 44px; border: 1px solid {ALINE if i==on else LINE}; border-radius: {t.r}px; background: {TINT if i==on else SURF}; color: {EDGE if i==on else INK}; font-size: 15px; font-weight: 700; cursor: pointer">{x_}</button>' for i,x_ in enumerate("ABC"))+'</div>')
ku=col(24,col(3,tx("Questions 1–3",17,23,700),tx("Which notice mentions the following?",15,22,500,INK2)),huruf_(1,"a time after which you cannot get in",1),huruf_(2,"sending another person in your place",None),huruf_(3,"something you must request before using a service",None)) if d else huruf_(2,"sending another person in your place",None)
RG=[("Part 1",1,14),("Part 2",15,27),("Part 3",28,40)]
lg=ltab("Part 1",1,14,[1],2,btn(t,"Review",lk(t,"IeltsTinjau"),"line",sm=True),3) if not d else ""
add("ielts","IeltsUmum","General Training Reading",t,ielts("General Training Reading","57:40",belah(tu,ku,660,"Questions 1–3 · Which notice mentions"),inav(RG,2,[1])+ikaki("IeltsTinjau") if d else lg,("Part 1","Read the texts and answer questions 1–14."),"Question 2 of 40"))
# Review: Listening (2 menit setelah audio) dan Reading
def periksa(parts,kosong,judul,ket,sect,wkt,cur,selesai,sub):
    dn=[i for i in range(1,41) if i not in kosong]
    g_=[col(8,row(12,tx(a_,16,22,700),tx(f"{len([i for i in dn if p_<=i<=q_])} of {q_-p_+1} answered",14,20,500,INK2)),nums(t,p_,q_,dn,0,(),40 if d else 44,14 if d else 7)) for a_,p_,q_ in parts]
    x=col(24 if d else 18,col(4,tx(judul,24 if d else 21,30,t.x,tag="h1"),tx(ket,15,22,500,INK2)),*g_)
    b=f'<div style="flex: 1; display: flex; justify-content: center; padding-top: 36px"><div style="width: 760px">{x}</div></div>' if d else f'<div style="flex: 1; box-sizing: border-box; padding: 18px 16px 0">{x}</div>'
    f_=btn(t,f"Back to question {cur}","#","line",full="" if d else "flex")+('<span style="flex: 1"></span>' if d else "")+btn(t,"Finish "+sect.split()[-1] if d else "Finish",selesai)
    return ielts(sect,wkt,b,f_,None,sub,True)
add("ielts","IeltsPeriksa","Listening, 2 menit memeriksa setelah audio",t,periksa(LP,(7,26,33),"Check your answers","The recording has ended. Choose a number to go back to that question.","Listening","1:38",40,lk(t,"IeltsReading"),"Review"),h=980)
tj=periksa(RP,(22,31,38),"Review your answers","Choose a number to go back to that question.","Academic Reading","8:05",40,lk(t,"IeltsSelesai"),"Review")
add("ielts","IeltsTinjau","Reading, Review sebelum selesai",t,tj)
add("ielts","IeltsSelesai","Selesai lebih cepat, konfirmasi",t,dialog(tj,"Selesaikan Reading?","3 soal belum dijawab dan waktumu masih 8 menit. Setelah selesai, bagian ini tidak bisa dibuka lagi.","Selesaikan","IeltsWriting","Periksa lagi","biasa","main","IeltsTinjau"))
# tulis: surat GT dan esai
def tugas(key,title,sect,sub,a,wkt,pr_,isi,mn_,hp_tab,low=False):
    n=kata(isi)
    if d: b=f'<section style="width: 520px; flex: none; box-sizing: border-box; padding: 26px 32px; border-right: 1px solid {LINE}">{pr_}</section><section style="flex: 1; min-width: 0; box-sizing: border-box; padding: 26px 32px; display: flex; flex-direction: column; gap: 12px">{tulis(isi,"Your answer")}{tx(f"<b>{n}</b> words · minimum {mn_}",14,20,500,INK2)}</section>'
    else: b=f'<div style="flex: 1; min-height: 0; box-sizing: border-box; padding: 12px 16px; display: flex; flex-direction: column; gap: 14px">{tabs2(t,["Task","Your answer"],hp_tab,"Task or answer")}{tulis(isi,"Your answer") if hp_tab else pr_}</div>'
    ft=tabs(a)+f'<span style="flex: 1"></span>'+(btn(t,"Finish Writing",lk(t,"IeltsBicara")) if d else tx(f"{n} words",14,20,600,INK2)+btn(t,"Finish",lk(t,"IeltsBicara"),sm=True))
    add("ielts",key,title,t,ielts(sect,wkt,b,ft,(f"Part {a+1}",f"You should spend about {40 if a else 20} minutes on this task. Write at least {mn_} words."),sub,low)+(kb() if hp_tab and not d else ""))
ps_=col(12,tx("You recently stayed at a guest house and left something in your room.",16,25,600),tx("Write a letter to the owner. In your letter:",15,22,500,INK2),f'<ul style="margin: 0; padding-left: 20px; font-size: 16px; line-height: 28px"><li>describe the item</li><li>explain where you think you left it</li><li>say how you would like to get it back</li></ul>',tx(("" if d else "Write at least 150 words. ")+"You do not need to write any addresses. Begin your letter: <b>Dear Mr. Hollis,</b>",15,22,500,INK2))
tugas("IeltsSurat","General Training Writing, surat","General Training Writing","Part 1, about 20 minutes",0,"58:12",ps_,"Dear Mr. Hollis,\n\nI stayed in room four of your guest house from 2 to 5 June. When I unpacked at home, I realised that I had left my reading glasses behind.",150,0)
pe_=col(12,tx("Some people believe that public libraries are no longer needed because information is available online.",16,25,600),tx("To what extent do you agree or disagree?",16,25,600),tx("Give reasons for your answer and include relevant examples."+("" if d else " Write at least 250 words."),15,22,500,INK2))
esai="Libraries were once the only place where many people could find reliable information. Today a phone gives access to far more material, so it is easy to conclude that these buildings have lost their purpose. I disagree with this view.\n\nThe first reason is that a library offers more than books. "
tugas("IeltsEsai","Writing Part 2, sedang mengetik, 10 menit terakhir","Academic Writing","Part 2, about 40 minutes",1,"9:48",pe_,esai,250,1,True)
tahap=lambda n: f'<div style="display: flex; gap: 5px; padding-right: 6px">'+"".join(f'<span aria-hidden="true" style="width: {26 if d else 14}px; height: 6px; border-radius: 3px; background: {ACC if i<n else LINE}"></span>' for i in range(3))+'</div>'
x=col(26,orb(104),col(6,tx("The examiner is speaking",20,27,t.x),tx("Listen to the question, then answer. Recording starts on its own when the question ends.",15,22,500,INK2)),tx("Question 3 of 9",14.5,20,700,INK2),st="align-items: center; text-align: center")
add("ielts","IeltsBicara","Speaking Part 1 dan 3, penguji bertanya",t,exam(t,"IELTS","Speaking · Part 1",tahap(1),tengah(460,x,"150px 24px 0"),"",sub="Part 1 of 3"))
nq=btn(t,"Next question",lk(t,"IeltsBicara"),"main",full=True)
x=col(26,tx("Question 3 of 9",14.5,20,700,INK2),tx("Answer now",22,28,t.x),rekam(t,"0:12","Recording, stops at 0:30"),tx("Finished early? Go to the next question.",14.5,21,500,INK2,st="text-align: center"),st="align-items: center")
add("ielts","IeltsJawab","Speaking Part 1 dan 3, menjawab",t,exam(t,"IELTS","Speaking · Part 1",tahap(1),tengah(360,col(26,x,nq) if d else x,"130px 24px 0"),"" if d else nq,sub="Part 1 of 3"))
hit=col(4,tx("Time to prepare",15,21,600,INK2),tx("0:42",38,44,800,st="font-variant-numeric: tabular-nums"),st="align-items: center; text-align: center")
cat_=f'<div style="{"height: 210px" if d else "flex: 1; min-height: 0"}; display: flex; flex-direction: column; gap: 6px">{tx("Your notes",14,20,700)}{tulis("old harbour" + chr(10) + "weekend market","Your notes")}</div>'
mb=btn(t,"Start speaking",lk(t,"IeltsSpeaking"),"main",full=True)
if d: b=f'<div style="flex: 1; display: grid; grid-template-columns: minmax(0, 1fr) 380px; gap: 56px; align-items: center; padding: 0 120px">{col(16,cue,cat_)}{col(24,hit,mb)}</div>'
else: b=f'<div style="flex: 1; min-height: 0; box-sizing: border-box; padding: 16px; display: flex; flex-direction: column; gap: 14px">{cue}{cat_}{hit}</div>'
add("ielts","IeltsSiap","Speaking Part 2, persiapan",t,exam(t,"IELTS","Speaking · Part 2",tahap(2),b,"" if d else mb,sub="Part 2 of 3"))
# nilai AI
KR=[("Task Achievement","5,5","Dua garis sudah dibandingkan, tetapi angka tahun 2025 tidak disebut."),("Coherence and Cohesion","5,5","Paragraf ketiga langsung ke data tanpa kalimat penghubung."),("Lexical Resource","6","Kata untuk tren sudah bervariasi: rose, fell steadily."),("Grammatical Range and Accuracy","5,5","Kalimat majemuk masih sedikit.")]
kr="".join(f'<div style="padding: 13px 0; border-top: 1px solid {LINE}; display: flex; gap: 14px">{col(2,tx(a,15,21,t.x),tx(c,14.5,21,500,INK2),st="flex: 1")}{tx(n_,18,24,t.x)}</div>' for a,n_,c in KR)
bk=col(8,tx("Contoh perbaikan",16,22,700),optr(t,"✕","In 1995, more than half of commuters took the bus, compared with only 22 percent who went by train.","dimmed").replace(INK3,INK),optr(t,"✓","In 1995, more than half of commuters took the bus, <b>while</b> only 22 percent went by train. <b>By 2025, this had reversed.</b>","correct").replace("✓ Benar",""))
kp=col(4,tx("Writing Part 1",26 if d else 22,30,t.x,tag="h1"),tx("Perkiraan band 5,5. Dinilai AI memakai empat kriteria resmi IELTS, bukan band resmi.",15,22,500,INK2))
if d: b=col(20,kp,f'<div style="width: 420px">{tabs2(t,["Part 1","Part 2","Speaking"],0,"Bagian yang dinilai")}</div>',f'<div style="display: grid; grid-template-columns: minmax(0, 1fr) 380px; gap: 48px; align-items: start"><div>{kr}</div>{bk}</div>',st="max-width: 960px")
else: b=col(16,kp,tabs2(t,["Part 1","Part 2","Speaking"],0,"Bagian yang dinilai"),f"<div>{kr}</div>",bk)
add("ielts","IeltsNilai","Catatan AI untuk Writing dan Speaking",t,app(t,b,"Hasil IELTS",lk(t,"IeltsHasil"),"",' &nbsp;/&nbsp; IELTS &nbsp;/&nbsp; Catatan AI'),h=940)
hasil("Ielts",6,6.5,1,9,None,"","Yang menahan targetmu <b>Writing</b>. Bagian lain sudah cukup.","Satu bagian belum pasti mencapai target","Tujuan: visa kerja Australia, minimal 6 di tiap bagian. Skor total tidak dipakai. Hasilnya perkiraan, bukan band resmi.",
    [("Listening","Listening","29 dari 40 benar","6,5–7",73,0,"Isian 17/22 · Pilihan ganda 7/10 · Mencocokkan 5/8",("Target 6 tercapai",1)),("Reading","Reading","26 dari 40 benar","6–6,5",65,0,"True/False 8/10 · Mencocokkan 9/16 · Isian 9/14",("Target 6 tercapai",1)),("Writing","Writing","2 tugas","5,5–6",58,1,"Part 1 5,5 · Part 2 6",("Target 6 belum pasti tercapai",0)),("Speaking","Speaking","3 bagian","6–6,5",63,0,"Kelancaran 6 · Kosakata 6 · Grammar 6 · Pelafalan 6,5",("Target 6 tercapai",1))],7,"IeltsHasilBagian","Hasil, target di tiap bagian")

# ================= iBT =================
kab=col(0,tx("Riverside Apartments",18,25,800),tx("Water shut-off, Tuesday, October 14",16,24,700),st="padding-bottom: 12px")+para_(["Water will be turned off in Buildings 2 and 3 from 9:00 a.m. to 1:00 p.m. while a pipe is replaced. Building 1 is not affected.","Please fill a container before 9:00 if you will be at home. When the water returns, it may look cloudy. Let it run for two minutes before using it."])
kq=lambda s_,xs,on: col(14,soalnya(s_),ops_(xs,on,None if d else 46))
ibt("IbtDaily","","Reading · Module 1","Read in Daily Life","22 of 35","12:40",belah(f'<div style="border: 1px solid {LINE}; border-radius: {t.r}px; padding: 18px 20px 6px; background: {PAPER}">{kab}</div>',kq("What should residents do after 1:00 p.m.?",["Run the water for a short time","Call the building office","Fill a container","Move to Building 1"],0),640,"Question 22"),lk(t,"IbtAkademik"),"Reading, 22 of 35",back=True)
ak=["In many cities, buildings stay warm long after sunset. Brick, concrete, and asphalt absorb heat through the day and release it slowly at night, so the center of a city can be several degrees warmer than the countryside around it. Researchers call this the urban heat island effect.","The difference is not only a matter of comfort. Warmer nights increase the demand for air conditioning, and the machines themselves push more heat into the streets. Trees interrupt this cycle in two ways: they shade hard surfaces, and they cool the air as water evaporates from their leaves.","Some cities now paint roofs white to reflect sunlight. The method is cheap, yet its effect depends on how clean the surface stays."]
ak_=ibt("IbtAkademik","","Reading · Module 1","Read an Academic Passage","27 of 35","8:15",belah(f'<h2 style="margin: 0 0 12px; font-size: {21 if d else 19}px; line-height: 28px; font-weight: {t.x}">Cities That Stay Warm</h2>'+para_(ak),kq("Why does the author mention air conditioning?",["To show how the effect feeds itself","To suggest a way to cool cities","To compare two kinds of buildings","To explain why roofs are painted"],0),640,"Question 27"),lk(t,"IbtSelesai"),"Reading, 27 of 35",back=True)
add("ibt","IbtSelesai","Akhir modul 1, konfirmasi",t,dialog(ak_.replace("27 of 35","35 of 35").replace("8:15","2:10").replace("Question 27","Question 35"),"Selesaikan modul 1?","2 soal belum dijawab dan waktumu masih 2 menit. Setelah modul 2 dimulai, modul ini tidak bisa dibuka lagi.","Selesaikan","IbtModul","Periksa lagi","biasa","main","IbtAkademik"))
x=col(20,gambar("senang"),col(6,tx("Modul 1 selesai",24,30,t.x,tag="h1"),tx("Modul 2 menyesuaikan hasil modul 1. Modul 1 tidak bisa dibuka lagi.",15,22,500,INK2),st="align-items: center; text-align: center"),f'<div style="width: 100%">{baris("Modul 2","15 soal, 9 menit")}{baris("Setelah itu","Listening, 47 soal")}</div>',st="align-items: center")
mb=btn(t,"Mulai modul 2",lk(t,"IbtSuara"),"main",full=True)
add("ibt","IbtModul","Pergantian modul",t,exam(t,"TOEFL iBT","Reading","",tengah(480,col(22,x,mb) if d else x,"40px 20px 0"),"" if d else mb,sub="Modul 1 dari 2 selesai"))
suara("ibt","IbtSuara","Cek suara","TOEFL iBT","Listening","47 soal, 25–29 menit","Mulai Listening",lk(t,"IbtListening"))
x=col(26,orb(104),col(6,tx("Listen to a conversation",20,27,t.x),tx("It is played once. You may take notes on paper. Two questions follow.",15,22,500,INK2)),st="align-items: center; text-align: center")
add("ibt","IbtPercakapan","Listening, audio Conversation, Announcement, Talk",t,exam(t,"TOEFL iBT","Listening · Module 1" if d else "Listen to a Conversation",tx("13–14 of 32",14,20,600,INK2,st="padding-right: 14px") if d else "",tengah(460,x,"150px 24px 0"),"",sub="Listening, 13–14 of 32"))
kt_=(kq("What does the speaker say about early maps?",["They were often drawn from memory","They were sold to travelers","They used a single scale","They were kept secret"],0))
if d: b=f'<div style="flex: 1; display: grid; grid-template-columns: 1fr 1fr; gap: 64px; align-items: center; padding: 0 110px">{col(20,orb(96,False),col(6,tx("Choose the best response",19,26,t.x),tx("The talk has ended. It cannot be played again.",14.5,21,500,INK2)),st="align-items: center; text-align: center")}{kt_}</div>'
else: b=tengah(620,col(22,row(14,orb(52,False),col(0,tx("The talk has ended",15,21,t.x),tx("It cannot be played again.",14,20,500,INK2))),kt_),"28px 20px 0")
ibt("IbtKuliah","","Listening · Module 1","Listen to an Academic Talk","26 of 32","0:17",b,lk(t,"IbtSusun"),"Listening, 26 of 32",title="Listening, soal Conversation, Announcement, Talk")
tiles=["bought","it","I","near my office","at the market"];ans=["I","bought","it"]
sus=f'<div aria-label="Your sentence" style="min-height: 64px; box-sizing: border-box; display: flex; flex-wrap: wrap; align-items: center; gap: 6px; padding: 8px 10px; border: 1px dashed {CTL}; border-radius: {t.r}px; background: {SUNK}">{"".join(tile(t,z) for z in ans)}</div>'
x=col(24,tx("Make an appropriate sentence.",15,22,600,INK2),f'<div style="padding: 14px 16px; border: 1px solid {LINE}; border-radius: {t.r}px; background: {SURF}">{tx("Where did you find that jacket?",19 if d else 18,27,t.x)}</div>',sus,f'<div style="display: flex; flex-wrap: wrap; gap: 6px">{"".join(tile(t,z,z in ans) for z in tiles)}</div>')
ibt("IbtSusun","","Writing · Build a Sentence","Build a Sentence","3 of 12","4:50",tengah(620,x,"24px 20px 0"),lk(t,"IbtEmail"),"Writing, 3 of 12",title="Writing, Build a Sentence")
orang=lambda n,s_: col(3,tx(n,15,21,800),tx(s_,15.5,24))
pt_=col(8,tx("Your professor is teaching a class on city planning. Write a post responding to the professor’s question.",15,22,500),tx("In your response, you should:",15,22,700),f'<ul style="margin: 0; padding-left: 20px; font-size: 15px; line-height: 23px"><li>Express and support your opinion</li><li>Make a contribution to the discussion in your own words</li></ul>',tx("An effective response will contain at least 100 words.",15,22,500))
dq=orang("Dr. Okafor","This week we are looking at how cities can reduce traffic. Some argue for higher parking fees, others for more buses. Which would work better, and why?");dt=col(14,orang("Lena","I would start with buses. People need another way to travel before you charge them more."),orang("Marco","Fees change habits faster. In my town, the center was quieter within a month."))
dj_="I think buses should come first, but only if they run often. Lena is right that people need a real choice. In my city, a bus came every forty minutes, so most of my classmates kept driving."
nw=kata(dj_)
if d: b=f'<section style="width: 460px; flex: none; box-sizing: border-box; padding: 30px 32px; border-right: 1px solid {LINE}">{col(22,pt_,dq)}</section><section style="flex: 1; box-sizing: border-box; padding: 30px 32px; display: flex; flex-direction: column; gap: 16px">{dt}{tulis(dj_,"Your post")}{tx(f"<b>{nw}</b> words · minimum 100",14,20,500,INK2)}</section>'
else: b=f'<div style="flex: 1; box-sizing: border-box; padding: 12px 16px; display: flex; flex-direction: column; gap: 18px">{tabs2(t,["Task","Your answer"],0,"Task or answer")}{pt_}{dq}{dt}</div>'
ibt("IbtDiskusi","","Writing · Academic Discussion","Academic Discussion","12 of 12","6:35",b,lk(t,"IbtDengarUlang"),"Writing, 12 of 12",foot=tx(f"<b>{nw}</b> words",14,20,500,INK2)+f'<span style="flex: 1"></span>'+btn(t,"Next",lk(t,"IbtDengarUlang")),title="Writing, Academic Discussion",h=900)
tik=row(6,*[f'<span aria-hidden="true" style="width: {26 if d else 22}px; height: 6px; border-radius: 3px; background: {ACC if i<4 else LINE}"></span>' for i in range(7)],st="justify-content: center")
x=col(26,col(8,tik,tx("Sentence 4 of 7",14.5,20,600,INK2,st="text-align: center")),orb(104),col(6,tx("Listen to the sentence",20,27,t.x),tx("You are learning to welcome visitors to a science museum. Listen to your manager and repeat what she says. Repeat only once.",15,22,500,INK2)),st="align-items: center; text-align: center")
add("ibt","IbtDengarUlang","Speaking, Listen and Repeat, mendengarkan",t,exam(t,"TOEFL iBT","Speaking · Listen and Repeat" if d else "Listen and Repeat","",tengah(460,x,"110px 24px 0"),"",sub="Speaking, 4 of 11"))
x=col(26,col(8,tik,tx("Sentence 4 of 7",14.5,20,600,INK2,st="text-align: center")),tx("Repeat the sentence",22,28,t.x),rekam(t,"0:06","Recording, stops at 0:00"),tx("Say it exactly as you heard it, only once.",14.5,21,500,INK2,st="text-align: center; max-width: 400px"),st="align-items: center")
add("ibt","IbtUlang","Speaking, Listen and Repeat, merekam",t,exam(t,"TOEFL iBT","Speaking · Listen and Repeat" if d else "Listen and Repeat","",tengah(460,x,"140px 20px 0"),"",sub="Speaking, 4 of 11"))
x=col(26,col(8,dots,tx("Question 2 of 4",14.5,20,600,INK2)),orb(104),col(6,tx("The interviewer is speaking",20,27,t.x),tx("Listen to the question, then answer. Recording starts on its own when the question ends. There is no preparation time.",15,22,500,INK2)),st="align-items: center; text-align: center")
add("ibt","IbtDengarTanya","Speaking, Interview, mendengarkan",t,exam(t,"TOEFL iBT","Speaking · Take an Interview" if d else "Take an Interview","",tengah(460,x,"110px 24px 0"),"",sub="Speaking, 9 of 11"))
# catatan AI: rubrik ETS memberi satu nilai 0-5 per tugas, bukan nilai per kriteria
KR=[("Isi dan rincian","Masalahnya jelas dan kamu menyebut usaha yang sudah dilakukan. Permintaan di akhir terlalu singkat."),("Variasi kalimat dan pilihan kata","Kalimat dengan “when” dan “that” sudah tepat. Tiga kalimat dimulai dengan “I”."),("Kesopanan dan format","Salam pembuka tepat. Permintaan memakai kalimat perintah, jadi terdengar kurang sopan."),("Ketepatan grammar","Hampir tidak ada kesalahan.")]
kr="".join(f'<div style="padding: 13px 0; border-top: 1px solid {LINE}">{col(2,tx(a,15,21,t.x),tx(c,14.5,21,500,INK2))}</div>' for a,c in KR)
bk=col(8,tx("Contoh perbaikan",16,22,700),optr(t,"✕","Tell me what to do next.","dimmed").replace(INK3,INK),optr(t,"✓","<b>Could you let me know</b> what I should do next?","correct").replace("✓ Benar",""))
kp=col(4,tx("Write an Email",26 if d else 22,30,t.x,tag="h1"),tx("Perkiraan nilai 4 dari 5. Dinilai AI memakai rubrik resmi ETS, bukan skor resmi.",15,22,500,INK2))
tb=tabs2(t,["Email","Discussion","Speaking"],0,"Bagian yang dinilai")
if d: b=col(20,kp,f'<div style="width: 420px">{tb}</div>',f'<div style="display: grid; grid-template-columns: minmax(0, 1fr) 380px; gap: 48px; align-items: start"><div>{kr}</div>{bk}</div>',st="max-width: 960px")
else: b=col(16,kp,tb,f"<div>{kr}</div>",bk)
add("ibt","IbtNilai","Catatan AI untuk Writing dan Speaking",t,app(t,b,"Hasil TOEFL iBT",lk(t,"IbtHasil"),"",' &nbsp;/&nbsp; TOEFL iBT &nbsp;/&nbsp; Catatan AI'),h=940)
