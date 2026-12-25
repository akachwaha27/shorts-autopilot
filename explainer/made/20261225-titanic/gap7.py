import json,numpy as np,soundfile as sf
P=json.load(open('ch7/phrases.json')); x,sr=sf.read('ch7/voice.wav'); i=next(k for k,p in enumerate(P) if p['text'].startswith('Subscribe')); G=1.5
c=int((P[i-1]['e']+P[i]['s'])/2*sr)
if P[i]['s']-P[i-1]['e']<1.6:
    x=np.concatenate([x[:c],np.zeros(int(G*sr),x.dtype),x[c:]])
    for p in P[i:]:
        p['s']=round(p['s']+G,2);p['e']=round(p['e']+G,2);p['words']=[[w,round(t+G,2)] for w,t in p['words']]
    sf.write('ch7/voice.wav',x,sr);json.dump(P,open('ch7/phrases.json','w'),indent=1)
print(P[i-1]['e'],P[i]['s'])
