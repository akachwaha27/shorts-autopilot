import re,subprocess,sys

T={5:[56,95,171.7],1:[42,86],7:[33]}
for c,ts in T.items():
    sc=[]
    for l in open(f'ch{c}/cuts.txt'):
        m=re.match(r'([\d.]+) ([\d.]+)s (.*)',l)
        if m: sc.append((float(m[1]),m[3]))
    st=[s for s,_ in sc]+[1e9]; R=set()
    for t in ts:
        i=max(k for k in range(len(sc)) if st[k]<=t)
        a=max(0,int(st[i]*30)-1);b=int(min(st[i+1],st[i]+12)*30)+12
        R.add((a,b,sc[i][1]))
    R=sorted(R);print(c,R,flush=True)
    if len(sys.argv)>1: subprocess.run(['python3','mpatch.py',str(c)]+[f'{a}-{b}' for a,b,_ in R],check=True)
