# sound.py N... : music.wav (emotion-following library music) + foley.wav (real recordings + modelled sounds spotted from spot.json) per chapter
import json, sys, os, subprocess, glob, numpy as np, soundfile as sf
W = '/home/claude/xwork/20270101-mincemeat'; SR = 48000; A = W + '/lib/audio/'
M = {'marty':'marty-gots-a-plan','snitch':'sneaky-snitch','invest':'investigations','weasel':'scheming-weasel-faster','sad':'heartbreaking','morning':'morning','decis':'decisions','armies':'five-armies','hitman':'hitman','sneakadv':'sneaky-adventure','jaunty':'jaunty-gumption','meatball':'meatball-parade','teller':'teller-of-the-tales','lemon':'easy-lemon','carefree':'carefree','quirky':'quirky-dog','volatile':'volatile-reaction','dark':'darkest-child','merry':'merry-go','impact':'impact-moderato','horror':'classic-horror-1','temple':'temple-of-the-manes','ambler':'ambler','elev':'local-forecast-elevator','cipher':'cipher','monkeys':'monkeys-spinning-monkeys'}
# sec = (line prefix, track, gain dB); sil = (line, word): music cut ~1 s before it; peak = (from line, to line) +2.5 dB
PLAN = {
 1: dict(sec=[(0,'invest',0),('In his pockets','snitch',0),('None of it','cipher',0),("But chained",'invest',0),('It has to get','decis',1),('A fisherman','hitman',1),('If just one','impact',1),('Now, here','sad',-3),('Because this','snitch',0),('Trout fishing','quirky',0),('Then comes a list','jaunty',0),('The memo has','snitch',0),('His name is Ian','hitman',2),('And then you get','dark',-1),('Take a dead','weasel',0),("He didn't even",'carefree',0),('Until the sea','volatile',1),('One of the bodies','sad',-4),("And he's carrying",'invest',0),('And the landing','decis',0),('But one young','morning',-1),('Charles Cholm','jaunty',0),('What if we did','impact',0),('In October','snitch',0),('And then they tell','quirky',0),('All he needs','dark',0)],
  sil=[('None of it',None),('And Hitler',None),('Now, here',None),('His name is Ian',None),('What if we did',None),('All he needs',None)], peak=[('A fisherman','If just one'),('His name is Ian','And then you get')]),
 2: dict(sec=[(0,'invest',0),('January','decis',0),('Look at the map','snitch',0),('Everyone but','armies',0),('So that','jaunty',0),('And Sicily is all','dark',0),('But Hitler','invest',0),("So they don't",'weasel',0),('Cholmondeley is given','snitch',0),("And there's one",'quirky',0),('Anyway','invest',0),("You'd just",'dark',0),('This is the man','morning',-5),('His father','sad',-3),('In the middle','sad',-4),('He dies in','sad',-6),('And for the men','teller',-4),('Purchase has','invest',-2),('Three months','impact',1)],
  sil=[('Sicily.',None),('They need to agree',None),('This is the man',None),('He dies in',None),('And nobody comes',None),('Three months',None)], peak=[("So they don't",'Cholmondeley is given')]),
 3: dict(sec=[(0,'snitch',0),('And the name has','quirky',0),('There are several','carefree',0),('Now he needs','invest',0),("It doesn't work",'dark',-2),('So they go looking','snitch',0),('So Major Martin gets','jaunty',0),('They start to like','morning',-1),('He loses things','carefree',0),('And he gets a girl','ambler',0),('Then Pam needs','morning',-1),('I do think','teller',-3),("It's good",'ambler',0),("There's a bill",'jaunty',0),('Even his under','monkeys',0),('Montagu takes','merry',0),('Till death','teller',-3),('Glyndwr Michael','sad',-4),('But nobody ever','dark',0)],
  sil=[('William Martin.',None),("It doesn't work",None),('I do think',None),('They gave the dead',None),('The one for',None)], peak=[('Even his under','Montagu takes')]),
 4: dict(sec=[(0,'snitch',0),('So they get','invest',0),('And then comes','weasel',1),('So if the','snitch',0),("There's a second",'jaunty',0),('On points','quirky',0),('And then, before','dark',-1),('In the middle','armies',0),('In that case','jaunty',0),('So, on the','teller',-4),('They clip','invest',0),('They need to','hitman',2),('They make it','carefree',0),('On the nine','cipher',0),('Thirtieth','dark',-1),('They take off','sad',-5),('Then they let','sad',-7),("And then there's the",'monkeys',0),('Jewell sends','decis',0),('And now, in','dark',0)],
  sil=[('Sicily.',None),('An eyelash.',None),('I will keep',None),('Then they let',None),("And then there's the",None)], peak=[('They need to','They make it')]),
 5: dict(sec=[(0,'carefree',0),('At about','ambler',0),('The dead officer','teller',-2),('Next day','invest',0),("And he's a nice",'snitch',0),('And the officer looks','dark',1),('Three months','impact',1),('No, he says','cipher',0),("It's the first",'decis',0),('He might ask','dark',0),('So he does','quirky',0),('He suggests','monkeys',0),('And the doctors','jaunty',0),('On the second','sad',-4),('And now the most','weasel',1),("They're being",'jaunty',0),('Find the case','hitman',1),("Britain's man",'snitch',0),('And days go','teller',-3),('They need some','dark',1)],
  sil=[('And he offers',None),('No, he says',None),('He suggests',None),('On the second',None),('And there is one',None)], peak=[('Three months','No, he says'),('Find the case',"Britain's man")]),
 6: dict(sec=[(0,'invest',0),('In nineteen forty-three','dark',0),('So K','snitch',0),("And he's not",'quirky',0),('So now he','decis',0),("They can't",'cipher',1),('Until the letter','impact',0),('They dry it','invest',0),('But somewhere','dark',-3),('K','armies',0),('The letters go','decis',0),('So surely','dark',0),('Now, why','teller',-2),("We can't",'sad',-4),('Which leaves','impact',0),('One man does',"monkeys",0),('On the twelfth','volatile',1),('But in London','invest',-1),('And they look for','dark',-2),('And then the code','hitman',1),('Mincemeat','armies',3),('But a letter','impact',0)],
  sil=[('Until the letter',None),('Six down',None),("It's gone.",None),('Nobody listens',None),('But a letter',None)], peak=[('Mincemeat','But a letter')]),
 7: dict(sec=[(0,'decis',0),("And then it's the",'volatile',0),("It's Seraph",'teller',0),('And it works','armies',0),("Let's be",'sad',-4),('Historians','invest',-1),('But every dom','hitman',2),('And every one','dark',-2),('After the war','snitch',0),('There was no','sad',-2),('Three years','quirky',0),('Cholmondeley','ambler',0),('But the biggest','invest',0),('And there, on a','dark',-3),('Glyndwr Michael.','teller',-3),('If you go','sad',-3),('And do you','morning',-1),('The real ones','teller',-1),('They invented','sad',-3),('But how did','decis',0),('Subscribe','jaunty',0)],
  sil=[("It's Seraph",None),("Let's be",None),('So. What about',None),('Glyndwr Michael.',None),('The real ones',None),('His name was',None)], peak=[('But every dom','And every one')]),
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
    for k,x,g in (('sea',seaB,0.7),('shore',surf,0.9),('rain',rainB,0.8),('town',birds,0.8),('cem',birds,0.9),('office',hum(6),1.0),('office',clk,0.6),('night',crk,0.7),('night',windB,0.4),('cold',hum(6,60,0.014),1.0),('motor',motorB,0.9),('sub',hum(6,38,0.03),0.9),('plane',motorB,0.8)):
        r=runs(k,join=0.8); log.append(k+': '+', '.join(f'{a:.1f}-{b:.1f}' for a,b in r)); [bed(x,a,b,g,0.35) for a,b in r]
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
    return P_
if __name__=='__main__':
    for c in map(int,sys.argv[1:] or range(1,8)): main(c)
