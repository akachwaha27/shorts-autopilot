# insert planned silences into the voice before a phrase (keeps every word cue in sync). Run once: originals kept as voice0.wav / phrases0.json
import sys,json,os,shutil,soundfile as sf,numpy as np
P={1:[("The baby's a girl.",.7),("An S.",.5),("The answer to his",.5),("But so how",.0),("Henry's not supposed",.4),("Less than five months",.8),("And that leaves",.5),("His brother's widow.",.4),("In eighteen years",.3)],
2:[("she has a boy",.3),("And then the crowd",.3),("Nine days later",.9),("It was their second",.4),("They don't.",.5),("So couldn't Mary",.5),("He sees a battlefield",.4),("Just not with",.4),("Imagine being",.3),("No.",.8)],
3:[("In the Pope's library",.5),("Catherine.",.6),("He thinks about it",.4),("I am a poor woman",.4),("I was a true maid",.5),("Then she stands",.7),("It's him.",.6),("I am the King's",.4),("Prince.",.5),("Behind a door",.6)],
4:[("In July",.5),("They thought it was",.6),("Not with this",.4),("And I have a little",.5),("And she puts",.3),("Pity.",.7),("She walks out",.5),("She'd been queen",1.0),("The next day",.8),("She's still everywhere",.6)],
5:[("And somebody thinks",.2),("There's still an A",.4),("He tells her to remember",.4),("Henry Fitzroy died",.5),("It's two o'clock",.5),("It's a boy.",1.0),("She's the one with",.4),("He gets to keep",.7),("On the twenty-fourth",.5),("But it's only",.5),("He was the spare.",.9)],
6:[("So she does what",.4),("And that's the moment",.4),("She's a teenager",.6),("And the archbishop hands",.3),("She asks them",.6),("She wanted to get",.7),("The thirteenth",1.0),("And he's about",.4)],
7:[("And nobody says",.5),("And then, dead last",.3),("Only that's Jane.",.6),("And then somebody drops",.3),("And she knows what",.4),("And she says, oh",.5),("Arrant knave",.4),("He doesn't.",.5),("Next to Jane.",.5),("And it worked.",.5),("Didn't it?",.8)],
8:[("He'd been king",.6),("That was the son.",.6),("They've written",.5),("They've left a blank",.6),("And there's no baby",1.1),("with a gap",.5),("The last name",.0),("Elizabeth.",.8),("Elizabeth gets",.3),("So let's run",.5),("And the one he needed",.6),("But there's a ring",.0),("And the other one",.5),("They missed one.",1.3),("If you'd like more",1.8)]}
for c in map(int,sys.argv[1:]):
    L=P.get(c,[])
    d=f'ch{c}/'
    for a,b in (('voice.wav','voice0.wav'),('phrases.json','phrases0.json')):
        if not os.path.exists(d+b): shutil.copy(d+a,d+b)
    x,sr=sf.read(d+'voice0.wav');ph=json.load(open(d+'phrases0.json'));rng=np.random.default_rng(1)
    for pre,ex in L:
        i=next((k for k,p in enumerate(ph) if p["text"].startswith(pre)),None)
        if ex<=0: continue
        if i is None: print("NOT FOUND",c,pre); continue
        gap0=ph[i-1]['e'];s=ph[i]['s'];t=(gap0+s)/2 if s-gap0>.15 else s-.05
        n=int(t*sr);seg=x[max(0,n-int(.12*sr)):n];q=int(ex*sr);room=np.resize(np.concatenate([seg,seg[::-1]]),q) if np.abs(seg).max()<.02 else np.zeros(q)
        x=np.concatenate([x[:n],room,x[n:]])
        for p in ph[i:]:
            p['s']=round(p['s']+ex,3);p['e']=round(p['e']+ex,3);p['words']=[[w,round(z+ex,3)] for w,z in p['words']]
        print(c,pre,'gap',round(ph[i]['s']-gap0,2))
    sf.write(d+'voice.wav',x,sr);json.dump(ph,open(d+'phrases.json','w'),indent=1)
