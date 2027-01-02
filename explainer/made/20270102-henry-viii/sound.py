# sound.py N... : music.wav (emotion-following library music) + foley.wav (real recordings + modelled sounds spotted from spot.json) per chapter
import json, sys, os, subprocess, glob, numpy as np, soundfile as sf
W = '/home/claude/xwork/20270102-henry-viii'; SR = 48000; A = W + '/lib/audio/'
M = {'marty':'marty-gots-a-plan','snitch':'sneaky-snitch','invest':'investigations','weasel':'scheming-weasel-faster','sad':'heartbreaking','morning':'morning','decis':'decisions','armies':'five-armies','hitman':'hitman','sneakadv':'sneaky-adventure','jaunty':'jaunty-gumption','meatball':'meatball-parade','teller':'teller-of-the-tales','lemon':'easy-lemon','carefree':'carefree','quirky':'quirky-dog','volatile':'volatile-reaction','dark':'darkest-child','merry':'merry-go','impact':'impact-moderato','horror':'classic-horror-1','temple':'temple-of-the-manes','ambler':'ambler','elev':'local-forecast-elevator','cipher':'cipher','monkeys':'monkeys-spinning-monkeys'}
# sec = (line prefix, track, gain dB); sil = (line, word): music cut ~1 s before it; peak = (from line, to line) +2.5 dB
PLAN = {
 1: dict(sec=[(0,'invest',0),("The baby's a girl",'snitch',0),('Somebody','cipher',0),('And the man','dark',0),("He's picked",'armies',0),("There'll be six",'decis',0),("And here's the thing",'teller',-1),('And twenty-two','dark',0),('So how does','ambler',0),("Henry's not",'snitch',0),('The real heir','quirky',0),("Their father's",'armies',0),("So this family's",'weasel',0),('Arthur gets','merry',-1),("Here's what",'morning',-1),('Less than','sad',-4),('And that leaves','teller',-3),('And the widow','ambler',-1),('Then, in April','dark',-1),("And the new one's",'armies',1),("And what he'd",'morning',0),("His brother's",'decis',0)],
  sil=[("The baby's a girl",None),('An S.',None),('The answer to',None),('Less than',None),("His brother's",None)], peak=[("He's picked",'And it all starts'),("And the new one's","And what he'd")]),
 2: dict(sec=[(0,'morning',0),("And on New Year's",'teller',0),('she has a boy','armies',1),('In the evening','merry',0),('And then the crowd','monkeys',0),('Nine days','sad',-4),("It was their",'sad',-5),('And look at what','hitman',0),('Then, February','morning',-1),("They don't",'sad',-4),("So couldn't",'invest',0),('So when Henry','dark',0),('And now comes','cipher',0),('In fifteen nineteen','jaunty',0),('Imagine','sad',-3),('But he was','decis',0),("And there's somebody",'sneakadv',0),("He's going to",'impact',0)],
  sil=[('she has a boy',None),('Nine days',None),("They don't",None),('He sees a',None),('No.',None)], peak=[('she has a boy','In the evening'),("So Catherine",'The Scottish')]),
 3: dict(sec=[(0,'sneakadv',0),('So Henry starts','carefree',0),("We've still",'snitch',0),('And Henry needs','invest',0),('It says','dark',0),("It's not bad",'volatile',0),('There are two','quirky',0),('So in fifteen','snitch',0),("And he's picked",'decis',0),('Because that May','armies',2),("And then he's",'weasel',0),('So whose army','cipher',0),('So the Pope','snitch',0),('June','invest',0),('I am a poor','sad',-4),('His brother. That','teller',-4),('Then she stands','armies',0),('So what Henry','weasel',0),('Which is','jaunty',0),('In the winter','ambler',-1),('So after nearly','sad',-3),('In June','merry',-1),("The letter's",'decis',0),('And now there','impact',-1)],
  sil=[('In the Pope',None),('Catherine.',None),('I am a poor',None),('I was a true',None),("It's him.",None),('Behind a door',None)], peak=[('Because that May',"And then he's"),('Then she stands','So what Henry')]),
 4: dict(sec=[(0,'morning',-2),("The joust's",'quirky',-1),('He does what','snitch',0),('So he has','invest',0),('Henry once','ambler',-2),('In July','sad',-5),("And there's still",'dark',-1),('And then comes','decis',0),('On the twenty-ninth','dark',-1),("And there's already",'cipher',0),("And one of Anne",'sneakadv',-1),('On the second','hitman',1),('Most historians','impact',-1),('They take her','dark',-1),("She's heard",'sad',-5),('The law said','dark',-1),('So they send','teller',-3),('The nineteenth','sad',-7),('The next day','merry',0),('And in the palaces','dark',0)],
  sil=[('In July',None),('They thought it',None),('And I have a little',None),('Pity.',None),('She walks out',None),("She'd been queen",None),("She's still every",None)], peak=[('On the second','Most historians')]),
 5: dict(sec=[(0,'snitch',0),("You'd think",'quirky',0),('Three years','carefree',0),('All that summer','jaunty',0),("And then there's",'monkeys',0),('But they did','ambler',-2),("So who's",'snitch',0),('That autumn','hitman',0),('And Jane asks','dark',0),("And he'd already",'sad',-3),('So count','dark',-1),('And then, in','morning',0),("And she's craving",'merry',0),('October','decis',-1),("She's in labor",'impact',-1),("It's a boy!",'armies',3),('They call him','carefree',0),('At the chris','morning',-1),("Henry's finally",'teller',0),('He gets to','dark',-2),("Jane isn't",'sad',-5),('And he could','decis',-1)],
  sil=[("There's still an A",None),('Henry Fitzroy',None),("It's a boy.",None),('He gets to',None),('On the twenty-fourth',None),('He was the',None)], peak=[("It's a boy!",'They call him')]),
 6: dict(sec=[(0,'snitch',0),('He asks the','jaunty',0),('So he sends','ambler',0),("New Year's",'carefree',0),('And a very','weasel',1),("So she does",'monkeys',0),("It's a game",'quirky',0),("And that's the",'volatile',0),('He marries','snitch',0),('But Anne','sneakadv',0),('And she walks','merry',0),('The man who','dark',-1),('And on that','merry',-3),("She's called",'teller',-3),("And then it's",'decis',-1),("There'd been",'sad',-4),('And then a note','dark',-2),('When the arch','sad',-5),('In February','sad',-6),("That's five",'dark',-1),("And he's about",'impact',0)],
  sil=[('And a very',None),("And that's the",None),("She's a teen",None),('She asks them',None),('She wanted to',None),('The thirteenth',None)], peak=[('He grabs','So she does'),('And she walks','The man who')]),
 7: dict(sec=[(0,'ambler',0),('and for the first','morning',0),('And then the king','dark',0),('So Thomas','snitch',0),('One of his','quirky',0),('And this time','ambler',-1),('She gets his','morning',-1),('He puts','invest',0),("There's a paint",'snitch',0),('Only that','dark',-1),("And she's clever",'sneakadv',0),('The story goes','cipher',0),('Her enemies','decis',0),('So now','dark',1),('That night','impact',-1),('Then perfect','morning',-1),('And forty','hitman',2),('Arrant','volatile',1),("She'd just",'merry',0),("He doesn't",'sad',-4),("He'd planned",'teller',-3),("But he'd done",'armies',-1),("Didn't it",'dark',-2)],
  sil=[('And then the king',None),('Only that',None),('And then somebody',None),('And she says, oh',None),('Then perfect',None),("He doesn't",None),('Next to Jane',None),("Didn't it",None)], peak=[('And forty',"She'd just")]),
 8: dict(sec=[(0,'morning',-2),("And he can't",'sad',-4),('He leaves','snitch',0),('And then Mary','armies',0),('And now Mary','teller',-1),("They've written",'invest',-1),("But a few",'snitch',0),('And on the thirt','merry',0),("And there's no",'sad',-6),('May goes','sad',-6),('And those letters','teller',-4),('Three years','dark',-2),('And that leaves','decis',0),('When she was','ambler',-3),('And at twenty','teller',0),('Elizabeth.','armies',2),("So let's run",'hitman',2),('All of that','dark',-1),('And the one he','teller',-2),('She hardly','morning',-4),('And if you find','cipher',-2),('There are two','sad',-4),("They'd taken",'teller',-3),('They missed','armies',-1),("If you'd like",'jaunty',0)],
  sil=[('He dies on',None),("They've left a",None),("And there's no",None),('with a gap',None),('Elizabeth.',None),('And the one he',None),('And the other',None),('They missed',None)], peak=[('And on the thirt',"And there's no"),('Elizabeth.','So let'),("So let's run",'All of that')]),
}
def load(f, st=2):
    o = subprocess.run(['ffmpeg','-v','error','-i',f,'-f','f32le','-ac',str(st),'-ar',str(SR),'-'],capture_output=True).stdout
    return np.frombuffer(o,np.float32).reshape(-1,st).astype(np.float64)
rms = lambda a: np.sqrt(np.mean(a**2))+1e-9
C_ = {}
BST = json.load(open(W+'/boost.json')) if os.path.exists(W+'/boost.json') else {}
def rec(name, lvl=0.1):
    if name not in C_:
        f = glob.glob(W+'/lib/**/'+name, recursive=True)[0]; C_[name] = load(f)
    x = C_[name]; return x/rms(x)*lvl
rng = np.random.default_rng(11)
def lp(x, k): c = np.cumsum(np.vstack([np.zeros((k,x.shape[1])),x]),0); return (c[k:]-c[:-k])/k
def noise(n): return rng.standard_normal((n,2))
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
        a,b=T(p0),(T(p1) if p1 else D)
        if a is None or b is None: continue
        gain*=1+np.interp(tt,[a-0.6,a+0.4,b-0.4,b+0.6],[0,1,1,0])*(10**(2.5/20)-1)
    out*=gain[:,None]; f=int(1.0*SR); out[:f//4]*=np.linspace(0,1,f//4)[:,None]; out[-f:]*=np.linspace(1,0,f)[:,None]
    sf.write(f'{W}/ch{c}/music.wav',out.astype(np.float32),SR)
    # ---- foley ----
    fo=np.zeros((n,2)); F=sp['F']; log=[]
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
    def bed(x,a,b,g,fd=0.25):
        i0,i1=int(a*SR),min(n,int(b*SR)); L=i1-i0
        if L<=100: return
        off=int((a*7.31%(len(x)/SR))*SR); seg=np.concatenate([x]*(2+L//len(x)))[off:off+L]; f=min(int(fd*SR),L//3); e=np.ones(L); e[:f]=np.linspace(0,1,f); e[-f:]=np.linspace(1,0,f); fo[i0:i1]+=seg*(e*g)[:,None]
    rs=lambda x,l: x/rms(x)*l
    N=lambda d: noise(int(d*SR)); tm=lambda d: np.arange(int(d*SR))/SR; st2=lambda x: np.stack([x,x],1)
    windB=rs(lp(N(8),70)*(0.7+0.3*np.sin(2*np.pi*0.23*tm(8)))[:,None],0.05); seaB=rec('sfx100v2_loop_water_01.ogg',0.06); rainB=rec('loop_rain.ogg',0.07); birds=rec('birds-isaiah658_0.ogg',0.035)
    surf=rs(lp(N(9),12)*(0.35+0.65*np.maximum(0,np.sin(2*np.pi*0.16*tm(9)))**2)[:,None],0.045); hum=lambda d,f=50,l=0.012: rs(st2(np.sin(2*np.pi*f*tm(d))+0.4*np.sin(4*np.pi*f*tm(d)+1))+lp(N(d),25)*0.9,l)
    motorB=(lambda t_: rs(st2(sum(np.sin(2*np.pi*46*(h+1)*t_+h)/(h+1) for h in range(6))*(0.8+0.2*np.sin(2*np.pi*11*t_)))+lp(N(6),40)*3,0.06))(tm(6)); crk=rs(sum(st2(np.sin(2*np.pi*f_*tm(8)))*np.maximum(0,np.sin(2*np.pi*r_*tm(8)))[:,None] for f_,r_ in ((4300,17),(4700,13))),0.008)
    tick_=rec('tick_001.ogg',0.05) if glob.glob(W+'/lib/**/tick_001.ogg',recursive=True) else rec('click_001.ogg',0.05); clk=np.zeros((SR,2)); clk[:min(len(tick_),SR//4)]+=tick_[:SR//4]
    fireB=rec('fire-1.wav',0.05); river=rec('Stream01.wav',0.05); trotB=rec('Trot.ogg',0.1); crowdR=rec('crowd_shouting_0.ogg',0.07); clapR=rec('applause-clapping-church-crowd-immersive.wav',0.05)
    hoof=np.zeros((SR,2))
    for h0,hg in ((0,.8),(0.1,1.0),(0.2,.7),(0.5,.8),(0.6,1.0),(0.7,.7)):
        tq=tm(0.1); q=(st2(np.sin(2*np.pi*(100*tq-30*tq*tq))*np.exp(-tq*35))+lp(N(0.12),18)[:len(tq)]*1.2*np.exp(-tq*40)[:,None])*hg; i0=int(h0*SR); hoof[i0:i0+len(q)]+=q
    hoof=rs(hoof,0.09)
    for k,x,g in (('fire',fireB,0.8),('water',river,0.8),('trot',trotB,0.7),('gallop',hoof,0.9),('cav',hoof+np.roll(hoof,int(0.13*SR),0),0.9),('cheer',crowdR,0.75),('cheer',clapR,0.6),('murmur',lp(crowdR,9),0.55),('birds',birds,0.7),('night',crk,0.7),('night',windB,0.4)):
        r=[q for q in runs(k,join=0.6) if q[1]-q[0]>=0.5]; log.append(k+': '+', '.join(f'{a:.1f}-{b:.1f}' for a,b in r)); [bed(x,a,b,g,0.3) for a,b in r]
    for a,b in runs('march'):
        t=a+0.05
        while t<b: put(rec(f'footstep_grass_00{rng.integers(0,4)}.ogg',0.06),t,0.6+0.4*rng.random()); t+=0.13
    stp=[rec(f'footstep_concrete_00{q}.ogg',0.09) for q in range(4)]
    for a,b in runs('step'):
        t=a+0.05;i=0
        while t<b: put(stp[i%4],t,0.5+0.3*rng.random()); t+=0.37; i+=1
    PAL=palette(rs,N,tm,st2)
    for idx,(nm,line,word,dt,g) in enumerate(json.load(open(f'{W}/ch{c}/foley.json'))):
        if nm not in PAL: print('NO SOUND',c,nm); continue
        t=T(line,word)
        if t is None: continue
        b=BST.get(f'{c}|{idx}',1.0); put(PAL[nm],t+dt,g*b); log.append(f'{nm} @ {t+dt:.1f} ({line[:24]} / {word})')
    sf.write(f'{W}/ch{c}/foley.wav',np.tanh(fo*1.1)/1.1 if np.abs(fo).max()>0.9 else fo,SR)
    json.dump([[idx,e[0],T(e[1],e[2])+e[3]] for idx,e in enumerate(json.load(open(f'{W}/ch{c}/foley.json'))) if T(e[1],e[2]) is not None],open(f'{W}/ch{c}/events.json','w'))
    open(f'{W}/ch{c}/spotlist.txt','w').write('\n'.join(log)); print('ch',c,'sound ok',len(log))
def loud(x,d=1.2):
    """loudest d seconds of a recording, short fades"""
    L=int(d*SR)
    if len(x)>L:
        e=np.convolve((x**2).sum(1),np.ones(L//3),'same')[::240]; i=max(0,int(np.argmax(e))*240-L//3); x=x[i:i+L]
    x=x.copy(); f=min(len(x)//4,int(0.03*SR)); x[-f*3:]*=np.linspace(1,0,f*3)[:,None] if len(x)>f*3 and f else 1; x[:60]*=np.linspace(0,1,60)[:,None]; return x
def first(x,thr=0.25): i=int(np.argmax(np.abs(x).max(1)>thr*np.abs(x).max())); return x[max(0,i-200):]
P_=None
def palette(rs,N,tm,st2):
    global P_
    if P_: return P_
    R=lambda f,l=0.13,d=1.2: rs(loud(first(rec(f)),d),l)
    def seq(x,ts,d=None): o=np.zeros((int((max(ts)+ (len(x)/SR))*SR)+1,2)); [o.__setitem__(slice(int(t*SR),int(t*SR)+len(x)),o[int(t*SR):int(t*SR)+len(x)]+x*(0.8+0.4*rng.random())) for t in ts]; return o
    def thump(f=60,d=0.9,g=1.0): t_=tm(d); return st2(np.sin(2*np.pi*(f*t_-f*0.35*t_*t_))*np.exp(-t_*5))*0.5*g+lp(N(d),30)[:len(t_)]*np.exp(-t_*9)[:,None]*g
    def blast(d=2.6,g=1.0): t_=tm(d); return (lp(N(d),14)*(np.exp(-t_*2.2))[:,None]*3+st2(np.sin(2*np.pi*(46*t_-7*t_*t_))*np.exp(-t_*1.7))*1.2+N(d)*np.exp(-t_*14)[:,None]*0.6)*0.4*g
    env=lambda d,a=0.05,r=0.3: np.minimum(1,np.minimum(tm(d)/a,(d-tm(d))/r))[:,None]
    tone=lambda f,d,l: rs(st2(np.sin(2*np.pi*f*tm(d))*np.minimum(1,np.minimum(tm(d)/0.01,(d-tm(d))/0.02))),l)
    key=R('sfx100v2_switch_01.ogg',0.12,0.12); dit=np.concatenate([tone(620,0.07,0.06),np.zeros((int(0.06*SR),2))]); dah=np.concatenate([tone(620,0.2,0.06),np.zeros((int(0.06*SR),2))])
    wood=R('impactWood_heavy_000.ogg',0.15,0.5); dom=R('impactWood_medium_000.ogg',0.15,0.35)
    bellring=(lambda d:(lambda t_: rs(st2(np.convolve((np.sin(2*np.pi*1350*t_)+0.8*np.sin(2*np.pi*1720*t_))*(0.55+0.45*np.sign(np.sin(2*np.pi*22*t_))),np.ones(4)/4,'same')),0.07))(tm(d)))
    def gull(): t_=tm(0.45); f=1500-700*t_+250*np.sin(2*np.pi*6*t_); x=np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*t_/0.45); return rs(lp(st2(x+0.4*x**2),3),0.06)
    mg=seq(blast(0.35,0.5),[i*0.1 for i in range(9)])
    skid=(lambda t_: rs(lp(st2(np.sign(np.sin(2*np.pi*np.cumsum(880+120*np.sin(2*np.pi*13*t_)-150*t_)/SR))),6)+N(0.8)*0.25,0.08)*env(0.8,0.03,0.3))(tm(0.8))
    motor=(lambda t_: rs(st2(sum(np.sin(2*np.pi*(52+18*t_/2.2)*(h+1)*t_+h)/(h+1) for h in range(7)))+lp(N(2.2),30)*3,0.13)*env(2.2,0.15,0.7))(tm(2.2))
    horn=(lambda t_: rs(lp(st2(np.sign(np.sin(2*np.pi*330*t_))+np.sign(np.sin(2*np.pi*415*t_))),8),0.09)*env(0.5,0.02,0.08))(tm(0.5)); hoot=(lambda t_: rs(lp(st2(sum(np.sin(2*np.pi*98*(h+1)*t_)/(h+1) for h in range(6))),6),0.1)*env(1.3,0.08,0.4))(tm(1.3))
    heart=seq(thump(52,0.22,0.7),[0,0.28,0.95,1.23]); wind=rs(lp(N(2.4),40),0.07)*env(2.4,0.6,0.9); wave=rs(lp(N(2.6),8),0.085)*(np.sin(np.pi*tm(2.6)/2.6)**1.5)[:,None]
    steam=lambda d: rs(N(d)-lp(N(d+0.01),4)[:int(d*SR)],0.08)*env(d,0.03,0.1)
    gasp=rs(lp(N(0.45),5),0.06)*(np.sin(np.pi*tm(0.45)/0.45)**2*np.linspace(0.3,1,int(0.45*SR)))[:,None]; riser=(lambda t_: (rs(lp(N(1.4),8)*(t_/1.4)[:,None]**2,0.09)))(tm(1.4))
    scr=seq(rs(N(0.09)-lp(N(0.1),3)[:int(0.09*SR)],0.07)*(np.sin(np.pi*tm(0.09)/0.09))[:,None],[0,0.13,0.24,0.4,0.52,0.66]); static=rs(N(0.9)*(0.5+0.5*np.sign(np.sin(2*np.pi*9*tm(0.9))))[:,None]-0,0.05)*env(0.9,0.02,0.2)
    bell=R('impactBell_heavy_000.ogg',0.12,1.6); ping=(lambda t_: rs(st2(np.sin(2*np.pi*1180*t_)*np.exp(-t_*3.2)),0.07))(tm(1.5)); click=R('sfx100v2_switch_02.ogg',0.12,0.15); cloth=R('cloth3.ogg',0.12,0.7); metal=R('impactMetal_heavy_000.ogg',0.15,1.0); lk=R('sfx100v2_lock_open_01.ogg',0.13,0.7)
    P_=dict(stamp=seq(wood,[0])+0,thud=wood,deep=thump(42,1.5,1.0),boom=blast(2.4,0.9),paper=R('bookFlip1.ogg',0.13,0.6),rustle=R('bookFlip2.ogg',0.12,0.8),envelope=R('bookOpen.ogg',0.13,0.7),typewriter=seq(key,[0,0.11,0.2,0.34,0.43,0.55,0.66,0.8,0.9]),bell=bell,phone=np.concatenate([bellring(0.5),np.zeros((int(0.15*SR),2)),bellring(0.5)]),phonepick=R('impactPlastic_medium_000.ogg',0.13,0.3) if glob.glob(W+'/lib/**/impactPlastic_medium_000.ogg',recursive=True) else click,door=R('sfx100v2_door_01.ogg',0.14,1.0),steeldoor=seq(metal,[0])*1.0,lock=lk,click=click,camera=R('Camera_01.wav',0.13,0.6),coins=R('handleCoins.ogg',0.13,0.8),keys=R('Key_Lock_Door_15.wav',0.13,0.9),cloth=cloth,steps=seq(R('footstep_concrete_001.ogg',0.11,0.25),[0,0.36,0.72,1.08]),splash=R('splash_05.ogg',0.13,1.0),bigsplash=R('splash_10.ogg',0.16,1.6),bubbles=R('loop_bubbles_02.ogg',0.1,1.2) if glob.glob(W+'/lib/**/loop_bubbles_02.ogg',recursive=True) else R('bubble_01.ogg',0.1,0.8),wave=wave,chain=seq(R('impactMetal_light_000.ogg',0.1,0.2),[0,0.07,0.16,0.22,0.33,0.45]),clang=metal,bolt=seq(R('impactMetal_medium_000.ogg',0.14,0.4),[0,0.35,0.7]),gunburst=mg,explosion=blast(3.2,1.2),motor=motor,skid=skid,horn=horn,hoot=hoot,trot=R('Trot.ogg',0.12,1.8) if glob.glob(W+'/lib/**/Trot.ogg',recursive=True) else cloth,gull=seq(gull(),[0,0.55]),applause=R('applause-clapping-church-crowd-immersive.wav',0.1,2.0),murmur=R('crowd_shouting_0.ogg',0.05,1.5) if glob.glob(W+'/lib/**/crowd_shouting_0.ogg',recursive=True) else gasp,gasp=gasp,clock=seq(click*0.7,[0,0.5,1.0,1.5]),clockloud=seq(wood*0.6,[0,0.6,1.2]),heart=heart,wind=wind,thunder=R('sfx100v2_thunder_01.ogg',0.15,2.6),riser=riser,air=wind[:int(0.9*SR)]*env(0.9,0.2,0.4),scratch=scr,pop=R('impactSoft_medium_001.ogg',0.11,0.2),glass=R('glass_005.ogg',0.11,0.6),plates=R('impactPlate_light_001.ogg',0.12,0.5),churchbell=R('impactBell_heavy_002.ogg',0.13,2.4),pingpong=seq(R('impactPlank_medium_000.ogg',0.12,0.1),[0,0.42,0.84,1.26]),morse=np.concatenate([dah,dah,dit,dah,dit,dit]),static=static,snare=seq(rs(N(0.05),0.1)*np.exp(-tm(0.05)*40)[:,None],[i*0.055 for i in range(18)]),ping=ping,hum=rs(st2(np.sin(2*np.pi*55*tm(1.6)))+lp(N(1.6),30),0.07)*env(1.6,0.3,0.5),domino=dom,squeak=R('creak3.ogg',0.1,0.6),boing=R('sfx100v2_misc_01.ogg',0.08,0.5),laugh=R('ogalaughter_2.ogg',0.08,1.2) if glob.glob(W+'/lib/**/ogalaughter_2.ogg',recursive=True) else gasp,cork=R('impactSoft_medium_001.ogg',0.13,0.15),rope=R('creak1.ogg',0.1,0.9),oars=np.concatenate([R('splash_05.ogg',0.11,0.7),R('creak3.ogg',0.07,0.4)]),drawer=R('doorClose_1.ogg',0.13,0.7) if glob.glob(W+'/lib/**/doorClose_1.ogg',recursive=True) else wood,sizzle=steam(1.0),train=np.concatenate([steam(0.2)*(1 if q%2 else 1.4) for q in range(7)]),shovel=R('sfx100v2_stones_02.ogg',0.13,0.9),match=steam(0.35)*1.3)
    P_['stamp']=seq(wood,[0]); P_['stamp'][:int(0.1*SR)]+=thump(70,0.1,0.8)[:int(0.1*SR)]
    gl=R('impactGlass_heavy_000.ogg',0.13,0.9)
    br=lambda ns,d=0.2,last=0.8: np.concatenate([(lambda t_: rs(lp(st2(sum(np.sin(2*np.pi*f0*h*t_)/h**0.9*(1-np.exp(-t_*(60/h))) for h in range(1,9))),2),0.1)*np.minimum(1,np.minimum(t_/0.02,(t_[-1]-t_)/0.06))[:,None])(tm(last if i==len(ns)-1 else d)) for i,f0 in enumerate(ns)])
    cry=(lambda t_: rs(lp(st2(sum(np.sin(2*np.pi*np.cumsum((430+70*np.sin(np.pi*np.minimum(1,(t_%0.8)/0.7)))*h)/SR)/h for h in range(1,6))*np.maximum(0,np.sin(np.pi*np.minimum(1,(t_%0.8)/0.7)))),4),0.06))(tm(1.6))
    lute=lambda ns,d=0.17: np.concatenate([rs(st2(sum(np.sin(2*np.pi*f*h*tm(d if i<len(ns)-1 else 0.9))/h*np.exp(-tm(d if i<len(ns)-1 else 0.9)*(5+3*h)) for h in range(1,6))),0.08) for i,f in enumerate(ns)])
    growl=(lambda t_: rs(lp(st2(np.sign(np.sin(2*np.pi*(85-15*t_)*t_))*(0.6+0.4*np.sin(2*np.pi*31*t_))),9)+lp(N(0.9),6)*0.4,0.1)*env(0.9,0.06,0.4))(tm(0.9))
    chirp=np.concatenate([(lambda t_: rs(st2(np.sin(2*np.pi*(f*t_+a_*t_*t_))*np.sin(np.pi*t_/0.09)),0.07))(tm(0.09)) if f else np.zeros((int(0.06*SR),2)) for f,a_ in ((2300,6000),(0,0),(2100,7000),(0,0),(2700,-5000))])
    P_.update(birds=R('birds-isaiah658_0.ogg',0.06,2.2),punch=thump(90,0.35,1.3),quill=seq(R('scratch_003.ogg',0.09,0.25),[0,0.2,0.36,0.6]),glasstap=gl*0.8,lead=seq(R('impactMetal_light_000.ogg',0.1,0.2),[0,0.3,0.62]),fanfare=br([392,392,392,523],0.13,0.8),horncall=br([196,294],0.35,1.0),sting=br([185,175],0.18,0.9),cry=cry,lute=lute([392,494,587,784]),luteoff=lute([523,494,370]),growl=growl,chirp=chirp,dog=R('Dog Bark.wav',0.12,0.8),crowd=R('crowd_shouting_0.ogg',0.13,1.7),whoosh=rs(N(0.45)-lp(N(0.46),6)[:int(0.45*SR)],0.09)*(np.sin(np.pi*tm(0.45)/0.45)**2)[:,None],tear=rs(N(0.5)-lp(N(0.51),3)[:int(0.5*SR)],0.1)*(0.4+0.6*np.abs(np.sin(2*np.pi*23*tm(0.5))))[:,None]*env(0.5,0.02,0.15),drums=seq(thump(88,0.22,0.9),[0,0.34,0.68,1.02]),bells=seq(R('impactBell_heavy_002.ogg',0.12,1.2),[0,0.35,0.7,1.05,1.4]),horse=(lambda t_: rs(lp(st2(np.sin(2*np.pi*np.cumsum(900-380*t_/0.9+60*np.sin(2*np.pi*15*t_))/SR)),2),0.08)*env(0.9,0.06,0.4))(tm(0.9)),crack=seq(gl*0.7,[0,0.12]),creak=R('creak1.ogg',0.13,1.2),cough=seq(rs(lp(N(0.16),7),0.1)*(np.exp(-tm(0.16)*16))[:,None],[0,0.3]),choir=rs(st2(sum(np.sin(2*np.pi*f*tm(2.6)+i)*(1+0.02*np.sin(2*np.pi*5*tm(2.6))) for i,f in enumerate((196,294,392,494)))),0.07)*env(2.6,0.5,1.2))
    return P_
if __name__=='__main__':
    for c in map(int,sys.argv[1:] or range(1,9)): main(c)
