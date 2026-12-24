import json, subprocess, sys, numpy as np, soundfile as sf
W='/home/claude/xwork/20261224-pompeii'
JOBS=[(7,'Nobody died.',"No airman died. The worst? A sprained wrist.")]
for c,p,new in JOBS:
    d=f'{W}/revoice/ch{c}'; subprocess.run(['mkdir','-p',d]); open(d+'/s.txt','w').write(new+'\n')
    subprocess.run(['python3','scripts/tts.py',d+'/s.txt',d,'--voice','af_bella'],cwd='/home/claude/shorts-autopilot/explainer',capture_output=True)
    ph=json.load(open(f'{W}/ch{c}/phrases.json')); i=next(k for k,q in enumerate(ph) if q['text'].startswith(p)); q=ph[i]
    v,sr=sf.read(f'{W}/ch{c}/voice.wav'); a,sr2=sf.read(d+'/voice.wav'); assert sr==sr2
    nq=json.load(open(d+'/phrases.json'))[0]; a=a[int(max(0,nq['s']-0.05)*sr):int((nq['e']+0.12)*sr)]
    end=ph[i+1]['s']-0.12 if i+1<len(ph) else len(v)/sr-0.05
    slot=end-q['s']; L=len(a)/sr
    if L>slot:
        r=L/slot; subprocess.run(['ffmpeg','-v','error','-y','-i',d+'/voice.wav','-ss',str(max(0,nq['s']-0.05)),'-to',str(nq['e']+0.12),'-af',f'atempo={r:.4f}','-ar',str(sr),d+'/fit.wav']); a,_=sf.read(d+'/fit.wav')
    else: r=1
    if a.ndim!=v.ndim: a=a.mean(1) if a.ndim==2 else a
    s0=int(q['s']*sr); s1=int(end*sr); seg=np.zeros((s1-s0,)+v.shape[1:]); n=min(len(a),len(seg)); seg[:n]=a[:n]
    f=int(0.02*sr); seg[:f]*=np.linspace(0,1,f).reshape(-1,*([1]*(seg.ndim-1))); v[s0:s1]=seg
    sf.write(f'{W}/ch{c}/voice.wav',v,sr)
    # word times from the new take, scaled
    off=q['s']-(max(0,nq['s']-0.05))/1
    q['text']=new; q['words']=[[w,round(q['s']+(t-max(0,nq['s']-0.05))/r,2)] for w,t in nq['words']]; q['e']=round(q['s']+min(L/r,slot)-0.12,2)
    json.dump(ph,open(f'{W}/ch{c}/phrases.json','w')); print(c,'new',round(L,2),'slot',round(slot,2),'tempo',round(r,3),q['words'][:3])
