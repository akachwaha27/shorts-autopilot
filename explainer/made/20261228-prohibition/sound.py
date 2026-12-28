# sound.py N... : music.wav (emotion-following library music) + foley.wav (real recordings + modelled sounds spotted from spot.json) per chapter
import json, sys, os, subprocess, glob, numpy as np, soundfile as sf
W = '/home/claude/xwork/20261228-prohibition'; SR = 48000; A = W + '/lib/audio/'
M = {'marty':'marty-gots-a-plan','snitch':'sneaky-snitch','invest':'investigations','weasel':'scheming-weasel-faster','sad':'heartbreaking','morning':'morning','decis':'decisions','armies':'five-armies','hitman':'hitman','sneakadv':'sneaky-adventure','jaunty':'jaunty-gumption','meatball':'meatball-parade','teller':'teller-of-the-tales','lemon':'easy-lemon','carefree':'carefree','quirky':'quirky-dog','volatile':'volatile-reaction','dark':'darkest-child','merry':'merry-go','impact':'impact-moderato','horror':'classic-horror-1','temple':'temple-of-the-manes','ambler':'ambler','elev':'local-forecast-elevator','cipher':'cipher','monkeys':'monkeys-spinning-monkeys'}
# sec = (line prefix, track, gain dB); sil = (line, word): music cut ~1 s before it; peak = (from line, to line) +2.5 dB
PLAN = {
 1: dict(sec=[(0,'snitch',0),('Drop it in','quirky',0),('Because then, it','jaunty',1),('This was America','ambler',1),('And one Christmas','sad',-3),("But here's the thing",'invest',0),("It's going to walk",'snitch',0),("So let's open",'jaunty',0),('The first round','monkeys',0),('Now, somebody has','sad',-3),('His name is Charles','morning',-3),('And he drinks','dark',-3),('And within two','sad',-4),('Thirty years','quirky',0),('So in June','decis',0),('She walks into','hitman',2),("By the time",'jaunty',1),('So she gets','hitman',1),('She pays her','carefree',0),('In nineteen oh','teller',-1),("So that's the first",'jaunty',0),('To close all','dark',0),("You'd need a polite",'carefree',1)],
   sil=[('And that would','illegal'),('that the government',None),('And he drinks',None),('And within two',None),('Bottles!',None),('You refused me',None),("You'd need a polite",None)], peak=[('She walks into','Because how do')]),
 2: dict(sec=[(0,'carefree',0),('And his story','decis',0),('He lives.','quirky',0),('And he\'s worked','snitch',0),('Look. Say one','invest',0),('If he votes','decis',0),('In Ohio, the','hitman',1),('Myron Herrick','jaunty',0),('Three hundred','armies',1),('But if he wants','snitch',0),('Then, in nineteen','elev',0),('So in December, nineteen fourteen','invest',0),('And it\'s nowhere','sad',-2),('But in April','dark',1),('Well, German','sad',-2),('A Wisconsin','decis',0),('And it helps','snitch',0),('So in December, nineteen seventeen','impact',0),('Mississippi goes','armies',2),('So put it on','jaunty',0),('But most people','quirky',0),('And then somebody','dark',1)],
   sil=[('It beats every',None),('They win.',None),('But in April',None),('Germans.',None),("It's treason.",None),('And on January','nebraska'),('And then somebody','number')], peak=[('Mississippi goes','So put it on')]),
 3: dict(sec=[(0,'decis',0),("The law's named",'snitch',0),('It all starts','dark',0),("And there's a catch",'quirky',0),('Bartenders wipe','sad',-3),('So what do you','monkeys',0),('And that\'s only','snitch',0),('So the first six','jaunty',0),('December, nineteen','ambler',0),('So his doctor','invest',-1),('The patient\'s','carefree',1),('And the third hole','snitch',0),('So the vineyards','merry',1),("And that's our",'jaunty',0),('Later on, a','marty',0),('Three holes','quirky',0),('Back in nineteen','dark',1)],
   sil=[('Soon, there are',None),('You get weird.',None),('The quantity is',None),("The patient's",'winston'),('A loan of',None),("He's looking for",None)], peak=[('So the vineyards',"And that's our")]),
 4: dict(sec=[(0,'marty',0),('So he learns','snitch',0),('So Remus buys','jaunty',1),('And somewhere on','decis',1),("He's robbing",'monkeys',0),('And he throws','merry',1),('Then he gets','sad',-3),('So who was','quirky',-1),('In one go','snitch',0),('Meet Izzy','meatball',1),('And they go out','monkeys',2),('My carrying','carefree',1),("And he's got",'weasel',1),('In one Brooklyn','snitch',0),('In five years','armies',0),('So the government','invest',0),('So, on the tab','jaunty',0),('At least the','decis',0),("Oh, you're",'snitch',1)],
   sil=[('Who work for',None),('Then he gets',None),('So who was',None),('No, not that',None),("He's standing",None),('and it fires',None)], peak=[('And they go out','And he\'s got'),('And he throws','Then he gets')]),
 5: dict(sec=[(0,'snitch',0),("The guards don't",'ambler',0),('Both of them','jaunty',0),('After about five','weasel',0),('And when they finally','decis',0),('But Cassiday','snitch',0),("And if that's",'quirky',0),('So one night','sneakadv',1),("He's fired",'marty',0),('And every evening','morning',-1),('And the agents','invest',0),('But they had','dark',0),('So now the government','snitch',0),('But the biggest','decis',1),('On the fourteenth','sad',-6),('And the next year','sad',-3),('So how do you','invest',0),('An accountant','quirky',0),('The government disagrees','armies',0),('October, nineteen','hitman',1),('Guilty.','armies',2),("So that's the gangster",'jaunty',0),('But I skipped','dark',1)],
   sil=[('Both of them had',None),('Four out of five',None),("It's the lieutenant",None),('And the court says','yes'),('Al Capone.',None),('On the fourteenth',None),('An accountant',None),('Guilty.',None),('It was a government',None)], peak=[('October, nineteen',"So that's the gangster")]),
 6: dict(sec=[(0,'cipher',0),('For paint. For','quirky',-2),('So years before','invest',0),('But now there','decis',0),('And the bootleggers','sneakadv',0),("So it's a race",'volatile',1),('And one more','dark',1),('Now, the officials','decis',-1),('People do not','dark',-1),('Christmas Eve','morning',-6),('And a man comes','dark',-3),("And then he's",'sad',-6),('Down in the','sad',-2),('And he and his','cipher',0),('So he calls','decis',1),('And he points','sad',-1),('So what does','invest',-1),('So how many','sad',-3),('They just knew','dark',0),('So, put it on','sad',-5),('And Wheeler?','teller',-2),('It would take','impact',1)],
   sil=[('Wood alcohol.',None),('People do not',None),('Christmas Eve',None),("And then he's",None),("It's the recipe",None),('The person who',None),('And they did it',None),('Nobody can pay',None),('Or a woman',None)], peak=[('So he calls','And he points')]),
 7: dict(sec=[(0,'ambler',0),('And then she','snitch',0),('And one day','decis',0),('So in nineteen','jaunty',0),('And the other','monkeys',0),('Meanwhile, the','dark',1),('And that boring','invest',0),('It walked past you','snitch',0),('It comes in','cipher',1),("It's the income",'armies',3),('The government could','quirky',0),('But now, paychecks','dark',0),('In nineteen nineteen','invest',0),("It's a budget",'jaunty',1),('April the seventh','carefree',1),('Then come the','impact',1),('And it comes','decis',1),("And it's over",'armies',2),('So, did it work','teller',-2),('But look at','volatile',1),("And there's one",'snitch',0),('Bring back the','marty',0),('And in nineteen','quirky',0),('But if you','teller',-1),("Don't take",'cipher',0),("Because it doesn't",'dark',0),('It turns into','impact',2),('If you like','carefree',1)],
   sil=[('I represent',None),('It stops working',None),("It's the income",None),("It's a budget",None),("And it's over",None),('somebody had',None),('I acknowledge',None),('It was printed',None),('It turns into',None)], peak=[("It's the income",'The government could'),('But look at','And the whole thing')]),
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
    # --- beds from the props ---
    def B_(k,name,x,g,fd=0.25,mn=1):
        r=runs(k,mn); note(name,r); [bed(x,a,b,g,fd) for a,b in r]
    B_('town','street: outdoor recording',rec('amb_outdoor1_loop.ogg',0.05),0.6); B_('birds','country: birds recording',rec('birds-isaiah658_0.ogg',0.05),0.6); B_('night','night street with snow: wind (modelled)',rs(lp(N(8),70)*(0.7+0.3*np.sin(2*np.pi*0.23*tm(8)))[:,None],0.05),0.8)
    B_('factory','factory: machine loop recording',rec('sfx100v2_loop_machine_01.ogg',0.06),0.6); B_('motor','car / truck engine (modelled)',motor(6),0.55); B_('bubble','bubbling jug / flask: bubbles recording',rec('loop_bubbles_1.ogg',0.07),0.55); B_('cheer','cheering crowd: recording',rec('crowd_shouting_0.ogg',0.1),0.8); B_('murmur','crowd murmur: recording, filtered',lp(rec('crowd_shouting_0.ogg',0.1),26)*1.6,0.4); B_('candle','quiet room with a candle (modelled hum)',hum(6,60,0.012),0.6); B_('trot','horse: trot recording',rec('Trot.ogg',0.1),0.9); B_('money','falling banknotes: paper flutter',lp(rec('Cloth_03.wav',0.06),3),0.5)
    r=runs('bike',join=0.3); note('bicycle: chain ticks',r)
    for a,b in r:
        t=a+0.05
        while t<b: put(rec('tick_001.ogg',0.05),t,0.8); t+=0.14
    r=runs('envy',join=0.3); note('the envelope: tiny paper footsteps',r)
    for a,b in r:
        t=a+0.05;i=0
        while t<b: put(rec('footstep_carpet_000.ogg' if i%2 else 'footstep_carpet_001.ogg',0.1),t,0.9); t+=0.35;i+=1
    st=[rec(f'footstep_concrete_00{q}.ogg',0.1) for q in range(4)]
    for k,dt,g in (('step',0.40,0.6),('crowd',0.13,0.5)):
        r=runs(k); note(k+': footsteps',r)
        for a,b in r:
            t=a+0.05;i=0
            while t<b: put(st[i%4],t,g*(0.7+0.5*rng.random())); t+=dt*(0.9+0.2*rng.random());i+=1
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
    gl=lambda n_,l=0.14: rec(f'impactGlass_heavy_00{n_}.ogg',l); clink=rec('sfx100v2_glass_01.ogg',0.12); clink2=rec('sfx100v2_glass_03.ogg',0.12); smash_=np.concatenate([gl(0),gl(1)*0.6]); drinkS=rec('Drink_02.wav',0.12); laughS=rec('ogalaughter_2.ogg',0.1); horn=rec('bicycle-horn-1.wav',0.12); whist=rec('79671__joedeshon__slide-whistle-down-01.wav',0.1); rim=rec('kdum-keesh.wav',0.12); scr=rec('160909__raccoonanimator__scratch-speed.wav',0.12); plop=rec('splash_05.ogg',0.13); splash2=rec('splash_10.ogg',0.14); eng=rec('generic_car_startengine.wav',0.11); carp=rec('car1.wav',0.1); _w=int(0.5*SR); _i=int(np.argmax([rms(carp[q:q+_w]) for q in range(0,len(carp)-_w,_w//2)]))*(_w//2); carp=carp[max(0,_i-int(0.7*SR)):_i+int(1.0*SR)]*np.interp(np.arange(min(len(carp),_i+int(1.0*SR))-max(0,_i-int(0.7*SR))),[0,int(0.4*SR),int(1.1*SR),int(1.7*SR)],[0,1,1,0])[:,None]; carp=carp/rms(carp)*0.1; swi=rec('swish-7.wav',0.13); drag=rec('creak2.ogg',0.12); pot=rec('metalPot1.ogg',0.12); jing=rec('jingles_HIT05.ogg',0.12); sad_=rec('jingles_PIZZI07.ogg',0.12); latch=rec('metalLatch.ogg',0.13); chop_=rec('chop.ogg',0.14); clap2=clap[:int(2.4*SR)]; bookc=rec('bookClose.ogg',0.13); bub=rec('bubble_01.ogg',0.12); trotS=rec('Trot.ogg',0.1)
    SN=dict(clink=clink,clink2=clink2,smash=smash_,glass=gl(0),drink=drinkS,laugh=laughS,horn=horn,whistle=whist,rim=rim,scratch=scr,plop=plop,splash=splash2,engine=eng,carpass=carp,swish=swi,creak=drag,pot=pot,jingle=jing,pizz=sad_,latch=latch,chop=chop_,clap=clap2,book=bookc,bub=bub,wood=wood,metal=metal,metal2=metal2,key=key,key2=key2,bell=bell,stones=stones,door=door,paper=paper,paper2=paper2,cloth=cloth,lock=lock,coin=coin,chalk=chalk,cam=cam,small=small,cork=cork,big=big_(46),low=big_(38),riser=riserS(0.9),zap=zap(0.5),steam=steamh(1.0),heart=heart,phone=bellring(0.9),thump=thump(75,0.4,0.6),siren=sirenS(0.9),cheer=rec('crowd_shouting_0.ogg',0.12)[:int(1.8*SR)],radio=np.concatenate([zap(0.3)*0.5,beep(900,0.12),beep(700,0.2)]),chime=np.concatenate([beep(660,0.18),beep(880,0.3)]))
    from events import EV
    for name,snd,p,w,dt,g in EV[c]: E(name,SN[snd],p,w,dt,g)
    quiet=[(T(p,w) or -9) for p,w in P['sil']]
    # planned silences stay clean: duck all beds under them
    tt=np.arange(n)/SR; dk=np.ones(n)
    for q in quiet:
        if q>0: dk=np.minimum(dk,np.interp(tt,[q-1.1,q-0.85,q-0.05,q+0.02],[1,0.12,0.12,1]))
    fo*=dk[:,None]
    pk=np.abs(fo).max(); bk=240; m=len(fo)//bk+1; e_=np.array([np.abs(fo[i*bk:(i+1)*bk]).max() if i*bk<len(fo) else 0 for i in range(m)]); e_=np.array([e_[max(0,i-3):i+4].max() for i in range(m)]); gg=np.minimum(1,0.9/np.maximum(e_,1e-6)); rel=gg.copy()
    for i in range(1,m): rel[i]=min(gg[i],rel[i-1]+0.03)
    fo*=np.interp(np.arange(n),np.arange(m)*bk+bk/2,rel)[:,None]; fo=np.tanh(fo*1.1)/1.1
    sf.write(f'{W}/ch{c}/foley.wav',fo.astype(np.float32),SR); open(f'{W}/ch{c}/spots.txt','w').write('\n'.join(log)); print('ch',c,'D',round(D,1),'foley peak',round(pk,2),flush=True)
if __name__=='__main__':
    for c in map(int,sys.argv[1:]): main(c)
