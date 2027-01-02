import json,numpy as np,soundfile as sf
W='/home/claude/xwork/20270102-henry-viii/';db=lambda x:20*np.log10(np.sqrt(np.mean(x**2))+1e-9);B={}
for c in range(1,9):
    fo,sr=sf.read(W+f'ch{c}/foley.wav');E=json.load(open(W+f'ch{c}/events.json'))
    for i,n,t in E:
        a=max(0,int(t*sr));seg=fo[a:a+int(.8*sr)]
        if len(seg)<sr//4: continue
        w=int(.25*sr);l=max(db(seg[k:k+w]) for k in range(0,max(1,len(seg)-w),w//4));lo,hi=(-19,-11.5)
        g=min(9,lo-l) if l<lo else max(-7,hi-l) if l>hi else 0
        if g: B[f'{c}|{i}']=round(10**(g/20),2)
json.dump(B,open(W+'boost.json','w'));print(len(B))
