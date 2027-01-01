W=$(cd $(dirname $0); pwd); python3 - "$W" <<'P'
import re,sys
W=sys.argv[1]; k=open(W+'/kit.js').read()
names=['openSea','seaFront','beach','rain','office','blackout','pueblo','cemetery','mortuary','van','sub','plane','man']
for n in names:
    a=f'const {n} = (ctx'; b=f'function {n}(ctx'
    if a in k: k=k.replace(a,f'const {n} = (...a) => {{ SP("{n}", a); return {n}_(...a); }}; const {n}_ = (ctx',1)
    elif b in k: k=k.replace(b,f'function {n}(...a) {{ SP("{n}", a); return {n}_(...a); }}\nfunction {n}_(ctx',1)
    else: print('no',n)
k="""window.SPOT={};const SP=(n,a)=>{let o={};for(let i=1;i<a.length;i++){const x=a[i];if(x&&typeof x==='object'&&!Array.isArray(x)&&typeof x!=='function')o=x;}const A=(k)=>{window.SPOT[k]=(window.SPOT[k]||0)+1;};
if(n==='openSea'||n==='seaFront')A('sea');else if(n==='beach')A('shore');else if(n==='rain')A('rain');else if(n==='office')A('office');else if(n==='blackout')A('night');else if(n==='pueblo')A('town');else if(n==='cemetery')A('cem');else if(n==='mortuary')A('cold');else if(n==='van'){if(o.v!==0)A('motor');}else if(n==='sub')A('sub');else if(n==='plane')A('plane');else if(n==='man'){if(o.walk&&a[4]>0.5)A('step');}};
"""+k
open(W+'/kit_spot.js','w').write(k)
P
node --check $W/kit_spot.js || exit 1
cd /home/claude/shorts-autopilot/explainer
for c in $@; do bash $W/build.sh ch$c > /dev/null; node scripts/build.js made/20261128-comp-body-facts/shell-1920.html $W/ch$c/story.built.js $W/ch$c/spotb.html --pre $W/kit_spot.js > /dev/null; node $W/spot.js ch$c; done
