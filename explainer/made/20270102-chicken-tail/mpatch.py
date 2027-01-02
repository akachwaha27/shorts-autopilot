# mpatch.py t0-t1 [t0-t1 ...]: re-render time ranges (s) at 60 fps from the current out.render.html and splice them into out/video.mp4
import sys,subprocess,os,shutil
from PIL import Image
W='/home/claude/xwork/20270102-chicken-tail'; F=60
R=[tuple(map(float,a.split('-'))) for a in sys.argv[1:]]; fr=sorted({f for a,b in R for f in range(int(a*F),int(b*F)+1)})
shutil.rmtree(W+'/patch',ignore_errors=True)
subprocess.run(['node','scripts/render.js',W+'/out.render.html',W+'/patch','--w','1080','--h','1920','--test',','.join(f'{f/F:.5f}' for f in fr)],cwd='/home/claude/shorts-autopilot/explainer',stdout=subprocess.DEVNULL,check=True)
names={round(float(n[5:-4])*F):f'{W}/patch/{n}' for n in os.listdir(W+'/patch') if n.startswith('shot_')}; assert all(f in names for f in fr),(len(names),len(fr))
v=W+'/out/video.mp4';r=subprocess.Popen(['ffmpeg','-v','error','-i',v,'-f','rawvideo','-pix_fmt','rgb24','-'],stdout=subprocess.PIPE)
w=subprocess.Popen(['ffmpeg','-y','-v','error','-f','rawvideo','-pix_fmt','rgb24','-s','1080x1920','-r',str(F),'-i','-','-c:v','libx264','-preset','veryfast','-crf','17','-pix_fmt','yuv420p',W+'/out/video_new.mp4'],stdin=subprocess.PIPE)
n=0;S=1080*1920*3
while True:
    b=r.stdout.read(S)
    if len(b)<S: break
    w.stdin.write(Image.open(names[n]).convert('RGB').tobytes() if n in names else b); n+=1
w.stdin.close(); w.wait(); os.replace(W+'/out/video_new.mp4',v); print('patched',len(fr),'of',n)
