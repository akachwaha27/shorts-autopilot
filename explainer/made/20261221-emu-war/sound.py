# sound.py N... : music.wav (emotion-following library music) + foley.wav (real recordings + modelled sounds spotted from spot.json) per chapter
import json, sys, os, subprocess, glob, numpy as np, soundfile as sf
W = '/home/claude/xwork/20261221-emu-war'; SR = 48000; A = W + '/lib/audio/'
M = {'marty':'marty-gots-a-plan','snitch':'sneaky-snitch','invest':'investigations','weasel':'scheming-weasel-faster','sad':'heartbreaking','morning':'morning','decis':'decisions','armies':'five-armies','hitman':'hitman','sneakadv':'sneaky-adventure','jaunty':'jaunty-gumption','meatball':'meatball-parade','teller':'teller-of-the-tales','lemon':'easy-lemon','carefree':'carefree','quirky':'quirky-dog','volatile':'volatile-reaction','dark':'darkest-child','merry':'merry-go','impact':'impact-moderato'}
# sec = (line prefix, track, gain dB); sil = (line, word): music cut ~1 s before it; peak = (from line, to line) +2.5 dB
PLAN = {
 1: dict(sec=[(0,'marty',0),("But here's the part",'decis',0),("It's 1918",'morning',0),('So it made an offer','lemon',0),('Then they got there','invest',-1),('So, quietly','sad',-1),('But some of them','lemon',0),('And not one of them','snitch',1)],
   sil=[('The birds won.',None),("And it isn't the emus.",None),("They'd built a restaurant.",None)], peak=[("They'd actually done it.",'And not one of them')]),
 2: dict(sec=[(0,'volatile',-2),('So the prime minister','meatball',0),("Because these men",'morning',0),('And then, with the seed','decis',1),('And that year, of all','lemon',1),('Because half the world','dark',0),('Imagine your boss','jaunty',0),('By one estimate','sad',-1),('In Campion, though','decis',0),('In 1932, wheat farmers','marty',0),('Maybe Western Australia','sneakadv',0),("And it's that same",'dark',2)],
   sil=[('And then, with the seed','senate'),('And nobody wanted it.',None),("and notices that the",'moving')], peak=[('And that year, of all','And nobody wanted it.')]),
 3: dict(sec=[(0,'quirky',0),("The farmers knew them",'sneakadv',0),('About twenty thousand','volatile',-1),('And through the holes','weasel',0),('So they sent in the boys','merry',0),('Then a settler named','invest',0),("He'd also held this",'sad',-1),('He said yes.','marty',0),('Now do the maths','snitch',0)],
   sil=[('About twenty thousand',None),('It was the machine gun.',None),("That's one bullet",None)], peak=[('About twenty thousand','They ate the wheat')]),
 4: dict(sec=[(0,'jaunty',0),('Major Gwynydd','impact',0),('And then it rained.','snitch',0),('Finally, on the second','merry',1),('McMurray lined them','decis',0),("They didn't run away",'weasel',2),('The newspapers were','carefree',0),('That evening','sad',-1),("But Meredith wasn't",'invest',0),('So on the fourth','dark',0),('A head came over','decis',2)],
   sil=[('He opened fire.',None),('Nine.',None),('And he gave the order.',None)], peak=[("They didn't run away",'They tried again'),('By most accounts','And he gave the order.')]),
 5: dict(sec=[(0,'decis',1),('So let','snitch',0),('Now, the soldiers','sneakadv',0),('So Meredith changed','hitman',0),('Then a local farmer','weasel',1),('By the eighth','carefree',0),('And Meredith?','teller',0),('But the emus weren','decis',0)],
   sil=[('And the gun jammed.',None),('And he never fired',None),('and went straight',None),('Tanks.',None)], peak=[('The truck tore after','And he never fired'),('If we had a military','Tanks.')]),
 6: dict(sec=[(0,'impact',0),('By the end of that day','merry',0),('Poor George','snitch',0),('Unless you lived','sad',-1),('And this time, somebody','lemon',0),('Emu war again','marty',0),('Not everybody was','teller',-1),('But out in the wheat','sneakadv',0),('Then, on the tenth','invest',0),('Nine hundred and eighty','decis',1),("So let's do the maths",'quirky',0),('The newsreel','carefree',1),('The war was over','snitch',0)],
   sil=[('Unless you lived',None),('Nine hundred and eighty',None),('That leaves nineteen',None),("And that's when the bill",None)], peak=[('Nine hundred and eighty','Not about ten')]),
 7: dict(sec=[(0,'quirky',0),('And one side still','impact',0),('In 1934, the farmers','snitch',0),('A bounty, so much','sad',-2),('And that vote','jaunty',0),('And Major Meredith','carefree',0),('So, who beat','decis',0),('A war takes','volatile',1),('Look at that chain','teller',0),('And that brings me','sad',-1),('And the emus?','marty',1),('So if you ever stand','morning',0),('Subscribe, because','marty',1)],
   sil=[('They refused.',None),('Two out of three',None),('Look at that chain',None),('And the emus?',None),('Looking for a restaurant.',None)], peak=[('A war takes','Look at that chain'),('something tall','Looking for a restaurant.')]),
}
def load(f, st=2):
    o = subprocess.run(['ffmpeg','-v','error','-i',f,'-f','f32le','-ac',str(st),'-ar',str(SR),'-'],capture_output=True).stdout
    return np.frombuffer(o,np.float32).reshape(-1,st).astype(np.float64)
rms = lambda a: np.sqrt(np.mean(a**2))+1e-9
C_ = {}
def rec(name, lvl=0.1):
    if name not in C_:
        f = glob.glob(A+'**/'+name, recursive=True)[0]; C_[name] = load(f)
    x = C_[name]; return x/rms(x)*lvl
rng = np.random.default_rng(11)
def lp(x, k): c = np.cumsum(np.vstack([np.zeros((k,x.shape[1])),x]),0); return (c[k:]-c[:-k])/k
def noise(n): return rng.standard_normal((n,2))
def shot():  # one Lewis round: crack + low thump + short tail
    n=int(0.16*SR); t=np.arange(n)/SR; x=noise(n)*np.exp(-t*60)[:,None]*0.9+lp(noise(n),24)*np.exp(-t*22)[:,None]*2.2; x+= (np.sin(2*np.pi*(95*t-120*t*t))*np.exp(-t*26))[:,None]*0.9; return x
def main(c):
    ph=json.load(open(f'{W}/ch{c}/phrases_shift.json')); sp=json.load(open(f'{W}/ch{c}/spot.json')); D=sp['D']+0.5; n=int(D*SR)
    def T(p,w=None):
        if isinstance(p,(int,float)): return float(p)
        for q in ph:
            if q['text'].startswith(p):
                if w:
                    for ww,tt in q['words']:
                        if ww==w: return tt
                    print('WARN word',c,p,w)
                return q['s']
        print('WARN line',c,p); return None
    P=PLAN[c]; secs=sorted((T(p),m,g) for p,m,g in P['sec'] if T(p) is not None); out=np.zeros((n,2)); X=int(1.2*SR); used={}
    for i,(s0,m,g) in enumerate(secs):
        a=int(max(0,s0-0.6)*SR); b=int(min(D,secs[i+1][0]+0.6)*SR) if i+1<len(secs) else n; tr=rec('bgm-'+M[m]+'.mp3',0.05); off=used.get(m,int(1.0*SR)); L=b-a; seg=np.concatenate([tr[off:]]+[tr]*(1+L//len(tr)))[:L]; used[m]=(off+L)%len(tr)
        # keep each section at one loudness (tracks have quiet intros)
        seg=seg/rms(seg)*0.05; env=np.ones(L)
        if i>0: env[:X]=np.sin(np.linspace(0,np.pi/2,X))[:L]
        if i+1<len(secs): env[-X:]=np.cos(np.linspace(0,np.pi/2,X))[-L:]
        out[a:b]+=seg*(env*10**(g/20))[:,None]
    tt=np.arange(n)/SR; gain=np.ones(n)
    for p,w in P['sil']:
        t0=T(p,w)
        if t0 is None: continue
        k=np.interp(tt,[t0-1.25,t0-0.95,t0+0.35,t0+0.8],[1,0.02,0.02,1]); gain=np.minimum(gain,k)
    for p0,p1 in P['peak']:
        a,b=T(p0),T(p1)
        if a is None or b is None: continue
        gain*=1+np.interp(tt,[a-0.6,a+0.4,b-0.4,b+0.6],[0,1,1,0])*(10**(2.5/20)-1)
    out*=gain[:,None]; f=int(1.0*SR); out[:f//4]*=np.linspace(0,1,f//4)[:,None]; out[-f:]*=np.linspace(1,0,f)[:,None]
    sf.write(f'{W}/ch{c}/music.wav',out.astype(np.float32),SR)
    # ---- foley ----
    fo=np.zeros((n,2)); F=sp['F']; B=sp['B']; log=[]
    def put(x,t0,g=1.0):
        i=int(t0*SR)
        if i<0 or i>=n: return
        j=min(n,i+len(x)); fo[i:j]+=x[:j-i]*g
    def runs(k,mn=1,join=0.45):
        r=[]
        for t,s in F:
            if s.get(k,0)>=mn:
                if r and t-r[-1][1]<join: r[-1][1]=t+0.2
                else: r.append([t,t+0.2])
        return r
    def bed(x,a,b,g,fd=0.18):
        i0,i1=int(a*SR),min(n,int(b*SR)); L=i1-i0
        if L<=100: return
        off=int((a*7.31%(len(x)/SR))*SR); seg=np.concatenate([x]*(2+L//len(x)))[off:off+L]; f=min(int(fd*SR),L//3); e=np.ones(L); e[:f]=np.linspace(0,1,f); e[-f:]=np.linspace(1,0,f); fo[i0:i1]+=seg*(e*g)[:,None]
    def note(k,r): log.append(f'{k}: '+', '.join(f'{a:.1f}-{b:.1f}' for a,b in r))
    # gunfire: ~550 rounds a minute
    sh=shot(); sh=sh/np.abs(sh).max(); r=runs('gun'); note('gunfire (modelled Lewis gun)',r)
    for a,b in r:
        t=a
        while t<b: put(sh,t,1.7*(0.85+0.3*rng.random())); t+=60/550
    r=runs('jam',join=1.2); note('gun jam: metal clunk + steam',r)
    for a,b in r: put(rec('impactMetal_heavy_000.ogg',0.16),a,1.3); put(rec('impactMetal_medium_001.ogg',0.2),a+0.22,1.0)
    # hooves/feet of running and walking emus
    gal=np.concatenate([rec('grass.mp3',0.1),rec('ground.mp3',0.08)]); r=runs('stampede'); note('stampede: gallop on grass x3 + ground rumble',r)
    rum=lp(noise(int(6*SR)),220); rum=rum/rms(rum)*0.09
    for a,b in r:
        for k in range(3): bed(np.roll(gal,int(k*0.17*SR),0),a,b,0.95)
        bed(rum,a,b,0.9)
    r=runs('run1'); note('single running emu: gallop on grass',r); [bed(gal,a,b,0.75) for a,b in r]
    st=[rec('footstep_grass_000.ogg',0.1),rec('footstep_grass_002.ogg',0.1)]
    for k,dt,g in (('herdwalk',0.13,0.6),('walk1',0.42,0.7),('step',0.42,0.75),('steprun',0.24,0.9)):
        r=runs(k); note(k+': footsteps on grass',r)
        for a,b in r:
            t=a+0.05; i=0
            while t<b: put(st[i%2],t,g*(0.8+0.4*rng.random())); t+=dt*(0.92+0.16*rng.random()); i+=1
    # emu 'boom' (females drum low in the throat): on big head shots
    r=runs('boom',join=1.0); note('emu drumming (modelled, 80 Hz throat boom)',r); L=int(0.3*SR); t_=np.arange(L)/SR; bm=(np.sin(2*np.pi*82*t_)+0.5*np.sin(2*np.pi*164*t_)+0.25*np.sin(2*np.pi*246*t_))*np.exp(-t_*13)*np.minimum(1,t_*120); bm=np.stack([bm,bm],1)
    for a,b in r:
        for k in range(3): put(bm,a+0.1+k*0.27,0.26)
    # engines
    L=int(4*SR); t_=np.arange(L)/SR; ph_=2*np.pi*(34*t_+0.4*np.sin(2*np.pi*0.7*t_)); en=np.sign(np.sin(ph_))*0.4+np.sin(ph_*2)*0.4+np.sin(ph_*3.02)*0.3; en=lp(np.stack([en,en],1)+noise(L)*0.25,28); pop=0.7+0.3*np.sign(np.sin(2*np.pi*17*t_)); en=en*pop[:,None]; en=en/rms(en)*0.1; r=runs('engine'); note('1930s engine (recorded start + modelled idle and rattle)',r)
    for a,b in r:
        bed(en,a,b,0.85); put(rec('generic_car_startengine.wav',0.1),a,0.6)
        t=a+0.2
        while t<b: put(rec('impactMetal_light_002.ogg',0.08),t,0.5*rng.random()); t+=0.25+0.4*rng.random()
    r=runs('bike'); note('bicycle freewheel (modelled) ',r); ck=noise(int(0.012*SR))*np.exp(-np.arange(int(0.012*SR))/90)[:,None]
    for a,b in r:
        t=a
        while t<b: put(ck,t,0.10); t+=0.055
        put(rec('impactBell_heavy_000.ogg',0.1),a+0.05,0.28)
    r=runs('train'); note('steam train chuffs (modelled) + wheels',r); L=int(0.2*SR); t_=np.arange(L)/SR; cf=lp(noise(L),7)*(np.minimum(1,t_*60)*np.exp(-t_*17))[:,None]; cf=cf/np.abs(cf).max()
    for a,b in r:
        t=a; i=0
        while t<b: put(cf,t,0.42 if i%4==0 else 0.27); t+=0.21; i+=1
    # weather, water, places
    for k,f,g in (('rain','1.ogg',0.95),('dam','AmbientNatureBirdsWater01.wav',0.5)): r=runs(k); note(k+': recording '+f,r); [bed(rec(f),a,b,g,0.4) for a,b in r]
    day=rec('AmbientNatureOutside.wav'); r=[]
    for m in ('m_day','m_gold','m_dawn'): r+=runs(m)
    for a,b in r: bed(day,a,b,0.17,0.3)
    note('outdoor air + birds',[[0,D]])
    # night crickets (modelled)
    L=int(5*SR); t_=np.arange(L)/SR; cr=np.sin(2*np.pi*4300*t_)*(np.sin(2*np.pi*34*t_)>0)*(np.sin(2*np.pi*1.7*t_)>0.1); cr=np.stack([cr*0.7,np.roll(cr,9000)*0.7],1); cr=cr/rms(cr)*0.1; r=runs('m_night'); note('crickets (modelled)',r); [bed(cr,a,b,0.13,0.4) for a,b in r]
    w=lp(noise(n),180); w=w*(0.5+0.5*np.sin(tt*0.37)*np.sin(tt*0.11+1))[:,None]; w=w/rms(w)*0.010; fo+=w
    # crowds
    lau=rec('ogalaughter_2.ogg'); sho=rec('crowd_shouting_0.ogg'); app=rec('applause-clapping-church-crowd-immersive.wav')
    r=runs('laugh'); note('laughing members',r); [bed(lau,a,b,0.75) for a,b in r]
    r=runs('uproar'); note('shouting members',r); [bed(sho,a,b,0.8) for a,b in r]
    r=runs('murmur'); note('chamber murmur',r); [bed(lp(sho,14),a,b,0.35) for a,b in r]
    r=runs('cheer',3); note('people cheering + clapping',r); [ (bed(sho,a,b,0.42), bed(app,a,b,0.35)) for a,b in r]
    r=runs('movieCam'); note('film camera clicks (modelled)',r)
    for a,b in r:
        t=a
        while t<b: put(ck,t,0.12); t+=0.075
    # one-shots at scene starts / first appearance
    ones={'paper':'bookFlip1.ogg','news':'bookFlip2.ogg','telegram':'bookFlip2.ogg','calendar':'bookFlip1.ogg','ballot':'bookPlace1.ogg','sack':'footstep_wood_000.ogg','coin':'impactMetal_light_002.ogg'}
    for k,f in ones.items():
        r=runs(k); note(k+': '+f,r); [put(rec(f,0.13),a+0.02,0.9) for a,b in r]
    r=runs('stamp',join=0.6); note('rubber stamp: wood impact + thump',r)
    for a,b in r: put(rec('impactWood_heavy_000.ogg',0.14),a+0.02,0.8); put(bm,a+0.02,0.25)
    if c==7:
        for p,w in [('A war takes',None),('A country says',None),('A market crashes',None),('A slogan says',None),('A promise gets made',None),('The farmers go broke',None),('The farmers go broke','outback'),('Twenty thousand birds',None),('A fence breaks',None),('A fence breaks','three')]: put(rec('impactWood_heavy_000.ogg',0.14),T(p,w)+0.35,1.3)
        log.append('dominoes: impactWood_heavy on each fall')
        for k in range(3): put(bm,T('Looking for a restaurant.')+1.5+k*0.27,0.4)
    pk=np.abs(fo).max(); fo=np.tanh(fo*1.1)/1.1
    sf.write(f'{W}/ch{c}/foley.wav',fo.astype(np.float32),SR); open(f'{W}/ch{c}/spots.txt','w').write('\n'.join(log)); print('ch',c,'D',round(D,1),'foley peak',round(pk,2),flush=True)
for c in map(int,sys.argv[1:]): main(c)
