// 13 colonies from us-atlas states-10m (public domain, US Census): merge modern states into colony shapes, simplify, append to geo.json
const fs=require('fs'),tj=require('topojson-client');const us=JSON.parse(fs.readFileSync('node_modules/us-atlas/states-10m.json'));
const G=us.objects.states.geometries;const M={nh:['New Hampshire'],ma:['Massachusetts','Maine'],ri:['Rhode Island'],ct:['Connecticut'],ny:['New York','Vermont'],nj:['New Jersey'],pa:['Pennsylvania'],de:['Delaware'],md:['Maryland'],va:['Virginia','West Virginia'],nc:['North Carolina'],sc:['South Carolina'],ga:['Georgia']};
const geo=JSON.parse(fs.readFileSync('geo.json'));
const simp=(r)=>{const o=[];for(const p of r){const q=[+p[0].toFixed(3),+p[1].toFixed(3)];const l=o[o.length-1];if(!l||Math.hypot(q[0]-l[0],q[1]-l[1])>0.03)o.push(q);}return o.length>3?o:null;};
for(const k in M){const gs=G.filter(g=>M[k].includes(g.properties.name));if(gs.length!==M[k].length)throw k;const m=tj.merge(us,gs);const rings=[];for(const poly of (m.type==='MultiPolygon'?m.coordinates:[m.coordinates]))for(const r of poly){const s=simp(r);if(s)rings.push(s);}geo[k]=rings;}
// keep 'other' last
const o=geo.other;delete geo.other;geo.other=o;fs.writeFileSync('geo.json',JSON.stringify(geo));console.log(Object.keys(geo).join(' '),fs.statSync('geo.json').size);
