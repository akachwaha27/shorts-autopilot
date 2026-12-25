W=$(cd $(dirname $0); pwd); python3 - "$W" <<'P'
import re,sys
W=sys.argv[1]; k=open(W+'/kit.js').read()
names=['liner','sea','cabin','radio','mkey','morse','flood','cutaway','engines','saloon','boatDeck','stamp','gram','news','stick','calendar','clockF','chain','rings']
for n in names:
    a=f'const {n} = (ctx'; b=f'function {n}(ctx'
    if a in k: k=k.replace(a,f'const {n} = (...a) => {{ SP("{n}", a); return {n}_(...a); }}; const {n}_ = (ctx',1)
    elif b in k: k=k.replace(b,f'function {n}(...a) {{ SP("{n}", a); return {n}_(...a); }}\nfunction {n}_(ctx',1)
    else: print('no',n)
k="window.SPOT={};const SP=(n,a)=>{const o=a.find((x,i)=>i>0&&x&&typeof x==='object'&&!Array.isArray(x)&&typeof x!=='function')||{};let k=null;const S=window.SPOT;if(n==='liner')k=(o.smoke===false||a[3]<0.45)?null:'ship';else if(n==='sea')k=['day','dusk','dawn','grey'].includes(o.mood)||o.rough?'seaday':'seanight';else if(n==='cabin')k=(o.bulb===0||o.dead)?null:'cabin';else if(n==='radio')k=(o.dead||o.keyDown!=null)?null:'morse';else if(n==='mkey')k=(a[3]>=2&&a[4]==null)?'morse':null;else if(n==='morse')k='morse';else if(n==='flood'||n==='cutaway')k='water';else if(n==='engines')k='furnace';else if(n==='saloon')k='salon';else if(n==='boatDeck')k='deck';else if(n==='stick')k=a[3]<0.6?null:o.run?'steprun':o.walk?'step':null;else if(n==='stamp')k=(a[4]==null||a[4]>0)?'stamp':null;else if(n==='gram')k='gram';else if(n==='news')k='news';else if(n==='calendar')k='calendar';else if(n==='clockF')k=a[3]>=200?'clock':null;else if(n==='chain')k='chain';if(k)S[k]=(S[k]||0)+1;};\n"+k
open(W+'/kit_spot.js','w').write(k)
P
node --check $W/kit_spot.js || exit 1
cd /home/claude/shorts-autopilot/explainer
for c in $@; do bash $W/build.sh ch$c > /dev/null; node scripts/build.js made/20261128-comp-body-facts/shell-1920.html $W/ch$c/story.built.js $W/ch$c/spotb.html --pre $W/kit_spot.js > /dev/null; node $W/spot.js ch$c; done
