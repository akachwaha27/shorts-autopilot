import json,subprocess,numpy as np
from PIL import Image,ImageDraw
W='/home/claude/xwork/20261228-prohibition/';fr=json.load(open(W+'fr.json'));S=set(fr)
w,h=316,178;p=subprocess.Popen(['ffmpeg','-v','error','-nostdin','-i',W+'final.mp4','-vf',f'scale={w}:{h}','-f','rawvideo','-pix_fmt','rgb24','-'],stdout=subprocess.PIPE)
n=0;out=[]
while True:
    b=p.stdout.read(w*h*3)
    if len(b)<w*h*3: break
    if n in S: im=Image.frombytes('RGB',(w,h),b);ImageDraw.Draw(im).text((4,2),f'{int(n/30//60)}:{n/30%60:04.1f}',fill=(255,0,0));out.append(im)
    n+=1
C,R=6,11;k=C*R
for i in range(0,len(out),k):
    sh=Image.new('RGB',(w*C,h*R))
    for j,im in enumerate(out[i:i+k]): sh.paste(im,(j%C*w,j//C*h))
    sh.save(W+f'fr/s{i//k:02d}.jpg',quality=82)
print(len(out),n)
