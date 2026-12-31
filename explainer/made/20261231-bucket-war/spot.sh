W=$(cd $(dirname $0); pwd); python3 - "$W" <<'P'
import re,sys
W=sys.argv[1]; k=open(W+'/kit.js').read()
names=['fireP','riverP','steed','cav','mass','man','skyP','wallCrowd','wheatP']
for n in names:
    a=f'const {n} = (ctx'; b=f'function {n}(ctx'
    if a in k: k=k.replace(a,f'const {n} = (...a) => {{ SP("{n}", a); return {n}_(...a); }}; const {n}_ = (ctx',1)
    elif b in k: k=k.replace(b,f'function {n}(...a) {{ SP("{n}", a); return {n}_(...a); }}\nfunction {n}_(ctx',1)
    else: print('no',n)
k="window.SPOT={};const SP=(n,a)=>{let o={};for(let i=1;i<a.length;i++){const x=a[i];if(x&&typeof x==='object'&&!Array.isArray(x)&&typeof x!=='function')o=x;}const A=(k,v)=>{window.SPOT[k]=(window.SPOT[k]||0)+(v||1);};if(n==='fireP'){if(a[3]>0.45)A('fire');}else if(n==='riverP')A('water');else if(n==='steed'){if(o.gait==='gallop')A('gallop');else if(o.gait==='walk')A('trot');}else if(n==='cav'){if((o.gait||'gallop')==='gallop')A('cav');else if(o.gait==='walk')A('trot');}else if(n==='mass')A(o.cheer?'cheer':o.still?'murmur':'march');else if(n==='wallCrowd')A('murmur');else if(n==='man'){if((o.walk||o.run)&&a[4]>0.9)A('step');}else if(n==='skyP'){A(a[1]==='night'?'night':(a[1]==='day'||a[1]==='dawn'||!a[1])?'birds':'air');}};\n"+k
open(W+'/kit_spot.js','w').write(k)
P
node --check $W/kit_spot.js || exit 1
cd /home/claude/shorts-autopilot/explainer
for c in $@; do bash $W/build.sh ch$c > /dev/null; node scripts/build.js made/20261128-comp-body-facts/shell-1920.html $W/ch$c/story.built.js $W/ch$c/spotb.html --pre $W/kit_spot.js > /dev/null; node $W/spot.js ch$c; done
