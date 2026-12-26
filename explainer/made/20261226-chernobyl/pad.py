# insert planned silences into the voice before a phrase (keeps every word cue in sync). Run once: originals kept as voice0.wav / phrases0.json
import sys,json,os,shutil,soundfile as sf,numpy as np
P={1:[("And the reactor blew up",.5)],3:[("He presses A Z five",.7),("And not one person",1.0)],4:[("He's the first person",.6)],5:[("No.",.6),("All right, says",.4)],6:[("They lived.",.5)],7:[("Good night",.5),("If you want another",1.2),("And this time, the reactor",.8),("That's all it was ever",1.7)]}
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
