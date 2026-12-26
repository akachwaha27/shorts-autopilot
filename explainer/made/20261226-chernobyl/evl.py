import json,os,re,sys,numpy as np,soundfile as sf
B=json.load(open('boost.json')) if os.path.exists('boost.json') else {}
for c in map(int,sys.argv[1:]):
    x,sr=sf.read(f'ch{c}/foley.wav');x=x.mean(1)*.72*.83;w=int(.25*sr);lo=[]
    for l in open(f'ch{c}/spots.txt'):
        m=re.match(r"(.+): ([\d.]+)$",l.strip())
        if not m: continue
        t=float(m.group(2));s=x[max(0,int((t-.1)*sr)):int((t+1.6)*sr)]
        v=max(20*np.log10(np.sqrt(np.mean(s[i:i+w]**2))+1e-9) for i in range(0,max(1,len(s)-w),w//2)); lo.append((round(v,1),m.group(1),t))
    print('ch',c,len(lo),'events; loudest',max(lo)[0],'quiet:',sorted([q for q in lo if q[0]<-29]))
    for v,n,t in lo:
        tg=-19 if ('button press' in n or 'key turns' in n or 'needle hits' in n or 'NO:' in n) else -24
        if v<tg-2: k=f'{c}|{n}|{t}'; B[k]=round(min(12,B.get(k,1)*10**((tg-v)/20)),2)
json.dump(B,open('boost.json','w'))
