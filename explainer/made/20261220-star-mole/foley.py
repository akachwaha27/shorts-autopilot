# real recordings (rubberduck water pack, CC0, from the stickman-video-director library) laid over the synth accents
import json,subprocess,numpy as np,soundfile as sf
W='/home/claude/xwork/20261220-star-mole/';A='/home/claude/stickman-video-director/skills/directing-stickman-videos/assets/b-audio-library/audio/rubberduck-water-40/'
SR=48000; P=json.load(open(W+'phrases.json'))
def w(i,x): return next(q[1] for q in P[i]['words'] if q[0]==x)
fx,sr=sf.read(W+'out/effects_vo.wav',always_2d=True); assert sr==SR; fx=fx.copy()
if fx.shape[1]==1: fx=np.repeat(fx,2,1)
def load(n):
    raw=subprocess.run(['ffmpeg','-v','error','-i',A+n+'.ogg','-f','f32le','-ac','2','-ar',str(SR),'-'],capture_output=True).stdout
    a=np.frombuffer(raw,np.float32).reshape(-1,2).copy(); return a/max(1e-6,np.sqrt((a**2).mean()))*0.1
def put(n,t,db,dur=None,rate=1.0,fade=0.03):
    a=load(n)
    if rate!=1: x=np.arange(0,len(a)-1,rate); a=np.stack([np.interp(x,np.arange(len(a)),a[:,c]) for c in (0,1)],1)
    if dur:
        k=int(dur*SR); a=np.tile(a,(k//len(a)+1,1))[:k]
        f=int(0.12*SR); a[:f]*=np.linspace(0,1,f)[:,None]; a[-f:]*=np.linspace(1,0,f)[:,None]
    i=int(max(0,t)*SR); a=a[:max(0,len(fx)-i)]; fx[i:i+len(a)]+=a*10**(db/20)
ev=[]
def E(what,n,t,db,**k): put(n,t,db,**k); ev.append((round(t,2),what,n))
E('star wriggles in the mud','slime_01',0.05,2); E('finger pokes up','slime_05',0.55,2); E('fingertip jiggles','slime_12',w(0,'contest'),2)
E('star lands on fingertip','slime_07',P[3]['s'],2); E('mole pushes out of the hill','slime_09',P[4]['s']-0.1,3); E('fingers wiggle','slime_03',w(5,'wiggly'),2)
E('star splats on the lens','slime_10',w(7,'touch')-0.02,8); E('splat layer','splash_09',w(7,'touch'),3)
for i in range(12): E('touch %d'%(i+1),'slime_12',w(8,'twelve')-0.12+i/12,1 if i%2 else 3,rate=1+0.05*(i%4))
E('star finds the grub','slime_06',w(9,'feels')-0.1,3); E('tiny two tap','slime_11',w(10,'closer'),2)
for i,k in ((11,'rock'),(11,'root'),(11,'grub')): E('pat '+k,'slime_14',w(i,k)+0.08,4)
E('gulp','slime_08',w(12,'swallowed')-0.05,9,rate=0.8); E('chew','slime_13',w(12,'swallowed')+0.25,3)
E('dive splash','splash_01',P[16]['s']-0.32,10); E('dive splash body','splash_05',P[16]['s']-0.25,7)
E('under water bed','loop_bubbles_02',P[16]['s'],-8,dur=P[20]['s']-P[16]['s']-0.1)
E('bubble blown','bubble_01',w(17,'blows')-0.1,8,rate=0.75); E('bubble touches the worm','bubble_02',w(17,'onto')+0.1,6)
E('bubble sniffed back','bubble_03',w(18,'sniffs'),8,rate=1.25); E('bubble gone','bubble_02',w(18,'back')+0.25,6,rate=1.3)
for i in range(10): E('sniff %d'%(i+1),'bubble_02',P[19]['s']+i*0.1,2,rate=1.2+0.06*(i%3))
E('star offered','slime_04',P[21]['s']+0.2,2)
for i in range(6): E('reach %d'%i,'slime_12',w(21,'what')-0.06+i*0.34,1)
sf.write(W+'out/effects_mix.wav',np.clip(fx,-1,1),SR); json.dump(ev,open(W+'events.json','w'))
