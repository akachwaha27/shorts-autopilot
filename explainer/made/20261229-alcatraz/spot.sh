W=$(cd $(dirname $0); pwd); python3 - "$W" <<'P'
import re,sys
W=sys.argv[1]; k=open(W+'/kit.js').read()
names=['waves','cutaway','tier','cell','corridor','shelf','roofZ','noClock','man','mass','nPhone','nCar','report']
for n in names:
    a=f'const {n} = (ctx'; b=f'function {n}(ctx'
    if a in k: k=k.replace(a,f'const {n} = (...a) => {{ SP("{n}", a); return {n}_(...a); }}; const {n}_ = (ctx',1)
    elif b in k: k=k.replace(b,f'function {n}(...a) {{ SP("{n}", a); return {n}_(...a); }}\nfunction {n}_(ctx',1)
    else: print('no',n)
k="window.SPOT={};const SP=(n,a)=>{let o={};for(let i=1;i<a.length;i++){const x=a[i];if(x&&typeof x==='object'&&!Array.isArray(x)&&typeof x!=='function')o=x;}const A=(k,v)=>{window.SPOT[k]=(window.SPOT[k]||0)+(v||1);};if(n==='waves')A('water');else if(n==='cutaway'||n==='tier'||n==='cell'||n==='shelf')A('block');else if(n==='corridor')A('pipes');else if(n==='roofZ')A('wind');else if(n==='noClock'){if(a[3]>=200)A('clock');}else if(n==='man'){if(o.walk&&!o.back&&a[4]>0.7)A('step');}else if(n==='mass')A(o.still?'murmur':'crowd');else if(n==='nPhone'){if(a[4])A('ring');}else if(n==='nCar'){if(o.move)A('motor');}else if(n==='report'){if(o.u>0.02&&o.u<0.98)A('type');}};\n"+k
open(W+'/kit_spot.js','w').write(k)
P
node --check $W/kit_spot.js || exit 1
cd /home/claude/shorts-autopilot/explainer
for c in $@; do bash $W/build.sh ch$c > /dev/null; node scripts/build.js made/20261128-comp-body-facts/shell-1920.html $W/ch$c/story.built.js $W/ch$c/spotb.html --pre $W/kit_spot.js > /dev/null; node $W/spot.js ch$c; done
