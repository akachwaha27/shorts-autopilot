W=$(cd $(dirname $0); pwd); python3 - "$W" <<'P'
import re,sys
W=sys.argv[1]; k=open(W+'/kit.js').read()
names=['cabin','mcc','consoleX','lm','saturn','luna','csm','sea','day','nClock','man','mass','typew','nPhone','bedstead','dsky','fireN','nCar','vanX','moonG','dish','nCity','ropeRow','capsule']
for n in names:
    a=f'const {n} = (ctx'; b=f'function {n}(ctx'
    if a in k: k=k.replace(a,f'const {n} = (...a) => {{ SP("{n}", a); return {n}_(...a); }}; const {n}_ = (ctx',1)
    elif b in k: k=k.replace(b,f'function {n}(...a) {{ SP("{n}", a); return {n}_(...a); }}\nfunction {n}_(ctx',1)
    else: print('no',n)
k="window.SPOT={};const SP=(n,a)=>{let o={};for(let i=1;i<a.length;i++){const x=a[i];if(x&&typeof x==='object'&&!Array.isArray(x)&&typeof x!=='function')o=x;}const A=(k,v)=>{window.SPOT[k]=(window.SPOT[k]||0)+(v||1);};if(n==='cabin')A(o.alarm?'alarm':'cabin');else if(n==='mcc'){A('room');if(o.cheer)A('cheer');if(o.alarm)A('alarm');}else if(n==='consoleX'){A('room');if(o.alarm)A('alarm');}else if(n==='lm'){if(o.flame>0.3)A('engine');}else if(n==='luna'){if(o.flame)A('engine');}else if(n==='csm'){if(o.flame)A('engine');}else if(n==='saturn'){if(o.flame>0.3)A('rocket');if(o.leak)A('hiss');}else if(n==='sea')A('water');else if(n==='day')A('birds');else if(n==='nClock'){if(a[3]>=150&&a[6]!=null)A('clock');}else if(n==='man'){if(o.walk&&a[4]>0.5)A('step');}else if(n==='mass')A(o.still?'murmur':'crowd');else if(n==='typew')A('type');else if(n==='nPhone'){if(a[4])A('ring');}else if(n==='bedstead'){if(o.flame!==0)A('jet');}else if(n==='dsky'){if(o.alarm)A('alarm');}else if(n==='fireN')A('fire');else if(n==='nCar'){if(o.move)A('motor');}else if(n==='vanX')A('motor');else if(n==='moonG')A('moon');else if(n==='dish')A('wind');else if(n==='nCity')A('town');else if(n==='ropeRow')A('thread');else if(n==='capsule'){if(o.chute)A('wind');}};\n"+k
open(W+'/kit_spot.js','w').write(k)
P
node --check $W/kit_spot.js || exit 1
cd /home/claude/shorts-autopilot/explainer
for c in $@; do bash $W/build.sh ch$c > /dev/null; node scripts/build.js made/20261128-comp-body-facts/shell-1920.html $W/ch$c/story.built.js $W/ch$c/spotb.html --pre $W/kit_spot.js > /dev/null; node $W/spot.js ch$c; done
