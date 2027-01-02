const topo=require('topojson-client'),w=require('world-atlas/countries-50m.json');
const fc=topo.feature(w,w.objects.countries);const out=[];
for(const f of fc.features){const n=f.properties.name;if(!['South Korea','North Korea','Japan','China'].includes(n))continue;
 const polys=f.geometry.type==='Polygon'?[f.geometry.coordinates]:f.geometry.coordinates;const rings=[];
 for(const p of polys){const r=p[0];if(r.some(([lo,la])=>lo>123&&lo<132&&la>32.5&&la<39.5))rings.push(r.map(([a,b])=>[+a.toFixed(3),+b.toFixed(3)]));}
 if(rings.length)out.push([n,rings]);}
console.log('window.MAPPATHS='+JSON.stringify(out)+';');
