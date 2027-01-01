const t=require('./npm/node_modules/topojson-client'),a=require('./npm/node_modules/world-atlas/countries-50m.json');
const f=t.feature(a,a.objects.countries).features;const B=[-14,27,42,61];
// mercator-ish px: x=(lon+14)*20, y from lat
const Y=(la)=>Math.log(Math.tan(Math.PI/4+la*Math.PI/360))*180/Math.PI;const y0=Y(61);const pr=([lo,la])=>[+((lo+14)*20).toFixed(1),+((y0-Y(la))*20).toFixed(1)];
const clip=(r)=>r.map(([lo,la])=>[Math.max(-16,Math.min(44,lo)),Math.max(25,Math.min(63,la))]);
const area=(r)=>{let s=0;for(let i=0;i<r.length-1;i++)s+=r[i][0]*r[i+1][1]-r[i+1][0]*r[i][1];return Math.abs(s/2)};
const thin=(r)=>{const o=[r[0]];for(const p of r){const q=o[o.length-1];if(Math.hypot(p[0]-q[0],p[1]-q[1])>2.2)o.push(p)}return o};
const out={};for(const c of f){const n=c.properties.name;const ps=c.geometry.type==='Polygon'?[c.geometry.coordinates]:c.geometry.coordinates;for(const p of ps){const r=p[0];const xs=r.map(q=>q[0]),ys=r.map(q=>q[1]);if(Math.max(...xs)<B[0]||Math.min(...xs)>B[2]||Math.max(...ys)<B[1]||Math.min(...ys)>B[3])continue;const cx=(Math.min(...xs)+Math.max(...xs))/2,cy=(Math.min(...ys)+Math.max(...ys))/2;let k=n;if(n==='Italy'){if(cy<38.6&&cx>12&&cx<15.8&&Math.max(...xs)-Math.min(...xs)>2&&Math.max(...xs)-Math.min(...xs)<4)k='Sicily';else if(cx<10&&cy>38.5&&cy<41.5)k='Sardinia'}const q=thin(clip(r).map(pr));if(q.length>4&&area(q)>14)(out[k]=out[k]||[]).push(q)}}
require('fs').writeFileSync(__dirname+'/med.js','const MED='+JSON.stringify(out)+';\n');console.log(Object.keys(out).length,Object.keys(out).join(' '),JSON.stringify(out).length,pr([14,37.5]),pr([42,27]));
