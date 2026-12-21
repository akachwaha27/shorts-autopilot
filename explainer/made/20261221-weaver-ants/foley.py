# real recordings (stickman-video-director library) laid over the synth accents
import json,subprocess,sys,numpy as np,soundfile as sf
W='/home/claude/xwork/20261221-weaver-ants/';A='/home/claude/svd/skills/directing-stickman-videos/assets/b-audio-library/audio/'
SR=48000; P=json.load(open(W+'phrases.json'))
def w(i,x,n=0): return [q[1] for q in P[i]['words'] if q[0]==x][n]
fx,sr=sf.read(W+'out/effects_vo.wav',always_2d=True); assert sr==SR; fx=fx.copy()
if fx.shape[1]==1: fx=np.repeat(fx,2,1)
def load(n):
    raw=subprocess.run(['ffmpeg','-v','error','-i',A+n,'-f','f32le','-ac','2','-ar',str(SR),'-'],capture_output=True).stdout
    a=np.frombuffer(raw,np.float32).reshape(-1,2).copy(); assert len(a),n
    k=np.where(np.abs(a).max(1)>0.02*np.abs(a).max())[0]; a=a[k[0]:k[-1]+1]
    e=np.abs(a).max(1); r=np.sqrt((a[e>0.1*e.max()]**2).mean()); return a/max(1e-6,r)*0.1
ev=[]
def E(what,n,t,db,dur=None,rate=1.0):
    a=load(n)
    if rate!=1: x=np.arange(0,len(a)-1,rate); a=np.stack([np.interp(x,np.arange(len(a)),a[:,c]) for c in (0,1)],1)
    if dur and len(a)>dur*SR: a=a[:int(dur*SR)]
    f=min(len(a)//3,int(0.03*SR)); a[-f:]*=np.linspace(1,0,f)[:,None]
    q=np.sqrt((np.pad(a[:12000],((0,max(0,12000-len(a))),(0,0)))**2).mean()); gn=10**((-21+(db-4)*0.9)/20)/max(1e-6,q); gn=min(gn,0.85/np.abs(a).max()); i=int(max(0,t)*SR); a=a[:max(0,len(fx)-i)]; fx[i:i+len(a)]+=a*gn; ev.append((round(t,2),what,n))
C='owlish-home-202/Cloth/Cloth_0%d.wav'; ST='owlish-home-202/Paper & Stationery/Stationery_%02d.wav'; SL='rubberduck-water-40/slime_%02d.ogg'; K='kenney-impact/'; SQ='bart-squeak-toys/squeak toy/squeak toy - squeak%d.wav'
def leaf(t,db=2,k=1): E('leaf rustle',C%k,t,db,dur=0.6,rate=1.25)
# hook: silk laid on leaf, baby squeak, glue gun trigger
E('silk pressed on the leaf',SL%1,0.02,4); E('silk stitch',SL%12,0.5,3); E('silk stitch',SL%5,0.95,3)
E('baby squeaks',SQ%1,w(0,'baby'),1,dur=0.4,rate=1.3); E('trigger clack',K+'impactPlate_light_001.ogg',w(0,'gun')-0.04,5); E('glue squirts',SL%8,w(0,'gun')+0.02,6)
for i in range(5): E('ant step',K+'footstep_wood_00%d.ogg'%i,3.25+i*0.24,-1,rate=1.6)
leaf(4.6,3,2); leaf(6.05,3,3)
E('leaf bends','kenney-rpg/creak1.ogg',7.0,3,dur=1.1); E('leaf springs back','aeva-boing/boing.flac',w(3,'fold')-0.12,8,dur=1.0); E('whoosh of the ant','artisticdude-swishes/swish-7.wav',w(3,'fold')-0.05,5)
for i in range(3): E('ant lands in line',K+'impactPunch_medium_00%d.ogg'%i,8.6+i*0.25,1,rate=1.5)
E('jaws clamp',K+'impactWood_light_002.ogg',w(4,'waist')-0.05,7); E('clamp layer','kenney-rpg/clothBelt.ogg',w(4,'waist'),4)
E('leaves dragged','kenney-rpg/creak2.ogg',w(5,'pull')-0.05,4,dur=1.3); leaf(11.5,4,4); E('strain','kenney-rpg/creak3.ogg',13.0,3,dur=1.2)
E('weight board drops',K+'impactWood_heavy_001.ogg',w(6,'hundred')+0.02,7); E('rope creaks','kenney-rpg/creak1.ogg',w(6,'hundred')+0.3,2,dur=1.2,rate=0.8)
leaf(17.45,4,5); E('leaf edges clap','kenney-rpg/bookClose.ogg',w(7,'touch')-0.03,8); E('edge layer',C%6,w(7,'touch'),4,dur=0.5)
E('heads turn','artisticdude-swishes/swish-3.wav',w(7,'whos'),2); E('heads turn','artisticdude-swishes/swish-5.wav',w(7,'glue')-0.1,2)
for i in range(7): E('empty bottle shake',K+'impactPlate_light_00%d.ogg'%(i%5),w(8,'grownups')+i*0.16,1,rate=0.8)
E('baby lands on the podium',K+'impactWood_medium_001.ogg',w(9,'baby')-0.06,7); E('proud squeak',SQ%2,w(9,'can')+0.05,3,dur=0.45,rate=1.25)
E('lifted',C%7,w(10,'pick'),4,dur=0.4,rate=1.3); E('squeak',SQ%3,w(10,'up'),1,dur=0.3,rate=1.4)
import math
t0=w(10,'tap')-0.08
for i in range(5): E('antenna tap',K+'impactWood_light_00%d.ogg'%i,t0+(math.pi/2+i*math.pi)/11,7,rate=1.3)
E('silk pours out',SL%10,w(11,'out')-0.05,8,dur=1.0,rate=0.8); E('silk layer','rubberduck-water-40/bubble_01.ogg',w(11,'out'),5)
for j,(a,n) in enumerate((('left',0),('right',0),('left',1),('right',1))): E('dab %d'%j,SL%(6+j%3),w(12,a,n),6); E('swing','artisticdude-swishes/swish-%d.wav'%(2+j),w(12,a,n)-0.08,3)
for i in range(4): E('cocoon wrapped',C%(i+1),P[13]['s']+0.05+i*0.42,3,dur=0.45,rate=1.4)
leaf(P[13]['e']+0.12,2,3)
for i in range(6): E('silk wall layer',C%(i%7+1),P[15]['s']+i*0.22,3,dur=0.3,rate=1.5)
E('nests done',K+'impactBell_heavy_000.ogg',w(16,'hundred')+0.15,1,dur=0.8,rate=1.5)
E('page of history','kenney-rpg/bookFlip2.ogg',P[17]['s']-0.1,9); leaf(w(17,'put'),5,2); E('nest set on the branch',K+'impactWood_medium_003.ogg',w(17,'nests')+0.1,5)
for i in range(6): E('ants run out',K+'footstep_grass_00%d.ogg'%(i%5),w(17,'nests')+0.3+i*0.14,1,rate=1.5)
E('bodyguards land',K+'impactPunch_heavy_001.ogg',P[18]['s']+0.02,6); E('bug flees','artisticdude-swishes/swish-9.wav',w(18,'bodyguards')+0.05,5)
E('hammer hit',K+'impactMining_002.ogg',w(19,'tool')+0.1,8); E('hammer layer',K+'impactWood_heavy_003.ogg',w(19,'tool')+0.1,5)
E('alarm clock ding',K+'impactBell_heavy_002.ogg',w(19,'your'),1,dur=0.4,rate=1.8); E('torch click',K+'impactPlate_medium_001.ogg',w(19,'brother'),4); E('umbrella flap',C%5,w(19,'sister'),7,dur=0.4,rate=1.3); E('hammer pop',K+'impactWood_medium_002.ogg',w(19,'be'),5)
pk=np.abs(fx).max(); print('fx peak',pk); fx*=min(1,0.95/pk)
sf.write(W+'out/effects_mix.wav',fx,SR); json.dump(ev,open(W+'events.json','w')); print(len(ev),'events')
