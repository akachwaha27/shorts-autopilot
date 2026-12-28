# mpatch.py N f0-f1 [f0-f1 ...] : re-render frame ranges of chapter N from its current out.render.html and splice them into out/video.mp4 in one pass
import sys,subprocess,os,shutil,numpy as np
from PIL import Image
W='/home/claude/xwork/20261228-prohibition';c=sys.argv[1];d=f'{W}/ch{c}';R=[tuple(map(int,a.split('-'))) for a in sys.argv[2:]];fr=sorted({f for a,b in R for f in range(a,b)})
shutil.rmtree(d+'/patch',ignore_errors=True);T=','.join(f'{f/30:.4f}' for f in fr)
subprocess.run(['node','scripts/render.js',d+'/out.render.html',d+'/patch','--w','1920','--h','1080','--test',T],cwd='/home/claude/shorts-autopilot/explainer',stdout=subprocess.DEVNULL,check=True)
P={f:f'{d}/patch/shot_{float(f"{f/30:.4f}"):g}.jpg' for f in fr}
names={round(float(n[5:-4])*30):f'{d}/patch/{n}' for n in os.listdir(d+'/patch') if n.startswith('shot_')}; assert all(f in names for f in fr),len(names)
v=d+'/out/video.mp4';r=subprocess.Popen(['ffmpeg','-v','error','-i',v,'-f','rawvideo','-pix_fmt','rgb24','-'],stdout=subprocess.PIPE);w=subprocess.Popen(['ffmpeg','-y','-v','error','-f','rawvideo','-pix_fmt','rgb24','-s','1920x1080','-r','30','-i','-','-c:v','libx264','-preset','veryfast','-crf','17','-pix_fmt','yuv420p',d+'/out/video_new.mp4'],stdin=subprocess.PIPE)
n=0;S=1920*1080*3
while True:
    b=r.stdout.read(S)
    if len(b)<S: break
    w.stdin.write(Image.open(names[n]).convert('RGB').tobytes() if n in names else b);n+=1
w.stdin.close();w.wait();os.replace(d+'/out/video_new.mp4',v);print('ch',c,'patched',len(fr),'of',n,flush=True)
