# sound.py N... : music.wav (emotion-following library music) + foley.wav (real recordings + modelled sounds spotted from spot.json) per chapter
import json, sys, os, subprocess, glob, numpy as np, soundfile as sf
W = '/home/claude/xwork/20261230-pig-war'; SR = 48000; A = W + '/lib/audio/'
M = {'marty':'marty-gots-a-plan','snitch':'sneaky-snitch','invest':'investigations','weasel':'scheming-weasel-faster','sad':'heartbreaking','morning':'morning','decis':'decisions','armies':'five-armies','hitman':'hitman','sneakadv':'sneaky-adventure','jaunty':'jaunty-gumption','meatball':'meatball-parade','teller':'teller-of-the-tales','lemon':'easy-lemon','carefree':'carefree','quirky':'quirky-dog','volatile':'volatile-reaction','dark':'darkest-child','merry':'merry-go','impact':'impact-moderato','horror':'classic-horror-1','temple':'temple-of-the-manes','ambler':'ambler','elev':'local-forecast-elevator','cipher':'cipher','monkeys':'monkeys-spinning-monkeys'}
# sec = (line prefix, track, gain dB); sil = (line, word): music cut ~1 s before it; peak = (from line, to line) +2.5 dB
PLAN = {
 1: dict(sec=[(0,'snitch',0),('Eleven weeks','armies',0),('And in the middle','quirky',0),("And here's the part",'dark',0),('So this is the story','decis',0),('And of the captain','dark',0),('That one was','sad',-3),("And the pig didn't",'sneakadv',0),('Washington, D.C.','teller',-1),('And there, somebody','jaunty',0),('Lovely. Clear','monkeys',0),('There were two','invest',0),('One missing','snitch',0),('And nobody asks','sad',-3),("They're not in",'sad',-6),('Remember that','cipher',0),('But first,','monkeys',0)],
   sil=[('Somebody just',None),('That one was',None),('There were two',None),("They're not in",None),('And remember the','somebody')], peak=[('Eleven weeks','And in the middle'),('There were two','If you mean')]),
 2: dict(sec=[(0,'jaunty',0),('And a few pigs','quirky',0),('The man in charge','ambler',0),('He grows','morning',0),('Because the Amer','sneakadv',0),('Then an American','snitch',0),('So one night','dark',0),('In it, is','decis',0),('Now, you can','monkeys',0),('There','quirky',0),('This is a real','invest',0),('The well-known','merry',0),('So some got','sad',-3),('So the Company','snitch',0),('So now it','decis',0),('Keep an eye','cipher',0),('And for a while','morning',0),('And then, on','teller',0)],
   sil=[('All quiet',None),('Forty-five',None),('He holds an',None),('The rams, obey',None),('And then, on',None)], peak=[('The rams, obey','So some got')]),
 3: dict(sec=[(0,'teller',0),('Most of them','quirky',0),('And on the long','ambler',0),('By the spring','jaunty',0),('One of them is','carefree',0),('And next door','sneakadv',0),('The pig comes','monkeys',0),('In his sworn','snitch',0),("And then, it's",'cipher',-3),('Cutlar looks','dark',0),("Cutlar's statement",'dark',-30),('In this whole','sad',-6),('And Charles','quirky',0),('But here','morning',-2),('So Griffin names','invest',0),('A hundred dollars','armies',0),("There's a line",'snitch',0),('What we do','decis',0),('And right there','dark',0),('And on the Fourth','carefree',0),('Unless','decis',1)],
   sil=[('Potatoes.',None),('And then, the pig comes',None),("And then, it's",None),('It does mention',None),('One.',None),('In this whole',None),('A hundred dollars',None),('And right there',None)], peak=[('Because now it','And on the Fourth')]),
 4: dict(sec=[(0,'hitman',0),('So. Not a','quirky',0),('In early July','morning',0),("And there's a flag",'invest',0),('But Harney hears','dark',0),('Now, he could','snitch',0),('On the eighteenth','armies',0),('You might know','ambler',0),('And he has a','morning',-3),("Jimmie's mother",'sad',-3),('On the twenty','armies',1),('Imagine being','quirky',0),('The very next','sneakadv',0),('The captain did','jaunty',0),('But over in','decis',0),("And you'll love",'snitch',0),('The Tribune','armies',0),("There's no wall",'cipher',0),('And Pickett knows','dark',0),("But he doesn't",'decis',0),('And across','armies',1)],
   sil=[("And there's a flag",None),("He doesn't.",None),("Jimmie's mother",None),("That's who",None),('merely a',None),('Remember that',None),('And the order goes',None)], peak=[('On the twenty','Imagine being'),('Then a second','merely a')]),
 5: dict(sec=[(0,'teller',-1),('He has three','armies',0),('And he asks','ambler',0),('He sends Pickett','jaunty',0),('So Hornby gets','cipher',0),('And he walks','decis',0),('One of the captains','ambler',-1),('They sit down','dark',0),('So Hornby tries','cipher',0),('Hornby walks back','sad',-3),('At eleven','decis',0),('So if the marines','armies',0),('So picture','dark',0),('Then sixty-four','sad',-3),('So Captain','dark',-3),("He doesn't land",'sad',-6),('Waiting doesn','morning',-3),('Governor Douglas','quirky',0),('And two days','armies',0),('Baynes is in','carefree',0),("He's also",'dark',0),('And he backs','teller',0),("He's said to",'snitch',0),('And I should','ambler',-1),('But his orders','decis',0),('If you like','jaunty',0),("So that's it",'quirky',0),('And on the tenth','dark',1)],
   sil=[('And Pickett says, no',None),('And then what',None),('So Captain',None),('Nothing.',None),("He doesn't land",None),('But every single',None),('A domino was',None)], peak=[("He's got the order",'And then what'),('And he backs',"He's said to")]),
 6: dict(sec=[(0,'armies',0),('For one pig','quirky',0),('The Americans start','jaunty',0),('Then the British','volatile',1),('And now we get','sneakadv',0),('And afterwards','carefree',0),('And a newspaper','snitch',0),('It got sillier','monkeys',0),('And meanwhile','invest',0),('So President','decis',0),('He sends General','teller',0),('But twenty','ambler',0),('So, he','quirky',0),('It takes him','merry',0),('And when he','cipher',0),('And this time','carefree',1),('The big American','snitch',0),('The next March','morning',-1),('There was a Coast','sad',-3),('And then, for','morning',0),('They had horse','merry',1),('People say','ambler',-1),("But there's a small",'sad',-3),('And Captain','dark',0)],
   sil=[('For one pig',None),('On a British',None),('Washington. And',None),('The Pork',None),('There was a Coast',None),('This is a story',None),("But there's a small",None),('But nobody shot',None)], peak=[('Then the British','And now we get'),('They had horse','People say')]),
 7: dict(sec=[(0,'ambler',-2),('He leaves behind','sad',-3),("And two years",'dark',-1),('They called it','sad',-5),('Four years earlier','morning',-4),('And Jimmie?','sad',-3),('But we still','invest',0),('The Emperor','jaunty',0),('And remember','cipher',0),('And on the twenty','decis',0),('The islands are','teller',1),('It took','quirky',0),('The Royal Marines','sneakadv',0),("And the flagpole",'monkeys',0),('So. How do you','invest',0),('Somebody writes','volatile',0),('So a pig eats','hitman',1),('So a general','armies',2),('And then.','dark',-6),("Captain Hornby's",'teller',-1),('You can go','carefree',0),('And at English','morning',0),('And if Charles','morning',-3),('Now, if you','jaunty',0),('That story','merry',0)],
   sil=[('And this time',None),('Nobody waits',None),('They called it',None),('Killed.',None),('Four years earlier',None),('He died',None),('Haro Strait',None),("And the flagpole",None),('And then.',None),('A hand.',None),("Captain Hornby's",None),('All quiet',None)], peak=[('So a general','And then.'),('The islands are','It took')]),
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
    fo=np.zeros((n,2)); F=sp['F']; B=sp['B']; log=[]
    def put(x,t0,g=1.0):
        if t0 is None: return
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
    ev=lambda name,t: log.append(f'{name}: {t if t is None else round(t,1)}')
    # --- modelled sources ---
    def rs(x,l): return x/rms(x)*l
    N=lambda d: noise(int(d*SR))
    def tm(d): return np.arange(int(d*SR))/SR
    st2=lambda x: np.stack([x,x],1)
    def thump(f=60,d=0.9,g=1.0): t_=tm(d); return st2(np.sin(2*np.pi*(f*t_-f*0.35*t_*t_))*np.exp(-t_*5))*g+lp(N(d),30)[:len(t_)]*np.exp(-t_*9)[:,None]*g*1.2
    def blast(d=3.2,g=1.0): t_=tm(d); x=lp(N(d),14)*(np.exp(-t_*2.2))[:,None]*3+st2(np.sin(2*np.pi*(46*t_-7*t_*t_))*np.exp(-t_*1.7))*1.2+N(d)*np.exp(-t_*14)[:,None]*0.8; return x*0.42*g
    def rumble(d,g=1.0): t_=tm(d); x=lp(N(d),60)*5*(0.7+0.3*np.sin(2*np.pi*7*t_))[:,None]; e=np.minimum(1,np.minimum(t_/0.25,(d-t_)/0.6)); return rs(x,0.16)*g*e[:,None]
    def steamh(d,g=1.0): t_=tm(d); x=N(d)-lp(N(d),4); e=np.minimum(1,np.minimum(t_/0.1,(d-t_)/0.4)); return rs(x,0.08)*g*e[:,None]
    def riserS(d,g=1.0): t_=tm(d); x=lp(N(d),8)*(t_/d)[:,None]**2; y=st2(np.sin(2*np.pi*(90*t_+120*t_*t_/d))*(t_/d)**2)*0.3; return (rs(x,0.12)+y*0.3)*g
    def zap(d=0.5): t_=tm(d); return N(d)*((np.sin(2*np.pi*100*t_)>0.3)*np.exp(-t_*5))[:,None]*0.3
    def bellring(d): t_=tm(d); x=(np.sin(2*np.pi*1350*t_)+0.8*np.sin(2*np.pi*1720*t_)+0.4*np.sin(2*np.pi*2900*t_))*(0.55+0.45*np.sign(np.sin(2*np.pi*22*t_))); return rs(st2(np.convolve(x,np.ones(4)/4,'same')),0.075)
    def klax(d): t_=tm(d); f=np.where((t_*1.6)%1<0.5,392,311); ph_=2*np.pi*np.cumsum(f)/SR; x=np.sign(np.sin(ph_))*0.6+np.sin(ph_); return rs(lp(st2(x),14),0.05)
    def hilo(d): t_=tm(d); f=np.where((t_*1.1)%1<0.5,660,495); ph_=2*np.pi*np.cumsum(f)/SR; return rs(lp(st2(np.sin(ph_)+0.35*np.sin(3*ph_)),6),0.045)
    def sirenS(d=1.1,g=1.0): t_=tm(d); f=520+260*np.minimum(1,t_/0.25); ph_=2*np.pi*np.cumsum(f)/SR; e=np.minimum(1,np.minimum(t_/0.05,(d-t_)/0.15)); return rs(lp(st2(np.sign(np.sin(ph_))+np.sin(ph_*2)*0.4),8),0.16)*g*e[:,None]
    def motor(d,f0=46): t_=tm(d); x=sum(np.sin(2*np.pi*f0*(h+1)*t_+h)/(h+1) for h in range(6))*(0.8+0.2*np.sin(2*np.pi*11*t_)); return rs(st2(x)+lp(N(d),40)*3,0.07)
    def chop(d): t_=tm(d); return rs(lp(N(d),18)*(0.18+0.82*np.maximum(0,np.sin(2*np.pi*11*t_))**2)[:,None]+st2(np.sin(2*np.pi*78*t_))*0.05,0.11)
    def hum(d,f=50,l=0.022): t_=tm(d); return rs(st2(np.sin(2*np.pi*f*t_)+0.4*np.sin(2*np.pi*2*f*t_+1)+0.12*np.sin(2*np.pi*6*f*t_))+lp(N(d),25)*0.9,l)
    def whine(d,f=196): t_=tm(d); return rs(st2(np.sin(2*np.pi*f*t_)+0.5*np.sin(2*np.pi*f*2.01*t_)+0.25*np.sin(2*np.pi*f*3.02*t_))*0.6+lp(N(d),12)*0.5,0.05)
    gc=[]
    for q in range(5): t_=tm(0.02); gc.append(st2(np.sin(2*np.pi*(1900+300*q)*t_)*np.exp(-t_*420))*0.5+noise(len(t_))*np.exp(-t_*900)[:,None]*0.4)
    wood=rec('impactWood_heavy_000.ogg',0.15); metal=rec('impactMetal_heavy_000.ogg',0.16); metal2=rec('impactMetal_heavy_002.ogg',0.16); key=rec('sfx100v2_switch_01.ogg',0.12); key2=rec('sfx100v2_switch_02.ogg',0.12); bell=rec('impactBell_heavy_000.ogg',0.16); stones=rec('sfx100v2_stones_01.ogg',0.15); stones2=rec('sfx100v2_stones_02.ogg',0.15); glass=rec('impactGlass_heavy_000.ogg',0.13); door=rec('sfx100v2_door_01.ogg',0.14); paper=rec('bookFlip1.ogg',0.12); paper2=rec('bookFlip2.ogg',0.12); cloth=rec('Cloth_03.wav',0.12); lock=rec('sfx100v2_lock_open_01.ogg',0.12)
    def B_(k,name,x,g,fd=0.25,mn=1):
        r=runs(k,mn); note(name,r); [bed(x,a,b,g,fd) for a,b in r]
    def sheepS(f=300,d=0.75,g=1.0): t_=tm(d); ff=f*(1+0.05*np.sin(2*np.pi*8.5*t_))*(1-0.12*t_/d); ph_=2*np.pi*np.cumsum(ff)/SR; x=sum(np.sin(ph_*h)*(1.0 if h<3 else 0.8 if h in(3,4,5) else 0.35)/h**0.6 for h in range(1,12)); e=np.minimum(1,np.minimum(t_/0.05,(d-t_)/0.18))*(0.62+0.38*np.sin(2*np.pi*8.5*t_)); return rs(lp(st2(x*e),4),0.085)*g
    def grunt(f=92,d=0.24,g=1.0): t_=tm(d); x=(np.sign(np.sin(2*np.pi*f*t_+2.2*np.sin(2*np.pi*27*t_)))*0.6+0.5)*np.exp(-((t_-d*0.35)/(d*0.32))**2); y=lp(st2(x),20)+lp(N(d),9)*(np.abs(np.sin(2*np.pi*27*t_))*np.exp(-((t_-d*0.35)/(d*0.32))**2))[:,None]*1.4; return rs(y,0.12)*g
    def squeal(d=0.5,g=1.0): t_=tm(d); f=900+500*np.sin(np.pi*t_/d); ph_=2*np.pi*np.cumsum(f)/SR; return rs(lp(st2(np.sin(ph_)+0.5*np.sin(2*ph_)+0.3*np.sin(3*ph_)),3)*(np.sin(np.pi*t_/d))[:,None],0.08)*g
    oink=np.concatenate([grunt(98,0.2),np.zeros((int(0.07*SR),2)),grunt(84,0.26)]); chew=np.concatenate([np.concatenate([rs(lp(N(0.07),6),0.1)*np.exp(-tm(0.07)*30)[:,None],np.zeros((int(0.13*SR),2))]) for _ in range(5)])
    birds=rec('birds-isaiah658_0.ogg',0.05); sea=rec('sfx100v2_loop_water_01.ogg',0.075); windB=rs(lp(N(8),70)*(0.7+0.3*np.sin(2*np.pi*0.23*tm(8)))[:,None],0.055); fireB=rec('fire-1.wav',0.07); rainB=rec('loop_rain.ogg',0.08)
    crk=lambda d: rs(sum(st2(np.sin(2*np.pi*f_*tm(d)))*np.maximum(0,np.sin(2*np.pi*r_*tm(d)))[:,None] for f_,r_ in ((4300,17),(4700,13))),0.012)
    B_('sea','sea: loop recording',sea,0.62,0.5); B_('shore','surf on the beach',rs(lp(N(9),12)*(0.35+0.65*np.maximum(0,np.sin(2*np.pi*0.16*tm(9)))**2)[:,None],0.055),0.7,0.4); B_('birds','birds: recording',birds,0.42,0.6); B_('night','night: soft insects (modelled)',crk(8),0.8,0.5); B_('wind','wind (modelled)',windB,0.8,0.5); B_('rain','rain: loop recording',rainB,0.7); B_('fire','camp fire: recording',fireB,0.8,0.4); B_('rig','ship timbers and rigging: low creak bed',hum(6,41,0.012)+rs(lp(N(6),80),0.02),0.8,0.4)
    r=runs('graze',join=1.0); note('sheep in the picture: bleats (modelled)',r)
    for a,b in r:
        t=a+0.25
        while t<b-0.3: put(sheepS(260+140*rng.random(),0.5+0.4*rng.random()),t,0.28+0.3*rng.random()); t+=0.8+1.7*rng.random()
    r=runs('stamp',join=0.5); note('sheep running: hooves',r)
    for a,b in r:
        t=a+0.03
        while t<b: put(thump(120+60*rng.random(),0.09,0.35),t,0.8+0.5*rng.random()); t+=0.05+0.05*rng.random()
    r=runs('pigeat',join=0.6); note('the pig eating: chew + grunts (modelled)',r)
    for a,b in r:
        t=a+0.1
        while t<b-0.2: put(chew,t,0.55); put(oink,t+0.55,0.6) if t+0.9<b else None; t+=1.7+0.5*rng.random()
    r=runs('pig',join=0.8); note('the pig: soft grunt',r)
    for a,b in r: put(oink,a+0.35,0.42)
    r=runs('gun',join=0.35); note('cannon fired',r)
    for a,b in r: put(blast(2.6),a,0.9)
    st=[rec(f'footstep_concrete_00{q}.ogg',0.1) for q in range(4)]; gr=[lp(x,3) for x in st]
    for k,dt,g in (('step',0.36,0.55),('march',0.25,0.5)):
        r=runs(k); note(k+': footsteps on grass / marching',r)
        for a,b in r:
            t=a+0.05;i=0
            while t<b:
                for q in range(3 if k=='march' else 1): put(gr[(i+q)%4],t+0.012*q,g*(0.7+0.5*rng.random()))
                t+=dt*(0.97+0.06*rng.random());i+=1
    r=runs('row',join=0.7); note('oars: water strokes',r)
    for a,b in r:
        t=a+0.15
        while t<b-0.1: put(rec('splash_05.ogg',0.1),t,0.45); put(rec('creak3.ogg',0.08),t+0.35,0.35); t+=1.2
    r=runs('flag',join=0.6); note('flag flapping: cloth',r)
    for a,b in r:
        t=a+0.05
        while t<b: put(rec('cloth3.ogg',0.08),t,0.25+0.2*rng.random()); t+=0.42+0.25*rng.random()
    r=runs('quill',join=0.4); note('quill on paper',r)
    for a,b in r:
        t=a+0.05
        while t<b-0.05: put(rs(N(0.09)-lp(N(0.09),3),0.07)*(np.sin(np.pi*tm(0.09)/0.09))[:,None],t,0.45+0.3*rng.random()); t+=0.12+0.09*rng.random()
    # --- key actions, on their words ---
    def E(name,snd,p,w=None,dt=0.0,g=1.0):
        t=T(p,w); ev(name,t); put(snd,None if t is None else t+dt,g*BST.get(f'{c}|{name}|{0 if t is None else round(t,1)}',1.0))
    small=rec('impactPlastic_medium_000.ogg',0.13) if glob.glob(W+'/lib/**/impactPlastic_medium_000.ogg',recursive=True) else rec('impactGeneric_light_000.ogg',0.13)
    clap=rec('applause-clapping-church-crowd-immersive.wav',0.12); cam=rec('Camera_01.wav',0.13); velc=rec('Velcro_01.wav',0.12); coin=rec('handleCoins.ogg',0.13); chalk=rec('scratch_003.ogg',0.1); ice=rec('glass_005.ogg',0.12); pour=rec('splash_10.ogg',0.13)
    beep=lambda f=1100,d=0.16: st2(np.sin(2*np.pi*f*tm(d))*np.minimum(1,np.minimum(tm(d)/0.008,(d-tm(d))/0.02)))*0.12
    alarm=np.concatenate([beep(1500,0.11),beep(1150,0.11)]*3); quindar=beep(2525,0.25)*0.6
    heart=np.concatenate([thump(52,0.22,0.8),thump(46,0.3,0.6)])
    cork=np.concatenate([st2(np.sin(2*np.pi*(320*tm(0.09)+3200*tm(0.09)**2))*np.exp(-tm(0.09)*26))*0.7,steamh(0.7)*0.7])
    big_=lambda f=42,g=1.0: thump(f,1.5,1.1*g)
    def reed(fs,d,g=1.0): t_=tm(d); x=sum(sum(np.sin(2*np.pi*f*dt_*(h+1)*t_+h)/(h+1)**1.1 for h in range(7)) for f in fs for dt_ in (1,1.006)); e=np.minimum(1,np.minimum(t_/0.05,(d-t_)/0.09)); return rs(lp(st2(x),3),0.1)*g*e[:,None]
    tune=np.concatenate([reed(q,0.3) for q in ((262,330,392),(196,392),(262,330,392),(196,392),(294,349,440),(196,349),(262,330,523),(262,392))])
    off_=np.concatenate([reed(q,0.27) for q in ((233,294),(349,370),(262,311),(196,277),(330,349),(220,311))])
    scrp=rec('sfx100v2_stones_02.ogg',0.12); scr=lambda d=0.35: rs(N(d)-lp(N(d),3),0.1)*(np.sin(np.pi*tm(d)/d)**0.6)[:,None]*(0.6+0.4*np.sign(np.sin(2*np.pi*38*tm(d))))[:,None]
    airp=lambda d=0.9: rs(lp(N(d),5),0.09)*(np.sin(np.pi*tm(d)/d))[:,None]
    pip=rec('impactMetal_medium_000.ogg',0.14); chip_=rec('impactMining_001.ogg',0.13); drill=lambda d: rs(lp(st2(sum(np.sin(2*np.pi*140*(h+1)*tm(d))/(h+1) for h in range(9))),5)+(N(d)-lp(N(d),3))*0.02,0.11)
    keys=rec('Key_Lock_Door_15.wav',0.13); wave_=rec('splash_10.ogg',0.13); sir=np.concatenate([sirenS(1.3)]*3); gull=None
    gavel=np.concatenate([wood,np.zeros((int(0.12*SR),2)),wood*0.8]); tear=rec('Velcro_01.wav',0.12); hit=lambda f=46,g=1.0: thump(f,1.5,1.1*g); wood2=rec('impactWood_medium_000.ogg',0.13); soft=rec('impactSoft_medium_001.ogg',0.12); laugh=rec('ogalaughter_2.ogg',0.08) if glob.glob(W+'/lib/**/ogalaughter_2.ogg',recursive=True) else soft; horn=lambda d=1.3: lp(reed((98,147),d),5); bigbell=rec('impactBell_heavy_002.ogg',0.16); splash=rec('splash_10.ogg',0.14); scroll=rec('bookOpen.ogg',0.13); bclose=rec('bookClose.ogg',0.13); dom=rec('impactWood_heavy_000.ogg',0.15); clap2=clap[:int(1.6*SR)]*np.minimum(1,(1.6-tm(1.6))/0.5)[:,None]; train=np.concatenate([steamh(0.22) for _ in range(6)]); cork_=cork[:int(0.12*SR)]
    def seq(name,arr):
        for a_ in arr: E(name+': '+str(a_[2] or a_[1][:14]),a_[0],a_[1],a_[2],a_[3] if len(a_)>3 else 0,a_[4] if len(a_)>4 else 1.3)
    if c==1:
        seq('ev',[(oink,'This pig is',None,0.35,1.5),(chew,'This pig is','potato',0.35,1.8),(paper,'Eleven weeks','weeks',0,1.4),(horn(1.2),'Eleven weeks','five',0,0.8),(hit(48),'Eleven weeks','soldiers',-0.3,0.9),(bigbell,'And in the middle','dead',0,0.7),(paper2,"And here's the",None,0.1,1.4),(wood,'The order to','order',0,1.4),(hit(40,1.1),'Somebody just',None,0.1,1.1),(paper2,'And of the','order',0,1.4),(lp(blast(2.0,0.5),8),'That one was','obeyed',0,0.8),(oink,'And the pig','pig',0,1.4),(dom,'And the pig','line',0,1.0),(key,'And the pig','six',0,1.4),(dom,'Domino number',None,0.1,1.5),(wood2,'Washington, D.C.',None,0.1,1.0),(paper,'Washington, D.C.','june',0,1.4),(bell,"That's about",'million',0,0.6),(paper2,'Now they sign','treaty',0,1.4),(scr(0.7),'Now they sign','straight',0,1.4),(splash,'Now they sign','sea',0,1.8),(scroll,'to the middle',None,0,1.3),(clap2,'Lovely. Clear','clear',0,1.0),(key,'The channel.',None,0,1.4),(hit(46,1.1),'There were two',None,0.05,1.2),(chalk,'If you mean the one','haro',0,1.4),(clap2*0.7,'If you mean the one','american',0,0.8),(chalk,'If you mean the other','rosario',0,1.4),(key2,'One missing',None,0.1,1.5),(key2,'One missing','word',0.1,1.5),(bell,'The prize','san',0,0.6),(oink*0.0,'The prize','seven',0,0.0),(wood2,'So for years','ours',0,1.3),(rec('glass_005.ogg',0.1),'Coast Salish','built',0,1.2),(rec('glass_001.ogg',0.1),'Layer after',None,0.2,1.2),(rec('glass_002.ogg',0.1),'Layer after','bone',0,1.2),(rec('glass_003.ogg',0.1),'One shell','dated',0,1.1),(paper,'And remember the','date',0,1.4),(key,'And remember the','day',0,1.4),(lock,'And remember the','trigger',0,2.0),(sheepS(300,0.9),'But first,','sheep',0.1,1.6),(sheepS(360,0.7),'But first,','bring',0,1.1)])
    if c==2:
        seq('ev',[(sheepS(280,0.9),'You could cover',None,0.6,1.3),(sheepS(340,0.8),'You could cover','sheep',0,1.4),(wood2,'In December','lands',0,1.4),(soft,'Off come','bags',0,1.5),(oink,'And a few pigs',None,0.3,1.6),(wood2,"That's a British",'fur',0,1.2),(cloth,"That's a British",'governor',0,1.3),(pour,'He grows',None,0.2,1.0),(bclose,'And he keeps','journal',0,1.4),(bell,'All quiet',None,0.0,0.4),(sheepS(300,0.7),'It was often','quiet',0,1.6),(wood2,'It was often','not',0,1.2),(wood,'First comes','duty',0,1.4),(tear,'Three officers','threatened',0,1.2),(splash,'Three officers','off',0,1.4),(wood,"It's not a",'popular',0,1.3),(paper2,'Then an American','tax',0,1.4),(wood,'The bill, is','eighty',0,1.4),(soft,'Griffin says','no',0,1.6),(coin,'If you pay','taxes',0,1.4),(lock,'In it, is','sheriff',0,1.4),(metal,'In it, is','armed',0,1.1),(rec('creak1.ogg',0.13),'Close to the','pen',0,1.5),(sheepS(200,0.9),'Forty-five',None,0.1,1.6),(metal2,'Now, you can','arrest',0,1.3),(gavel,'He holds an','auction',0,1.8),(gavel,'By lunchtime','owners',0,1.5),(splash,'You have to get','boat',0,1.5),(paper,'This is a real',None,0.1,1.4),(st2(np.sin(2*np.pi*(1500*tm(0.5)+900*tm(0.5)**2)))*np.minimum(1,np.minimum(tm(0.5)/0.03,(0.5-tm(0.5))/0.1))[:,None]*0.12,'The rams, obey','signal',0,1.3),(wood,'The rams, obey','jumped',0,1.8),(rec('creak2.ogg',0.13),'The rams, obey','pen',0,1.4),(st2(np.sin(2*np.pi*(1500*tm(0.5)+900*tm(0.5)**2)))*np.minimum(1,np.minimum(tm(0.5)/0.03,(0.5-tm(0.5))/0.1))[:,None]*0.12,'The well-known','shepherd',0,1.1),(paper2,'So the Company','bill',0,1.4),(wood,"And it isn't",'eighty',0,1.4),(scroll,"It's for nearly",None,0.1,1.4),(coin,"It's for nearly",'fifteen',0,1.6),(coin,'For the rams.','thousand',0,1.6),(dom,'So now it','night',0,1.1),(lock,'So now it','guns',0,1.4),(wood,'And what it','calm',0,1.3),(cloth,'Keep an eye','pocket',0,1.5),(bclose,'All quiet.',None,0,0.3),(bell,'And then, on','gold',0,1.0),(coin,'And then, on','gold',0.05,1.4)])
    if c==3:
        seq('ev',[(wood2,'Eighteen fifty',None,0.1,1.0),(splash,"There's gold",'gravel',0,1.2),(coin,"There's gold",'rich',0,1.4),(metal,'Most of them',None,0.1,1.2),(rec('sfx100v2_thunder_01.ogg',0.1),'And on the long','wet',0,1.0),(wood,'By the spring','claims',0,1.4),(wood,'By the spring','eighteen',0,1.3),(scr(0.4),"He's from",None,0.1,1.2),(paper2,'And he believes','law',0,1.4),(wood,"He's wrong",None,0.1,1.5),(wood,'So in April','claim',0,1.6),(scr(0.5),'So in April','plants',0,1.5),(bigbell,'Potatoes.',None,0,0.8),(oink,'He has about','pigs',0,1.6),(oink,'And one of them',None,0.3,1.4),(grunt(95,0.25),'The pig comes',None,0.05,1.8),(scr(0.35),'The pig comes','digs',0,1.9),(chew,'The pig comes','eats',0,1.9),(grunt(80,0.3),'The pig comes','goes',0,1.7),(oink,'And then, the pig comes','back',0,1.7),(chew,'And then, the pig comes','back',0.5,1.6),(paper,'In his sworn','statement',0,1.4),(paper,'Thirteen years',None,0.2,1.3),(rec('creak1.ogg',0.12),'Cutlar looks',None,0.1,1.3),(chew,'Cutlar looks','eating',0,1.7),(oink,'By one account','old',0,1.2),(blast(2.4,1.1),'It does mention','shot',0.24,2.2),(cloth,'It does mention','shot',0.55,1.8),(cloth,'It does mention','shot',0.8,1.6),(cloth,'It does mention','shot',1.1,1.2),(stones2,'One.',None,0.3,0.7),(bclose,'And Charles','journal',0,1.4)]+[(wood2,'Three exclam','marks',-0.5+0.28*q,1.5) for q in range(3)]+[(soft,"That could've",'handshake',0,1.4),(squeal(0.4),"That could've",'pig',0,1.0),(hit(44,1.1),'A hundred dollars',None,0.05,1.2),(coin,'A hundred dollars',None,0.15,1.6),(squeal(0.35),'For a pig',None,0.1,1.0),(coin,'By one reck','six',0,1.6),(cloth,"There's a line",None,0.1,1.4),(cloth,"It's perfect",'trace',0,1.2),(wood,"It's perfect",'oldest',1.4,1.2),(np.concatenate([wood,np.zeros((int(0.14*SR),2)),wood,np.zeros((int(0.14*SR),2)),wood]),'Because that same','turns',-0.2,1.7),(wood2,'They tell him','pay',0,1.4),(rec('impactPlate_medium_000.ogg',0.12),'The British side','stern',0,1.0),(wood,'But then Cut','british',0,1.5),(wood,'And Cutlar says, this','american',0,1.5),(gavel,'Because now it','judge',0,1.5),(bclose,'Because now it','law',0,1.6),(hit(48),'Because now it','island',0,1.0),(pip,'And on the Fourth','flag',0,1.0),(clap2,'And on the Fourth','together',0,0.9),(horn(1.6),'Unless',None,1.2,0.9)])
    if c==4:
        seq('ev',[(thump(60,0.5,1.0),'His name is','harney',0,1.4),(gavel,"He's been",'courtmartialed',0,1.5),(gavel,"He's been",'four',0,1.6),(rec('creak2.ogg',0.13),'He was once','hang',0,1.4),(horn(1.0),"He's steaming",None,0.1,0.8),(rec('drawKnife2.ogg',0.1),"And there's a flag",None,0.1,1.2),(paper2,'They sign a','petition',0,1.4),(paper,'Now, he could','write',0,1.3),(tear,"He doesn't.",None,0.1,1.5),(wood,'On the eighteenth','eighteenth',0,1.4),(hit(46),'And the man he','pickett',0,1.0),(bell,"He's thirty",'last',0,0.8),(paper2,"That's who gets",'order',0,1.4),(splash,'On the twenty','lands',0,1.8),(wood,'Right next to','notice',0,1.9),(wood,'Right next to','notice',0.35,1.8),(wood,'In other words','british',0,1.4),(paper,'Imagine being','money',0,1.3),(hit(48),'Imagine being','army',0,1.1),(rec('squeak toy - squeak1.wav',0.05),'The very next','brand',0,1.0),(wood2,'He marches','arrest',0,1.4),(rec('impactPlate_medium_000.ogg',0.12),'The captain did','come',0,1.0),(horn(1.8),'He sends a','warship',0,1.1),(hit(38,1.2),'H.M.S. Tribune',None,0.1,1.2),(metal2,'H.M.S. Tribune','thirtyone',0,1.4),(np.concatenate([metal*0.6 for _ in range(6)]),'The Tribune','anchor',0,1.4),(splash,'The Tribune','anchor',0.25,1.7),(metal2,'The Tribune','points',0,1.3),(horn(1.2),'Then a second','second',0,0.9),(horn(1.4),'Then a second','third',0,0.9),(windB[:int(2.5*SR)],"There's no wall",None,0,1.2),(cam,"There's no wall",'view',0,1.3),(hit(34,1.2),'merely a',None,0.2,1.2),(bclose,"But he doesn't",'orders',0,1.3),(paper2,'And across','mind',0,1.4),(metal,"He's sending",'guns',0,1.4),(hit(40,1.1),'And the order goes','captain',0,1.1)])
    if c==5:
        seq('ev',[(wood2,'The captain',None,0.1,1.0),(paper,'And on the third','third',0,1.3),(horn(1.0),'He has three','three',0,0.8),(metal,'He has three','marines',0,1.1),(paper2,'He has three','governor',0,1.3),(rec('impactPlate_medium_000.ogg',0.12),'And he asks','meeting',0,1.1),(paper2,'He sends Pickett','note',0,1.4),(splash,'So Hornby gets','rowed',0,1.5),(st[0],'And he walks','walks',0,1.8),(st[1],'And he walks','walks',0.4,1.8),(st[2],'And he walks','walks',0.8,1.8),(wood2,'They sit',None,0.1,1.3),(paper2,'And Hornby takes','letter',0,1.6),(wood,"It's Marcy",'letter',0,1.2),(key,'And Pickett looks','date',0,1.6),(paper,"That's four",None,0.1,1.3),(wood,'And Pickett says, no','no',0,1.5),(cloth,'Hornby walks back',None,0.1,1.3)]+[(bigbell,'At eleven',None,0.1+0.75*q,0.6) for q in range(3)]+[(metal2,'So if the marines','shoot',0,1.2),(lp(blast(2.0,0.6),6),'So if the marines','answer',0,1.0),(rec('creak3.ogg',0.12),'So picture','deck',0,1.4),(paper2,"He's got the order",'order',0,1.4),(paper,'Then sixty-four','letter',0,1.3),(paper2,'Then sixty-four','america',0,1.1),(dom,'So Captain','bravest',0,1.0),(rec('creak2.ogg',0.13),'So Captain','entire',0,1.3),(soft,'Nothing.',None,0.05,1.5),(thump(50,1.2,0.8),'Nothing.',None,0.08,0.9),(np.concatenate([grunt(70,0.6),np.zeros((int(0.4*SR),2)),grunt(64,0.7)]),'But every single','sleep',0,0.6),(oink,'But every single','woke',0,1.0),(wood,'Governor Douglas is','furious',0,1.6),(hit(36,1.2),'H.M.S. Ganges',None,0.1,1.2),(horn(2.2),'And two days','biggest',0,1.1),(metal2,'H.M.S. Ganges','eightyfour',0,1.3),(cloth,'Baynes is in','hats',0,1.4),(laugh,'Baynes is in','jokes',0,1.0),(lp(blast(2.2,0.6),8),"He's also",'orleans',0,1.0),(soft,'And he backs','backs',0,1.4),(oink,"He's said to",'pig',0,1.5),(paper,'And I should','wrote',0,1.3),(wood,'But his orders','real',0,1.3),(rec('creak2.ogg',0.13),'A domino was','falling',0,1.5),(soft,'A domino was','hand',0,1.8),(soft,'A domino was','kept',0,1.8),(key2,'If you like','subscribe',0,1.6),(bell,'If you like','subscribe',0.05,0.8),(cloth,"So that's it",'home',0,1.3),(thump(60,0.5,1.0),'Well. Nobody','harney',0,1.2),(horn(2.4),'And on the tenth','something',0,1.3)])
    if c==6:
        seq('ev',[(splash,"It's more",None,0.1,1.7),(metal2,'A hundred and seventy','cannons',0,1.4),(np.concatenate([metal*0.6 for _ in range(4)]),'They even take','eight',0,1.4),(rec('creak1.ogg',0.13),'They even take','haul',0,1.5),(hit(48),'By the end','sixtyone',-0.4,1.0),(horn(1.3),'And on the British','five',0,0.9),(metal2,'And on the British','sixtyseven',-0.3,1.1),(oink,'For one pig',None,0.2,1.6),(scr(0.5),'The Americans','digging',0,1.8),(scr(0.45),'The Americans','digging',0.6,1.6),(bclose,'And years later','rule',0,1.6),(gavel,"Robert's Rules",'move',0,1.5),(cloth,"Robert's Rules",'second',0,1.4),(blast(2.8,1.0),'Then the British','firing',0,2.0),(blast(2.6,0.9),'No, really','cannon',0,2.0),(blast(2.8,1.1),'No, really','cannon',0.75,2.0),(stones,'Into a cliff',None,0.15,2.0),(stones2,'Into a cliff','cliff',0.3,1.8),(paper,'And now we','check',0,1.3)]+[(bigbell,'The officers from',None,0.1+0.8*q,0.7) for q in range(3)]+[(reed((196,247,294),1.1),'On a British',None,0.0,0.9),(reed((220,262,330),1.2),'On a British','warship',0.0,0.9),(pour,'And afterwards','whisky',0,1.4),(ice,'And afterwards','whisky',0.35,1.5),(metal2,"And then they'd",'cannons',0,1.2),(paper2,'And a newspaper',None,0.1,1.3),(paper,'paper bullets','paper',0,1.5),(cork_,'paper bullets','claret',0,1.6),(pour,'paper bullets','spilt',0,1.5),(ice,"Claret's a",None,0.3,1.4),(wood,'It got','sillier',0.0,1.0),(bell,'It got','ship',0,0.6),(rec('squeak toy - squeak2.wav',0.05),'So there they',None,0.4,0.8),(np.concatenate([grunt(70,0.6),np.zeros((int(0.3*SR),2)),grunt(66,0.6)]),'Washington. And',None,0.2,0.6),(key,'There was no','telegraph',0,1.4),(paper2,'So President','finds',0,1.4),(tear,'So President','fight',0,1.2),(cloth,'He sends','feathers',0,1.5),(hit(44),'The Pork',None,0.05,1.0),(rec('impactMetal_medium_000.ogg',0.13),'The Pork','beans',0,1.5),(oink,'So, he','pork',0,1.6),(horn(1.4),'It takes','weeks',0,0.9),(train,'It takes','across',0,1.6),(paper2,'And when he','suggests',0,1.3),(wood2,'Share it',None,0.05,1.3),(clap2,'And this time','agree',0,1.1),(blast(2.6,1.0),'The big American','one',0,1.8),(splash,'The next March','land',0,1.6),(soft,'The next March','march',1.2,1.1),(rec('glass_002.ogg',0.1),'They find a','shells',0,1.3),(wood2,'The British thought','apart',0,0.7),(rec('creak1.ogg',0.12),'The British thought','apart',0.4,0.7),(np.concatenate([thump(110,0.12,0.6) for _ in range(12)]),'They had horse',None,0.2,1.3),(cloth,'They had horse','picnics',0,1.3),(clap2,'They had horse','birthday',0,1.0),(lp(blast(1.4,0.4),3),'They had horse','july',0,1.0),(oink,'People say','pig',0,1.1),(windB[:int(3*SR)],"But there's a small",None,0,0.8),(splash,'The guide to','drowning',0,0.5)])
    if c==7:
        seq('ev',[(horn(1.6),'In 1861','leaves',0,0.6),(windB[:int(4*SR)],'Gettysburg',None,0,1.2),(paper2,"And there's an order",'order',0,1.3),(lp(blast(3.0,0.7),9),'They called it',None,0.2,1.3),(lp(blast(3.0,0.6),12),'They called it','charge',0.2,1.1),(windB[:int(6*SR)],'In a single',None,0,1.1),(chalk,'He painted on','barn',0,1.2),(chalk,'He painted on','artist',0,1.2),(key,'But we still','island',0,1.2),(paper2,'So in 1871','agree',0,1.3),(rec('creak2.ogg',0.12),'The Emperor',None,0.1,1.2),(bigbell,'The Emperor','germany',0,0.8),(paper,'Kaiser Wilhelm','experts',0,1.4),(cloth,'And remember','tent',0,1.3),(scroll,'And on the twenty','answer',0,1.4),(hit(46,1.1),'Haro Strait',None,0.05,1.2),(clap2,'The islands are','american',0,1.1),(paper,'It took','twentysix',0,1.2),(oink,'It took','pig',0,1.4),(cloth,'The Royal Marines','enormous',0,1.6),(wood,"And the flagpole",'gone',0,1.4),(wood,'Eighty feet','chopped',0,1.9),(wood,'Eighty feet','chopped',0.35,1.7),(splash,'The British captain','navy',0,1.3),(coin,'The British captain','souvenirs',0,1.3),(oink,'I know which',None,0.4,1.3)])
        rep=[('Somebody writes','sentence',scr(0.3)),('So one of them','sheep',sheepS(300,0.6)),('So one of them','sheriff',lock),('Then there','gold',coin),('Then there','potatoes',scr(0.35)),('So a pig','eats',chew),('So a pig','shoots',blast(1.4,0.7)),('So a pig','flag',cloth),('So a general','sees',thump(60,0.4,0.9)),('So a general','lands',splash),('So a general','warships',horn(0.9))]
        for p_,w_,x_ in rep: E('replay '+w_,x_,p_,w_,0,1.6); E('+ domino '+w_,dom,p_,w_,0.1,1.2)
        seq('ev',[(dom,'So a general','order',0,1.7),(rec('creak2.ogg',0.13),'And then.',None,0.1,1.6),(soft,'A hand.',None,0.05,2.0),(thump(48,1.3,1.0),'A hand.',None,0.08,1.2),(birds[:int(2.5*SR)],'You can go',None,0,1.2),(rec('impactMetal_medium_000.ogg',0.13),'You can go','bronze',0,1.1),(paper,'People voted','voted',0,1.4),(bell,'People voted','kaiser',0,0.8),(cloth,'The British gave','flagpole',0,1.2),(bclose,'And if Charles','journal',0,1.3),(np.concatenate([grunt(66,0.6),np.zeros((int(0.5*SR),2)),grunt(62,0.7)]),'All quiet.',None,1.4,0.45),(np.concatenate([thump(100,0.1,0.6) for _ in range(16)]),'Now, if you','twenty',0,1.3),(rec('impactPlate_medium_000.ogg',0.13),'Now, if you','won',0,1.2),(key2,'That story','subscribe',0,1.7),(bell,'That story','subscribe',0.05,0.8),(oink,'That story','pig',0.1,1.7)])
    quiet=[(T(p,w) or -9) for p,w in P['sil']]
    # planned silences stay clean: duck all beds under them
    tt=np.arange(n)/SR; dk=np.ones(n)
    for q in quiet:
        if q>0: dk=np.minimum(dk,np.interp(tt,[q-1.1,q-0.85,q-0.05,q+0.02],[1,0.12,0.12,1]))
    fo*=dk[:,None]
    wl=int(0.12*SR); pw=np.convolve(np.mean(fo**2,1),np.ones(wl)/wl,'same'); r_=np.sqrt(pw)+1e-9; cg=np.minimum(1,0.15/r_); cg=np.convolve(cg,np.ones(960)/960,'same'); fo*=cg[:,None]
    pk=np.abs(fo).max(); bk=240; m=len(fo)//bk+1; e_=np.array([np.abs(fo[i*bk:(i+1)*bk]).max() if i*bk<len(fo) else 0 for i in range(m)]); e_=np.array([e_[max(0,i-3):i+4].max() for i in range(m)]); gg=np.minimum(1,0.9/np.maximum(e_,1e-6)); rel=gg.copy()
    for i in range(1,m): rel[i]=min(gg[i],rel[i-1]+0.03)
    fo*=np.interp(np.arange(n),np.arange(m)*bk+bk/2,rel)[:,None]; fo=np.tanh(fo*1.1)/1.1
    sf.write(f'{W}/ch{c}/foley.wav',fo.astype(np.float32),SR); open(f'{W}/ch{c}/spots.txt','w').write('\n'.join(log)); print('ch',c,'D',round(D,1),'foley peak',round(pk,2),flush=True)
if __name__=='__main__':
    for c in map(int,sys.argv[1:]): main(c)
