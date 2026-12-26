W=$(cd $(dirname $0); pwd); python3 - "$W" <<'P'
import re,sys
W=sys.argv[1]; k=open(W+'/kit.js').read()
names=['nPanel','fireN','nTruck','nBus','nCar','nHeli','nPhone','sea','nTurb','nPump','nDiesel','nClock','specks','plume','mass','man','nKettle','stamp','nChain','day','nRoof','nCore','nRobot','nDial']
for n in names:
    a=f'const {n} = (ctx'; b=f'function {n}(ctx'
    if a in k: k=k.replace(a,f'const {n} = (...a) => {{ SP("{n}", a); return {n}_(...a); }}; const {n}_ = (ctx',1)
    elif b in k: k=k.replace(b,f'function {n}(...a) {{ SP("{n}", a); return {n}_(...a); }}\nfunction {n}_(ctx',1)
    else: print('no',n)
k="window.SPOT={};let SPIN=0;const SP=(n,a)=>{let o={};for(let i=1;i<a.length;i++){const x=a[i];if(x&&typeof x==='object'&&!Array.isArray(x)&&typeof x!=='function')o=x;}let k=null,v=1;if(n==='nPanel')k=o.alarm?'alarm':'room';else if(n==='fireN')k='fire';else if(n==='nTruck')k='truck';else if(n==='nBus')k='motor';else if(n==='nCar')k=o.move&&a[3]>0.7?'motor':null;else if(n==='nHeli')k='heli';else if(n==='nPhone')k=a[4]?'ring':null;else if(n==='sea')k='water';else if(n==='nTurb')k='turb';else if(n==='nPump')k=a[5]===0?null:'pump';else if(n==='nDiesel')k=a[4]?'diesel':null;else if(n==='nClock')k=a[3]>=150&&a[6]!=null?'clock':null;else if(n==='specks'){if(o.col===undefined||o.col===C.ochre||o.col===C.ochreD){k='geiger';v=a[5]||40;}}else if(n==='plume'){k='geiger';v=60;}else if(n==='mass')k=o.still?null:'crowd';else if(n==='man')k=(o.walk&&a[4]>0.5)?'step':null;else if(n==='nKettle')k=o.boil?'kettle':null;else if(n==='stamp')k=(a[4]==null||a[4]>0.3)?'stamp':null;else if(n==='nChain')k=(a[2]==null||a[2]>=1)&&!o.all?'link':null;else if(n==='day')k='birds';else if(n==='nRoof')k='wind';else if(n==='nCore')k=o.steam>0.3?'bubbles':null;else if(n==='nRobot')k=o.dead?null:'robot';if(k)window.SPOT[k]=(window.SPOT[k]||0)+v;};\n"+k
open(W+'/kit_spot.js','w').write(k)
P
node --check $W/kit_spot.js || exit 1
cd /home/claude/shorts-autopilot/explainer
for c in $@; do bash $W/build.sh ch$c > /dev/null; node scripts/build.js made/20261128-comp-body-facts/shell-1920.html $W/ch$c/story.built.js $W/ch$c/spotb.html --pre $W/kit_spot.js > /dev/null; node $W/spot.js ch$c; done
