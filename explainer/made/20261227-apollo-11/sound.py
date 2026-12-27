# sound.py N... : music.wav (emotion-following library music) + foley.wav (real recordings + modelled sounds spotted from spot.json) per chapter
import json, sys, os, subprocess, glob, numpy as np, soundfile as sf
W = '/home/claude/xwork/20261227-apollo-11'; SR = 48000; A = W + '/lib/audio/'
M = {'marty':'marty-gots-a-plan','snitch':'sneaky-snitch','invest':'investigations','weasel':'scheming-weasel-faster','sad':'heartbreaking','morning':'morning','decis':'decisions','armies':'five-armies','hitman':'hitman','sneakadv':'sneaky-adventure','jaunty':'jaunty-gumption','meatball':'meatball-parade','teller':'teller-of-the-tales','lemon':'easy-lemon','carefree':'carefree','quirky':'quirky-dog','volatile':'volatile-reaction','dark':'darkest-child','merry':'merry-go','impact':'impact-moderato','horror':'classic-horror-1','temple':'temple-of-the-manes','ambler':'ambler','elev':'local-forecast-elevator','cipher':'cipher','monkeys':'monkeys-spinning-monkeys'}
# sec = (line prefix, track, gain dB); sil = (line, word): music cut ~1 s before it; peak = (from line, to line) +2.5 dB
PLAN = {
 1: dict(sec=[(0,'dark',1),("It's a little black",'cipher',0),('Three days before','dark',0),('And the thing that','snitch',0),('for eight hundred','jaunty',1),('But the switch was','decis',0),('Michael Collins, the','teller',0),('A daisy chain. Like','carefree',-1),('This is the story of','decis',1),("And it's the story of",'teller',1),('And it starts with','invest',0),('April the twelfth','armies',0),("America hasn't",'snitch',0),('And five days later','decis',0),('So he sends','invest',0),('The clever answer','cipher',0),("They didn't pick",'teller',0),('So on May the','armies',1),('Now, guess','invest',0),('Fifteen minutes','jaunty',0),('And that promise has','teller',-1),('Kennedy never saw','sad',-3),('But his date','impact',0),('But it came with','decis',1),('And in January','dark',1)],
   sil=[("It's broken.",None),('for eight hundred',None),('This is the story of','gave'),('Fifteen minutes.',None),('Remember the second',None),('Kennedy never saw','in'),('And in January','spaceship')], peak=[('So on May the','Now, guess')]),
 2: dict(sec=[(0,'invest',-1),('Three astronauts','impact',-1),('And all afternoon','cipher',0),('Now, there are' ,'dark',0),('But two things','dark',0),('And two. The','decis',1),('At six thirty-one','dark',-4),('The men outside','volatile',1),('Gus Grissom.','sad',-8),('Nobody ever','sad',-3),('On the Monday','invest',0),('We were too','decis',0),('Tough. And','armies',1),("That's link",'dark',0),('So they took','impact',0),('And from now','teller',0),('Next, somebody','snitch',0),('May the sixth','decis',1),('It tips again','hitman',2),('And that same day','carefree',0),("The pilot's name",'teller',1),('In fourteen','dark',0),('And the computer','cipher',0)],
   sil=[('At six thirty-one','fire'),('It took them about',None),('It was much too',None),('Gus Grissom.',None),('Ed White.',None),('Roger Chaffee.',None),('Nobody ever',None),('Tough. And',None),("The pilot's name",'neil')], peak=[('And two. The','At six thirty-one'),('It tips again','And that same day')]),
 3: dict(sec=[(0,'morning',-1),('So the program','carefree',0),('One wire','decis',0),('And at M','ambler',0),('One day, Lauren','monkeys',0),("She'd told",'snitch',0),('And then on Apollo','decis',0),('They got it back','ambler',0),('Luckily, another','lemon',0),('Now, the ship','quirky',0),("So it's thin",'dark',0),('July the fifth','decis',0),("They're practicing",'sneakadv',0),('The fake lunar','decis',1),('Twelve oh one.','volatile',1),('So they call it','hitman',2),('And the boss','jaunty',0),('And then Dick','dark',1),('So Kranz tells','armies',0),("That's link",'teller',1),('And in fifteen','decis',1)],
   sil=[("She'd told",None),('And then on Apollo','did'),('Twelve oh one.',None),('So they call it','abort'),('And then Dick','no'),("They'd just thrown",None)], peak=[('The question goes','And the boss')]),
 4: dict(sec=[(0,'jaunty',0),('Armstrong gives','invest',0),('Life insurance','sad',-2),('Because if the','sad',-4),('July the sixteenth','impact',0),('And two hundred','decis',0),("It's liquid",'dark',1),('So they send','volatile',0),('So somebody has','snitch',0),('Now the valve','sneakadv',0),("That's link",'teller',0),('Nine thirty-two','armies',1),('Five engines','armies',3),("Armstrong's heart",'jaunty',0),('And three days','morning',0),("There's another",'dark',1),('The plan seems','decis',0),('But an American','ambler',0),('Meanwhile, in','dark',-1),('Fate has','sad',-4),('And on July','cipher',0),('And a tiny','decis',2)],
   sil=[('Fifty-fifty.',None),('Because if the',None),('They tighten','still'),('Five engines',None),("There's another",None),('In event of',None),('And on July',None)], peak=[('Five engines',"Armstrong's heart")]),
 5: dict(sec=[(0,'cipher',0),("It's hardly",'snitch',0),('But they are' ,'decis',0),("But they're going",'invest',0),("That's link number five",'dark',0),('Michael Collins looks','morning',0),('Then Armstrong','impact',1),("Armstrong's timing",'decis',0),('And then, a yellow','dark',1),('The computer shows','volatile',0),("That's Armstrong",'dark',0),("They're six",'decis',1),('And there it is','armies',0),('Go, says','armies',2),('From alarm','impact',0),('It goes off','volatile',1),('And up there','teller',0),('So now Armstrong','cipher',0),("They're heading",'volatile',1),('So Armstrong takes','hitman',2),('Quantity light','volatile',2),('Sixty seconds','hitman',2),('The dust starts','dark',0),('Thirty seconds','dark',-4),('Houston, Tran','teller',1),('And in Houston, the','armies',2),("That's link number six",'jaunty',0),('Later, they','carefree',0),('And while the','armies',0),('in a pipe','dark',1)],
   sil=[('Program alarm.',None),('And there it is',None),('Sixty seconds.',None),('Thirty seconds.',None),('Nobody says',None),('Contact light.',None),('A thin probe',None),('Houston, Tran',None),('in a pipe',None)], peak=[('Go, says','From alarm'),('So Armstrong takes','Quantity light'),('And in Houston, the',"That's link number six")]),
 6: dict(sec=[(0,'dark',1),("If that pipe",'volatile',0),('And just before','decis',0),('So. What','snitch',0),('A nap.','carefree',0),('Ten fifty-six','teller',0),('And a boot','teller',-5),('He always said','morning',-1),('About twenty','ambler',0),("That's an actual",'monkeys',0),('And then he turns','temple',0),("They've got about",'jaunty',0),('Then the President','impact',0),("And he's still",'dark',0),('And more than','temple',0),('I am alone','sad',-4),("But that wasn't",'ambler',-1),('What scared him','sad',-1),('Down on the','invest',0),('In it, there','sad',-3),('So the man who','teller',-1),('They climb in','ambler',0),("And it's two men",'quirky',0),("All that's left",'morning',0),('And Aldrin looks','dark',1),('So he looks up','decis',2)],
   sil=[('the ice melts.',None),('A nap.',None),('And a boot',None),("That's one small",None),('Magnificent',None),('I am alone',None),('In it, there',None),("It's small.",None),('It says, engine',None)], peak=[('So he looks up',None)]),
 7: dict(sec=[(0,'dark',0),("That's it. That's",'snitch',0),('Houston checks','decis',0),('Sure.','carefree',-1),("It's cold",'sad',-2),("It's the Earth",'teller',-3),('And under that','cipher',0),('All night','invest',0),('And that same','decis',1),('And the signal','dark',-5),('So. The switch','cipher',0),('And then Aldrin','decis',0),("It's a pen.",'jaunty',1),('He puts it','decis',0),('And it holds','armies',0),('Link number seven','teller',1),('But that only','dark',0),("You're cleared",'impact',0),('Nine. Eight','hitman',1),('And the engine','armies',3),('And when they','carefree',0),('July the twenty','morning',1),("And there's paper",'snitch',0),("So, let's run",'volatile',0),('Things went wrong','dark',0),('But again','teller',1),('And that speech','sad',-2),('Now, if you','impact',0),('And subscribe','jaunty',0)],
   sil=[("It's the Earth.",None),('And the signal',None),('It had crashed',None),("It's a pen.",None),('Click.',None),('And it holds.',None),('And the engine lit.',None),("And that's why",None),('And that speech',None),('Now, if you',None)], peak=[('And that same','And the signal'),('And the engine','And when they'),('A promise, with','Things went wrong')]),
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
    moon={round(t,1) for t,s in F if s.get('moon',0)}
    F=[(t,{**s,'step':0} if round(t,1) in moon else s) for t,s in F]
    def B_(k,name,x,g,fd=0.25,mn=1):
        r=runs(k,mn); note(name,r); [bed(x,a,b,g,fd) for a,b in r]
    B_('cabin','Eagle cabin: fans and pumps (modelled hum)',hum(6,58,0.03)+rs(lp(N(6),9),0.012),0.8); B_('room','Mission Control: air conditioning + quiet room (modelled)',hum(6,60,0.02)+rs(lp(N(6),16),0.012),0.85); B_('alarm','cabin caution tone (modelled two-tone buzzer)',klax(5),0.5,0.06)
    B_('engine','rocket engine: low rumble (modelled)',rs(lp(N(6),46)*4+lp(N(6),12)*0.7,0.11),0.95,0.15); B_('rocket','Saturn V: deep roar + crackle (modelled)',rs(lp(N(6),70)*6+N(6)*(np.random.default_rng(3).random(int(6*SR))>0.997)[:,None]*6+lp(N(6),10),0.2),1.15,0.2); B_('jet','trainer jet engine (modelled)',whine(6,310)*0.5+rs(lp(N(6),7),0.06),0.8); B_('hiss','leaking gas hiss (modelled)',steamh(6),0.55)
    B_('fire','fire: recording',rec('fire-1.wav',0.09),0.9); B_('water','sea: loop recording',rec('sfx100v2_loop_water_01.ogg',0.08),0.8); B_('birds','outside: birds recording',rec('birds-isaiah658_0.ogg',0.05),0.7); B_('motor','car motor (modelled)',motor(6),0.6); B_('wind','wind (modelled)',rs(lp(N(8),70)*(0.7+0.3*np.sin(2*np.pi*0.23*tm(8)))[:,None],0.06),0.85)
    B_('cheer','cheering crowd: recording',rec('crowd_shouting_0.ogg',0.1),1.0); B_('murmur','crowd murmur: recording, filtered',lp(rec('crowd_shouting_0.ogg',0.1),26)*1.6,0.5)
    r=runs('ring',join=0.3); note('telephone bell (modelled)',r)
    for a,b in r: put(bellring(min(1.0,b-a)),a,0.7)
    r=runs('clock',join=0.3); note('big clock ticking',r)
    for a,b in r:
        t=a+0.1;i=0
        while t<b: put(rec('tick_001.ogg' if i%2 else 'tick_004.ogg',0.07),t,1.0); t+=0.5;i+=1
    r=runs('type',join=0.3); note('typewriter keys: switch recordings',r)
    for a,b in r:
        t=a+0.1
        while t<b: put(rec('sfx100v2_switch_01.ogg',0.1),t,0.35+0.35*rng.random()); t+=0.09+0.13*rng.random()
    r=runs('thread',join=0.3); note('copper wire pulled through rings: cloth + tiny metal',r)
    for a,b in r:
        t=a+0.1;i=0
        while t<b: put(rec('Cloth_03.wav',0.07) if i%2 else rec('impactMetal_light_000.ogg',0.05),t,0.8); t+=0.42;i+=1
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
    if c==1:
        E('switch hits the floor',small,'and the switch that','lying',0.0,1.5); E('+ bounce',small,'and the switch that','lying',0.22,0.7); E('BROKEN: snap',key2,"It's broken.",'broken',0,1.6); E('+ thud',big_(50),"It's broken.",'broken',0,0.8); E('arrow to the engine',riserS(0.7),"It's a little black",'fires',0,0.8); E('no spare: door slams',door,"They've got one",'spare',0,1.0); E('drawer opens',door,'And the thing that','youve',0.05,1.3); E('+ things rattle',coin,'And the thing that','drawer',0,1.0); E('auction gavel',wood,'This summer, that','sold',0,1.5); E('coins',coin,'for eight hundred',None,0.3,1.4); E('price lands',bell,'for eight hundred','dollars',-0.1,1.2); E('+ applause',clap[:int(2.2*SR)],'for eight hundred','dollars',0.1,0.9)
        for q in range(6): E(f'domino {q+1}',wood,'But the switch was',None,0.25+q*0.13,0.6)
        E('link breaks: stem snaps',key2,'Break one link',None,0.25,1.4); E('chain falls',cloth,'Break one link','useless',0,1.2); E('gives way: snap',key2,'This is the story of','gave',0,1.8); E('+ low hit',big_(40),'This is the story of','gave',0,1.0); E('water on the rocket',pour,'A twenty-four-year-old','pouring',0,1.3); E('Soviet launch',rs(lp(N(2.4),60),0.16)*np.minimum(1,(2.4-tm(2.4))/0.8)[:,None],'April the twelfth',None,0.1,1.2); E('orbit whoosh',steamh(1.2),'A Soviet pilot','flies',0,0.7); E('landing',thump(70,0.4,0.6),'A Soviet pilot','lands',0.9,1.2); E('newspaper',paper2,'And five days later','wrong',0,1.5); E('memo handed over',paper,'So he sends','memo',0,1.6); E('speech applause',clap[:int(3*SR)],'So on May the','stands',0.3,1.0); E('15: big hit',big_(44,1.2),'Fifteen minutes.',None,0,1.2); E('splash',rec('splash_03.ogg',0.13),'One flight','down',0.4,1.2); E('year ring: marker',chalk,'But his date','date',0.1,1.3); E('hatch creaks shut',rec('creak1.ogg',0.13),'And in January','spaceship',0.3,1.4); E('+ closes',door,'And in January','ready',0,1.3)
    if c==2:
        E('straps',velc,'Three astronauts','lie',0,1.3); E('radio crackle',zap(0.6),'And all afternoon','radio',0,1.0); E('radio crackle 2',zap(0.4),'And all afternoon','breaking',0,1.0); E('oxygen valve: gas',steamh(1.4),'One. It','filled',0,1.3); E('oxygen flame: whoof',blast(1.2,0.5),'One. It','burn',0,0.9); E('velcro rips',velc,'Nylon nets','velcro',0,1.6); E('hatch pressed shut: metal',metal,'So if the','shut',0,1.3); E('radio cuts out',zap(0.35),'At six thirty-one','fire',0.35,1.0); E('running on the gantry',np.concatenate([metal2*0.5]*1),'The men outside',None,0.5,0.8); E('hatch lock forced',lock,'It took them','hatches',0,1.4); E('chalk: TOUGH',chalk,'Tough. And','tough',0,1.6); E('chalk: COMPETENT',chalk,'Tough. And','competent',0,1.6); E('link gives way',cloth,"That's link",'gave',0,1.4); E('+ low hit',big_(40),"That's link",'gave',0,0.8); E('ship taken apart: metal',metal2,'So they took','apart',0,1.2); E('new hatch swings: door',door,'A new hatch','outwards',0,1.5); E('steering dead: click',key2,'It tips again','nothing',0,1.5); E('EJECT: bang',blast(1.4,0.9),'So he pulls','blasted',0,1.4); E('parachute opens',cloth,'The parachute','opens',0,2.0); E('+ air',steamh(0.8),'The parachute','opens',0,1.0); E('machine hits the ground',blast(3.0,1.1),'The parachute','hits',0,1.4); E('+ metal',metal2,'The parachute','hits',0.1,1.4); E('paper shuffled',paper,"Because he's just",'paperwork',0,1.5); E('NEIL: hit',bell,"The pilot's name",'neil',0,1.2)
    if c==3:
        E('wire through the ring',rec('impactMetal_light_000.ogg',0.1),'If the wire','through',0,1.4); E('wire around',cloth,'If the wire','around',0,1.4); E('buttons mashed',np.concatenate([np.concatenate([key*0.7,np.zeros((int(0.05*SR),2))]) for _ in range(9)]),'One day, Lauren','pushing',0,1.3); E('computer crash: zap',zap(0.7),'One day, Lauren','crashes',0,1.6); E('+ glass',glass,'One day, Lauren','crashes',0.05,0.8); E('no need: papers down',paper2,'Hamilton wants','no',0,1.2); E('wrong button',key2,'And then on Apollo','did',0,1.8); E('+ alarm',alarm,'And then on Apollo','did',0.25,1.0); E('jobs dropped: wood',wood,'If his computer','drops',0,1.2); E('+ clatter',coin,'If his computer','drops',0.15,1.0); E('seats thrown out',metal2,'They made the','seats',0,1.3); E('paper wall',paper,'And in places','paper',0,1.6); E('nasty card pulled',paper2,'And today','picks',0,1.6); E('ALARM',alarm,'The fake lunar','alarm',0,1.5); E('1201: hit',big_(44),'Twelve oh one.',None,0,1.1); E('phone line opens',lock,'He asks the',None,0.2,1.3); E('ABORT: hit',blast(1.6,0.8),'So they call','abort',0,1.2); E('+ alarm tail',alarm,'So they call','abort',0.2,0.8); E('party: applause',clap[:int(1.6*SR)],'And the boss','well',-0.5,1.0); E('NO: stamp',wood,'And then Dick','no',0,1.8); E('Moon in the bin: metal',metal,"They'd just",'moon',0.2,1.2); E('pencil writing',chalk,'And Jack Garman','writes',0,1.6); E('pencil writing 2',chalk,'And Jack Garman','hand',0,1.6); E('list under glass',glass,'And he slides','glass',0,0.9); E('link 3 opens',bell,"That's link",'three',0,0.9); E('stopwatch',key,"And he'll",'thirty',0,1.5)
    if c==4:
        E('propeller plane',motor(2.6,62),'Neil Armstrong','he',0,1.0); E('chalk sketch',chalk,'Buzz Aldrin','how',0,1.4); E('coin tossed',coin,'Fifty-fifty.',None,0,1.6); E('signing',cloth,'So before they','sign',0,1.5); E('envelopes stacked',paper2,'So before they','stacks',0.2,1.4); E('mailbox',metal,'A friend would','post',0,0.9); E('night crowd',lp(rec('crowd_shouting_0.ogg',0.1),20)[:int(2.5*SR)],"The rocket's taller",'million',0,1.2); E('leak hiss',steamh(2.2),'And two hundred','leak',-0.1,1.6); E('lift: metal',metal2,'So they send','up',0,1.0); E('bolts: ratchet',np.concatenate([np.concatenate([key*0.8,np.zeros((int(0.07*SR),2))]) for _ in range(8)]),'They tighten','tighten',0,1.3); E('still hissing',steamh(1.6),'They tighten','still',0,1.6); E('bucket of water',pour,'So somebody has','pour',0,1.8); E('+ splash',rec('splash_03.ogg',0.12),'So somebody has','water',0.1,1.3); E('ice cracks',ice,'The water freezes','freezes',0,1.7); E('+ ice 2',glass,'The water freezes','freezes',0.3,0.8); E('valve wheel',rec('creak1.ogg',0.13),'Open a bit',None,0.1,1.5); E('valve wheel back',rec('creak2.ogg',0.13),'Open a bit','close',0,1.5); E('ignition',blast(2.6,1.0),'Five engines',None,0,1.4); E('+ Saturn roar',rs(lp(N(4.5),60)*5+lp(N(4.5),9),0.2)*np.minimum(1,np.minimum(tm(4.5)/0.3,(4.5-tm(4.5))/1.8))[:,None],'Five engines',None,0.1,1.4); E('crowd cheers',rec('crowd_shouting_0.ogg',0.1)[:int(2.4*SR)],'Five engines','climbs',0.2,1.0)
        for w_ in ('armstrongs','collins','buzz'): E('heartbeat',heart,"Armstrong's heart",w_,0.35,1.5)
        E('Luna appears: low hit',big_(40),"There's another",'spaceship',0,1.0); E('telephone rings',bellring(0.9),'But an American','moscow',0,0.9); E('fax/orbit paper',paper,'So he just','exact',0,1.5); E('last key: DISASTER',key2,'In event of','disaster',0,1.6); E('undocking latches',metal,'And on July','let',0,1.2); E('PUFF',cork,'And a tiny','puff',0,1.8)
    if c==5:
        E('air let out: hiss',steamh(1.2),'Between the two','let',0,1.1); E('latches',metal2,'But there','latches',0,1.0); E('POP: cork',cork,'But there','pops',0,2.0); E('nudge',thump(64,0.35,0.5),"It's hardly",'nudge',0,1.1); E('link 5 opens',bell,"That's link number five",'five',0,0.8); E('wings',cloth,'The Eagle','wings',0,1.5); E('engine ignition',blast(1.8,0.6),'Then Armstrong','light',0,1.2); E('too early: stopwatch',key,"Armstrong's timing",'early',0,1.6); E('ALARM 1',np.concatenate([alarm]*2),'And then, a yellow','light',0,1.7)
        for w_ in ('one','two','zero'): E('digit',key2,'The computer shows',w_,0,1.4)
        E('last digit',key2,'The computer shows','two',0.62,1.4); E('list: paper',paper,'Steve Bales calls','sheet',0,1.7); E('GO 1',big_(56,0.8),'Go, says','go',0,1.2); E('GO 2',big_(56,0.8),'Go, says Garman','bales',-0.35,1.2); E('radio beep: go',quindar,"We're go on",None,-0.3,1.2); E('ALARM 2',alarm,'It goes off','again',0,1.5); E('ALARM 1201',alarm,'It goes off','twelve',0,1.5); E('GO 3',big_(56,0.8),'Same type','go',0,1.2); E('small jobs fall',coin,'And up there','drops',0,1.3); E('bill: paper',paper2,'And the puff','bill',0,1.7); E('stadium crowd',rec('crowd_shouting_0.ogg',0.1)[:int(1.8*SR)],"They're heading",'football',0,0.8); E('car-sized boulder: horn off, stones',stones,"They're heading",'cars',0,1.2); E('boulder under a leg',stones2,'If one leg','boulder',0,1.4); E('tip over: metal',metal2,'If one leg','over',0,1.4); E('takes the controls',lock,'So Armstrong','controls',0,1.7); E('low fuel tone',np.concatenate([beep(880,0.18)]*2),'Quantity light',None,0,1.5); E('60: hit',big_(46,1.1),'Sixty seconds.',None,0,1.2); E('dust against metal',rs(N(3)-lp(N(3),3),0.05)*np.minimum(1,tm(3)/0.8)[:,None],'The dust starts',None,0.2,1.2)
        for q in range(3): E(f'heart {q+1}',heart,"His heart's",None,0.1+q*0.42,1.6)
        E('30: hit',big_(42,1.1),'Thirty seconds.',None,0,1.1); E('heart in the silence',heart,'Nobody says',None,0.5,1.5); E('CONTACT: soft chime',bell*0.7,'Contact light.','contact',0,1.1); E('engine stops',(whine(1.6,120)*np.linspace(1,0,int(1.6*SR))[:,None]),'Contact light.','light',0.4,1.0); E('probe touches: metal',rec('impactMetal_light_000.ogg',0.1),'A thin probe','touched',0,1.5); E('settles in the dust',thump(48,0.9,0.7),'Houston, Tran','landed',-0.2,1.0); E('room cheers',rec('crowd_shouting_0.ogg',0.1)[:int(3.4*SR)],'You got a bunch','breathing',0,1.3); E('+ applause',clap[:int(3.4*SR)],'You got a bunch','breathing',0.1,1.1); E('link 6 opens',bell,"That's link number six",'six',0,0.8); E('world cheers',rec('crowd_shouting_0.ogg',0.1)[:int(2.2*SR)],'And while the','cheering',-0.4,1.1); E('frost cracks',ice,'in a pipe','freeze',-0.3,1.8); E('+ frost 2',glass,'in a pipe','freeze',0.2,0.8)
    if c==6:
        E('ice forms',ice,"It's a fuel",'ice',0,1.6); E('pressure climbs',riserS(2.2),"The engine's",'pressures',0,1.2); E('pipe groans: metal',rec('creak1.ogg',0.13),'If that pipe','bursts',-0.2,1.5); E('burp',cork,'So there','burp',0,1.5); E('ice melts: water',rec('splash_07.ogg',0.12),'the ice melts.','melts',0,1.7); E('tick',key,"So. What's",'next',0,1.2); E('SKIPPED: stamp',wood,T('Really. They','and')+1.38,None,0,1.8); E('boot in the dust',thump(56,0.6,0.9),'And a boot','dust',0,1.7); E('+ grit',rec('footstep_snow_001.ogg',0.13),'And a boot','dust',0,1.8); E('hatch',door,'About twenty','door',0,1.3); E('lock clicks',lock,'Making sure','lock',0,1.4); E('flag pole: tap',metal,'The flag barely','barely',0,1.0); E('tap 2',metal,'The flag barely','ground',0,0.9); E('rocks',stones,'They collect','rock',0,1.5); E('camera',cam,'And a good photo',None,0.2,1.7); E('camera 2',cam,'And a good photo','camera',0,1.7); E('phone rings',bellring(1.0),'Then the President','calls',0,1.2); E('drawer',door,"And he's still",'other',0,1.2); E('signal lost: static',rs(N(1.4),0.06)*np.linspace(1,0,int(1.4*SR))[:,None],'Every time','dies',0,1.4); E('coffee poured',pour,"But that wasn't",'coffee',0,1.2); E('packet lands',rec('footstep_snow_001.ogg',0.12),'Aldrin drops','dust',0,1.8); E('hatch shut',door,'They climb in','shut',0.1,1.5); E('bump 1',small,"And it's two men",'turning',0,1.4); E('bump 2: plastic snaps',key2,"And it's two men",'bumping',0,1.7); E('+ suit cloth',cloth,"And it's two men",'bumping',0,1.2); E('knob nudged on the floor',small,"It's small.",'black',0,1.6); E('ENGINE ARM: low hit',big_(38,1.2),'It says, engine','engine',0,1.3)
    if c==7:
        E('radio beep',quindar,'The reason',None,-0.35,1.2); E('radio beep end',quindar,'The reason','off',0.45,1.2); E('panic needle',key,"That's it. That's",'panic',0,1.4); E('OUT: switch',key2,'Houston checks','out',0,1.6); E('padlock',lock,'Houston checks','armed',0,1.7); E('cold: shiver, air',steamh(1.4),"It's cold",None,0.2,0.8); E('lid: metal',metal,'Armstrong sits','metal',0,0.8); E('failed idea: zap',zap(0.4),'Maybe they','they',0.5,1.1); E('radio signal',np.concatenate([beep(720,0.12),np.zeros((int(0.2*SR),2))]*5),'At a radio','listening',0,1.0); E('falling whistle',st2(np.sin(2*np.pi*(1400*tm(1.8)-260*tm(1.8)**2)))*0.09,"It's going down",None,0.1,1.4); E('signal stops',zap(0.3),'And the signal','stops',0,1.4); E('crash, far away',lp(blast(2.6),12),'It had crashed',None,0,1.7); E('hole: tap',key,"There's a bit",'hole',0,1.3); E('electric: zap',zap(0.6),"But it's electric",'electric',0,1.6); E('screwdriver sparks',zap(0.4),"But it's electric",'metal',0,1.5); E('pocket: cloth',cloth,'And then Aldrin','pocket',0,1.7); E('THE PEN: chime',bell,"It's a pen.",'pen',0,1.4); E('+ hit',big_(50),"It's a pen.",'pen',0,0.9); E('cap off: pop',cork[:int(0.12*SR)],'A felt-tip',None,0.3,1.8); E('gavel',wood,'A felt-tip','sold',0,1.5); E('couch: soft thud',thump(80,0.4,0.6),'All that money','couch',0,1.2); E('pen slides in',cloth,'He puts it','hole',0,1.6); E('CLICK',key2,'Click.',None,0,2.6); E('+ latch',lock,'Click.',None,0.03,2.0); E('power flows',riserS(0.9),'And it holds.','holds',0,1.0); E('link 7 opens',bell,'Link number','seven',0,1.0); E('test button: dead click',key,"You can't",'try',0,1.4)
        for w_ in ('nine','eight','seven','six','five'): E('count',big_(60,0.7),'Nine. Eight',w_,0,1.1)
        E('ENGINE LIGHTS',blast(3.6,1.3),'And the engine lit.','lit',-0.05,1.5); E('+ roar',rs(lp(N(6),46)*4+lp(N(6),10),0.17)*np.minimum(1,np.minimum(tm(6)/0.15,(6-tm(6))/2.5))[:,None],'And the engine lit.','lit',0,1.4); E('flag falls: cloth',cloth,'And up they','flag',0,1.8); E('hatch opens',door,'And when they','hatch',0,1.4); E('handshake: cloth',cloth,'And then he','shakes',0,0.7); E('splashdown',rec('splash_10.ogg',0.15),'July the twenty','splash',0,1.9); E('+ big splash',rec('splash_03.ogg',0.15),'July the twenty','splash',0.05,1.6); E('stamp 1',wood,"And there's paper",'customs',0,1.4); E('stamp 2',wood,'Any diseases','determined',0,1.7)
        for p_,s_,g_ in (('A promise, with',clap[:int(1.2*SR)],1.2),('A hatch, that',door,1.6),('A failed test',alarm,1.3),('A leak, that',steamh(0.9),1.5),('A puff of air',cork,1.8),('A fuel tank',np.concatenate([beep(880,0.18)]*3),1.4),('And a switch',key2,1.9)): E('replay: '+p_,s_,p_,None,0.1,g_); E('+ link hit',wood,p_,None,0.02,0.9)
        E('folder closes',paper2,'And that speech','folder',0,1.6); E('lamp off',key,'No president','read',0.2,1.4); E('STOP button',key2,'Now, if you','button',0,1.6); E('subscribe click',key2,'And subscribe',None,0.4,1.5); E('+ bell',bell,'And subscribe',None,0.45,0.9); E('drawer slides',door,'And be nice',None,0.2,1.2); E('+ pen rolls',small,'And be nice','pens',0,1.4)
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
