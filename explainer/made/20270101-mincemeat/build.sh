# usage: build.sh chN   -> chN/out.render.html  (story.js holds __PH__; voice is delayed by LEADIN s, default 2.4 for chapters 2-7, 0 for ch1)
W=$(cd $(dirname $0); pwd); c=$1; off=2.4; { [ $c = ch1 ] || [ $c = ch0 ]; } && off=0
python3 - "$W/$c" $off <<'P'
import json,sys
d,off=sys.argv[1],float(sys.argv[2]); ph=json.load(open(d+'/phrases.json'))
import re
qs=[]
for l in open(d+'/script.txt'):
    m=re.match(r'((?:\[\w+\]\s*)*)(@\w\s+)?(.*)',l.strip())
    if m and m[3]: qs.append(bool(m[2]))
assert len(qs)==len(ph) or d.endswith('ch0'),(len(qs),len(ph))
for i,p in enumerate(ph):
    if i<len(qs) and qs[i]: p['q']=1
    p['s']=round(p['s']+off,2);p['e']=round(p['e']+off,2);p['words']=[[w,round(t+off,2)] for w,t in p['words']]
json.dump(ph,open(d+'/phrases_shift.json','w'))
s=open(d+'/story.js').read(); assert '__PH__' in s; open(d+'/story.built.js','w').write(s.replace('__PH__',json.dumps(ph),1))
P
cd /home/claude/shorts-autopilot/explainer && node scripts/build.js made/20261128-comp-body-facts/shell-1920.html $W/$c/story.built.js $W/$c/out.html --pre $W/kit.js
