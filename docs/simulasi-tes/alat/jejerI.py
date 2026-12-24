import sys; sys.path.append("__HOME__/Library/Python/3.9/lib/python/site-packages")
from PIL import Image
out,*fs=sys.argv[1:]; im=[Image.open(f).convert("RGB") for f in fs]; h=min(max(i.height for i in im),1000)
im=[i.crop((0,0,i.width,min(i.height,1000))) for i in im]; w=sum(i.width+12 for i in im); o=Image.new("RGB",(w,h),"red"); x=0
for i in im: o.paste(i,(x,0)); x+=i.width+12
o.thumbnail((1900,1900)); o.save(out)
