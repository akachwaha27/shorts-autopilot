# sound.py N... : music.wav (emotion-following library music) + foley.wav (real recordings + modelled sounds spotted from spot.json) per chapter
import json, sys, os, subprocess, glob, numpy as np, soundfile as sf
W = '/home/claude/xwork/20261225-titanic'; SR = 48000; A = W + '/lib/audio/'
M = {'marty':'marty-gots-a-plan','snitch':'sneaky-snitch','invest':'investigations','weasel':'scheming-weasel-faster','sad':'heartbreaking','morning':'morning','decis':'decisions','armies':'five-armies','hitman':'hitman','sneakadv':'sneaky-adventure','jaunty':'jaunty-gumption','meatball':'meatball-parade','teller':'teller-of-the-tales','lemon':'easy-lemon','carefree':'carefree','quirky':'quirky-dog','volatile':'volatile-reaction','dark':'darkest-child','merry':'merry-go','impact':'impact-moderato','horror':'classic-horror-1','temple':'temple-of-the-manes','ambler':'ambler','elev':'local-forecast-elevator','cipher':'cipher'}
# sec = (line prefix, track, gain dB); sil = (line, word): music cut ~1 s before it; peak = (from line, to line) +2.5 dB
PLAN = {
 1: dict(sec=[(0,'dark',1),("But that's only half",'sad',-1),('And more than seven','morning',0),("So this isn't",'invest',0),('It starts with','impact',0),('In 1912, radio','lemon',0),('Most ships that have','decis',0),('The Titanic is different','jaunty',0),("But here's something",'invest',0),('In September 1911','volatile',0),('The captain of the Olympic','invest',0),('Three weeks.','dark',0),("There's your first",'decis',1),('On the tenth of April','carefree',0),("She's so big",'volatile',1),('If you believed','impact',-1),('He has four days','sad',-1)],
   sil=[('Shut up.',None),('And right around then','hit'),('So when he sleeps','whole'),('Three weeks.',None),('And they miss',None),('He has four days',None)], peak=[('And when she started',"But that's only half"),('Thick steel ropes','And they miss')]),
 2: dict(sec=[(0,'dark',0),('And the rules are','invest',0),('Phillips and Bride take','marty',0),('And it works!','lemon',1),("Now here's the strangest",'decis',0),('But the breakdown','dark',0),('Because for hours','snitch',0),('Second domino','decis',1),('Sunday, the fourteenth','morning',0),('And all day long','invest',0),('And Ismay puts','snitch',0),('That same afternoon','decis',0),('Now, the officers did','impact',0),('Third domino','decis',1),('The sun goes down','sad',-2),('Twenty to ten','dark',1),('The official inquiry','decis',1)],
   sil=[('The radio goes dead',None),('And it works!',None),('But the breakdown',None),('And Ismay puts',None),('If it becomes',None),('The official inquiry',None),('Just one.',None)], peak=[('Twenty to ten','The official inquiry')]),
 3: dict(sec=[(0,'dark',-1),('Around eleven','decis',0),('So Cyril Evans','lemon',0),("Now, there's a problem",'snitch',0),('And there it is.','dark',1),('But I want to be fair','impact',-1),("So Evans doesn't",'sad',-1),('Fifth domino','decis',1),('High up on','dark',0),('An officer called David','invest',0),("It's a great story",'snitch',0),('The real problem','dark',0),('Eleven forty','decis',2),('Fleet sees','volatile',1),("The inquiry's best",'hitman',2),('Most of the passengers','sad',-2)],
   sil=[('Shut up! Shut up',None),('And he goes to bed',None),('Just black',None),('He rings the bell',None),('Iceberg, right',None),('Thirty-seven seconds, to',None),('Under the water',None)], peak=[('Fleet sees','And for the first few'),('Then the bow','Most of the passengers')]),
 4: dict(sec=[(0,'invest',0),('About twelve square','decis',0),('Thomas Andrews','dark',0),('In the radio room','impact',0),('So Phillips starts','decis',1),('And then Bride has','quirky',0),('They still thought','sad',-1),('Now, rewind','dark',0),('And Groves picks','dark',2),('Years later, Groves','sad',0),('So the Titanic calls','decis',1),('They need somebody','volatile',0)],
   sil=[('About twelve square',None),('An hour.',None),('And he puts them on',None),('And he listens',None),('And he hears nothing',None),('And it had run down',None),('a tired young man',None)], peak=[('By the best timing','And he listens'),('And she comes','They need somebody')]),
 5: dict(sec=[(0,'impact',0),('And while he waits','lemon',0),('And this is what','decis',1),('One man took','sad',0),('Cottam runs','volatile',1),('And then he starts','armies',2),('Her normal top speed','hitman',1),('The Titanic has less','dark',0),("So, let's talk",'invest',0),('Sixth domino','decis',1),("And then they couldn't",'dark',0),('Because, think about it','ambler',0),('One boat, built','dark',0),('And one of those places','sad',0),('And then, somebody','decis',1)],
   sil=[('A couple of minutes.',None),('Come at once',None),('The Titanic has less',None),('And that was perfectly',None),('Twenty-eight people',None),('Would you go?',None),("And it isn't coming",None)], peak=[('And then he starts','Fifty-eight miles'),('And then, somebody',"And it isn't coming")]),
 6: dict(sec=[(0,'decis',1),('And on the deck of','dark',0),('Because back then','impact',-1),("Stone doesn't know",'decis',0),('And still, nobody','dark',1),('Would it have mattered','invest',-1),("We'll never know",'sad',0),('A little after two','dark',-1),('And Jack Phillips sits','teller',2),('Bride looks up','decis',1),("Bride goes one way",'sad',0),('Two twenty in','sad',-5),("But there's one ship",'temple',0),("It's a lifeboat",'morning',1)],
   sil=[('Then another one',None),("That's the seventh",None),('Not one of them gets',None),('And Jack Phillips sits',None),("Come, let's",None),('At about seventeen','signal'),('The lights go out',None),('Two twenty in',None),('And after a while',None),("It's a lifeboat",None)], peak=[('He keeps sending','Bride looks up'),("And as the sun",'And the babies')]),
 7: dict(sec=[(0,'dark',-1),('And the whole ocean','sad',0),('On land, they get','invest',0),('Harold Bride made','teller',-1),('And Jack Phillips?','sad',-1),('So what sank','volatile',1),('Seven dominoes','decis',1),('And if just one','morning',0),('But then the rules','armies',1),('And every April','sad',-1),('In 1985','temple',0),("So it's still down",'dark',0),('And then he spent','teller',1),('Subscribe, because','morning',1)],
   sil=[('And the whole ocean',None),('And Jack Phillips?',None),('So what sank',None),('Seven dominoes',None),('Help.',None),('He told somebody',None),('now, somebody is always',None)], peak=[('A cruiser dents','Seven dominoes'),('And then he spent','Subscribe, because')]),
}
def load(f, st=2):
    o = subprocess.run(['ffmpeg','-v','error','-i',f,'-f','f32le','-ac',str(st),'-ar',str(SR),'-'],capture_output=True).stdout
    return np.frombuffer(o,np.float32).reshape(-1,st).astype(np.float64)
rms = lambda a: np.sqrt(np.mean(a**2))+1e-9
C_ = {}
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
        a,b=T(p0),T(p1)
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
    def tone(f,d,g=1.0,a=0.004,harm=(1,0.45,0.25)):
        L=int(d*SR); t_=np.arange(L)/SR; x=sum(h*np.sin(2*np.pi*f*(i+1)*t_) for i,h in enumerate(harm)); e=np.minimum(1,np.minimum(t_/a,(d-t_)/a)); return np.stack([x*e*g]*2,1)
    def spark(d): return tone(560,d,0.085,0.004,(1,0.5,0.35,0.2))   # Titanic's musical rotary-spark note
    def morse(txt,t,g=1.0,u=0.062,lim=1e9):
        M_={'c':'-.-.','q':'--.-','d':'-..','s':'...','o':'---','i':'..','e':'.','a':'.-','t':'-','n':'-.','r':'.-.','m':'--','g':'--.','y':'-.--','h':'....','l':'.-..'}
        for ch in txt:
            if ch==' ': t+=u*4; continue
            for k in M_[ch]:
                d=u if k=='.' else 3*u
                if t+d>lim: return
                put(spark(d),t,g); t+=d+u
            t+=u*2
    def thump(f=60,d=0.9,g=1.0):
        L=int(d*SR); t_=np.arange(L)/SR; x=np.sin(2*np.pi*(f*t_-f*0.35*t_*t_))*np.exp(-t_*5); return np.stack([x,x],1)*g+lp(noise(L),30)*np.exp(-t_*9)[:,None]*g*1.2
    def rocketS(g=1.0,up=0.9):
        L=int(up*SR); t_=np.arange(L)/SR; w_=lp(noise(L),5)*(np.minimum(1,t_*8)*np.exp(-t_*1.4))[:,None]*0.55; L2=int(2.4*SR); t2=np.arange(L2)/SR; b=(lp(noise(L2),16)*np.exp(-t2*3.2)[:,None]*3.2)+np.stack([np.sin(2*np.pi*(70*t2-10*t2*t2))*np.exp(-t2*4)]*2,1)*0.8; cr=noise(L2)*(rng.random((L2,1))>0.9985)*np.exp(-t2*1.6)[:,None]*1.3; return np.concatenate([w_,b+cr])*0.55*g
    def rumble(d,g=1.0):   # ice along steel: low grind + creaks
        L=int(d*SR); t_=np.arange(L)/SR; x=lp(noise(L),60)*5*(0.7+0.3*np.sin(2*np.pi*7*t_+2*np.sin(2*np.pi*1.3*t_)))[:,None]+lp(noise(L),9)*0.35*(np.sin(2*np.pi*23*t_)>0.2)[:,None]; e=np.minimum(1,np.minimum(t_/0.25,(d-t_)/0.6)); return x/rms(x)*0.16*g*e[:,None]
    def zap(d=0.5): L=int(d*SR); t_=np.arange(L)/SR; return noise(L)*((np.sin(2*np.pi*100*t_)>0.3)*np.exp(-t_*5))[:,None]*0.3
    def snap(): L=int(0.5*SR); t_=np.arange(L)/SR; return noise(L)*np.exp(-t_*45)[:,None]*0.9+thump(110,0.5,0.6)
    wood=rec('impactWood_heavy_000.ogg',0.15); metal=rec('impactMetal_heavy_000.ogg',0.16); key=rec('switch_002.ogg',0.10); clk=rec('impactPlank_medium_000.ogg',0.12); bell=rec('impactBell_heavy_000.ogg',0.16)
    # --- beds from the props ---
    r=runs('machine'); note('engine-room / radio dynamo hum (modelled)',r); L=int(4*SR); t_=np.arange(L)/SR; hum=np.stack([np.sin(2*np.pi*50*t_)+0.4*np.sin(2*np.pi*100*t_+1)+0.15*np.sin(2*np.pi*300*t_)]*2,1)*0.02
    r=runs('cabin'); note('radio cabin hum',r); [bed(hum,a,b,0.35,0.3) for a,b in r]
    ship=lp(noise(int(6*SR)),160); ship=ship/rms(ship)*0.05; r=runs('ship'); note('ship engines + bow wash (modelled)',r); [bed(ship,a,b,0.7,0.3) for a,b in r]
    wv=rec('sfx100v2_loop_water_02.ogg',0.07); r=runs('seaday'); note('waves by day: loop water',r); [bed(wv,a,b,0.55,0.4) for a,b in r]
    wn=rec('sfx100v2_loop_water_01.ogg',0.05); r=runs('seanight'); note('calm night sea: loop water, very low',r); [bed(lp(wn,6),a,b,0.45,0.4) for a,b in r]
    wd=rec('loop_water_03.ogg',0.09); r=runs('water'); note('water coming in: loop water',r); [bed(wd,a,b,0.95,0.3) for a,b in r]
    fu=lp(noise(int(5*SR)),50); fu=fu/rms(fu)*0.08; r=runs('furnace'); note('boilers roaring (modelled)',r); [bed(fu,a,b,0.9,0.3) for a,b in r]
    sho=rec('crowd_shouting_0.ogg'); r=runs('salon'); note('saloon murmur (crowd, muffled)',r); [bed(lp(sho,26),a,b,0.42,0.3) for a,b in r]
    r=runs('deck'); note('open deck air',r); air=lp(noise(int(6*SR)),70); air=air/rms(air)*0.03; [bed(air,a,b,0.7,0.4) for a,b in r]
    # morse from the key and the dots on screen
    r=runs('morse',join=0.8); note('morse: 560 Hz spark note (modelled)',r)
    quiet=[(T(p,w) or -9) for p,w in P['sil']]
    for i,(a,b) in enumerate(r): morse(['cqd sos cqd sos ','titanic ice cqd ','sos cqd titanic '][(i+c)%3]*4,a+0.05,0.5,0.07,b)
    # steps, paper, clocks
    st=[rec(f'footstep_wood_00{q}.ogg',0.1) for q in range(4)]
    for k,dt,g in (('step',0.42,0.7),('steprun',0.23,0.95)):
        r=runs(k); note(k+': footsteps on wood',r)
        for a,b in r:
            t=a+0.05; i=0
            while t<b: put(st[i%4],t,g*(0.8+0.4*rng.random())); t+=dt*(0.93+0.14*rng.random()); i+=1
    r=runs('clock',join=0.3); note('big clock ticking',r)
    for a,b in r:
        t=a+0.1; i=0
        while t<b: put(rec('tick_001.ogg' if i%2 else 'tick_004.ogg',0.07),t,1.0); t+=0.5; i+=1
    for k,f,g in (('gram','bookFlip1.ogg',0.8),('news','bookFlip2.ogg',0.9),('calendar','bookFlip1.ogg',0.8)):
        r=runs(k); note(k+': '+f,r); [put(rec(f,0.12),a+0.03,g) for a,b in r]
    r=runs('stamp',join=0.6); note('rubber stamp: wood + thump',r); [ (put(wood,a+0.02,0.55), put(thump(70,0.3,0.3),a+0.02)) for a,b in r]
    r=runs('chain',join=1.0); note('dominoes: wood on each fall',r)
    for a,b in r:
        for q in range(2): put(wood,a+0.95+q*0.18,0.9-0.3*q)
    # --- key actions, on their words ---
    def E(name,snd,p,w=None,dt=0.0,g=1.0): t=T(p,w); ev(name,t); put(snd,None if t is None else t+dt,g)
    if c==1:
        E('SHUT UP: key slammed',metal,'Shut up.',None,0.03,1.9); E('+ desk',wood,'Shut up.',None,0.03,1.7)
        E('headphones off: switch',key,'So a little later','took'); E('hull hits ice',thump(48,1.4,0.9),'And right around then','hit'); E('ice grinding',rumble(1.6,1.0),'And right around then','hit',0.05); E('ice lumps',rec('impactGlass_heavy_000.ogg',0.14),'And right around then','hit',0.1)
        for q in range(7): put(wood,(T("It's a story about seven")or 0)+2.45+q*0.24,0.75)
        ev('seven dominoes',T("It's a story about seven"))
        for w in ('swimming',): E('splash',rec('splash_03.ogg',0.12),'From nearly nine',w,0.2)
        E('Hawke rams Olympic',metal,'In September 1911','collides',1.0,1.6); E('+ thud',thump(52,1.2,0.9),'In September 1911','collides',1.0); E('propeller blade breaks',metal,'Then the Olympic loses',None,1.0,1.8); E('crane chain',rec('impactMetal_medium_001.ogg',0.12),'So the shipyard takes',None,0.3)
        E('rope snaps',snap(),'Thick steel ropes',None,0.55,1.0); E('second rope',snap(),'Thick steel ropes','gunshots',0.1,0.8); E('ropes whip: air',rec('cloth3.ogg',0.14),'Thick steel ropes','whip'); E('crowd shouts',sho[:int(2.2*SR)]*1.0,'Thick steel ropes','whip',0,0.75)
        E('set burns out: zap',zap(0.7),'And the next thing',None,1.15,2.1); E('+ pop',metal,'And the next thing',None,1.15,0.6)
        E('water in the cabin',wd[:int(1.8*SR)],'calling, and calling','water',0,0.8); E('applause on the quay',rec('applause-clapping-church-crowd-immersive.wav',0.08)[:int(2.4*SR)],'On the tenth of April',None,0,1.5)
    if c==2:
        E('set dies: zap',zap(0.6),'The radio goes dead',None,0.5,2.0); E('hum stops: clunk',metal,'The radio goes dead',None,0.9,0.7); E('machine opened: creak',rec('creak1.ogg',0.13),'Phillips and Bride take',None,0.3); E('sparks at the bolt',zap(0.5),'And at last','bolt',-0.2,2.0); E('tape pulled',rec('cloth1.ogg',0.13),'So they fix one','rubber',0,1.2); E('set alive',spark(0.5),'And it works!',None,0.1,1.2); E('+ switch',key,'And it works!',None,0,1.4)
        for w in ('up',): [put(rec('bookFlip1.ogg',0.12),(T('The pile goes up')or 0)+q*0.5,1.0) for q in range(4)]
        E('paper into pocket',rec('cloth1.ogg',0.13),'And Ismay puts',None,0.5,1.3); E('engine telegraph',bell,'For twenty-five years','full',0,0.5)
        E('message dropped on the pile',rec('bookPlace1.ogg',0.13),'It probably just',None,0.8,1.1)
    if c==3:
        E('engine telegraph to stop',bell,'So he stops',None,0.3,0.6); E('car horn',tone(330,0.55,0.13,0.02,(1,0.7,0.6,0.4)),'And Evans goes off','horn',-0.1,1.7); E('horn 2',tone(415,0.55,0.10,0.02,(1,0.7,0.6,0.4)),'And Evans goes off','horn',-0.1,1.7)
        for q in range(2): E('SHUT UP: key slammed',metal,'Shut up! Shut up','shut',0.03 if q==0 else 0.75,1.9)
        E('headphones off',key,'So, at about half past','headphones',0.1,1.2); pass
        for q in range(3): put(bell,(T('He rings the bell','three') or 0)-0.55+q*0.5,1.9)
        ev('warning bell x3',T('He rings the bell')); E('telephone',rec('Phone1.wav',0.1)[:int(0.9*SR)],'He rings the bell','phone',0,1.5)
        E('telegraph: full astern',bell,'On the bridge, First','engines',0,0.9); E('wheel spun: creak',rec('creak2.ogg',0.13),'On the bridge, First','turn',0,1.1)
        a0=T('Thirty-seven seconds, to') or 0
        for q in range(24): put(rec('tick_001.ogg',0.10),a0+q*0.5,2.4)
        ev('countdown ticks',a0); E('ice against the side',rumble(3.4,0.9),'The ice slides past',None,0); E('lumps land',rec('impactPlank_medium_000.ogg',0.16),'The ice slides past','lumps',0.1,1.2); E('lumps land 2',rec('impactGlass_heavy_000.ogg',0.14),'The ice slides past','lumps',0.45,1.0); E('lumps land 3',rec('impactPlank_medium_000.ogg',0.14),'The ice slides past','lumps',0.8,1.0)
        E('ice tears steel under water',rumble(2.8,1.5),'Under the water',None,0.1); E('+ hull thud',thump(42,1.6,0.8),'Under the water','hadnt',0)
    if c==4:
        E('door opens: creak',rec('creak1.ogg',0.13),'And the captain puts',None,0.2); lau=rec('ogalaughter_2.ogg'); E('three men laughing',lau[:int(2.6*SR)],'And they laughed',None,0.1,0.75)
        E('door to the radio room',rec('doorClose_1.ogg',0.12),'Because on the Californian','wandered',0.9); E('headphones lifted: click',key,'And Groves picks',None,0.6,1.3); E('headphones on: cloth',rec('cloth1.ogg',0.1),'And he puts them on',None,0.4,1.0)
        E('spring winding',np.concatenate([np.concatenate([key*0.8,np.zeros((int(0.09*SR),2))]) for _ in range(7)]),'The receiver on that','wind',0,1.2); E('spring runs down',rec('creak2.ogg',0.1),'And it had run down',None,0.3,0.8)
        E('headphones back',key,'Then he put',None,0.7,1.2); E('door closed',rec('doorClose_3.ogg',0.16),'Then he put','closed',0.1,1.2); E('coat: cloth',rec('cloth3.ogg',0.12),'a tired young man','taking',0.1,1.2)
    if c==5:
        E('Cottam bursts in: door',rec('doorClose_3.ogg',0.15),'Cottam runs','cabin',0,1.1); E('ship heels round',rumble(1.4,1.0),'And Captain Arthur','turns'); E('engine telegraph',bell,'And then he starts',None,0.1,0.8); E('pot',rec('impactMetal_medium_000.ogg',0.12),'Three doctors','soup'); E('davits: creak',rec('creak1.ogg',0.13),'Every lifeboat, swung',None,0.2); E('shovel',rec('impactMetal_medium_001.ogg',0.13),'Every lifeboat, swung','stokers',0.1,1.5); E('shovel 2',rec('impactMetal_medium_001.ogg',0.13),'Every lifeboat, swung','stokers',0.7,1.5)
        E('rule book shut',rec('bookPlace1.ogg',0.14),'The rules had been',None,0.4,1.2); E('davit ropes: creak',rec('creak2.ogg',0.12),'The first boat to leave',None,0.3); E('coat: cloth',rec('cloth1.ogg',0.1),'She gave her warm',None,0.5,0.9); E('rocket box',wood,'So they bring up',None,0.4,0.8)
    if c==6:
        near=rocketS(1.0); far=lp(rocketS(0.5),30)
        E('rocket 1, close',near,'About a quarter to one','rocket',0,1.15); E('rocket far 1',far,'And on the deck of','sees',-0.4,0.9); E('rocket far 2',far,'Then another one',None,0,1.0); E('rocket far 3',far,'Then another one','one',1.0,1.0)
        E('company fireworks',near,'Because back then','private',-0.4,0.6); E('eight rockets close',near,'The Titanic fired',None,0,0.9); E('and again',near,'The Titanic fired','eight',0,0.7)
        E('lamp shutter',np.concatenate([np.concatenate([key,np.zeros((int(0.16*SR),2))]) for _ in range(5)]),"Stone doesn't know",'flashing',0,0.8); E('door: captain',rec('creak1.ogg',0.12),'A little after two',None,0.5); E('coat: cloth',rec('cloth1.ogg',0.12),'Bride puts a coat',None,0.5); E('scuffle: cloth',rec('cloth3.ogg',0.14),'They fight him off',None,0.1,1.2); E('scuffle: steps',st[1],'They fight him off',None,0.4,1.3)
        E('last dot',spark(0.14),'At about seventeen','stops',-0.5,2.6); E('dynamos die: clunk',metal,'The lights go out','out',0,0.9); E('lights flash back: switch',key,'The lights go out','flash',0,1.4); E('dark for good: low thud',thump(40,2.2,0.7),'And then they go out','out',0,1.0); E('deep groan of the hull',rumble(3.0,0.7),'And then they go out',None,0.4)
        E('engine telegraph: stop',bell,'At four in the morning','stops',0,0.7); E('gentle waves at sunrise',wv[:int(9*SR)],'And as the sun',None,0,0.9)
    if c==7:
        E('chief officer wakes him: door',rec('doorClose_1.ogg',0.12),'Half past five',None,1.6,2.2); E('headphones on: click',key,'He sits down','headphones',0,1.2)
        for p,s_,d in (('A cruiser dents',metal,0.3),('A wire burns out',zap(0.5),0.2),('Nobody slows down',bell,0.2),('A warning comes in',metal,3.0),('So a tired man takes',key,0.6),('An old rule',rec('bookPlace1.ogg',0.14),0.2),('And eight rockets',rocketS(0.8,0.4),0.0)): E('replay: '+p,s_,p,None,d,1.0)
        for q in range(7): put(wood,(T('Seven dominoes')or 0)+0.35+q*0.16,0.8)
        E('gavel',wood,'But then the rules',None,0.6,1.3); E('ship bell',bell,'On passenger ships',None,0.3,0.8); E('red rocket',rocketS(0.9),'Lifeboats, for everybody','red',-0.3,0.9); E('plane: propellers',np.stack([lp(noise(int(4*SR)),20)[:,0]*(0.6+0.4*np.sin(2*np.pi*31*np.arange(int(4*SR))/SR))]*2,1)*0.5,'They set up a patrol',None,0,1.4); E('wreath on the water',rec('splash_07.ogg',0.08),'And every April','sea',0,0.8); E('bubbles / deep',lp(wd[:int(6*SR)],30)*3,'In 1985',None,0.5,0.9); E('gavel',wood,'A few years ago','judge',0.2,1.0); E('SHUT UP echo: key',metal,'He told somebody','shut',0,1.2); morse('cqd sos cqd sos cqd sos ',(T('And then he spent')or 0)+0.3,0.55,0.07,(T('And because of what')or 0)-0.4); morse('sos ',(T('now, somebody is always')or 0)+1.7,0.35,0.08); E('subscribe click',key,'Subscribe, because',None,0.6,1.4); E('volcano rumble',rumble(5.0,0.8),'And if you want',None,0.6)
    # planned silences stay clean: duck all beds under them
    tt=np.arange(n)/SR; dk=np.ones(n)
    for q in quiet:
        if q>0: dk=np.minimum(dk,np.interp(tt,[q-1.1,q-0.85,q-0.05,q+0.02],[1,0.12,0.12,1]))
    fo*=dk[:,None]
    pk=np.abs(fo).max(); fo=np.tanh(fo*1.1)/1.1
    sf.write(f'{W}/ch{c}/foley.wav',fo.astype(np.float32),SR); open(f'{W}/ch{c}/spots.txt','w').write('\n'.join(log)); print('ch',c,'D',round(D,1),'foley peak',round(pk,2),flush=True)
if __name__=='__main__':
    for c in map(int,sys.argv[1:]): main(c)
