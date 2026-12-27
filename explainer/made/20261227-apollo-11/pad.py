# insert planned silences into the voice before a phrase (keeps every word cue in sync). Run once: originals kept as voice0.wav / phrases0.json
import sys,json,os,shutil,soundfile as sf,numpy as np
P={1:[("It's broken.",.4),("Fifteen minutes.",.5)],2:[("It was much too late.",.7),("Gus Grissom.",.6),("Ed White.",.5),("Roger Chaffee.",.5),("Nobody ever found",1.0)],3:[("Twelve oh one.",.4)],4:[("In event of",.4),("And on July the twentieth",.8)],5:[("Program alarm.",.4),("Contact light.",1.2),("A thin probe",.7),("Houston, Tranq",.4)],6:[("That's one small",.5),("In it, there",.4),("It says, engine",.6)],7:[("It's the Earth.",.4),("It had crashed",.5),("It's a pen.",.6),("Click.",.9),("And it holds.",.3),("And the engine lit.",1.4),("Now, if you want",1.0)]}
for c in map(int,sys.argv[1:]):
    L=P.get(c,[])
    d=f'ch{c}/'
    for a,b in (('voice.wav','voice0.wav'),('phrases.json','phrases0.json')):
        if not os.path.exists(d+b): shutil.copy(d+a,d+b)
    x,sr=sf.read(d+'voice0.wav');ph=json.load(open(d+'phrases0.json'));rng=np.random.default_rng(1)
    for pre,ex in L:
        i=next(k for k,p in enumerate(ph) if p['text'].startswith(pre)); gap0=ph[i-1]['e'];s=ph[i]['s'];t=(gap0+s)/2 if s-gap0>.15 else s-.05
        n=int(t*sr);seg=x[max(0,n-int(.12*sr)):n];q=int(ex*sr);room=np.resize(np.concatenate([seg,seg[::-1]]),q) if np.abs(seg).max()<.02 else np.zeros(q)
        x=np.concatenate([x[:n],room,x[n:]])
        for p in ph[i:]:
            p['s']=round(p['s']+ex,3);p['e']=round(p['e']+ex,3);p['words']=[[w,round(z+ex,3)] for w,z in p['words']]
        print(c,pre,'gap',round(ph[i]['s']-gap0,2))
    sf.write(d+'voice.wav',x,sr);json.dump(ph,open(d+'phrases.json','w'),indent=1)
