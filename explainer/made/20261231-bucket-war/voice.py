# voice.py chN [...]: tts.py natural mode with a second voice for lines starting "@m " (quotes). Narrator af_heart, quotes bm_lewis.
import sys,json,re,os,random,subprocess
sys.path.insert(0,'/home/claude/shorts-autopilot/explainer/scripts')
import tts, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
NAR,SPD=os.environ.get('NAR','bf_isabella'),float(os.environ.get('SPD','1.0'));QV='bm_lewis'
SAY={'Passerino':'Passeh-reeno','Zappolino':'Tsappo-leeno','Monteveglio':'Monteh-vellio','Azzone':'Ah-tsohneh','Visconti':'Vis-contee','Ghibellines':'Gibba-leens','Ghibelline':'Gibba-leen','Guelphs':'Gwelfs','Guelph':'Gwelf','Butirone':'Bootee-rohneh','Bonacolsi':'Bonna-colsee','Castracani':'Castra-cahnee','Cangrande':'Can-grandeh','Malatestino':'Mala-testeeno','Malatesta':'Mala-testa','Tassoni':'Tassoh-nee','Muzzarello':'Mootsa-rello','Panaro':'Pannahro','Altopascio':'Alto-pahsho','Crespellano':'Crespell-ahno','Samoggia':'Sa-mohja','Anzola':'Anzohla','Piumazzo':'Pyoo-mahtso','Felice':'Fe-leecheh','Fossalta':'Foss-alta','Luigi':'Loo-eejee','Griffoni':'Griffoh-nee','Arezzo':'Ah-retso','Marano':'Mah-rahno','Rinaldo':'Ree-nahldo'}
K=Kokoro(*tts.ensure_model(fp32=True))
def norm(s): return re.sub(r'\s+',' ',s).strip()
for ch in sys.argv[1:]:
    raw=[l.strip() for l in open(ch+'/script.txt',encoding='utf-8') if l.strip()]
    q=set(); lines=[]; cur=[]; isq=False
    for l in raw:
        tags=''
        m=re.match(r'((?:\[\w+\]\s*)*)@m\s+(.*)',l)
        if m: l=m.group(1)+m.group(2); isq=True
        lines.append(l); cur.append(tts.split_tags(l)[0])
        if re.search(r"[.!?][\"')]?$",cur[-1]):
            if isq: q.add(norm(' '.join(cur)))
            cur=[];isq=False
    class V:
        def create(self,text,voice=None,speed=1,lang='en-us'):
            quote=norm(text) in q; t=text
            for a,b in SAY.items(): t=t.replace(a,b)
            if quote:
                a,sr=K.create(t,voice=QV,speed=speed/SPD*1.0,lang='en-gb')
                a=np.asarray(a,dtype=np.float32); r=np.sqrt(np.mean(a**2))
                return a*(0.075/max(r,1e-6))**0.8,sr
            return K.create(t,voice=voice,speed=speed,lang='en-gb')
    rng=random.Random(ch+NAR)
    t,chunks,rows=tts.natural(V(),lines,NAR,SPD,rng)
    chunks.append(np.zeros(int(0.6*tts.SR),dtype=np.float32))
    w=ch+'/voice.wav'; sf.write(w,np.concatenate(chunks),tts.SR)
    subprocess.run(["ffmpeg","-y","-loglevel","error","-i",w,"-af","highpass=f=70,equalizer=f=180:t=q:w=1:g=1.5,equalizer=f=3200:t=q:w=1.2:g=1.8,equalizer=f=7500:t=q:w=1:g=-1.5,acompressor=threshold=0.12:ratio=2.5:attack=8:release=120,aecho=0.9:0.9:22|37:0.08|0.05,alimiter=limit=0.95","-ar",str(tts.SR),w+'.t.wav'],check=True); os.replace(w+'.t.wav',w)
    n=sum(len(tts.split_tags(l)[0].split()) for l in lines)
    json.dump(rows,open(ch+'/phrases.json','w'),indent=1)
    print(ch,round(t,1),'s',n,'words',round(n/t,2),'w/s',len(q),'quotes',flush=True)
