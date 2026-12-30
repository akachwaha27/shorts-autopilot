# insert planned silences into the voice before a phrase (keeps every word cue in sync). Run once: originals kept as voice0.wav / phrases0.json
import sys,json,os,shutil,soundfile as sf,numpy as np
P={1: [("Somebody just didn't", 0.4), ('That one was obeyed', 0.4), ('There were two', 0.5), ("They're not in the sentence", 0.4)], 2: [('And a few pigs', 0.2), ('Nobody had told the rams', 0.2), ('And then, on the mainland', 0.5)], 3: [('And then, the pig comes back', 0.4), ("And then, it's Wednesday", 0.6), ('One.', 1.0), ('In this whole war', 1.3), ('A hundred dollars', 0.5), ('And right there, the pig', 0.6)], 4: [("And there's a flag", 0.4), ("Jimmie's mother", 0.4), ("That's who gets", 0.5), ('merely a mouthful', 0.4), ('Remember that about him', 0.3), ('And the order goes', 0.5)], 5: [('And Pickett says, no', 0.4), ('And then what', 0.7), ('So Captain Hornby does', 0.7), ('Nothing.', 1.1), ("He doesn't land", 1.5), ('But every single person', 0.4), ('A domino was falling', 0.5)], 6: [('For one pig', 0.3), ('On a British warship', 0.4), ('The Pork and Beans', 0.4), ('There was a Coast Salish', 0.5), ('This is a story about', 0.6), ("But there's a small graveyard", 0.6), ('But nobody shot them', 0.5)], 7: [("And this time, there's no", 0.5), ('Nobody waits', 0.6), ('They called it', 0.9), ('Killed.', 0.7), ('Four years earlier', 1.0), ('Because one captain', 0.5), ('He died at thirty-one', 0.6), ("And the flagpole's gone", 0.3), ('And then.', 0.4), ('A hand.', 0.9), ("Captain Hornby's hand", 0.8), ('And if Charles', 0.4), ('All quiet.', 0.7), ('Now, if you think', 2.0)]}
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
