# event levels: 0.25 s RMS of the foley stem at each spotted key action (after the mix gain 0.55) next to the voice median
import re,sys,numpy as np,soundfile as sf
for c in map(int,sys.argv[1:]):
    x,sr=sf.read(f'ch{c}/foley.wav'); x=x.mean(1)*0.55; out=[]
    for l in open(f'ch{c}/spots.txt'):
        m=re.match(r'(.+): ([\d.]+)$',l.strip())
        if not m: 
            if l.strip().endswith('None'): out.append((0,l.strip()))
            continue
        t=float(m.group(2)); w=int(.25*sr); s=x[int(max(0,t-0.3)*sr):int((t+1.6)*sr)]; r=max(np.sqrt(np.mean(s[i:i+w]**2)) for i in range(0,max(1,len(s)-w),w//4)); out.append((round(20*np.log10(r+1e-9),1),m.group(1)[:30]))
    print(c,sorted(out,key=lambda q:q[0]))
