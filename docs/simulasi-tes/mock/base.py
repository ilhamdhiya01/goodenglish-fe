# Bahan dasar mock: token tema Terang, kerangka aplikasi, kerangka ujian.
import html
INK="#1f1e1d";INK2="#5f5e58";INK3="#6e6c65";LINE="#e6e3d8";CTL="#8d897e";PAPER="#fdfcf9";SURF="#ffffff";CHROME="#f3f1ea";SUNK="#f0eee6"
ACC="#b5532f";EDGE="#9a4426";TINT="#f7e8e0";ALINE="#e6bba8";WARN="#8a5300";WARNBG="#fdf1dc";OK="#2f6b49"
# warna keterampilan: hanya dipakai di bilah waktu
SK={"Listening":("#dbe6f1","#274058"),"Structure":("#f6e6c0","#5e4300"),"Reading":("#e6deee","#46345a"),"Writing":("#f5dccf","#7c341b"),"Speaking":("#d9e5e1","#28483f")}
class T:
    def __init__(s,d):
        s.d=d;s.font='"Plus Jakarta Sans", system-ui, sans-serif' if d else 'Nunito, system-ui, sans-serif'
        s.r=6;s.R=10;s.sfx="D" if d else "H";s.b=600 if d else 700;s.x=700 if d else 800
        s.w,s.h=(1280,800) if d else (390,844)
ICO={
"x":'<path d="M6 6l12 12M18 6 6 18"/>',"r":'<path d="m9 6 6 6-6 6"/>',"l":'<path d="m15 6-6 6 6 6"/>',"down":'<path d="m6 9 6 6 6-6"/>',
"clock":'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M9.5 2.5h5"/>',"flag":'<path d="M5 21V4h13l-2.5 4.5L18 13H5"/>',
"head":'<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4.5" height="6.5" rx="1.8"/><rect x="16.500" y="14" width="4.5" height="6.5" rx="1.8"/>',
"mic":'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3"/>',
"check":'<path d="m5 12.500 4.500 4.500L19 7.500"/>',"plan":'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 9h6M9 13h6M9 17h3"/>',
"rev":'<path d="M4 12a8 8 0 1 0 2.600-5.900M4 4v4h4"/>',"book":'<path d="M4 5h6a2 2 0 0 1 2 2v12a2 2 0 0 0-2-2H4zM20 5h-6a2 2 0 0 0-2 2v12a2 2 0 0 1 2-2h6z"/>',
"gram":'<path d="M5 7h14M5 12h14M5 17h9"/>',"chat":'<path d="M4 5h16v11H10l-4 4v-4H4z"/>',"wave":'<path d="M4 10v4M8 7v10M12 4v16M16 8v8M20 10v4"/>',
"warn":'<path d="M12 4 21 19H3zM12 10v4M12 16.500v.5"/>',"doc":'<path d="M6 3h8l4 4v14H6zM9 12h6M9 16h6"/>',"chart":'<path d="M4 4v16h16M8 15l3.500-4 3 2.500L20 8"/>',
"test":'<path d="M8 4h8v3H8zM8 5.500H5.500V21h13V5.500H16M9 14l2 2 4-4.500"/>',"more":'<path d="M5 7h14M5 12h14M5 17h14"/>',"search":'<circle cx="11" cy="11" r="6.500"/><path d="m20 20-4.200-4.200"/>',
"side":'<rect x="4" y="5" width="16" height="14" rx="1.500"/><path d="M9.500 5v14"/>',"grid":'<rect x="4" y="4" width="6.500" height="6.500" rx="1.500"/><rect x="13.500" y="4" width="6.500" height="6.500" rx="1.500"/><rect x="4" y="13.500" width="6.500" height="6.500" rx="1.500"/><rect x="13.500" y="13.500" width="6.500" height="6.500" rx="1.500"/>',
"pen":'<path d="m4 20 1-4L16 5l3 3L8 19zM14 7l3 3"/>',"stop":'<rect x="5" y="5" width="14" height="14" rx="2"/>',"play":'<path d="M7 5v14l12-7z"/>',"eye":'<path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><circle cx="12" cy="12" r="2.800"/>',"up":'<path d="m6 15 6-6 6 6"/>',"alert":'<circle cx="12" cy="12" r="9"/><path d="M12 7.500v5.500M12 16.300v.2"/>',"vol":'<path d="M11 5 6 9H3v6h3l5 4zM15.500 8.500a5 5 0 0 1 0 7"/>'}
def ic(n,s=20,c="currentColor",w=2):
    return f'<svg aria-hidden="true" width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="{c}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round" style="flex: none">{ICO[n].replace("/>","></path>") if False else ICO[n]}</svg>'
def closetags(s):
    import re
    return re.sub(r'<(path|rect|circle|line|polyline|input|ellipse)\b([^>]*?)/>',lambda m:f'<{m[1]}{m[2]}>' if m[1]=="input" else f'<{m[1]}{m[2]}></{m[1]}>',s)
ANIM="""@keyframes play-ring{from{transform:scale(1);opacity:.7}to{transform:scale(1.4);opacity:0}}
@keyframes play-bar{0%,100%{transform:scaleY(.3)}50%{transform:scaleY(1)}}
@keyframes rec-pulse{50%{opacity:.5}}
@media (prefers-reduced-motion: reduce){[data-anim]{animation:none !important}}"""
def page(t,title,body,bg=PAPER):
    fam="Plus+Jakarta+Sans:wght@500;600;700;800" if t.d else "Nunito:wght@500;600;700;800"
    return closetags(f'''<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<title>{title}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family={fam}&display=swap">
<style>
body{{margin:0}}
a{{color:{EDGE}}}a:hover{{color:{INK}}}
button,input,textarea{{font:inherit;color:inherit}}{chr(10)+ANIM if 'data-anim' in body else ''}
</style>
</helmet>
<div style='width: {t.w}px; height: {t.h}px; box-sizing: border-box; position: relative; overflow: hidden; display: flex; flex-direction: column; background: {bg}; color: {INK}; font-family: {t.font}; font-size: 15px; line-height: 22px; font-weight: 500'>
{body}
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{{"$preview":{{"width":{t.w},"height":{t.h}}}}}'>
class Component extends DCLogic {{
renderVals() {{
return {{}};
}}
}}
</script>
</body>
</html>
''')
def col(gap,*k,st=""): return f'<div style="display: flex; flex-direction: column; gap: {gap}px; min-width: 0; {st}">'+"".join(k)+'</div>'
def row(gap,*k,st=""): return f'<div style="display: flex; align-items: center; gap: {gap}px; min-width: 0; {st}">'+"".join(k)+'</div>'
def tx(s,size=15,lh=None,w=500,c=INK,tag="span",st=""):
    return f'<{tag} style="margin: 0; font-size: {size}px; line-height: {lh or round(size*1.45)}px; font-weight: {w}; color: {c}; {st}">{s}</{tag}>'
def btn(t,label,href="#",kind="main",full=False,sm=False,icon="",iconr=""):
    h=36 if (sm and t.d) else 44 if (t.d or sm) else 52
    bg,fg,bd={"main":((INK,PAPER,INK) if t.d else (ACC,"#ffffff",ACC)),"cta":(ACC,"#ffffff",ACC),"line":(SURF,INK,LINE),"bare":("transparent",INK2,"transparent"),"danger":(BAD,"#ffffff",BAD)}[kind]
    return f'<a href="{href}" style="display: flex; align-items: center; justify-content: center; gap: 8px; height: {h}px; box-sizing: border-box; padding: 0 {14 if sm else 20}px; {"flex: 1;" if full=="flex" else "width: 100%;" if full else ""} border: 1px solid {bd}; border-radius: {t.r}px; background: {bg}; color: {fg}; font-size: {14 if sm else 15 if t.d else 16}px; font-weight: {t.x if not t.d else 600}; text-decoration: none; white-space: nowrap">{icon}{label}{iconr}</a>'
def icb(t,n,label,href="#"): return f'<a href="{href}" aria-label="{label}" style="width: 44px; height: 44px; flex: none; display: flex; align-items: center; justify-content: center; color: {INK}">{ic(n,20)}</a>'

# ---- kerangka aplikasi (di luar ujian) ----
NAV=[("",[("Rencana","plan"),("Ulang","rev")]),("Latihan",[("Kosakata","book"),("Bacaan","doc"),("Menyimak","head"),("Grammar","gram"),("Skenario","chat"),("Simulasi tes","test")]),("Rujukan",[("Pelafalan","wave"),("Kesalahan umum","warn"),("Cheat sheet","doc")]),("",[("Progres","chart")])]
def app(t,body,title=None,back=None,foot="",crumb=""):
    if t.d:
        side=""
        for g,items in NAV:
            if g: side+=f'<span style="padding: 12px 10px 4px; font-size: 11px; line-height: 16px; font-weight: 600; color: {INK2}">{g}</span>'
            for n,i in items:
                on=n=="Simulasi tes"
                side+=f'<a href="#" style="display: flex; align-items: center; gap: 10px; min-height: 36px; padding: 0 10px; border-radius: 6px; background: {"#e8e5da" if on else "transparent"}; color: {INK if on else INK2}; font-size: 13.5px; font-weight: 600; text-decoration: none">{ic(i,17,ACC if on else INK2)}{n}</a>'
        bar=f'''<header style="height: 56px; flex: none; box-sizing: border-box; padding: 0 16px; display: flex; align-items: center; gap: 12px; background: {CHROME}; border-bottom: 1px solid {LINE}">
<span style="width: 38px; height: 38px; border-radius: 6px; background: #e8e5da; display: flex; align-items: center; justify-content: center">{ic("side",18)}</span>
<span style="font-size: 20px; font-weight: 800; letter-spacing: -0.02em">Good<span style="color: {ACC}">English</span></span>
<span style="font-size: 13px; font-weight: 600; color: {INK2}">/&nbsp; Pre-intermediate &nbsp;/&nbsp; <span style="color: {INK}">Simulasi tes{crumb}</span></span>
<span style="flex: 1"></span>
<span style="width: 300px; height: 40px; box-sizing: border-box; border: 1px solid {CTL}; border-radius: 6px; padding: 0 12px; display: flex; align-items: center; gap: 10px; color: {INK2}; font-size: 14px">{ic("search",17)}Cari kata di semua level…</span>
<span style="font-size: 13px; font-weight: 600; color: {INK2}; display: flex; align-items: center; gap: 6px; padding-left: 8px">Pre-intermediate · M1 {ic("down",15)}</span>
</header>'''
        return f'''{bar}<div style="flex: 1; min-height: 0; display: flex">
<nav aria-label="Menu utama" style="width: 224px; flex: none; box-sizing: border-box; padding: 14px 10px; display: flex; flex-direction: column; gap: 2px; background: {CHROME}; border-right: 1px solid {LINE}">{side}</nav>
<main style="flex: 1; min-width: 0; box-sizing: border-box; padding: 28px 40px; overflow: hidden; display: flex; flex-direction: column">{body}</main></div>'''
    if back:
        return f'''<header style="height: 56px; flex: none; box-sizing: border-box; padding: 0 12px 0 4px; display: flex; align-items: center; gap: 2px; background: {SURF}; border-bottom: 1px solid {LINE}">{icb(t,"l","Kembali",back)}<span style="font-size: 16px; font-weight: 800">{title}</span></header>
<main style="flex: 1; min-height: 0; overflow: hidden; box-sizing: border-box; padding: 20px 20px 0">{body}</main>{foot and f'<div style="flex: none; box-sizing: border-box; padding: 12px 20px 20px; background: {SURF}; border-top: 1px solid {LINE}">{foot}</div>'}'''
    n="".join(f'<a href="#" style="flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px; color: {ACC if a=="Lainnya" else INK2}; font-size: 12px; line-height: 14px; font-weight: {800 if a=="Lainnya" else 600}; text-decoration: none">{ic(i,22)}{a}</a>' for a,i in [("Rencana","plan"),("Ulang","rev"),("Kosakata","book"),("Bacaan","doc"),("Lainnya","more")])
    return f'''<header style="height: 56px; flex: none; box-sizing: border-box; padding: 0 8px 0 20px; display: flex; align-items: center; justify-content: space-between; background: {SURF}; border-bottom: 1px solid {LINE}"><span style="display: flex; align-items: center; gap: 6px; font-weight: 700">Pre-intermediate · M1 {ic("down",16,INK2)}</span>{icb(t,"search","Cari kata")}</header>
<main style="flex: 1; min-height: 0; overflow: hidden; box-sizing: border-box; padding: 20px 20px 0">{body}</main>
<nav aria-label="Menu utama" style="height: 68px; flex: none; box-sizing: border-box; display: flex; background: {SURF}; border-top: 1px solid {LINE}">{n}</nav>'''

# ---- bilah waktu: panjangnya sebanding dengan menit ----
def bar(t,parts,scale=None,h=34,now=None,labels=True,mn=21):
    tot=sum(m for _,m in parts);out=""
    for i,(n,m) in enumerate(parts):
        bg,fg=SK[n];cur=now==i
        lab=f'{m}' if labels else ""
        out+=f'<span title="{n} {m} menit" style="flex: {m} 1 0; min-width: 0; height: {h}px; box-sizing: border-box; padding: 0 {8 if h>20 else 0}px; display: flex; align-items: center; justify-content: {"flex-start" if t.d else "center"}; border-radius: {4 if h>12 else 3}px; {f'border: 2px solid {fg};' if cur else ''} background: {bg}; color: {fg}; font-size: {12 if t.d else 13}px; font-weight: 700; white-space: nowrap; overflow: hidden; {"padding: 0 4px;" if m<16 and h>20 else ""}">{(n+" " if t.d and labels and m>=mn else "")}{lab}</span>'
    w=f"width: {tot/scale*100:.1f}%" if scale else "width: 100%"
    return f'<div style="display: flex; gap: 3px; {w}">{out}</div>'

# ---- kerangka ujian ----
def jam(t,s,on=True):
    """Timer TOEIC: bisa disembunyikan."""
    return f'<button type="button" aria-label="{"Hide time" if on else "Show time"}" style="display: inline-flex; align-items: center; gap: 7px; height: 44px; box-sizing: border-box; padding: 0 12px; border: 0; border-radius: {t.r}px; background: {SUNK}; color: {INK}; font-size: 15px; font-weight: 700; font-variant-numeric: tabular-nums; white-space: nowrap; cursor: pointer">{(ic("clock",16)+s+ic("eye",17,INK2)) if on else (ic("eye",17,INK2)+"Show time")}</button>'
def timer(t,s,low=False,big=False):
    return f'<span role="timer" style="display: inline-flex; align-items: center; gap: 7px; height: 36px; box-sizing: border-box; padding: 0 12px; border-radius: {t.r}px; background: {WARNBG if low else SUNK}; color: {WARN if low else INK}; font-size: 15px; font-weight: 700; font-variant-numeric: tabular-nums; white-space: nowrap">{ic("clock",16)}{s}</span>'
def exam(t,name,sect,right,body,foot="",sub="",prog=None,tengah="",kotak=None):
    pr=f'<div style="height: 1px; flex: none; background: {LINE}"></div>'
    if t.d:
        head=f'<header style="height: 60px; flex: none; box-sizing: border-box; padding: 0 12px 0 24px; display: flex; align-items: center; gap: 8px; background: {CHROME}{"; position: relative" if tengah else ""}"><div style="flex: 1; min-width: 0; display: flex; align-items: baseline; gap: 12px"><span style="font-size: 15px; font-weight: 700">{name}</span><span style="font-size: 14px; color: {INK2}; font-weight: 600">{sect}</span></div>{f'<div style="position: absolute; left: 50%; transform: translateX(-50%)">{tengah}</div>' if tengah else ""}{right}{icb(t,"x","Keluar dari simulasi","KeluarD.dc.html")}</header>'
        if kotak: pr+=f'<div style="flex: none; box-sizing: border-box; padding: 9px 24px; background: {SUNK}; border-bottom: 1px solid {LINE}; display: flex; align-items: baseline; gap: 12px">{tx(kotak[0],15,21,700)}{tx(kotak[1],15,21)}</div>'
        ft=f'<footer style="height: 72px; flex: none; box-sizing: border-box; padding: 0 24px; display: flex; align-items: center; gap: 12px; background: {SURF}; border-top: 1px solid {LINE}">{foot}</footer>' if foot else ""
    else:
        head=f'<header style="height: 58px; flex: none; box-sizing: border-box; padding: 0 4px 0 16px; display: flex; align-items: center; background: {SURF}"><div style="flex: 1; min-width: 0; display: flex; flex-direction: column"><span style="font-size: 15px; line-height: 19px; font-weight: 800; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{sect}</span><span style="font-size: 12px; line-height: 16px; color: {INK2}; font-weight: 600">{sub or name}</span></div>{right}{icb(t,"x","Keluar dari simulasi","KeluarH.dc.html")}</header>'
        ft=f'<footer style="flex: none; box-sizing: border-box; padding: 12px 16px 20px; display: flex; align-items: center; gap: 10px; background: {SURF}; border-top: 1px solid {LINE}">{foot}</footer>' if foot else ""
    return f'{head}{pr}<main style="flex: 1; min-height: 0; overflow: hidden; display: flex; {"" if t.d else "flex-direction: column"}">{body}</main>{ft}'
def opt(t,l,s,on=False,h=None):
    sz=(26,8) if t.d else (28,8)
    return f'<button type="button" aria-pressed="{"true" if on else "false"}" style="width: 100%; min-height: {h or (50 if t.d else 54)}px; box-sizing: border-box; padding: 9px 14px; display: flex; align-items: center; gap: 12px; text-align: left; border: 1px solid {ALINE if on else LINE}; border-radius: {t.r}px; background: {TINT if on else SURF}; font-size: 15px; line-height: 21px; font-weight: {t.b}; cursor: pointer"><span style="width: {sz[0]}px; height: {sz[0]}px; flex: none; border-radius: {sz[1]}px; box-sizing: border-box; border: 1px solid {ACC if on else CTL}; background: {ACC if on else SURF}; color: {"#ffffff" if on else INK}; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 700">{l}</span>{s and f"<span>{s}</span>"}</button>'
BAD="#b3382c"
def orb(size,playing=True):
    """Bola suara = PulseOrb di components/ui/play-pulse: empat titik saat diam, batang bergerak dan dua cincin saat diputar."""
    w=max(5,round(size/13));gap=max(4,round(size/18))
    rings="".join(f'<span data-anim style="position: absolute; inset: 0; box-sizing: border-box; border-radius: 50%; border: 1.5px solid rgba(181,83,47,0.35); animation: play-ring 2.2s ease-out {d}s infinite"></span>' for d in (0,1.1)) if playing else ""
    bars="".join(f'<span {"data-anim " if playing else ""}style="width: {w}px; height: {round(size*h) if playing else round(w*1.7)}px; border-radius: 999px; background: {ACC}{f"; animation: play-bar 0.9s ease-in-out {i*.15:.2f}s infinite" if playing else ""}"></span>' for i,h in enumerate((.46,.3,.38,.22)))
    return f'<span aria-hidden="true" style="position: relative; display: flex; flex: none; width: {size}px; height: {size}px">{rings}<span style="position: relative; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; gap: {gap}px; border-radius: 50%; background: radial-gradient(circle at 34% 26%, #fcf7f4 0, #f7e8e0 52%, #e6c1b2 100%); box-shadow: 0 0 16px 2px rgba(181,83,47,0.12), inset 0 -6px 12px rgba(181,83,47,0.14)">{bars}<span style="position: absolute; left: 24%; right: 24%; top: calc(100% + 2px); height: 5px; border-radius: 50%; background: radial-gradient(closest-side, rgba(20,30,50,0.18), transparent)"></span></span></span>'
def merekam(s):
    """Baris status rekam = Main peran (RoleplayChat)."""
    return f'<span role="status" style="display: inline-flex; align-items: center; gap: 8px; font-size: 15px; line-height: 20px; font-weight: 600; color: {INK2}; font-variant-numeric: tabular-nums"><span aria-hidden="true" data-anim style="width: 8px; height: 8px; border-radius: 4px; background: {BAD}; animation: rec-pulse 2s infinite"></span>{s}</span>'
def nums(t,a,b,done,cur,flag=(),size=34,cols=None):
    o=""
    for i in range(a,b+1):
        d=i in done;c=i==cur;f=i in flag
        o+=f'<a href="#" aria-label="Soal {i}{", terjawab" if d else ""}{", ditandai" if f else ""}" style="position: relative; height: {size}px; {"" if cols else f"width: {size}px; flex: none;"} box-sizing: border-box; border-radius: {5}px; border: {2 if c else 1}px solid {ACC if c else INK2 if d else LINE}; background: {INK2 if d and not c else SURF}; color: {"#ffffff" if d and not c else INK}; display: flex; align-items: center; justify-content: center; font-size: 13px; font-weight: 700; text-decoration: none; font-variant-numeric: tabular-nums">{i}{f and f"""<span style="position: absolute; top: -5px; right: -5px; width: 14px; height: 14px; box-sizing: border-box; border-radius: 7px; background: #e3a83a; border: 2px solid {SURF}"></span>""" or ""}</a>'
    return f'<div style="display: grid; grid-template-columns: repeat({cols}, minmax(0, 1fr)); gap: 7px">{o}</div>' if cols else f'<div style="display: flex; gap: 6px; overflow: hidden">{o}</div>'

OKC="#2f6b49";OKB="#e3f0e6";OKL="#93c4a6";BADB="#fbe9e5";BADL="#eba59c"
def optr(t,l,s,state,note=""):
    """AnswerOption sesudah dinilai (state correct / wrong / dimmed)."""
    bg,bd,fg,tag={"correct":(OKB,OKL,INK,f'<span style="flex: none; font-size: 13px; font-weight: 600; color: {OKC}">✓ Benar</span>'),"wrong":(BADB,BADL,INK,f'<span style="flex: none; font-size: 13px; font-weight: 600; color: {BAD}">✕ Pilihanmu</span>'),"dimmed":(SURF,LINE,INK3,"")}[state]
    c={"correct":OKC,"wrong":BAD,"dimmed":INK2}[state]
    n=f'<span style="padding-left: 40px; font-size: 13px; line-height: 19px; color: {INK2}">{note}</span>' if note else ""
    return f'<div style="display: flex; flex-direction: column; gap: 5px; box-sizing: border-box; padding: 11px 14px; border: 1px solid {bd}; border-radius: {t.r}px; background: {bg}; color: {fg}"><span style="display: flex; align-items: center; gap: 12px; font-size: 15px; line-height: 21px; font-weight: {t.b}"><span style="width: 28px; height: 28px; flex: none; box-sizing: border-box; border-radius: {8}px; border: 1px solid {bd}; background: {SURF}; color: {c}; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 700">{l}</span><span style="flex: 1; min-width: 0">{s}</span>{tag}</span>{n}</div>'
def tabs2(t,labels,on,label):
    """Tabs (components/ui/tabs)."""
    return f'<div role="tablist" aria-label="{label}" style="display: flex; gap: 4px; padding: 4px; border-radius: {10}px; background: {SUNK}">'+"".join(f'<button type="button" role="tab" aria-selected="{"true" if i==on else "false"}" style="flex: 1; min-width: 0; height: 44px; border: 0; border-radius: 6px; background: {SURF if i==on else "transparent"}; color: {INK if i==on else INK2}; font-size: 14px; font-weight: {800 if i==on else 600}; white-space: nowrap; cursor: pointer; {"box-shadow: 0 1px 2px rgba(31,30,29,0.12)" if i==on else ""}">{x}</button>' for i,x in enumerate(labels))+'</div>'
def tile(t,s,used=False):
    """WordTile (components/shared/patterns/word-tile)."""
    return f'<button type="button" style="min-height: 44px; padding: 8px 14px; border: 1px {"dashed" if used else "solid"} {LINE}; border-radius: {6}px; background: {SUNK if used else SURF}; color: {INK2 if used else INK}; font-size: 15px; line-height: 20px; font-weight: {t.b}; cursor: pointer">{s}</button>'
def pilih_(t,val,w,label):
    """Select (components/ui/select)."""
    return f'<button type="button" aria-label="{label}" style="width: {w}px; height: 44px; flex: none; box-sizing: border-box; padding: 0 10px 0 14px; display: flex; align-items: center; justify-content: space-between; border: 1px solid {CTL}; border-radius: {t.r}px; background: {SURF}; font-size: 16px; font-weight: 600; cursor: pointer">{val or "&nbsp;"}{ic("down",16,INK2)}</button>'
def field(t,val,label,w="100%"):
    return f'<input type="text" aria-label="{label}" value="{val}" style="width: {w}; height: {44 if t.d else 52}px; box-sizing: border-box; padding: 0 14px; border: 1px solid {ACC}; border-radius: {t.r}px; background: {SURF}; font-size: 16px; font-weight: 700">'
def kb():
    k=lambda c,f="0 1 32px": f'<span style="flex: {f}; height: 42px; border-radius: 6px; background: {SURF}; display: flex; align-items: center; justify-content: center; font-size: {19 if len(c)==1 else 14}px">{c}</span>'
    rs="".join('<div style="display: flex; justify-content: center; gap: 5px">'+"".join(k(c) for c in r_)+(k("⌫","0 0 46px") if r_[0]=="z" else "")+'</div>' for r_ in ("qwertyuiop","asdfghjkl","zxcvbnm"))
    return f'<div aria-hidden="true" style="flex: none; padding: 9px 4px 24px; background: #d8d5cc; display: flex; flex-direction: column; gap: 8px">{rs}<div style="display: flex; justify-content: center; gap: 5px">{k("123","0 0 64px")}{k("space","1 1 auto")}{k("return","0 0 84px")}</div></div>'
def panel(t,label,body,extra=""):
    """HP: soal di bawah teks, dibuka dan ditutup dengan satu tombol."""
    return f'<section style="flex: none; border-top: 1px solid {CTL}; border-radius: 10px 10px 0 0; padding: 4px 16px 12px; background: {PAPER}"><div style="display: flex; align-items: center; gap: 8px; min-height: 44px">{tx(label,14,20,700,INK2,st="flex: 1; min-width: 0")}{extra}<button type="button" aria-label="Hide question" aria-expanded="true" style="width: 44px; height: 44px; margin-right: -10px; border: 0; background: transparent; display: flex; align-items: center; justify-content: center; color: {INK}; cursor: pointer">{ic("down",20)}</button></div>{body}</section>'
def rekam(t,time,status,ico="mic",href=None):
    """Tombol rekam Main peran saat merekam."""
    tg=("a",f' href="{href}" aria-label="Stop recording"') if href else ("span",' aria-hidden="true"')
    return col(14,f'<{tg[0]}{tg[1]} data-anim style="width: 76px; height: 76px; border-radius: 38px; background: {BAD}; color: #ffffff; display: flex; align-items: center; justify-content: center; animation: rec-pulse 2s infinite">{ic(ico,28)}</{tg[0]}>',tx(time,38,44,800,st="font-variant-numeric: tabular-nums"),merekam(status),st="align-items: center; text-align: center")

GOLD="#d9a94f"
def lembar(n,jadi):
    """Gambar kartu set, gaya Ilustrasi (components/features/onboarding): lembar jawaban kosong dengan pensil, atau terisi dengan bintang."""
    bulat="".join(f'<circle cx="{x}" cy="{y}" r="4.2" fill="{ACC if jadi and x==p else SURF}" stroke="{ACC if jadi and x==p else "#bbb8ae"}" stroke-width="1.4"/>' for y,p in ((46,57),(59,83)) for x in (44,57,70,83))
    benda=f'<circle cx="112" cy="56" r="14" fill="{GOLD}"/><path d="M112 47.500l2.600 5.300 5.800.8-4.200 4.100 1 5.800-5.200-2.700-5.200 2.700 1-5.800-4.200-4.100 5.800-.8z" fill="{INK}"/>' if jadi else f'<g transform="rotate(32 112 50)"><rect x="107" y="26" width="10" height="7" rx="2" fill="{ACC}"/><rect x="107" y="33" width="10" height="29" fill="{GOLD}"/><path d="M107 62h10l-5 10z" fill="{INK}"/></g>'
    return f'<rect x="31" y="6" width="68" height="68" rx="8" fill="{SURF}" stroke="{LINE}" stroke-width="1.5"/><text x="46" y="32" text-anchor="middle" font-size="20" font-weight="800" fill="{INK}">{n}</text><rect x="60" y="18" width="28" height="5" rx="2.5" fill="#bbb8ae"/><rect x="60" y="27" width="18" height="4" rx="2" fill="{LINE}"/>{bulat}{benda}'
def pilihset(t,sel,st):
    """Kartu set = Pilihan (components/features/onboarding) dengan gambar di atas; tiga sejajar juga di HP."""
    o=""
    for i,x in enumerate(st):
        on=i==sel;jadi=x!="Belum"
        tanda=f'<span aria-hidden="true" style="position: absolute; top: {10 if t.d else 6}px; right: {10 if t.d else 6}px; width: 22px; height: 22px; box-sizing: border-box; border-radius: 11px; {f"background: {ACC}; color: #ffffff" if on else f"border: 2px solid {CTL}; background: {SURF}"}; display: flex; align-items: center; justify-content: center">{ic("check",14,w=3) if on else ""}</span>'
        o+=f'<button type="button" aria-pressed="{"true" if on else "false"}" style="position: relative; min-width: 0; box-sizing: border-box; padding: {0 if on else 1}px; overflow: hidden; text-align: left; border: {2 if on else 1}px solid {ACC if on else LINE}; border-radius: {t.R}px; background: {"#fbf4ef" if on else SURF}; cursor: pointer; display: flex; flex-direction: column; align-items: stretch"><span style="height: {104 if t.d else 72}px; display: flex; align-items: center; justify-content: center; background: {TINT if on else SUNK}"><svg aria-hidden="true" width="{150 if t.d else 96}" height="{80 if t.d else 51}" viewBox="0 0 150 80"{"" if t.d else ' style="margin-right: 20px"'}>{lembar(i+1,jadi)}</svg></span><span style="display: flex; flex-direction: column; gap: 1px; padding: {"11px 16px 13px" if t.d else "8px 11px 10px"}">{tx(f"Set {i+1}",16,21,t.x)}{tx(x,13.5,19,700 if jadi else 500,INK if jadi else INK2)}</span>{tanda}</button>'
    return f'<div role="group" aria-label="Pilih set" style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: {12 if t.d else 8}px">{o}</div>'
