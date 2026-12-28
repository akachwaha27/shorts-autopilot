W=$(cd $(dirname $0); pwd); python3 - "$W" <<'P'
import re,sys
W=sys.argv[1]; k=open(W+'/kit.js').read()
names=['street','countryside','vineyard','factory','man','mass','truck','car','horse','bikeman','envy','candle','flask','jug','moneyRain','hush']
for n in names:
    a=f'const {n} = (ctx'; b=f'function {n}(ctx'
    if a in k: k=k.replace(a,f'const {n} = (...a) => {{ SP("{n}", a); return {n}_(...a); }}; const {n}_ = (ctx',1)
    elif b in k: k=k.replace(b,f'function {n}(...a) {{ SP("{n}", a); return {n}_(...a); }}\nfunction {n}_(ctx',1)
    else: print('no',n)
k="window.SPOT={};const SP=(n,a)=>{let o={};for(let i=1;i<a.length;i++){const x=a[i];if(x&&typeof x==='object'&&!Array.isArray(x)&&typeof x!=='function')o=x;}const A=(k,v)=>{window.SPOT[k]=(window.SPOT[k]||0)+(v||1);};if(n==='street')A(o.night?'night':'town');else if(n==='countryside'||n==='vineyard')A('birds');else if(n==='factory'){if(o.smoke!==0)A('factory');}else if(n==='man'){if((o.walk||o.pose==='run'||o.pose==='walk')&&a[4]>0.5)A('step');}else if(n==='mass')A(o.arms==='up'?'cheer':'murmur');else if(n==='truck'||n==='car'){if(o.v!==0)A('motor');}else if(n==='horse')A('trot');else if(n==='bikeman')A('bike');else if(n==='envy'){if(o.walk)A('envy');}else if(n==='candle'||n==='hush')A('candle');else if(n==='flask'||n==='jug'){if(n==='flask'||o.bub)A('bubble');}else if(n==='moneyRain')A('money');};\n"+k
open(W+'/kit_spot.js','w').write(k)
P
node --check $W/kit_spot.js || exit 1
cd /home/claude/shorts-autopilot/explainer
for c in $@; do bash $W/build.sh ch$c > /dev/null; node scripts/build.js made/20261128-comp-body-facts/shell-1920.html $W/ch$c/story.built.js $W/ch$c/spotb.html --pre $W/kit_spot.js > /dev/null; node $W/spot.js ch$c; done
