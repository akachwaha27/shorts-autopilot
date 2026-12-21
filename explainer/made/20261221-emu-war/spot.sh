# spot.sh : instrumented copy of each chapter -> chN/spot.json (every 0.2 s: which sound-making things are on screen)
W=$(cd $(dirname $0); pwd); python3 - "$W" <<'P'
import re,sys
W=sys.argv[1]; k=open(W+'/kit.js').read()
names=['lewis','truck','car','bike','train','flock','emu','emuHead','rain','chamber','dam','stamp','paper','news','telegram','stick','movieCam','calendar','bubble','ballot','sack','rabbit','coin','windmill']
for n in names:
    a=f'const {n} = (ctx'; b=f'function {n}(ctx'
    if a in k: k=k.replace(a,f'const {n} = (...a) => {{ SP("{n}", a); return {n}_(...a); }}; const {n}_ = (ctx',1)
    elif b in k: k=k.replace(b,f'function {n}(...a) {{ SP("{n}", a); return {n}_(...a); }}\nfunction {n}_(ctx',1)
    else: print('no',n)
k="window.SPOT={};const SP=(n,a)=>{const o=a.find((x,i)=>i>0&&x&&typeof x==='object'&&!Array.isArray(x)&&typeof x!=='function')||{};let k=n;const S=window.SPOT;if(n==='lewis')k=o.fire?'gun':o.jam?'jam':null;else if(n==='truck'||n==='car')k=o.v?'engine':null;else if(n==='flock'||n==='emu')k=(o.gait==='run'||o.gait==='dash'||(n==='flock'&&!o.gait))?(n==='flock'?'stampede':'run1'):o.gait==='walk'?(n==='flock'?'herdwalk':'walk1'):null;else if(n==='emuHead')k=a[3]>=3.5?'boom':null;else if(n==='chamber'){const c=a[2]||{};k=c.laugh?'laugh':c.uproar?'uproar':'murmur';}else if(n==='stick')k=o.run?'steprun':o.walk?'step':(o.armR==='cheer'||o.armL==='cheer')?'cheer':null;else if(n==='stamp')k=(a[4]==null||a[4]>0)?'stamp':null;else if(n==='bubble')k=(a[6]==null||a[6]>0)?'bubble':null;if(k)S[k]=(S[k]||0)+1;};\n"+k
k=k.replace("function outback(ctx, t, o = {}) {","function outback(ctx, t, o = {}) { window.SPOT['m_' + (o.mood || 'day')] = 1;",1)
open(W+'/kit_spot.js','w').write(k)
P
node --check $W/kit_spot.js || exit 1
cd /home/claude/shorts-autopilot/explainer
for c in $@; do bash $W/build.sh ch$c > /dev/null; node scripts/build.js made/20261128-comp-body-facts/shell-1920.html $W/ch$c/story.built.js $W/ch$c/spotb.html --pre $W/kit_spot.js > /dev/null; node $W/spot.js ch$c; done
