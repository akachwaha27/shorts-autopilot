# usage: python3 sheet.py <dir with shot_*.jpg> [cols] -> <dir>/sheet.jpg
import sys,glob,os
from PIL import Image,ImageDraw
d=sys.argv[1];c=int(sys.argv[2]) if len(sys.argv)>2 else 4
f=sorted(glob.glob(d+'/shot_*.jpg'),key=lambda p:float(os.path.basename(p)[5:-4]));w,h=1900//c,int(1900//c*9/16)
im=Image.new('RGB',(w*c,h*((len(f)+c-1)//c)))
for i,p in enumerate(f):
    a=Image.open(p).resize((w,h));ImageDraw.Draw(a).text((6,4),os.path.basename(p)[5:-4],fill=(255,0,0));im.paste(a,(i%c*w,i//c*h))
im.save(d+'/sheet.jpg',quality=88);print(len(f),im.size)
