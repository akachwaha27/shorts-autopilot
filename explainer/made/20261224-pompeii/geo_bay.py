import json
from shapely.geometry import Polygon, box
from shapely.ops import unary_union
W='/home/claude/xwork/20261224-pompeii'
topo=json.load(open(W+'/node_modules/world-atlas/land-10m.json'))
sc=topo['transform']['scale'];tr=topo['transform']['translate']
arcs=[]
for a in topo['arcs']:
    x=y=0;pts=[]
    for dx,dy in a:
        x+=dx;y+=dy;pts.append((x*sc[0]+tr[0],y*sc[1]+tr[1]))
    arcs.append(pts)
def ring(ids):
    out=[]
    for i in ids:
        a=arcs[i] if i>=0 else arcs[~i][::-1]
        out+= a if not out else a[1:]
    return out
BB=box(13.7,40.45,15.0,41.05)
polys=[]
for g in topo['objects']['land']['geometries']:
    rs=[g['arcs']] if g['type']=='Polygon' else g['arcs']
    for p in rs:
        try:
            P=Polygon(ring(p[0]))
            if P.intersects(BB): polys.append(P.buffer(0).intersection(BB))
        except Exception: pass
land=unary_union(polys).simplify(0.002)
geoms=[land] if land.geom_type=='Polygon' else list(land.geoms)
out=[[[round(x,4),round(y,4)] for x,y in g.exterior.coords] for g in geoms if g.area>1e-5]
json.dump(out,open(W+'/bay.json','w'),separators=(',',':'))
print(len(out),sum(len(r) for r in out))
