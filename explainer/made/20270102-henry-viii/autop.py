# compare rendered video with the current page scene by scene; print frame ranges of scenes that differ
import subprocess,sys,os,re,numpy as np,shutil
from PIL import Image
W=os.getcwd();c=sys.argv[1];d=f'ch{c}'
o=subprocess.run(['bash','cuts.sh',d],capture_output=True,text=True).stdout
sc=[(float(m[1]),float(m[1])+0) for m in re.finditer(r'^([\d.]+) [\d.]+s',o,re.M)]
st=[a for a,_ in sc]; L=[float(x) for x in re.search(r'^ENDS (.*)',o,re.M)[1].split(',')]
en=st[1:]+[L[-1]+0.1]
T=[]
for a,b in zip(st,en):
    D=b-a
    for q in (.3,.6,.92): T.append(round((a+D*q)*30)/30)
sd=f'{d}/cmp'; shutil.rmtree(sd,ignore_errors=True)
subprocess.run(['node','scripts/render.js',f'{W}/{d}/out.render.html',f'{W}/{sd}','--w','480','--h','270','--test',','.join(f'{t:.4f}' for t in T)],cwd='/home/claude/shorts-autopilot/explainer',stdout=subprocess.DEVNULL,check=True)
p=subprocess.run(['ffmpeg','-v','error','-i',f'{d}/out/video.mp4','-vf','scale=480:270','-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True).stdout
V=np.frombuffer(p,np.uint8).reshape(-1,270,480,3)
N={round(float(n[5:-4])*30):n for n in os.listdir(sd) if n.startswith('shot_')}
R=[]
for i,(a,b) in enumerate(zip(st,en)):
    m=0
    for q in range(3):
        f=round(T[i*3+q]*30); im=np.asarray(Image.open(f'{sd}/{N[f]}').convert('RGB').resize((480,270))).astype(int); df=np.abs(im-V[min(f,len(V)-1)].astype(int)).mean(2); m=max(m,(df>45).mean()*100)
    if m>float(os.environ.get("TH","0.35")): R.append((max(0,round(a*30)-1),min(len(V),round(b*30)+12),round(m,1)))
M=[]
for a,b,_ in R:
    if M and a<=M[-1][1]: M[-1][1]=max(b,M[-1][1])
    else: M.append([a,b])
print(c,len(st),'scenes;',R,file=sys.stderr); print(' '.join(f'{a}-{b}' for a,b in M))
