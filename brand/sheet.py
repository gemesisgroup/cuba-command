"""python sheet.py out.png a.png b.png ... : each avatar as a circle at 400, 96, 48 and 32 px on X's dark and light grounds"""
import sys
from PIL import Image, ImageDraw
F=sys.argv[2:]; W=Image.new('RGB',(440*len(F),600),'#000'); d=ImageDraw.Draw(W); d.rectangle((0,510,W.width,600),fill='#fff')
def c(p,s):
    i=Image.open(p).convert('RGB').resize((s,s),Image.LANCZOS); m=Image.new('L',(s*4,s*4),0); ImageDraw.Draw(m).ellipse((0,0,s*4-1,s*4-1),fill=255); return i,m.resize((s,s),Image.LANCZOS)
for k,p in enumerate(F):
    for s,x,y in ((400,20,10),(48,20,430),(32,90,438),(48,20,530),(32,90,538),(64,150,424)):
        i,m=c(p,s); W.paste(i,(440*k+x,y),m)
W.save(sys.argv[1])
