# sound.py N... : music.wav (emotion-following library music) + foley.wav (real recordings + modelled sounds spotted from spot.json) per chapter
import json, sys, os, subprocess, glob, numpy as np, soundfile as sf
W = '/home/claude/xwork/20261226-chernobyl'; SR = 48000; A = W + '/lib/audio/'
M = {'marty':'marty-gots-a-plan','snitch':'sneaky-snitch','invest':'investigations','weasel':'scheming-weasel-faster','sad':'heartbreaking','morning':'morning','decis':'decisions','armies':'five-armies','hitman':'hitman','sneakadv':'sneaky-adventure','jaunty':'jaunty-gumption','meatball':'meatball-parade','teller':'teller-of-the-tales','lemon':'easy-lemon','carefree':'carefree','quirky':'quirky-dog','volatile':'volatile-reaction','dark':'darkest-child','merry':'merry-go','impact':'impact-moderato','horror':'classic-horror-1','temple':'temple-of-the-manes','ambler':'ambler','elev':'local-forecast-elevator','cipher':'cipher'}
# sec = (line prefix, track, gain dB); sil = (line, word): music cut ~1 s before it; peak = (from line, to line) +2.5 dB
PLAN = {
 1: dict(sec=[(0,'dark',1),("It wasn't the wrong",'invest',0),('Seven seconds later','volatile',0),('The men in that room','decis',0),('It had been written','dark',0),('This is the story of a','decis',1),("And it's the story of the",'teller',0),('Oh, and that button','invest',0),('It starts in a town','morning',0),('So what is a nuclear','impact',0),("That's it. The hard",'lemon',0),('And if anything goes','decis',0),('Now, look closely','cipher',0),('So imagine a car','impact',0),('But pull almost','volatile',0),("And here's the part",'dark',0),('Chernobyl. Number','decis',1),('He made no such','dark',0),("But the people who'd",'sad',-1),("That's link number",'decis',1)],
   sil=[('And the reactor blew',None),('But somebody did.',None),("We'll get there.",None),("It's called A Z",None),("They'd seen it.",None),('Chernobyl. Number','number'),('Nobody told them.',None)], peak=[('But pull almost',"And here's the part"),('And they saw it in','The chief designer')]),
 2: dict(sec=[(0,'invest',0),('No problem.','lemon',0),('Except the diesels','decis',0),('So somebody had a','carefree',0),('The worst nuclear','dark',0),('They tried it in','snitch',0),('But reactor four','decis',0),('Link number two','dark',1),('In 1979','invest',0),('When even','snitch',0),('So. Friday','impact',0),('And then the telephone','decis',0),("It's such an",'sad',-1),('So they wait','cipher',0),('Link number three','decis',1),('Alexander Akimov','ambler',-1),('Next to him','sad',-1),('And behind them','invest',0),('Nobody in this','sad',-1),('The plan says','decis',1),('And then, it','dark',1)],
   sil=[('One minute. With',None),('The worst nuclear',None),('And then the telephone','rings'),('Nine hours.',None),('And he has been',None),('And then, it',None)], peak=[('And then the telephone','So they wait'),('Leonid touches',None)]),
 3: dict(sec=[(0,'dark',1),('Why? Nobody','invest',0),("And there's a well",'impact',0),('Nobody switched','dark',0),('Most accounts','invest',-1),('They took out','decis',1),('Link number four','decis',1),('Later calculations','dark',0),('One twenty-three, and','cipher',-2),('It was quiet','dark',-7),('Ten seconds','cipher',-3),('And Akimov turns','dark',-2),("It's one twenty-three",'dark',-1),('Link number five','volatile',1),('And at the bottom','hitman',2),('They needed eighteen','dark',1),('First, one blow','volatile',2),('A','volatile',2),('And in the control','dark',-4)],
   sil=[('Thirty.',None),('Nobody switched',None),('Later calculations','eight'),('It was quiet',None),('He presses',None),('They needed eighteen',None),('First, one blow',None),('the silence fell',None),('And not one person',None)], peak=[('And at the bottom','They needed eighteen')]),
 4: dict(sec=[(0,'decis',1),('A tank must','invest',0),("It's a good order",'dark',0),('Then he sends','decis',1),('They climb the dark','dark',1),('They looked for','sad',-1),('Out in the pump','sad',-2),('By now, the fire','volatile',1),('There are black','dark',0),('By five in the','teller',-1),('Within three weeks','sad',-2),('So why did','invest',0),("It's like weighing",'snitch',-1),('There was one strong','impact',0),('On the roof, it','dark',1),('One man tried','decis',1),('Link number six','dark',1),('And all this time','sad',0),('They keep going','sad',-2),('And then, the sun','morning',-1),('And somebody, was','morning',-1)],
   sil=[('But they',None),("And there isn't",None),('The three who',None),('They call','nobody'),("He's the first",None),('Within three',None),('Because three point',None),('On the roof, it',None),("A reactor that isn't",None),('And somebody, was',None)], peak=[('So up they go','There are black'),('One man tried','Link number six')]),
 5: dict(sec=[(0,'morning',0),('In the night','dark',-1),('In the morning','morning',0),('And there are soldiers','invest',0),('And nobody says','dark',-1),('So they get','carefree',-1),('And in the middle','sad',-1),('Outside, children','morning',-1),('And that evening','dark',0),('Link number seven','decis',1),('Then, on Sunday','sad',0),('They never came','sad',-3),('And the rest of','invest',0),('Monday morning','lemon',0),('Which is odd','snitch',0),('And everybody','decis',0),('So Cliff borrows','snitch',0),("And it's full",'dark',1),('They check their','invest',0),('And they call','decis',0),('All right, says','armies',0),('Less than half','impact',0),("And that's how",'teller',1),('Three days after','carefree',-1),('The public warn','sad',-1),('And at reactor','dark',1)],
   sil=[('And nobody says',None),('Link number seven',None),('Three days.',None),('They never came',None),("And it's full",None),('For a moment',None),('No.',None),("And that's how",None)], peak=[('And everybody','So Cliff borrows'),('And they call','Less than half')]),
 6: dict(sec=[(0,'dark',1),("You'll hear that",'invest',0),("They'd tried from",'volatile',0),('So somebody has','decis',0),('Now, maybe you','temple',0),('The truth is','lemon',0),("And they didn't",'impact',0),("But it's still dark",'dark',0),('He never forgot','decis',1),('They turn the','volatile',0),('We heard a','teller',1),('And do you know','sad',-1),('They lived.','morning',2),('Next, about four','ambler',0),("They didn't know",'sad',-1),('And then, there','decis',0),('So they send in','snitch',0),('So who do you','dark',0),('Three thousand','armies',1),('Some of them get','hitman',1),("That's your whole",'dark',0),('And then the next','hitman',1),('By November','impact',0),('Inside, workers','dark',0),('Back then, five','dark',1),('And in one of','sad',-3),('More than six','teller',0),('Whose fault','decis',1)],
   sil=[('Water.',None),('Almost none',None),('The truth is',None),('He never forgot',None),('They lived.',None),('So who do you',None),('You send',None),('Go!',None),('Valery Khod',None),('Whose fault',None)], peak=[('They turn the','And do you know'),('Some of them get',"That's your whole"),('And then the next','By November')]),
 7: dict(sec=[(0,'impact',0),('The operators did','decis',0),('They admit','invest',0),('The next year','dark',0),('And Leonid Top','sad',-1),("But Dyatlov won't",'invest',0),('And others start','decis',0),('And there it is','armies',1),("It doesn't let",'impact',-1),('But they were walk','dark',0),("So, let's run",'volatile',0),('A secret about','hitman',2),('Seven links. Break','decis',1),('How many people','sad',-2),('Two in the','sad',-4),('Thousands of','sad',-3),('The honest answer','sad',-4),('The rods were','lemon',0),('And in the forest','ambler',0),('But I promised','invest',0),('After the explosion','impact',0),('Until the fifteenth','decis',0),('And in a control','dark',1),('The same command','decis',1),('It turns.','dark',0),("That's all it was",'teller',-1),('Good night','sad',-2),('If you want','carefree',0)],
   sil=[('Human error',None),('And Leonid Top',None),('And there it is',None),('How many people',None),('Two in the',None),('The honest answer',None),('It turns.',None),('And this time, the',None),("That's all it was",None),('Good night',None)], peak=[('A secret about','Seven links. Break'),('And in a control','It turns.')]),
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
    B_('room','control-room hum + fans (modelled)',hum(6),0.8); B_('alarm','alarm buzzer (modelled)',klax(5),0.55,0.08); B_('alarm','+ room hum',hum(6),0.8)
    B_('fire','fire: recording',rec('fire-1.wav',0.09),1.0); B_('truck','fire engine: motor + two-tone horn (modelled)',motor(6,52)*0.8+hilo(6),0.95); B_('motor','bus / car motor (modelled)',motor(6),0.7); B_('heli','helicopter rotor (modelled)',chop(6),1.0)
    B_('water','water: loop recording',rec('sfx100v2_loop_water_01.ogg',0.08),0.8); B_('turb','turbine whine (modelled)',whine(6),0.75); B_('pump','pump hum + water (modelled)',hum(6,98,0.05)+rs(lp(N(6),10),0.018),0.8); B_('diesel','diesel engine (modelled)',motor(6,33),1.1); B_('robot','robot motor (modelled)',motor(6,88),0.75)
    B_('kettle','kettle steam (modelled)',steamh(6),0.8); B_('birds','town / birds outside: recording',rec('birds-isaiah658_0.ogg',0.05),0.7); B_('wind','wind on the roof (modelled)',rs(lp(N(8),70)*(0.7+0.3*np.sin(2*np.pi*0.23*tm(8)))[:,None],0.06),0.9); B_('bubbles','boiling water: loop',rec('loop_bubbles_1.ogg',0.06),0.7)
    r=runs('ring',join=0.3); note('telephone bell (modelled: two gongs, 22 Hz clapper)',r)
    for a,b in r:
        t=a
        while t<b-0.1: d=min(0.9,b-t); put(bellring(d)*np.minimum(1,(d-tm(d))/0.05)[:,None],t,0.9); t+=1.3
    r=runs('clock',join=0.3); note('big clock ticking',r)
    for a,b in r:
        t=a+0.1;i=0
        while t<b: put(rec('tick_001.ogg' if i%2 else 'tick_004.ogg',0.07),t,1.0); t+=0.5;i+=1
    r=runs('geiger',join=0.3); note('Geiger clicks where radiation specks are on screen (modelled)',r)
    dens={round(t,1):s.get('geiger',0) for t,s in F}
    for a,b in r:
        t=a+0.05
        while t<b: put(gc[rng.integers(5)],t,(0.55+0.5*rng.random())*0.85); v=dens.get(round(int(t*5)/5,1),40); t+=rng.exponential(1/float(np.clip(v/9,2.5,14)))
    st=[rec(f'footstep_concrete_00{q}.ogg',0.1) for q in range(4)]
    for k,dt,g in (('step',0.40,0.7),('crowd',0.13,0.5)):
        r=runs(k); note(k+': footsteps on concrete',r)
        for a,b in r:
            t=a+0.05;i=0
            while t<b: put(st[i%4],t,g*(0.7+0.5*rng.random())); t+=dt*(0.9+0.2*rng.random());i+=1
    r=runs('stamp',join=0.6); note('rubber stamp: wood + thump',r); [(put(wood,a+0.02,0.75),put(thump(70,0.3,0.35),a+0.02)) for a,b in r]
    r=runs('link',join=1.0); note('chain ball hits: metal + low thud',r); [(put(metal,a,1.1),put(thump(55,0.8,0.55),a),put(metal2,a+0.12,0.4)) for a,b in r]
    # --- key actions, on their words ---
    def E(name,snd,p,w=None,dt=0.0,g=1.0):
        t=T(p,w); ev(name,t); put(snd,None if t is None else t+dt,g*BST.get(f'{c}|{name}|{0 if t is None else round(t,1)}',1.0))
    PR=lambda p,w=None,dt=0.0,g=1.0:(E('button press: switch',key2,p,w,dt,1.6*g),E('+ metal body',metal,p,w,dt+0.02,0.7*g))
    if c==1:
        PR('a man pressed the stop','stop'); E('explosion',blast(3.4,1.0),'And the reactor blew','blew',-0.05,1.1); E('rubble',stones,'And the reactor blew','blew',0.7,1.1); E('lid thrown: metal',metal2,'Seven seconds later','thrown',0,1.6); E('+ steam',steamh(1.8),'Seven seconds later','thrown',0,1.6)
        E('drawer closes',door,'And then, says the','report',0.2,1.1); E('neutron hits',rec('impactPlank_medium_000.ogg',0.12),'This is the story of a',None,0.4,0.9); E('paper',paper,'A secret. A signature.',None,0,1.0); E('pen',cloth,'A secret. A signature.','signature',0,0.8); E('brushing teeth',np.concatenate([lp(steamh(0.16),2)]*9),'A man in Sweden',None,0.3,0.9)
        PR('Oh, and that button?','somebody',0.6,0.7); E('light bulb: switch',key,'Atoms split, and','electricity',0,1.4); PR('And if anything goes','button',0.5,0.8); E('AZ-5: big hit',thump(45,1.2,1.0),"It's called A Z",'five',0,1.0); E('rods drop: metal',metal2,'But pull almost','slam',0.9,1.4); E('folder opens',paper2,"And here's the part",None,0.2,1.2); E('number four hit',thump(45,1.6,1.2),'Chernobyl. Number','four',0,1.1); E('+ metal',metal,'Chernobyl. Number','four',0,1.2); E('papers piled',paper2,'The managers had',None,0.3,1.1)
    if c==2:
        E('power cut: clunk',metal,'What happens to a','out',0,1.2); E('hum dies',riserS(0.9)[::-1],'What happens to a','out',0,0.9); E('idea: bulb switch',key,'So somebody had a',None,0.6,1.2); E('bicycle freewheel',np.concatenate([np.concatenate([key*0.5,np.zeros((int(0.05*SR),2))]) for _ in range(12)]),'You know how a bicycle',None,0.2,0.5); E('distant blast',lp(blast(2.6),20),'The worst nuclear',None,0.2,1.2); E('recorder jams: zap',zap(0.5),'They tried it in 1985','recording',0.2,1.3); E('signing',cloth,'The director, Viktor','signed',0,1.2); E('letter seal',paper2,'In 1979',None,0.3,1.2); E('dial turned: click',key,'At six minutes past','turning',0,1.0)
        for q in range(2): E('telephone rings',bellring(1.1),'And then the telephone','rings',-0.1+q*1.45,1.8)
        E('receiver down',metal,"It's such an",None,0.2,0.6); E('door opens',door,'Because at midnight','door',0,1.5); E('number falls: low hum',riserS(2.2)[::-1],'And then, it',None,0,1.2)
    if c==3:
        E('hits: 400',thump(60,0.5,0.7),'Four hundred.',None,0,0.8); E('thirty: low hit',thump(38,1.8,1.0),'Thirty.',None,0,1.0); E('switch thrown',key2,'Switch everything','off',0,1.5); E('rod pulled: metal',metal2,'One rod. Then','rod',0,0.9); E('rod pulled',metal2,'One rod. Then','another',0,0.8); E('rods pulled',metal,'One rod. Then','ten',0,0.9)
        E('valve shut',metal,'They cut the steam','cut',0,1.0); E('turbine winds down',(whine(4,180)*np.linspace(1,0.1,4*SR)[:,None]),'They cut the steam','turbine',0,1.0); PR('He presses A Z',None,0.05,1.7); E('rods start: metal rumble',rumble(2.6,1.0),'Two hundred rods',None,0,1.0)
        for w_,q in (('jumps',0),('steam',0.1)): E('steam burst',steamh(1.2),'The power jumps.',w_,q,1.4)
        E('power climbs',riserS(4.2),'Ten times too',None,-0.3,1.6); E('channels groan',rumble(1.6,1.2),'The channels swell',None,0,1.1); E('rods jam: metal',metal,'The channels swell','jam',0,1.9); E('first blow',thump(36,2.0,1.6),'First, one blow','blow',0,1.2); E('+ rumble',rumble(1.6,1.0),'First, one blow','blow',0.1,1.0); E('second explosion',blast(4.2,1.25),'Then a second','second',0,1.25); E('roof falls: stones',stones,'The lid, a',None,0.6,1.3); E('metal lands',metal2,'The lid, a','roof',0.2,1.5); E('stones 2',stones2,'The lid, a','roof',0.5,1.2); E('lights flicker: zap',zap(0.6),'And in the control','flicker',0,1.3); E('dust falls',rec('sfx100v2_stones_03.ogg',0.1),'And in the control','dust',0.2,0.9)
    if c==4:
        E('tank bursts: metal',metal2,'A tank must',None,0.3,1.3); E('+ water',rec('splash_03.ogg',0.12),'A tank must',None,0.4,1.2); E('door in the corridor',door,'A moment later','runs',0,1.3); E('heavy door: metal creak',rec('creak1.ogg',0.14),'A big engineer','door',0,1.5); E('heavy door 2',metal,'A big engineer','door',0.5,0.9); E('the hole: deep wind',rs(lp(N(4),60),0.12)*np.minimum(1,tm(4)/0.6)[:,None],"And there isn't",None,0,1.0)
        E('ladder: metal',metal,'So up they go',None,0.2,0.8); E('ladder 2',metal2,'So up they go',None,0.65,0.7); E('hose water',rec('splash_10.ogg',0.12),'By five in the',None,0.2,1.2); E('needle hits the stop',key2,'And it stopped',None,0,1.7); E('scale: creak',rec('creak2.ogg',0.12),"It's like weighing",None,0.4,1.0); E('meter breaks',zap(0.4),'There was one strong','broke',0,1.3); E('rubble',stones,'There was one strong','rubble',0,1.2); E('thousands: hit',thump(42,1.4,1.0),'On the roof, it','thousands',0,1.1); E('valve wheel: creak',rec('creak1.ogg',0.13),"They're down in",'turning',0,1.4); E('valve wheel 2',rec('creak2.ogg',0.13),"They're down in",'hand',0,1.2); E('birds at sunrise',rec('birds-isaiah658_0.ogg',0.06)[:int(5*SR)],'And then, the sun',None,0,1.2)
    if c==5:
        E('rumble in the night',rumble(2.4,1.2),'In the night, she',None,0.8,1.1); E('windows shake',glass,'In the night, she','shook',-0.1,0.8); E('door out',door,'In the morning',None,0.4,1.0); E('hoses',steamh(1.8),'And there are soldiers','hosing',0,1.3); E('children play',rec('crowd_shouting_0.ogg',0.08)[:int(2.0*SR)],'Outside, children',None,0.2,0.7); E('door locked',lock,'So people water','lock',0,1.8); E('photo wall silence: clock',rec('tick_001.ogg',0.1),'Three days.',None,0.3,1.3); E('wind',rs(lp(N(4),70),0.09)*np.minimum(1,tm(4)/0.5)[:,None],'But the wind',None,0,1.1); E('brushing teeth',np.concatenate([lp(steamh(0.16),2)]*8),'Cliff Robinson works','brushed',0,1.1)
        for p_,w_ in (('And as he walks','alarm'),('He tries again.','alarm')): E('gate alarm',klax(0.9),p_,w_,-0.05,2.0)
        E('everybody sets it off',klax(1.6),'And everybody','everybody',0.1,1.9); E('shoe on the table',wood,'He puts it under',None,0.4,1.3); E('detector beeps',np.concatenate([st2(np.sin(2*np.pi*1240*tm(0.07)))*0.08,np.zeros((int(0.09*SR),2))]*7),'He puts it under','screen',0,1.2); E('dial Moscow',np.concatenate([np.concatenate([key*0.6,np.zeros((int(0.03*SR),2))]) for _ in range(6)]),'And they call','moscow',-0.4,0.9); E('NO: receiver slammed',metal,'No.',None,0.45,1.8); E('+ thud',wood,'No.',None,0.45,1.2); E('typewriter',np.concatenate([np.concatenate([key*0.7,np.zeros((int(0.06*SR),2))]) for _ in range(9)]),'Then we' if T('All right, says') is None else 'All right, says','reporting',0,1.0); E('tv on: click',key,'Less than half',None,0,1.4); E('parade crowd',rec('crowd_shouting_0.ogg',0.1)[:int(4*SR)],'Thousands of people',None,0,0.8); E('deep heat',rumble(4,1.0),'And right underneath',None,0.2,1.1)
    if c==6:
        E('drip',rec('splash_07.ogg',0.1),'Water.',None,0.3,1.4); E('lava',rumble(2.6,1.0),'And above it, the',None,0.2,1.0); E('steam burst',steamh(2.0),'If that lava','tear',0,1.7); E('+ blast',blast(2.4),'If that lava','tear',0,0.7); E('sacks land',thump(60,0.6,0.5),'Almost none',None,0.2,1.0); E('sack 2',thump(66,0.5,0.45),'Almost none',None,0.75,1.0); E('film projector: legend',np.concatenate([np.concatenate([key*0.35,np.zeros((int(0.04*SR),2))]) for _ in range(30)]),'Now, maybe you',None,0.5,0.7); E('light lands on the pipe',metal,'The flashlight','lands',0.5,0.8); E('valve wheel: creak',rec('creak1.ogg',0.14),'They turn the',None,0.1,1.8); E('valve gives: metal',metal2,'They turn the','wheel',0.1,1.2); E('rush of water',rec('sfx100v2_loop_water_03.ogg',0.16)[:int(3.4*SR)]*np.minimum(1,(3.4-tm(3.4))/0.8)[:,None],'We heard a',None,0,1.4); E('daylight: birds',rec('birds-isaiah658_0.ogg',0.07)[:int(5*SR)],'They lived.',None,0,1.4)
        E('pick on rock',stones,'Next, about four','dig',0.1,1.0); E('pick 2',stones2,'Next, about four','dig',0.7,1.0); E('robot dies: zap',zap(0.7),'The radiation is so','kills',0,1.8); E('lead sheet',metal,'They cut armour',None,0.3,1.3); E('shears',key2,'They cut armour',None,0.1,1.4); E('graphite lifted',stones,'You run up',None,1.4,1.1); E('SIREN',sirenS(1.3),'And when you hear','siren',0,1.3); E('GO: siren',sirenS(0.7),'Go!',None,0,1.2); E('shovel 1',stones,'One shovel.',None,0,1.4); E('shovel 1 metal',metal,'One shovel.',None,0,0.6); E('shovel 2',stones2,'One shovel.','two',0,1.4); E('run: siren',sirenS(1.0),'One shovel.','run',0,1.2); E('concrete block lands',thump(46,1.1,1.2),'By November',None,0.8,1.1); E('camera shutter',key2,'And it takes a',None,0.2,1.7); E('camera wheels',motor(1.8,70),'Inside, workers','push',0,0.8)
    if c==7:
        E('hall murmur',lp(rec('crowd_shouting_0.ogg',0.1),30)[:int(3*SR)],'In August 1986',None,1.2,1.0); E('headline: stamp',wood,'Human error',None,0,1.4); E('rules torn',paper2,'The operators did','broke',0,1.6); E('gavel',wood,'The next year','gets',0,1.8); E('gavel 2',wood,'The next year','gets',0.35,1.4); E('typed letters',np.concatenate([np.concatenate([key*0.7,np.zeros((int(0.07*SR),2))]) for _ in range(9)]),"But Dyatlov won't",'writes',0,1.0); E('book opened',paper2,'And there it is',None,0,1.7); E('in print: hit',thump(48,1.2,0.5),'And there it is','rods',0,1.0); E('film rewinds',np.concatenate([np.concatenate([key*0.4,np.zeros((int(0.03*SR),2))]) for _ in range(28)]),"So, let's run",None,0.2,0.9)
        for p_,s_,g_ in (('A secret about',lock,1.6),('A signature, on',cloth,1.6),('A phone call, that',bellring(0.9),1.6),('A power that',riserS(1.2)[::-1],1.5),('A button, that',key2,1.8),('A wrong number',key,1.6),('And a silence',thump(40,1.6,0.9),1.0)): E('replay: '+p_,s_,p_,None,0.1,g_); E('+ link hit',metal,p_,None,0.02,0.75)
        E('match / candle',steamh(0.5),'Two in the',None,0.2,0.5); E('wolf country: birds',rec('birds-isaiah658_0.ogg',0.06)[:int(5*SR)],'And in the forest',None,0,1.2); E('control room, 2000: hum',hum(8,50,0.05),'And in a control',None,0,1.0); E('the key turns: lock',lock,'It turns.',None,0,2.4); E('+ switch',key2,'It turns.',None,0.08,2.0); E('rods slide: metal',rumble(3.0,0.7),'And the rods slide',None,0,1.0); E('+ servo',motor(2.6,96),'And the rods slide',None,0,0.9); E('reactor winds down',(whine(4.0,150)*np.linspace(1,0,int(4*SR))[:,None]**2),'And this time, the',None,-0.9,1.1); E('last clunk',thump(44,1.4,1.0),'And this time, the','stopped',0.25,0.9); E('lamp: switch',key,'Good night',None,1.2,1.0); E('ship: water',rec('sfx100v2_loop_water_01.ogg',0.09)[:int(4*SR)],'If you want',None,0,0.9); E('subscribe click',key2,'And subscribe',None,0.4,1.4); E('+ bell',bell,'And subscribe',None,0.6,0.5)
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
