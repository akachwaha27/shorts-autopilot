# insert planned silences into the voice before a phrase (keeps every word cue in sync). Run once: originals kept as voice0.wav / phrases0.json
import sys,json,os,shutil,soundfile as sf,numpy as np
P={1:[("And the man's head",.5),("It's made of soap",.4),("Did they make it?",.4),("What time was it?",.4),("Leaving.",.5)],2:[("Somebody checked",.4),("Saw blades.",.5),("It was rotting.",.6)],3:[("you'd never know",.4),("Too weak.",.2),("And then they don't",.6),("there's a place",.4)],4:[("Carved out",.4),("And the lights go out",.5),("We're going tonight",.5)],5:[("It doesn't move.",.7),("It holds.",.6),("And everybody freezes",.6),("And nobody went",.5),("And that's it.",.9),("And nobody knows",.4),("And there's no one there",1.0),("And he goes back",.6)],6:[("And there are teeth",.8),("They can't bring",.4),("They are presumed",.4),("Presumed.",.6),("Six months after",.5)],7:[("And alive.",.5),("you can touch land",.7),("It was at Allen",.7),("So if those three",.9),("And three men lose",.5),("And he never",.4),("And maybe have",.4)]}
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
