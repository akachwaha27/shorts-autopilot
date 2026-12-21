import sys,json,re,subprocess,numpy as np,soundfile as sf
sys.path.insert(0,'/home/claude/shorts-autopilot/explainer/scripts')
import tts
from kokoro_onnx import Kokoro
K=Kokoro(*tts.ensure_model(fp32=True));SR=24000
CH="highpass=f=70,equalizer=f=180:t=q:w=1:g=1.5,equalizer=f=3200:t=q:w=1.2:g=1.8,equalizer=f=7500:t=q:w=1:g=-1.5,acompressor=threshold=0.12:ratio=2.5:attack=8:release=120,aecho=0.9:0.9:22|37:0.08|0.05,alimiter=limit=0.95"
def say(t,sp):
    a,_=K.create(t,voice='af_heart',speed=sp,lang='en-us');a=tts.trim(np.asarray(a,dtype=np.float32));sf.write('/tmp/rv.wav',np.concatenate([a,np.zeros(int(.06*SR),np.float32)]),SR)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/rv.wav','-af',CH,'-ar',str(SR),'/tmp/rv2.wav'],check=True);return sf.read('/tmp/rv2.wav')[0]
# (chapter, [(old line, new line, tags)...]) consecutive items in one group share the group's slot
J=[(1,[('This was never really a story about birds.','The birds are only half of this story.','')]),
(1,[("It's about five thousand men who were made a promise.",'The rest is five thousand men, and a promise.','')]),
(2,[('There were mountains of it, and hardly anyone to buy it.','There were mountains of it, and nobody hungry enough.','')]),
(6,[('But out in the wheat, something had changed.','But out in the wheat, the guns were working.','[beat] ')]),
(6,[('Meredith had learned.','He\'d slowed down.','')]),
(6,[('He claimed that two and a half thousand birds had died later, of their wounds.','He claimed that two and a half thousand wounded birds had died later, out of sight.','[soft] ')]),
(6,[('But then there was the number he could swear to.','And then there was the number he claimed as confirmed.','[beat] ')]),
(7,[("That's not the ending anybody had planned.",'And one side still had to disappear.','[beat] ')]),
(7,[("Everything else was people, making promises they couldn't keep.","Nearly everything else was people, making promises they couldn't keep.",'[slow] ')]),
(7,[('And to the side that disappeared.',"The side that's gone is Campion.",'')]),
(7,[("If you liked this, you'll love the night a bear almost started World War Three. It's on the channel.","Subscribe, because there's a new true story every single day.",'[beat] '),("And subscribe. There's a new true story every single day.",'And if you liked this one, watch the night a bear almost started World War Three.','')])]
for c,items in [j for j in J if j[0]!=7]:
    P=json.load(open(f'ch{c}/phrases.json'));x,_=sf.read(f'ch{c}/voice.wav');T=open(f'ch{c}/script.txt').read()
    i0=next(i for i,q in enumerate(P) if q['text']==items[0][0]);n=len(items);s0=P[i0]['s'];e_old=P[i0+n-1]['e']
    lim=(P[i0+n]['s']-0.12) if i0+n<len(P) else len(x)/SR-0.45
    for sp in (0.95,0.99,1.03,1.07,1.11,1.16):
        A=[say(b,sp) for _,b,_ in items];tot=sum(len(a) for a in A)/SR+0.32*(n-1)
        if s0+tot<=lim: break
    r=lambda a:np.sqrt(np.mean(a**2))
    ref=r(x[int(s0*SR):int(e_old*SR)])
    if '[soft]' not in items[0][2]: ref=max(ref,r(x)*1.0)
    x[int((s0-0.02)*SR):int(min(lim+0.05,e_old+0.1)*SR)]=0
    t=s0
    for k,((old,new,tag),a) in enumerate(zip(items,A)):
        g=ref/max(r(a),1e-6)*1.0;i=int(t*SR);a=np.clip(a*g,-0.97,0.97);x[i:i+len(a)]+=a[:len(x)-i];d=len(a)/SR-0.06
        P[i0+k]={'s':round(t,2),'e':round(t+d,2),'text':new,'words':tts.word_times(new,t,d)};t+=len(a)/SR+0.32
        assert T.count(old)==1,old;T=re.sub(r'((?:\[\w+\]\s*)*)'+re.escape(old),lambda m:(tag or m.group(1))+new,T,count=1)
    sf.write(f'ch{c}/voice.wav',x,SR);json.dump(P,open(f'ch{c}/phrases.json','w'),indent=1);open(f'ch{c}/script.txt','w').write(T)
    print(c,'speed',sp,'ends',round(t-0.32,2),'slot end',round(lim,2),'|',items[0][1],flush=True)
