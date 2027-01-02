import json,sys
c=sys.argv[1];P=json.load(open(f'ch{c}/phrases_shift.json'))
out=[]
for a in sys.argv[2:]:
    p,w,d=a.split('|')
    q=next((q for q in P if q['text'].startswith(p)),None)
    if not q: print('??',a,file=sys.stderr);continue
    t=next((t for x,t in q['words'] if x==w),q['s']) if w else q['s']; out.append(f'{t+float(d):.2f}')
print(','.join(out))
