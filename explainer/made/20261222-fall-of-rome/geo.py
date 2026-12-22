import json
from shapely.geometry import shape, Polygon, box, mapping
from shapely.ops import unary_union
W='/home/claude/xwork/20261222-fall-of-rome'
topo=json.load(open(W+'/node_modules/world-atlas/land-50m.json'))
# decode topojson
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
polys=[]
for g in topo['objects']['land']['geometries']:
    if g['type']=='Polygon': rs=[g['arcs']]
    else: rs=g['arcs']
    for p in rs:
        try: polys.append(Polygon(ring(p[0]),[ring(h) for h in p[1:]]).buffer(0))
        except Exception as e: pass
BB=box(-14,18,64,62)
land=unary_union([p.intersection(BB) for p in polys if p.intersects(BB)]).simplify(0.04)
def P(*pts): return Polygon(pts)
# rough historical outlines (lon,lat), clipped to land
brit=P((-6,49.8),(2,50.8),(1.8,53),(-1.5,55.2),(-3.2,55.1),(-5.5,54.6),(-6,52),(-6.5,50))
gaul=P((-5,48.5),(-1.8,43.4),(3.2,42.4),(7.6,43.8),(7.1,45.9),(8.6,47.6),(6.1,51.8),(4.3,52.4),(1.5,51.2))
hisp=P((-10,43.9),(-9.6,36.8),(-5.6,35.9),(-1.6,36.7),(3.4,42.4),(-1.7,43.4))
ital=P((7.6,43.8),(7.1,45.9),(10.5,46.9),(13.7,46.5),(13.8,45.6),(18.7,40.2),(16,37.5),(12.3,37.5),(8,39),(8.1,41.4),(9.6,43.2))
sicily_sard=P((8,38.8),(15.8,36.5),(15.8,38.4),(9.7,41.4),(8.2,41.4))
alpdan=P((8.6,47.6),(12.5,48.6),(16.9,48.2),(18.9,47.8),(19.2,45.0),(19.3,44),(16,43.3),(13.7,45.6),(13.7,46.5),(10.5,46.9))
dalm=P((13.8,45.6),(19.3,44.8),(19.6,42),(19.2,41.4),(16,43.3))
afrW=P((-9.9,35.8),(-9.8,33.5),(-2,34.2),(4,35.8),(8.5,34.8),(11.2,33.2),(19.3,30.3),(19.5,32.0),(15,33),(11.2,37.3),(9.5,37.4),(3,36.9),(-5.9,35.9))
west=unary_union([brit,gaul,hisp,ital,sicily_sard,alpdan,dalm,afrW])
balk=P((19.3,44.8),(22.5,44.4),(25,43.7),(28.6,44.3),(29.8,45.3),(28.3,41.0),(26.4,40.0),(23.5,36.3),(21,36.7),(19.2,40.0),(19.6,42))
anat=P((26,42.2),(29,41.4),(33,42.2),(41.5,41.5),(43,40.6),(40.3,39.5),(39.5,37.5),(37,36.4),(35.6,36.2),(32,36),(29.5,36.1),(26.5,37),(25.8,40.2))
levant=P((35.6,36.4),(39.5,37.5),(40.5,36.5),(40.7,34.3),(38.4,32.3),(36.2,29.4),(34.9,29.4),(34.1,31.3),(35.2,33.2))
egypt=P((34.1,31.3),(34.9,29.4),(33.6,27.9),(32.8,25.0),(31.4,24.0),(29.8,24.5),(30.5,29.5),(25.2,31.5),(29.5,31.5))
cyren=P((19.5,32.0),(19.3,30.3),(23,30.4),(25.2,31.5),(23.5,33.2),(20.5,33))
east=unary_union([balk,anat,levant,egypt,cyren,P((22,34.9),(26.3,34.9),(26.3,35.7),(22,35.7))])
dacia=P((21.2,44.7),(22.5,44.4),(25,43.7),(26.6,45.5),(25.9,47.6),(23.5,47.9),(21.5,46.4))
meso=P((40.5,36.5),(42.5,37.2),(44.6,36.3),(46.5,33),(48.4,30.2),(47.8,29.9),(45,31),(41.5,33.2),(40.7,34.3))
armen=P((40.3,39.5),(43,40.6),(45.6,41.0),(46.5,39.3),(44,37.8),(42,37.2),(39.5,37.5))
trajan=unary_union([west,east,dacia,meso,armen])
gallic=unary_union([brit,gaul,hisp])
palmyra=unary_union([levant,egypt,P((29.5,36.1),(32,36),(35.6,36.2),(37,36.4),(36.5,38.6),(32.5,39.6),(30,38.6))])
africa=P((1,36.8),(1,35.0),(8.5,34.8),(10.2,33.8),(11.5,33.1),(11.5,34.4),(10.4,35.7),(11.2,37.3),(9.5,37.4))
persia=P((40.7,34.3),(44,37.8),(46.5,39.3),(48.5,38.5),(54,37.3),(61,36.5),(61,25),(56.5,26.5),(51.5,27.8),(48.4,30.2),(46.5,33))
italy=unary_union([ital,sicily_sard])
outk={'land':land}
for k,g in dict(west=west,east=east,trajan=trajan,dacia=dacia,gallic=gallic,palmyra=palmyra,africa=africa,persia=persia,italy=italy,brit=brit,gaul=gaul,hisp=hisp,balk=balk,anat=anat).items():
    outk[k]=g.intersection(land).simplify(0.03)
def rings(g):
    gs=[g] if g.geom_type=='Polygon' else list(getattr(g,'geoms',[]))
    out=[]
    for p in gs:
        if p.geom_type!='Polygon' or p.area<0.02: continue
        out.append([[round(x,2),round(y,2)] for x,y in p.exterior.coords])
    return out
G={k:rings(v) for k,v in outk.items()}
json.dump(G,open(W+'/geo.json','w'),separators=(',',':'))
print({k:(len(v),sum(len(r) for r in v)) for k,v in G.items()})
