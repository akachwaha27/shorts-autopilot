// 1960-ish borders from Natural Earth 50m (public domain): merge states, split Germany, simplify; equirect lon/lat rings
const fs=require('fs'),tj=require('topojson-client');const w=JSON.parse(fs.readFileSync('node_modules/world-atlas/countries-50m.json'));
const G=w.objects.countries.geometries,by=n=>G.filter(g=>n.includes(g.properties.name));
const names=G.map(g=>g.properties.name);
const M={ussr:['Russia','Ukraine','Belarus','Estonia','Latvia','Lithuania','Moldova','Georgia','Armenia','Azerbaijan','Kazakhstan','Uzbekistan','Turkmenistan','Kyrgyzstan','Tajikistan'],
pol:['Poland'],cze:['Czechia','Slovakia'],hun:['Hungary'],rom:['Romania'],bul:['Bulgaria'],yug:['Serbia','Kosovo','Croatia','Bosnia and Herz.','Slovenia','Macedonia','North Macedonia','Montenegro'],alb:['Albania'],
ger:['Germany'],fra:['France'],gbr:['United Kingdom'],ire:['Ireland'],ita:['Italy','San Marino','Vatican'],esp:['Spain'],prt:['Portugal'],bel:['Belgium','Luxembourg'],ned:['Netherlands'],den:['Denmark'],nor:['Norway'],swe:['Sweden'],fin:['Finland'],aut:['Austria','Liechtenstein'],sui:['Switzerland'],gre:['Greece'],tur:['Turkey'],ice:['Iceland'],
usa:['United States of America'],can:['Canada'],mex:['Mexico'],cub:['Cuba'],chn:['China'],mgl:['Mongolia'],prk:['North Korea'],kor:['South Korea'],jpn:['Japan'],grl:['Greenland']};
const used=new Set(Object.values(M).flat());
const other=G.filter(g=>!used.has(g.properties.name)&&g.properties.name!=='Antarctica');
const area=r=>{let s=0;for(let i=0;i<r.length;i++){const a=r[i],b=r[(i+1)%r.length];s+=a[0]*b[1]-b[0]*a[1]}return Math.abs(s/2)};
function simp(p,e){if(p.length<3)return p;const k=new Uint8Array(p.length);k[0]=k[p.length-1]=1;const st=[[0,p.length-1]];while(st.length){const[a,b]=st.pop();let m=0,mi=0;const[x0,y0]=p[a],[x1,y1]=p[b],L=Math.hypot(x1-x0,y1-y0);for(let i=a+1;i<b;i++){const d=L<1e-9?Math.hypot(p[i][0]-x0,p[i][1]-y0):Math.abs((x1-x0)*(y0-p[i][1])-(x0-p[i][0])*(y1-y0))/L;if(d>m){m=d;mi=i}}if(m>e){k[mi]=1;st.push([a,mi],[mi,b])}}return p.filter((_,i)=>k[i])}
const rings=(gs,e,min)=>{const mp=tj.merge(w,gs).coordinates,o=[];for(const poly of mp){let r=poly[0];if(area(r)<min)continue;const h=Math.floor(r.length/2);let s=simp(r.slice(0,h+1),e).concat(simp(r.slice(h),e).slice(1));o.push(s.map(([x,y])=>[+( x< -168.9&&0?x+360:x).toFixed(2),+y.toFixed(2)]))}return o};
const E=['pol','cze','hun','rom','bul','yug','alb','ger','fra','gbr','ire','ita','esp','prt','bel','ned','den','nor','swe','fin','aut','sui','gre','tur','cub','prk','kor'];
const out={};for(const k in M){const gs=by(M[k]);if(!gs.length)throw k;out[k]=rings(gs,E.includes(k)?0.045:0.12,E.includes(k)?0.06:0.5)}
out.other=other.flatMap(g=>rings([g],0.15,0.4));
fs.writeFileSync('geo.json',JSON.stringify(out));console.log(Object.entries(out).map(([k,v])=>k+':'+v.length+'/'+v.reduce((a,r)=>a+r.length,0)).join(' '),fs.statSync('geo.json').size);
