# real recordings (stickman-video-director library) over tiny synth accents, plus the music envelope
import json,subprocess,numpy as np,soundfile as sf
W='/home/claude/xwork/20261221-spy-cat/';A='/home/claude/svd/skills/directing-stickman-videos/assets/b-audio-library/audio/'
SR=48000; P=json.load(open(W+'phrases.json')); P=P if isinstance(P,list) else P['phrases']; CU,DUR=json.load(open(W+'cuts.json')); CU=dict(CU)
def w(i,x,n=0): return [q[1] for q in P[i]['words'] if q[0]==x][n]
fx,sr=sf.read(W+'out/effects_vo.wav',always_2d=True); assert sr==SR; fx=fx.copy()
if fx.shape[1]==1: fx=np.repeat(fx,2,1)
def raw(n):
    r=subprocess.run(['ffmpeg','-v','error','-i',A+n,'-f','f32le','-ac','2','-ar',str(SR),'-'],capture_output=True).stdout
    a=np.frombuffer(r,np.float32).reshape(-1,2).copy(); assert len(a),n; return a
def load(n):
    a=raw(n); k=np.where(np.abs(a).max(1)>0.02*np.abs(a).max())[0]; a=a[k[0]:k[-1]+1]; return a
ev=[]
def E(what,n,t,db,dur=None,rate=1.0):
    a=load(n)
    if rate!=1: x=np.arange(0,len(a)-1,rate); a=np.stack([np.interp(x,np.arange(len(a)),a[:,c]) for c in (0,1)],1)
    if dur and len(a)>dur*SR: a=a[:int(dur*SR)]
    f=max(1,min(len(a)//3,int(0.05*SR))); a[-f:]*=np.linspace(1,0,f)[:,None]
    b=np.pad(a,((0,max(0,12000-len(a))),(0,0))); cs=np.concatenate([[0],np.cumsum((b**2).mean(1))]); q=np.sqrt((cs[12000:]-cs[:-12000]).max()/12000); g=min(10**((-21+(db-4)*0.9)/20)/max(1e-6,q),0.85/np.abs(a).max())
    i=int(max(0,t)*SR); a=a[:max(0,len(fx)-i)]; fx[i:i+len(a)]+=a*g; ev.append((round(t,2),what,n))
def air(t,d,db):
    n=int(d*SR); r=np.random.default_rng(int(t*100)).normal(size=n); r=np.convolve(r,np.ones(14)/14,'same')*np.sin(np.linspace(0,np.pi,n))**2; r*=10**((-21+(db-4)*0.9)/20)/np.sqrt((r**2).mean()); i=int(t*SR); r=r[:len(fx)-i]; fx[i:i+len(r)]+=r[:,None]
K='kenney-impact/';R='kenney-rpg/';C='kerzoven-cat/';SW='artisticdude-swishes/swish-%d.wav';SI='kenney-interface/switch_00%d.ogg';D='looneybits-car-door/';G='looneybits-engine-start/'
def steps(t0,n,dt,db=2,k='carpet'):
    for i in range(n): E('paw step',K+'footstep_%s_00%d.ogg'%(k,(0,1,3)[i%3]),t0+i*dt,db,rate=1.3)
E('mic switch',SI%1,0.02,5); E('cat meow',C+'cat_softmew.wav',0.12,4,dur=1.0)
for i in range(4): E('coins',R+'handleCoins%s.ogg'%('' if i%2 else '2'),CU['cash']+i*0.3,6)
E('money bag lands',R+'clothBelt.ogg',CU['cash'],6)
E('MEOW',C+'cat_mewpurr.wav',w(0,'cat')+0.08,10,dur=0.7)
E('line-up lamp',SI%3,CU['lineup']+0.02,7); E('camera swish',SW%4,CU['halo']-0.05,4); E('halo bell',K+'impactBell_heavy_000.ogg',CU['halo']+0.04,4,dur=0.9,rate=1.9)
E('tv knob',SI%5,CU['tv']+0.02,8); E('tv knob',SI%6,w(2,'1960s')-0.05,7); E('tv case',K+'impactWood_medium_001.ogg',w(2,'1960s'),4)
E('table bump',K+'impactWood_light_002.ogg',CU['vet']+0.05,5); E('mic squeezed in','bart-squeak-toys/squeak toy/squeak toy - squeak1.wav',w(3,'microphone')+0.1,3,dur=0.5); E('mic pops out','aeva-boing/boing.flac',w(3,'ear')-0.1,6,dur=0.7,rate=1.4); E('mic metal',K+'impactMetal_light_001.ogg',w(3,'ear')-0.1,5)
E('radio strapped on',K+'impactMetal_medium_001.ogg',w(4,'radio')+0.05,8); E('latch',R+'metalLatch.ogg',w(4,'radio')+0.3,6); E('dial',SI%2,w(4,'its'),5)
E('wire pulled',R+'creak1.ogg',w(5,'antenna'),3,dur=1.0,rate=1.6); E('tail tip clicks',R+'metalClick.ogg',w(5,'tail')+0.1,13)
E('button',SI%4,w(6,'beep')-0.03,8); steps(w(6,'left')-0.3,5,0.13,3); E('button',SI%4,w(7,'another')+0.03,8); steps(w(7,'right')-0.3,4,0.13,3)
for i in range(4): E('shoe on street',K+'footstep_carpet_00%d.ogg'%((0,1,3)[i%3]),CU['strut']+0.1+i*0.25,6)
E('sunglasses gleam',K+'impactBell_heavy_002.ogg',w(8,'spy')+0.02,5,dur=0.6,rate=2.1); E('rimshot','kevin-rimshot/kdum-keesh.wav',w(8,'spy')+0.24,5,dur=0.45)
E('box flops',R+'clothBelt2.ogg',CU['box']+0.02,8); E('box thud',K+'impactWood_heavy_001.ogg',CU['box']+0.02,8); E('small mew',C+'cat_mewpurr.wav',w(9,'cat')+0.18,6,dur=0.4)
E('bored lids',R+'creak2.ogg',CU['bored'],3,dur=0.35); steps(CU['off1']+0.05,6,0.13,4)
E('fish swings',SW%2,CU['hungry']+0.02,6); E('hungry meow',C+'cat_mewfood.wav',CU['hungry']-0.4,10); steps(CU['off2'],7,0.11,4); E('leash yank',SW%9,CU['off2']+0.05,3)
E('van engine',G+'generic_car_startengine.wav',CU['van']+0.02,6,dur=1.9); E('van door',D+'door_opening.wav',P[13]['e']+0.05,8); steps(P[13]['e']+0.3,3,0.2,5)
E('crickets of a whisper: cloth',R+'cloth2.ogg',CU['bench']+0.05,6); E('binoculars',SI%7,CU['binoc'],8)
E('desk tap',K+'impactWood_medium_000.ogg',CU['ex1']+0.05,7)
E('taxi horn','antum-bicycle-horn/bicycle-horn-1.wav',CU['taxi']+0.03,8,dur=0.6,rate=0.75); E('taxi engine',G+'generic_car_startengine_1.wav',CU['taxi'],5,dur=1.0,rate=1.2); air(CU['gulp']-0.1,0.75,6)
E('iris shuts',R+'doorClose_1.ogg',P[14]['e']-0.05,7)
E('fist on desk',K+'impactWood_heavy_003.ogg',w(15,'never')-0.02,10); E('desk rattle',K+'impactPlate_light_001.ogg',w(15,'never')+0.02,5); E('stamp',K+'impactPunch_heavy_001.ogg',CU['never']+0.13,10); E('stamp paper',R+'bookClose.ogg',CU['never']+0.13,7)
E('gear pops out','aeva-boing/boing.flac',w(16,'took'),6,dur=0.6,rate=1.2)
for i,n in enumerate((R+'metalPot1.ogg',K+'impactMetal_light_003.ogg',R+'metalClick.ogg')): E('gear lands in box',n,w(16,'took')+0.5+i*0.15,8)
E('purr',C+'cat_purractive_loop.wav',CU['chair']+0.02,7,dur=1.2); E('party cheer','expl0it3r-applause/applause-clapping-church-crowd-immersive.wav',CU['cake'],5,dur=1.9); E('happy mew',C+'cat_mewpurr2.wav',P[17]['e']+0.03,6,dur=0.75)
E('shrug cloth',R+'cloth3.ogg',CU['split']+0.03,7)
for i in range(6): E('calendar page',R+'bookFlip%d.ogg'%(i%3+1),CU['y67']+i*0.07,6,dur=0.14)
E('file dropped',R+'bookPlace1.ogg',CU['quit']+0.05,6); E('CANCELLED stamp',K+'impactPunch_heavy_002.ogg',w(18,'gave')+0.06,11); E('stamp layer',K+'impactWood_heavy_002.ogg',w(18,'gave')+0.06,8)
E('memo slides out',R+'bookOpen.ogg',w(19,'big')-0.1,7); E('drum roll','kevin-rimshot/4-second roll.wav',P[19]['e']+0.02,5,dur=0.85)
for x in ('cats','can','trained'): E('type hit',K+'impactPlate_medium_00%d.ogg'%(1),w(20,x),5,dur=0.2,rate=1.4)
steps(CU['walk'],5,0.14,4); E('cat flops',K+'impactSoft_heavy_001.ogg',w(20,'distances')+0.22,9); E('slow clap','expl0it3r-applause/applause-clapping-church-crowd-immersive.wav',P[20]['e']-0.05,8,dur=0.6)
E('cash register bell',K+'impactBell_heavy_003.ogg',w(21,'twenty'),5,dur=0.7,rate=2.0); E('receipt coins',R+'handleCoins.ogg',w(21,'dollars'),6)
E('phone lifted',R+'metalPot2.ogg',CU['ask']+0.02,5,dur=0.3); E('last meow',C+'cat_softmew.wav',P[22]['e']+0.05,7,dur=1.0)
pk=np.abs(fx).max(); print('fx peak',pk); fx*=min(1,0.95/pk); sf.write(W+'out/effects_mix.wav',fx,SR)
# music: Sneaky Snitch, silent beats before the box gag and after the iris, lifted into the mid-point
m=raw('music/bgm-sneaky-snitch.mp3')[:int(DUR*SR)]; T=np.arange(len(m))/SR
pts=[(0,1),(P[8]['e']+0.02,1),(P[8]['e']+0.12,0),(CU['bored']-0.05,0),(CU['bored'],1.1),(P[14]['e']-0.1,1.1),(P[14]['e'],0),(P[15]['s'],0),(P[15]['s']+0.1,1),(P[19]['e'],1),(P[19]['e']+0.08,0),(CU['walk'],0),(CU['walk']+0.05,1.15),(DUR-0.15,1.0),(DUR,0.6)]
m*=np.interp(T,*zip(*pts))[:,None]; sf.write(W+'bed.wav',m,SR); json.dump(ev,open(W+'events.json','w')); print(len(ev),'events')
