# mpatch2.py t0-t1 [...]: re-render time ranges at 30 fps in 2 parallel workers and splice them into out/video.mp4
import sys,subprocess,os,shutil
from PIL import Image
W='/home/claude/xwork/20270102-olympic-rescue'; F=30
R=[tuple(map(float,a.split('-'))) for a in sys.argv[1:]]; fr=sorted({f for a,b in R for f in range(int(a*F),int(b*F)+1)})
ONLY=os.environ.get('STAGE','')
if ONLY!='splice': shutil.rmtree(W+'/patch',ignore_errors=True); os.makedirs(W+'/patch')
env=dict(os.environ,FONT_DIR='/home/claude/shorts-autopilot/explainer/fonts')
ps=[] if ONLY=='splice' else [subprocess.Popen(['node','scripts/render.js',W+'/out.render.html',W+'/patch','--w','1080','--h','1920','--test',','.join(f'{f/F:.5f}' for f in fr[k::(1 if os.environ.get('ONE') else 2)])],cwd='/home/claude/shorts-autopilot/explainer',stdout=subprocess.DEVNULL,env=env) for k in ((0,1) if not os.environ.get('ONE') else (0,))]
[p.wait() for p in ps]
if ONLY=='render': sys.exit(0)
names={round(float(n[5:-4])*F):f'{W}/patch/{n}' for n in os.listdir(W+'/patch') if n.startswith('shot_')}; assert all(f in names for f in fr),(len(names),len(fr))
v=W+'/out/video.mp4';r=subprocess.Popen(['ffmpeg','-v','error','-i',v,'-f','rawvideo','-pix_fmt','rgb24','-'],stdout=subprocess.PIPE)
w=subprocess.Popen(['ffmpeg','-y','-v','error','-f','rawvideo','-pix_fmt','rgb24','-s','1080x1920','-r',str(F),'-i','-','-c:v','libx264','-preset','veryfast','-crf','17','-pix_fmt','yuv420p',W+'/out/video_new.mp4'],stdin=subprocess.PIPE)
n=0;S=1080*1920*3
while True:
    b=r.stdout.read(S)
    if len(b)<S: break
    w.stdin.write(Image.open(names[n]).convert('RGB').tobytes() if n in names else b); n+=1
w.stdin.close(); w.wait(); os.replace(W+'/out/video_new.mp4',v); print('patched',len(fr),'of',n)
