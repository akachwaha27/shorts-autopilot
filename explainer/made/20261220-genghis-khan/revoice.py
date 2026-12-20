import json, subprocess, sys, numpy as np, soundfile as sf
W='/home/claude/xwork/20261220-genghis-khan'
JOBS=[(7,'An empire held',"An empire run by one family couldn't survive that family's quarrels."),
      (6,'Their commander Baybars',"Baybars charged with the vanguard, then turned and fled. The Mongols chased him."),
      (5,'And a few years later',"And by twelve fifty four, Karakorum was home to one of the strangest machines of the Middle Ages.")]
for c,p,new in JOBS:
    d=f'{W}/revoice/ch{c}'; subprocess.run(['mkdir','-p',d]); open(d+'/s.txt','w').write(new+'\n')
    subprocess.run(['python3','scripts/tts.py',d+'/s.txt',d,'--voice','bf_emma','--speed','0.88'],cwd='/home/claude/shorts-autopilot/explainer',capture_output=True)
    ph=json.load(open(f'{W}/ch{c}/phrases.json')); i=next(k for k,q in enumerate(ph) if q['text'].startswith(p)); q=ph[i]
    v,sr=sf.read(f'{W}/ch{c}/voice.wav'); a,sr2=sf.read(d+'/voice.wav'); assert sr==sr2
    nq=json.load(open(d+'/phrases.json'))[0]; a=a[int(max(0,nq['s']-0.05)*sr):int((nq['e']+0.12)*sr)]
    slot=ph[i+1]['s']-0.12-q['s']; L=len(a)/sr
    if L>slot:
        r=L/slot; subprocess.run(['ffmpeg','-v','error','-y','-i',d+'/voice.wav','-ss',str(max(0,nq['s']-0.05)),'-to',str(nq['e']+0.12),'-af',f'atempo={r:.4f}','-ar',str(sr),d+'/fit.wav']); a,_=sf.read(d+'/fit.wav')
    else: r=1
    if a.ndim!=v.ndim: a=a.mean(1) if a.ndim==2 else a
    s0=int(q['s']*sr); s1=int((ph[i+1]['s']-0.12)*sr); seg=np.zeros((s1-s0,)+v.shape[1:]); n=min(len(a),len(seg)); seg[:n]=a[:n]
    f=int(0.02*sr); seg[:f]*=np.linspace(0,1,f).reshape(-1,*([1]*(seg.ndim-1))); v[s0:s1]=seg
    sf.write(f'{W}/ch{c}/voice.wav',v,sr)
    ws=new.split(); dur=min(L/r,slot)
    q['text']=new; q['e']=round(q['s']+dur,2); q['words']=[[w.lower().replace("'",'').strip('.,?!'),round(q['s']+dur*k/len(ws),2)] for k,w in enumerate(ws)]
    json.dump(ph,open(f'{W}/ch{c}/phrases.json','w')); print(c,'new',round(L,2),'slot',round(slot,2),'tempo',round(r,3))
