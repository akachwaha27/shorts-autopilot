# insert planned silences into the voice before a phrase (keeps every word cue in sync). Run once: originals kept as voice0.wav / phrases0.json
import sys,json,os,shutil,soundfile as sf,numpy as np
P={1:[("there's a man.",.5),("Not a statue",.4),("The war of the bucket",.5),("For a bucket.",.5),("and end up on a hippo",.3),("It's a king.",.6),("Because Bologna was",.3)],
2:[("And just like that",.4),("We have held",.3),("And they aren't allowed to talk",.4),("and sees one long",.6),("He'd been a prisoner",.4),("Wearing bishops",.4),("They ban the dogs",.6),("And here he comes",.4)],
3:[("which sounds an awful",.2),("Hold on to that",.3),("Passerino, naturally",.3),("And they open it",.8),("And now Monteveglio",.3),("A gate.",.7),("and he's just done",.3)],
4:[("They hold a sports",.4),("It means big dog",.3),("and then Big Dog",.3),("But there's nobody",.4),("Zappolino.",.4),("And the little sparrow",.8)],
5:[("Two hours.",.4),("It's hooves",.8),("that an army has",.6),("And it's dark",.4),("And then it's over",.8),("Most of them weren't",.5),("There were more men",1.6),("And has anyone",.5),("No.",.9),("So they go and knock",.4)],
6:[("And nobody comes",.6),("They hold a horse",.3),("A bucket.",.8),("So they take",.5),("And Passerino gives",.6),("They think somebody",.3),("And you know what",.4),("has two and a half",.5)],
7:[("Big Dog.",.6),("Passerino was killed",.6),("Whoever gets rid",.4),("So that's how you",.3),("For a bucket.",.5),("Idiots will only",.4),("That's us.",.7),("He doesn't have",.6),("one small bucket",.8),("It's the only one",.8),("It's in Modena's",.4),("And that one really",.3)]}
for c in map(int,sys.argv[1:]):
    L=P.get(c,[])
    d=f'ch{c}/'
    for a,b in (('voice.wav','voice0.wav'),('phrases.json','phrases0.json')):
        if not os.path.exists(d+b): shutil.copy(d+a,d+b)
    x,sr=sf.read(d+'voice0.wav');ph=json.load(open(d+'phrases0.json'));rng=np.random.default_rng(1)
    for pre,ex in L:
        i=next((k for k,p in enumerate(ph) if p["text"].startswith(pre)),None)
        if i is None: print("NOT FOUND",c,pre); continue
        gap0=ph[i-1]['e'];s=ph[i]['s'];t=(gap0+s)/2 if s-gap0>.15 else s-.05
        n=int(t*sr);seg=x[max(0,n-int(.12*sr)):n];q=int(ex*sr);room=np.resize(np.concatenate([seg,seg[::-1]]),q) if np.abs(seg).max()<.02 else np.zeros(q)
        x=np.concatenate([x[:n],room,x[n:]])
        for p in ph[i:]:
            p['s']=round(p['s']+ex,3);p['e']=round(p['e']+ex,3);p['words']=[[w,round(z+ex,3)] for w,z in p['words']]
        print(c,pre,'gap',round(ph[i]['s']-gap0,2))
    sf.write(d+'voice.wav',x,sr);json.dump(ph,open(d+'phrases.json','w'),indent=1)
