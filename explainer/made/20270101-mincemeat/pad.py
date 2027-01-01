# insert planned silences into the voice before a phrase (keeps every word cue in sync). Run once: originals kept as voice0.wav / phrases0.json
import sys,json,os,shutil,soundfile as sf,numpy as np
P={1:[('None of it is true',0.4),('His name is Ian',0.4),('What if we did that',0.5)],2:[('Sicily.',0.5),('This is the man',0.6),('And nobody comes',0.9)],3:[("It doesn't work",0.4),('They gave the dead',0.9),('The one for Hitler',0.5)],4:[('Sicily.',0.4),('An eyelash.',0.6),('Then they let him',1.0),("And then there's the tube",0.8)],5:[('And he offers it',0.6),('No, he says',0.9),('He suggests lunch',0.5),('And there is one',0.4)],6:[('Until the letter',0.5),("It's gone.",1.0),('Nobody listens',0.4)],7:[("It's Seraph",0.5),('Glyndwr Michael.',1.2),('His name was Glyndwr',0.8),('But how did',2.2)]}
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
