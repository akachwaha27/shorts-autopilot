W=$(cd $(dirname $0); pwd); python3 - "$W" <<'P'
import re,sys
W=sys.argv[1]; k=open(W+'/kit.js').read()
names=['isle','water','isky','rain','fire','warship','rowboat','sheepB','flockS','pig','pigHead','stick','ranks','tentIn','roomW','deckS','gunF','gunN','flagW','quill']
import re as _r
for n in names:
    a=f'const {n} = (ctx'; b=f'function {n}(ctx'
    if n=='quill': k=k.replace('const quill = (c) =>','const quill = (c) => { window.SPOT.quill=1; quill_(c); }; const quill_ = (c) =>',1); continue
    if a in k: k=k.replace(a,f'const {n} = (...a) => {{ SP("{n}", a); return {n}_(...a); }}; const {n}_ = (ctx',1)
    elif b in k: k=k.replace(b,f'function {n}(...a) {{ SP("{n}", a); return {n}_(...a); }}\nfunction {n}_(ctx',1)
    else: print('no',n)
k="""window.SPOT={};const SP=(n,a)=>{let o={};for(let i=1;i<a.length;i++){const x=a[i];if(x&&typeof x==='object'&&!Array.isArray(x)&&typeof x!=='function')o=x;}const A=(k)=>{window.SPOT[k]=(window.SPOT[k]||0)+1;};
if(n==='isle'){const m=o.mood||'morn';if(o.ground==='beach')A('shore');else A('sea');if(m==='night')A('night');else if(m==='morn'||m==='noon'||m==='gold'||m==='dawn')A('birds');if(m==='storm'||m==='fog'||m==='dusk')A('wind');}
else if(n==='water')A('sea');else if(n==='rain')A('rain');else if(n==='fire')A('fire');else if(n==='deckS')A('rig');else if(n==='rowboat'){if(a[3]>0.5)A('row');}
else if(n==='sheepB'){if(a[3]>0.5)A(o.run?'stamp':'graze');}else if(n==='flockS'){A(o.kind===2?'stamp':'graze');}
else if(n==='pig'){if(o.gait==='eat')A('pigeat');else if(!o.ghost&&a[3]>0.5)A('pig');}
else if(n==='stick'){if((o.walk||o.run)&&a[3]>0.7)A('step');}else if(n==='ranks'){if(o.march)A('march');}
else if(n==='gunF'||n==='gunN'){if(o.fire!=null&&o.fire>0&&o.fire<0.3)A('gun');}else if(n==='warship'){if(o.fire!=null&&o.fire>0&&o.fire<0.3)A('gun');}else if(n==='flagW'){if(a[3]>330)A('flag');}};
"""+k
open(W+'/kit_spot.js','w').write(k)
P
node --check $W/kit_spot.js || exit 1
cd /home/claude/shorts-autopilot/explainer
for c in $@; do bash $W/build.sh ch$c > /dev/null; node scripts/build.js made/20261128-comp-body-facts/shell-1920.html $W/ch$c/story.built.js $W/ch$c/spotb.html --pre $W/kit_spot.js > /dev/null; node $W/spot.js ch$c; done
