# real recordings (stickman-video-director library) + the music envelope for 20261230-dog-spin
import json,subprocess,numpy as np,soundfile as sf
W='/home/claude/xwork/20261230-dog-spin/';A='/home/claude/svd/skills/directing-stickman-videos/assets/b-audio-library/audio/'
SR=48000; P=json.load(open(W+'phrases.json')); P=P if isinstance(P,list) else P['phrases']; CU,DUR=json.load(open(W+'cuts.json')); CU=dict(CU)
BOOST=json.load(open(W+'boost.json')) if __import__('os').path.exists(W+'boost.json') else {}
def w(i,x,n=0): return [q[1] for q in P[i]['words'] if q[0]==x][n]
fx,sr=sf.read(W+'out/effects_vo.wav',always_2d=True); assert sr==SR; fx=fx.copy()
if fx.shape[1]==1: fx=np.repeat(fx,2,1)
L=int(DUR*SR)+SR
if len(fx)<L: fx=np.pad(fx,((0,L-len(fx)),(0,0)))
def raw(n):
    r=subprocess.run(['ffmpeg','-v','error','-i',A+n,'-f','f32le','-ac','2','-ar',str(SR),'-'],capture_output=True).stdout
    a=np.frombuffer(r,np.float32).reshape(-1,2).copy(); assert len(a),n; return a
def load(n):
    a=raw(n); k=np.where(np.abs(a).max(1)>0.02*np.abs(a).max())[0]; return a[k[0]:k[-1]+1]
ev=[]
def E(what,n,t,db,dur=None,rate=1.0):
    a=load(n)
    if rate!=1: x=np.arange(0,len(a)-1,rate); a=np.stack([np.interp(x,np.arange(len(a)),a[:,c]) for c in (0,1)],1)
    if dur and len(a)>dur*SR: a=a[:int(dur*SR)]
    f=max(1,min(len(a)//3,int(0.05*SR))); a[-f:]*=np.linspace(1,0,f)[:,None]
    b=np.pad(a,((0,max(0,12000-len(a))),(0,0))); cs=np.concatenate([[0],np.cumsum((b**2).mean(1))]); q=np.sqrt((cs[12000:]-cs[:-12000]).max()/12000)
    key='%.2f %s'%(t,what); db=db+BOOST.get(key,0)
    g=min(10**((-21+(db-4)*0.9)/20)/max(1e-6,q),0.85/np.abs(a).max()*min(5,10**(BOOST.get(key,0)/20)))
    i=int(max(0,t)*SR); a=a[:max(0,len(fx)-i)]; fx[i:i+len(a)]+=a*g; ev.append((round(t,2),what,n,key))
def air(t,d,db):
    n=int(d*SR); r=np.random.default_rng(int(t*100)).normal(size=n); r=np.convolve(r,np.ones(14)/14,'same')*np.sin(np.linspace(0,np.pi,n))**2; r*=10**((-21+(db-4)*0.9)/20)/np.sqrt((r**2).mean()); i=int(t*SR); r=r[:len(fx)-i]; fx[i:i+len(r)]+=r[:,None]
K='kenney-impact/';R='kenney-rpg/';N='antoine-nature/Nature Sounds Pack/';D='pauliuw-dog/Dog/';SW='artisticdude-swishes/swish-%d.wav';SI='kenney-interface/switch_00%d.ogg';SQ='bart-squeak-toys/squeak toy/squeak toy - squeak%d.wav'
def steps(t0,n,dt,db=3,kind='carpet',rate=1.3):
    for i in range(n): E('paw step',K+'footstep_%s_00%d.ogg'%(kind,(0,1,3,1)[i%4]),t0+i*dt,db,rate=rate)
def grass(t0,n,dt,db=4):
    for i in range(n): E('paw on grass',N+'Footstep/FootstepGrass0%d.wav'%(i%9+1),t0+i*dt,db,dur=0.3)
# 0 hook: paws pad round the rug
steps(0.02,7,0.24,3); E('happy pant',D+'Dog 1.wav',0.1,3,dur=0.8)
E('dizzy swish',SW%3,CU['dizzy']-0.03,7); E('slide whistle down','joedeshon-slide-whistle/79671__joedeshon__slide-whistle-down-01.wav',w(0,'down')-0.1,6,dur=1.0,rate=1.2)
steps(CU['rug']+0.05,6,0.26,4); E('lumps squish',K+'impactSoft_medium_001.ogg',w(1,'lumpy'),7); 
for i in range(3): E('boing x3',('ez-boings/bing_01_0.mp3','ez-boings/bung_01.mp3','ez-boings/bing_02.mp3')[i],w(1,'triples')+i*0.12,7,dur=0.4)
# rewind
E('record scratch','record-scratch/160909__raccoonanimator__scratch-speed.wav',CU['rewind']+0.02,8,dur=0.9); E('reel clatter',R+'metalClick.ogg',CU['rewind']+0.5,6)
# no beds
E('wind',N+'Ambient/AmbientNatureOutside.wav',CU['nobed'],2,dur=2.6); E('sign pops',SI%4,w(3,'comfy')-0.15,9); E('boing on beds','aeva-boing/boing.flac',w(3,'beds')-0.02,6,dur=0.6,rate=1.3)
# grass, leaves, dirt
E('grass rustle',N+'Foliage/Foliage01.wav',w(4,'grass')-0.05,6,dur=0.7); E('leaves fall',N+'Foliage/Foliage03.wav',w(4,'leaves')-0.05,5,dur=0.8); E('dirt thud',K+'impactSoft_heavy_002.ogg',w(4,'dirt')-0.08,8)
# circles + stamping
grass(CU['circle']+0.05,6,0.25,4); E('grass swish',N+'Foliage/Foliage04.wav',w(5,'circles'),5,dur=0.6)
for i in range(4): E('stamp thump',K+'impactSoft_heavy_00%d.ogg'%(i%3),CU['stamp']+0.2+i*0.4,8); 
E('nest ding',K+'impactBell_heavy_000.ogg',w(6,'nest')-0.06,4,dur=0.8,rate=1.6)
# sticks and stones
E('paw swipe',SW%5,w(7,'pushed')-0.08,6); E('stick flies (wood)',K+'impactWood_light_002.ogg',w(7,'pushed')+0.35,8); E('stone clack',K+'impactPlate_light_002.ogg',w(7,'pushed')+0.45,8)
# snakes and bugs
E('rustle',N+'Foliage/Foliage02.wav',CU['snakes']+0.05,4,dur=0.6); E('alarm eyes',K+'impactBell_heavy_001.ogg',w(8,'spotted')-0.04,6,dur=0.6,rate=2.0); E('snake zips off',SW%7,w(8,'spotted')+0.12,5); grass(w(8,'spotted')+0.15,4,0.09,3)
# cold night -> warm nest
E('cold wind',N+'Ambient/AmbientNatureNightRainy.wav',CU['cold'],2,dur=2.3)
for i in range(10): E('teeth chatter',K+'impactPlate_light_00%d.ogg'%(i%4),w(9,'cold')+0.05+i*0.07,4,dur=0.08,rate=1.6)
E('curl up, grass crunch',N+'Foliage/Foliage05.wav',CU['warm']+0.02,6,dur=0.8); E('sleepy sigh',D+'Sad Dog.wav',w(9,'kept'),3,dur=0.9)
# routine on the pillow
E('toy squeak',SQ%1,w(10,'routine')-0.08,8,dur=0.5); steps(CU['routine']+0.1,6,0.28,3)
E('pillow puff',K+'impactSoft_medium_000.ogg',CU['pillow']+0.03,7); E('rimshot','kevin-rimshot/kdum-keesh.wav',w(11,'pillow')+0.4,6,dur=0.6)
# proof
E('window shade rolls',R+'creak3.ogg',CU['proof']+0.02,6,dur=0.4,rate=1.5); E('shade snaps',R+'bookClose.ogg',CU['proof']+0.3,7)
for i in range(6): E('count tick',SI%(i%7+1),w(13,'sixtytwo')-0.5+i*0.09,6,dur=0.1)
E('62 lands',K+'impactPunch_medium_001.ogg',w(13,'sixtytwo'),8); E('pen gate',R+'metalLatch.ogg',CU['pen']+0.05,7); E('gate clank',K+'impactMetal_light_002.ogg',CU['pen']+0.2,5)
# the test
E('rug unrolls',R+'cloth2.ogg',w(14,'smooth')-0.1,7); E('one dog spins',SW%2,w(15,'spun')-0.1,6); E('bar rises',SI%5,w(15,'spun'),6)
E('lumpy rug flop',R+'clothBelt.ogg',w(16,'lumpy')-0.1,7); E('lumps boing','ez-boings/bung_01.mp3',w(16,'shaggy'),6,dur=0.4)
for i in range(3): E('spins whoosh',SW%(i+1),w(17,'more')+i*0.1,6)
E('bar slams up',K+'impactPunch_heavy_001.ogg',w(17,'spun'),9); E('digging scratch',R+'cloth4.ogg',w(17,'dug')-0.05,6); E('dig again',R+'cloth1.ogg',w(17,'dug')+0.25,6)
E('NEARLY 3x stamp',K+'impactPunch_heavy_002.ogg',w(17,'spun')+0.2,9)
# not weird, making the bed
steps(CU['weird']+0.05,6,0.26,3); E('NOPE stamp',K+'impactPunch_heavy_000.ogg',w(18,'weird')+0.12,9)
E('blanket shake',R+'cloth3.ogg',CU['makebed']+0.05,7); E('blanket flap',R+'cloth1.ogg',CU['makebed']+0.4,6); E('flop on pillow',K+'impactSoft_heavy_001.ogg',w(19,'bed')+0.02,9); E('content sigh',D+'Dog 2.wav',w(19,'bed')+0.35,4,dur=0.8)
# the question
for k in range(1,5):
    tk=CU['ask']+(k-0.2)*6.2832/5 if k>1 else CU['ask']+0.05
    if tk<w(20,'your')-0.1: E('spin counter tick',SI%(k+1),tk,8,dur=0.12)
steps(CU['ask']+0.05,4,0.25,4)
E('buttons pop',SI%6,w(20,'flops')-0.1,7); E('bark',D+'Dog Bark 1.wav',P[20]['e']+0.1,6,dur=0.5)
steps(CU['loop']+0.02,2,0.22,3)
pk=np.abs(fx).max(); print('fx peak',pk); fx*=min(1,0.95/pk); sf.write(W+'out/effects_mix.wav',fx[:int(DUR*SR)],SR)
# music: Quirky Dog; silence before the pillow punchline and before the NEARLY 3x proof, lift into the reveal
m=raw('music/bgm-quirky-dog.mp3')[:int(DUR*SR)]; T=np.arange(len(m))/SR
pts=[(0,1),(P[10]['e']+0.05,1),(P[10]['e']+0.15,0),(w(11,'pillow')+0.35,0),(w(11,'pillow')+0.5,1),(P[16]['e']-0.05,1),(P[16]['e']+0.05,0),(w(17,'spun')-0.02,0),(w(17,'spun'),1.2),(P[18]['e'],1.1),(DUR-0.15,1.0),(DUR,0.6)]
m*=np.interp(T,*zip(*pts))[:,None]; sf.write(W+'bed.wav',m,SR); json.dump(ev,open(W+'events.json','w')); print(len(ev),'events')
