import json,subprocess,sys,numpy as np,soundfile as sf
W='/home/claude/xwork/20261228-prohibition';SR=48000
def pcm(f):
    o=subprocess.run(['ffmpeg','-v','error','-i',f,'-f','f32le','-ac','1','-ar',str(SR),'-'],capture_output=True).stdout;return np.frombuffer(o,np.float32).astype(np.float64)
db=lambda x:20*np.log10(np.sqrt(np.mean(x**2))+1e-9)
from sound import PLAN
rep=[];allx=[]
for c in map(int,sys.argv[1:] or range(1,8)):
    x=pcm(f'{W}/ch{c}/final.mp4');allx.append(x);ph=json.load(open(f'{W}/ch{c}/phrases_shift.json'));D=len(x)/SR
    sp=[db(x[int(q['s']*SR):int(q['e']*SR)]) for q in ph]
    gaps=[(ph[i]['e']+0.08,ph[i+1]['s']-0.08) for i in range(len(ph)-1) if ph[i+1]['s']-ph[i]['e']>0.45];gp=[db(x[int(a*SR):int(b*SR)]) for a,b in gaps]
    w=int(0.25*SR);lv=np.array([db(x[i:i+w]) for i in range(0,len(x)-w,w)]);run=best=0
    for v in lv: run=run+1 if v<-50 else 0;best=max(best,run)
    fo=pcm(f'{W}/ch{c}/foley.wav');spj=json.load(open(f'{W}/ch{c}/spot.json'))
    # where foley+music sit under the voice: loudest foley 0.25s windows with times
    fl=[(round(db(fo[i:i+w]),1),round(i/SR,1)) for i in range(0,len(fo)-w,w)];fl.sort(reverse=True)
    out=[(round(lv[min(len(lv)-1,int(t/0.25))],1),t) for _,t in fl[:6]]
    mu=pcm(f'{W}/ch{c}/music.wav');sil=[]
    for p,wd in PLAN[c]['sil']:
        if p=='Water.': continue
        q=next((q for q in ph if q['text'].startswith(p)),None)
        if not q: sil.append(p+'?');continue
        t0=next((tt for ww,tt in q['words'] if ww==wd),q['s']) if wd else q['s'];sil.append(round(db(mu[int((t0-0.8)*SR):int((t0-0.1)*SR)])-db(mu[int((t0-3.5)*SR):int((t0-2)*SR)])))
    rep.append(f"ch{c} {D:.1f}s: speech median {np.median(sp):.1f} (min {min(sp):.1f} max {max(sp):.1f}) dBFS, gaps {np.median(gp):.1f} (loudest gap {max(gp):.1f} at {gaps[int(np.argmax(gp))][0]:.1f}s), longest <-50 dBFS {best*.25:.2f}s, silences {sil} dB, loudest foley moments in mix {out}, tail {db(x[-int(.5*SR):]):.1f}")
    print(rep[-1],flush=True)
if len(allx)==7:
    x=np.concatenate(allx);per=[round(db(x[i:i+60*SR]),1) for i in range(0,len(x)-30*SR,60*SR)];rep.append(f'per-minute RMS {per} spread {max(per)-min(per):.1f} dB');print(rep[-1])
    open(W+'/sound_measure.txt','w').write('\n'.join(rep))
