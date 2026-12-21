const fs=require('fs'),tj=require('topojson-client');const w=JSON.parse(fs.readFileSync('node_modules/world-atlas/countries-50m.json'));
const f=(n)=>w.objects.countries.geometries.filter(g=>g.properties.name===n);
const a=tj.feature(w,f('Australia')[0]).geometry;let r=[];for(const p of (a.type==='MultiPolygon'?a.coordinates:[a.coordinates]))for(const q of p){const xs=q.map(c=>c[0]);if(q.length<8||Math.min(...xs)>155)continue;const lat=q.map(c=>c[1]);if(Math.min(...lat)<-45)continue;const o=[];for(const c of q){const l=o[o.length-1];if(!l||Math.hypot(c[0]-l[0],c[1]-l[1])>0.05)o.push([+c[0].toFixed(2),+c[1].toFixed(2)]);}r.push(o);}
r.sort((x,y)=>y.length-x.length);r=r.slice(0,14);
// world 110m land for the globe/market map
const w1=JSON.parse(fs.readFileSync('node_modules/world-atlas/land-110m.json'));const l=tj.feature(w1,w1.objects.land);const g=(l.features?l.features[0].geometry:l.geometry);const W=[];for(const p of g.coordinates)for(const q of p){if(q.length<10)continue;W.push(q.map(c=>[+c[0].toFixed(1),+c[1].toFixed(1)]));}
fs.writeFileSync('/home/claude/xwork/20261221-emu-war/geo.js','const AUS='+JSON.stringify(r)+';\nconst WORLD='+JSON.stringify(W)+';\n');console.log(r.length,r[0].length,W.length,fs.statSync('/home/claude/xwork/20261221-emu-war/geo.js').size);
