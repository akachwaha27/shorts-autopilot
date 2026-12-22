# revsheet.py video.mp4 outprefix step : one frame every `step` s -> contact sheets of 30
import sys,subprocess,os
from PIL import Image,ImageDraw
v,out,step=sys.argv[1],sys.argv[2],float(sys.argv[3]);d=out+'_f';os.makedirs(d,exist_ok=True)
subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i',v,'-vf',f'fps=1/{step},scale=380:-1','-q:v','4',d+'/%04d.jpg'],check=True)
fs=sorted(os.listdir(d));W,H=380,214
for k in range(0,len(fs),30):
    im=Image.new('RGB',(W*5,H*6))
    for i,f in enumerate(fs[k:k+30]):
        a=Image.open(d+'/'+f);t=(int(f[:4])-1)*step+step/2;ImageDraw.Draw(a).text((4,2),f'{t:.0f}s',fill=(255,0,0));im.paste(a,(i%5*W,i//5*H))
    im.save(f'{out}_{k//30}.jpg',quality=85)
print(len(fs))
