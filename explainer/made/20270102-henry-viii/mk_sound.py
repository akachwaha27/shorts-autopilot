import json,re
s=open('/tmp/sound.py').read().replace('20270101-mincemeat','20270102-henry-viii').replace("range(1,8)","range(1,9)")
a=s.index('PLAN = {');b=s.index('\ndef load(')
PL='''PLAN = {
 1: dict(sec=[(0,'invest',0),("The baby's a girl",'snitch',0),('Somebody','cipher',0),('And the man','dark',0),("He's picked",'armies',0),("There'll be six",'decis',0),("And here's the thing",'teller',-1),('And twenty-two','dark',0),('So how does','ambler',0),("Henry's not",'snitch',0),('The real heir','quirky',0),("Their father's",'armies',0),("So this family's",'weasel',0),('Arthur gets','merry',-1),("Here's what",'morning',-1),('Less than','sad',-4),('And that leaves','teller',-3),('And the widow','ambler',-1),('Then, in April','dark',-1),("And the new one's",'armies',1),("And what he'd",'morning',0),("His brother's",'decis',0)],
  sil=[("The baby's a girl",None),('An S.',None),('The answer to',None),('Less than',None),("His brother's",None)], peak=[("He's picked",'And it all starts'),("And the new one's","And what he'd")]),
 2: dict(sec=[(0,'morning',0),("And on New Year's",'teller',0),('she has a boy','armies',1),('In the evening','merry',0),('And then the crowd','monkeys',0),('Nine days','sad',-4),("It was their",'sad',-5),('And look at what','hitman',0),('Then, February','morning',-1),("They don't",'sad',-4),("So couldn't",'invest',0),('So when Henry','dark',0),('And now comes','cipher',0),('In fifteen nineteen','jaunty',0),('Imagine','sad',-3),('But he was','decis',0),("And there's somebody",'sneakadv',0),("He's going to",'impact',0)],
  sil=[('she has a boy',None),('Nine days',None),("They don't",None),('He sees a',None),('No.',None)], peak=[('she has a boy','In the evening'),("So Catherine",'The Scottish')]),
 3: dict(sec=[(0,'sneakadv',0),('So Henry starts','carefree',0),("We've still",'snitch',0),('And Henry needs','invest',0),('It says','dark',0),("It's not bad",'volatile',0),('There are two','quirky',0),('So in fifteen','snitch',0),("And he's picked",'decis',0),('Because that May','armies',2),("And then he's",'weasel',0),('So whose army','cipher',0),('So the Pope','snitch',0),('June','invest',0),('I am a poor','sad',-4),('His brother. That','teller',-4),('Then she stands','armies',0),('So what Henry','weasel',0),('Which is','jaunty',0),('In the winter','ambler',-1),('So after nearly','sad',-3),('In June','merry',-1),("The letter's",'decis',0),('And now there','impact',-1)],
  sil=[('In the Pope',None),('Catherine.',None),('I am a poor',None),('I was a true',None),("It's him.",None),('Behind a door',None)], peak=[('Because that May',"And then he's"),('Then she stands','So what Henry')]),
 4: dict(sec=[(0,'morning',-2),("The joust's",'quirky',-1),('He does what','snitch',0),('So he has','invest',0),('Henry once','ambler',-2),('In July','sad',-5),("And there's still",'dark',-1),('And then comes','decis',0),('On the twenty-ninth','dark',-1),("And there's already",'cipher',0),("And one of Anne",'sneakadv',-1),('On the second','hitman',1),('Most historians','impact',-1),('They take her','dark',-1),("She's heard",'sad',-5),('The law said','dark',-1),('So they send','teller',-3),('The nineteenth','sad',-7),('The next day','merry',0),('And in the palaces','dark',0)],
  sil=[('In July',None),('They thought it',None),('And I have a little',None),('Pity.',None),('She walks out',None),("She'd been queen",None),("She's still every",None)], peak=[('On the second','Most historians')]),
 5: dict(sec=[(0,'snitch',0),("You'd think",'quirky',0),('Three years','carefree',0),('All that summer','jaunty',0),("And then there's",'monkeys',0),('But they did','ambler',-2),("So who's",'snitch',0),('That autumn','hitman',0),('And Jane asks','dark',0),("And he'd already",'sad',-3),('So count','dark',-1),('And then, in','morning',0),("And she's craving",'merry',0),('October','decis',-1),("She's in labor",'impact',-1),("It's a boy!",'armies',3),('They call him','carefree',0),('At the chris','morning',-1),("Henry's finally",'teller',0),('He gets to','dark',-2),("Jane isn't",'sad',-5),('And he could','decis',-1)],
  sil=[("There's still an A",None),('Henry Fitzroy',None),("It's a boy.",None),('He gets to',None),('On the twenty-fourth',None),('He was the',None)], peak=[("It's a boy!",'They call him')]),
 6: dict(sec=[(0,'snitch',0),('He asks the','jaunty',0),('So he sends','ambler',0),("New Year's",'carefree',0),('And a very','weasel',1),("So she does",'monkeys',0),("It's a game",'quirky',0),("And that's the",'volatile',0),('He marries','snitch',0),('But Anne','sneakadv',0),('And she walks','merry',0),('The man who','dark',-1),('And on that','merry',-3),("She's called",'teller',-3),("And then it's",'decis',-1),("There'd been",'sad',-4),('And then a note','dark',-2),('When the arch','sad',-5),('In February','sad',-6),("That's five",'dark',-1),("And he's about",'impact',0)],
  sil=[('And a very',None),("And that's the",None),("She's a teen",None),('She asks them',None),('She wanted to',None),('The thirteenth',None)], peak=[('He grabs','So she does'),('And she walks','The man who')]),
 7: dict(sec=[(0,'ambler',0),('and for the first','morning',0),('And then the king','dark',0),('So Thomas','snitch',0),('One of his','quirky',0),('And this time','ambler',-1),('She gets his','morning',-1),('He puts','invest',0),("There's a paint",'snitch',0),('Only that','dark',-1),("And she's clever",'sneakadv',0),('The story goes','cipher',0),('Her enemies','decis',0),('So now','dark',1),('That night','impact',-1),('Then perfect','morning',-1),('And forty','hitman',2),('Arrant','volatile',1),("She'd just",'merry',0),("He doesn't",'sad',-4),("He'd planned",'teller',-3),("But he'd done",'armies',-1),("Didn't it",'dark',-2)],
  sil=[('And then the king',None),('Only that',None),('And then somebody',None),('And she says, oh',None),('Then perfect',None),("He doesn't",None),('Next to Jane',None),("Didn't it",None)], peak=[('And forty',"She'd just")]),
 8: dict(sec=[(0,'morning',-2),("And he can't",'sad',-4),('He leaves','snitch',0),('And then Mary','armies',0),('And now Mary','teller',-1),("They've written",'invest',-1),("But a few",'snitch',0),('And on the thirt','merry',0),("And there's no",'sad',-6),('May goes','sad',-6),('And those letters','teller',-4),('Three years','dark',-2),('And that leaves','decis',0),('When she was','ambler',-3),('And at twenty','teller',0),('Elizabeth.','armies',2),("So let's run",'hitman',2),('All of that','dark',-1),('And the one he','teller',-2),('She hardly','morning',-4),('And if you find','cipher',-2),('There are two','sad',-4),("They'd taken",'teller',-3),('They missed','armies',-1),("If you'd like",'jaunty',0)],
  sil=[('He dies on',None),("They've left a",None),("And there's no",None),('with a gap',None),('Elizabeth.',None),('And the one he',None),('And the other',None),('They missed',None)], peak=[('And on the thirt',"And there's no"),('Elizabeth.','So let'),("So let's run",'All of that')]),
}'''
s=s[:a]+PL+s[b:]
# ambience beds -> Tudor set
a=s.index("    for k,x,g in (('sea'");b=s.index("    stp=[rec(",a)
s=s[:a]+'''    fireB=rec('fire-1.wav',0.05); river=rec('Stream01.wav',0.05); trotB=rec('Trot.ogg',0.1); crowdR=rec('crowd_shouting_0.ogg',0.07); clapR=rec('applause-clapping-church-crowd-immersive.wav',0.05)
    hoof=np.zeros((SR,2))
    for h0,hg in ((0,.8),(0.1,1.0),(0.2,.7),(0.5,.8),(0.6,1.0),(0.7,.7)):
        tq=tm(0.1); q=(st2(np.sin(2*np.pi*(100*tq-30*tq*tq))*np.exp(-tq*35))+lp(N(0.12),18)[:len(tq)]*1.2*np.exp(-tq*40)[:,None])*hg; i0=int(h0*SR); hoof[i0:i0+len(q)]+=q
    hoof=rs(hoof,0.09)
    for k,x,g in (('fire',fireB,0.8),('water',river,0.8),('trot',trotB,0.7),('gallop',hoof,0.9),('cav',hoof+np.roll(hoof,int(0.13*SR),0),0.9),('cheer',crowdR,0.75),('cheer',clapR,0.6),('murmur',lp(crowdR,9),0.55),('birds',birds,0.7),('night',crk,0.7),('night',windB,0.4)):
        r=[q for q in runs(k,join=0.6) if q[1]-q[0]>=0.5]; log.append(k+': '+', '.join(f'{a:.1f}-{b:.1f}' for a,b in r)); [bed(x,a,b,g,0.3) for a,b in r]
    for a,b in runs('march'):
        t=a+0.05
        while t<b: put(rec(f'footstep_grass_00{rng.integers(0,4)}.ogg',0.06),t,0.6+0.4*rng.random()); t+=0.13
'''+s[b:]
s=s.replace("    return P_\n","""    gl=R('impactGlass_heavy_000.ogg',0.13,0.9)
    br=lambda ns,d=0.2,last=0.8: np.concatenate([(lambda t_: rs(lp(st2(sum(np.sin(2*np.pi*f0*h*t_)/h**0.9*(1-np.exp(-t_*(60/h))) for h in range(1,9))),2),0.1)*np.minimum(1,np.minimum(t_/0.02,(t_[-1]-t_)/0.06))[:,None])(tm(last if i==len(ns)-1 else d)) for i,f0 in enumerate(ns)])
    cry=(lambda t_: rs(lp(st2(sum(np.sin(2*np.pi*np.cumsum((430+70*np.sin(np.pi*np.minimum(1,(t_%0.8)/0.7)))*h)/SR)/h for h in range(1,6))*np.maximum(0,np.sin(np.pi*np.minimum(1,(t_%0.8)/0.7)))),4),0.06))(tm(1.6))
    lute=lambda ns,d=0.17: np.concatenate([rs(st2(sum(np.sin(2*np.pi*f*h*tm(d if i<len(ns)-1 else 0.9))/h*np.exp(-tm(d if i<len(ns)-1 else 0.9)*(5+3*h)) for h in range(1,6))),0.08) for i,f in enumerate(ns)])
    growl=(lambda t_: rs(lp(st2(np.sign(np.sin(2*np.pi*(85-15*t_)*t_))*(0.6+0.4*np.sin(2*np.pi*31*t_))),9)+lp(N(0.9),6)*0.4,0.1)*env(0.9,0.06,0.4))(tm(0.9))
    chirp=np.concatenate([(lambda t_: rs(st2(np.sin(2*np.pi*(f*t_+a_*t_*t_))*np.sin(np.pi*t_/0.09)),0.07))(tm(0.09)) if f else np.zeros((int(0.06*SR),2)) for f,a_ in ((2300,6000),(0,0),(2100,7000),(0,0),(2700,-5000))])
    P_.update(birds=R('birds-isaiah658_0.ogg',0.06,2.2),punch=thump(90,0.35,1.3),quill=seq(R('scratch_003.ogg',0.09,0.25),[0,0.2,0.36,0.6]),glasstap=gl*0.8,lead=seq(R('impactMetal_light_000.ogg',0.1,0.2),[0,0.3,0.62]),fanfare=br([392,392,392,523],0.13,0.8),horncall=br([196,294],0.35,1.0),sting=br([185,175],0.18,0.9),cry=cry,lute=lute([392,494,587,784]),luteoff=lute([523,494,370]),growl=growl,chirp=chirp,dog=R('Dog Bark.wav',0.12,0.8),crowd=R('crowd_shouting_0.ogg',0.13,1.7),whoosh=rs(N(0.45)-lp(N(0.46),6)[:int(0.45*SR)],0.09)*(np.sin(np.pi*tm(0.45)/0.45)**2)[:,None],tear=rs(N(0.5)-lp(N(0.51),3)[:int(0.5*SR)],0.1)*(0.4+0.6*np.abs(np.sin(2*np.pi*23*tm(0.5))))[:,None]*env(0.5,0.02,0.15),drums=seq(thump(88,0.22,0.9),[0,0.34,0.68,1.02]),bells=seq(R('impactBell_heavy_002.ogg',0.12,1.2),[0,0.35,0.7,1.05,1.4]),horse=(lambda t_: rs(lp(st2(np.sin(2*np.pi*np.cumsum(900-380*t_/0.9+60*np.sin(2*np.pi*15*t_))/SR)),2),0.08)*env(0.9,0.06,0.4))(tm(0.9)),crack=seq(gl*0.7,[0,0.12]),creak=R('creak1.ogg',0.13,1.2),cough=seq(rs(lp(N(0.16),7),0.1)*(np.exp(-tm(0.16)*16))[:,None],[0,0.3]),choir=rs(st2(sum(np.sin(2*np.pi*f*tm(2.6)+i)*(1+0.02*np.sin(2*np.pi*5*tm(2.6))) for i,f in enumerate((196,294,392,494)))),0.07)*env(2.6,0.5,1.2))
    return P_
""",1)
open('sound.py','w').write(s)
# foley: name|line|word|dt|gain
F={1:"""paper|This letter||0.1|1.2
fanfare|This letter|prince|0|1
deep|It's dated|fifteen|0|1
pop|It comes|queen|0|1
cry|There's just||0.3|.8
boing|The baby's|girl|0|1.2
rustle|So look||0|1
quill|Somebody|pen|0|1.3
quill|Somebody|squeezed|0|1.6
deep|An S.||0|1.1
pop|Prince, with|s|0|1.2
pop|That's how|princess|0|1.2
steps|And the man||0.2|1
thud|And the man|eighth|0|1.2
door|For this baby|thrown|0|1.5
air|For this baby|twentyfour|0|1
punch|He's picked|fight|0|1.3
tear|And he's tearing|tearing|0|1.4
churchbell|And he's tearing|church|0|.8
glasstap|There'll be|six|0|1.3
crack|There'll be|executed|0|1.2
creak|And it all||0.2|1
heart|The answer to||0.3|1
pop|She's the one|s|0|1.3
whoosh|And twenty-two||0|1.2
quill|And twenty-two|letters|0|1.5
wind|And that time||0|1
churchbell|So how does||0|1
thud|He's the spare|spare|0|1.6
pop|The real heir|arthur|0|1.1
clang|As in|king|0|1.1
deep|Their father's|seventh|0|1
crowd|Their father's|battle|0|1.1
horse|Their father's|won|0|.8
thud|Bosworth||0.1|1.1
stamp|So this family's|have|0|1.2
stamp|So this family's|then|0|1.3
bells|Arthur gets||0|1
crowd|It's November|november|0|.7
pop|He's fifteen|fifteen|0|1
pop|He's fifteen|she|0|1
lute|Her name's|catherine|0|1
wave|Her name's|spain|-0.5|1
quill|Here's what||0.3|1.4
deep|Less than||0|1
bell|Less than|dead|0|.6
wind|She got better||0|.9
thud|He's ten|ten|0|1
wind|Within a year||0|1
scratch|Seven years|seven|0|1.5
coins|Seven years|money|0|1.3
churchbell|Then, in April|dies|0|.8
fanfare|And the new|seventeen|-0.2|1.2
crowd|And the new|seventeen|0.2|1
horse|He's over|whatever|0|1
deep|His brother's|widow|0|1.1
lock|Hang on|three|0|1.5
lute|Right now|love|0|1
creak|In eighteen|way|-0.4|1.5""",
2:"""lute|They're happy||0.1|1
trot|He calls||0|1
churchbell|And on New Year's|morning|-0.5|1
cry|she has a boy||0|1
fanfare|she has a boy|boy|0.1|1.2
pop|They call him|obviously|0|1
crowd|And they throw||0.1|1.2
clang|Two days|jousting|0|1.3
horse|Two days||0|1
cloth|In the evening|king|0|1.5
chain|covered in|gold|0|1
pop|covered in|h|0|1.1
pop|covered in|k|0|1.1
door|And then the crowd|crowd|0|1.4
crowd|And then the crowd|gets|0|1.3
tear|They tear|tear|0|1.6
coins|So Henry starts|letters|0|1.2
tear|So Henry starts|pulling|0|1.5
bell|Nine days||0|.7
wind|He'd lived||0|1
wave|They took him||0.2|1
glasstap|It was their|second|0|.8
glasstap|A boy, in|boy|0|.8
glasstap|Another boy|boy|0|.8
drums|And look at|fifteen|0|1
wave|Henry's off||0|1
horncall|Henry's off|scotland|0|1
crowd|So Catherine|army|0|1.3
drums|So Catherine||0|1.1
wind|The Scottish||0|1
cloth|And she sends|coat|0|1.5
cry|A baby who||0.1|.8
steps|And Henry tells||0|1
deep|They don't||0|.9
wind|There's one more||0|1
pop|So couldn't|queen|0|1
paper|No law||0|1.3
clang|No law|war|0|1.3
crowd|No law|civil|0|1
explosion|He sees|battlefield|0|.8
fanfare|In fifteen|healthy|0|.9
luteoff|Just not||0|1.1
pop|He's called|fitzroy|0|1
stamp|When the boy's|duke|0|1.2
wave|and an earl|admiral|0|1.2
boing|He's got a navy|bedtime|0|1.2
murmur|Imagine||0|1
lock|But he was|inherit|0|1.3
clock|And Henry's wife||0|1
gasp|And there's somebody|new|0|1.2
cloth|The first time|play|-0.2|1.4
pop|And her part|perseverance|0|1.2
coins|He's going|everything|0|1.2
drums|And she's going|one|-0.4|1
deep|No.||0|1.3""",
3:"""lute|Her name's|boleyn|0|1
pop|He wants||0.2|1
door|And Anne|nothing|0|1.4
quill|So Henry|writing|0|1.5
paper|So Henry|seventeen|0|1.3
whoosh|He says he's been|dart|0|1.3
quill|He draws|heart|0|1.6
boing|He's thirty||0.2|1.1
paper|We've still|side|0|1.2
air|We've still|dont|0|1
whoosh|And you'll||0|1
deep|In the Pope's||0|1
envelope|In the Pope's|library|0|1.3
envelope|And Henry needs|verse|0|1.4
paper|It says|childless|0|1.2
lock|His brother's widow||0.2|1.5
thunder|It's not bad|curse|0|1.3
pop|There are two|two|0|1
thud|One.||0|1.2
thud|Two.||0|1.2
paper|Two.|verse|0|1.2
wave|So in fifteen||0|1
envelope|So in fifteen|asks|0|1.2
sting|And he's picked|worst|0|1.2
explosion|Because that May|smashes|0|1
crowd|Because that May|army|0|1.4
steps|The Pope runs|runs|0|1.5
bolt|And then he's|stuck|0|1.5
drums|So whose||0|1
fanfare|It belongs|emperor|0|.9
sting|Catherine.||0|1.1
pop|So the Pope|yes|0|1
pop|So the Pope|no|0|1
clock|He thinks about|six|0|1.5
murmur|June||0.2|1
steps|And the queen|walks|0|1.4
cloth|and kneels||0|1.3
heart|She swears||0|1
cloth|Then she stands||0|1.3
crowd|They shout|shout|0|1.2
steps|They shout|walking|-0.3|1.4
crack|So what Henry|different|0|1.1
drums|And he knows||0|1
fanfare|It's him.||0|1.1
envelope|Which is|book|0|1.3
chain|He even got|defender|0|1.3
coins|Find a British|coin|0|1.5
ping|It's still||0|1
wind|In the winter||0|1
stamp|His new arch|counted|0|1.3
glasstap|So after|never|0|1
fanfare|In June|crowned|0|1
lead|At Hampton|arms|0|1.5
quill|The letter's||0|1.5
deep|Prince.||0|1
steps|And now|wait|-0.5|1.2
cry|Behind a door|baby|0|1.2
creak|And somebody's|go|0|1.4""",
4:"""cry|She's healthy||0|.7
lute|They call her|elizabeth|0|1
luteoff|The joust's|off|0|1.1
quill|And the letter|s|-0.5|1.6
door|People love|stormed|0|1.5
stamp|People love|evidence|0|1.5
pop|We're young|boys|0|1
sting|We're young|fortytwo|0|1.1
stamp|So he has|law|0|1.4
door|Elizabeth's his|out|0|1.5
murmur|People have||0|1
quill|People have|oath|0|1.2
birds|Henry once||0|1
bell|In July||0|.7
wind|And there's still||0|1
glasstap|Anne's lost||0.2|.8
wind|And then comes||0|1.2
deep|On the seventh|seventh|0|1
bell|On the seventh|dies|0|.6
deep|On the twenty-fourth|twentyfourth|0|1
horse|On the twenty-fourth|horse|0|1.2
thud|On the twenty-fourth|down|0|1.4
clock|One report|two|0|1.5
deep|On the twenty-ninth|twentyninth|0|1
churchbell|On the twenty-ninth|bury|0|.8
wind|And that same||0|1
murmur|And there's already||0|1.3
glasstap|Not with||0|1
lute|And one of Anne|jane|0|1
stamp|On the second|second|0|1.5
drums|On the second|arrest|0|1.2
paper|They say she's|five|0|1.4
paper|They say that|brother|0|1.4
stamp|They say she was|king|0|1.4
tear|Most historians|made|0|1.3
scratch|On about|dozen|0|1.5
oars|They take her||0|1.3
bolt|They take her|tower|0|1.3
heart|And I have||0|1
paper|The law said||0|1.2
quill|Henry signs||0|1.5
deep|Pity.||0|1
wave|So they send||0|1.2
birds|The nineteenth||0|1.2
wind|She walks out||0|1
glasstap|She'd been queen||1.2|.8
bells|The next day||0|1.3
pop|Ten days after|ten|0|1
bells|Ten days after|married|0|1
steps|And in the palaces||0.2|1.2
glasstap|It's in the walls|windows|0|1.1
choir|She's still||0|1.1""",
5:"""lead|Meet Galyon|hone|0|1.5
glass|He's the|windows|0|1.4
boing|You'd think|quiet|0|1
bells|But every time|married|0|.9
glasstap|But every time|glass|0|1.2
pop|Her coat|arms|0|1
pop|Her coat|initial|0|1
pop|Her coat|animal|0|1
lead|Three years|putting|0|1.4
crack|And now they're|out|0|1.2
steps|All that||0|1.1
scratch|rubbing out|rubbing|0|1.5
growl|And then there's|leopards|0|1.1
growl|Anne's animal|leopard|0|1.1
growl|Jane's is|panther|0|1.2
boing|And somebody thinks|work|0|1.3
steps|Stand under||0|1.1
choir|There's still|a|0|1
chirp|And in the roof|falcons|0|1.2
glasstap|So who's||0|1
pop|Jane Seymour's|obey|0|1
murmur|That autumn||0|1.2
crowd|It could be|forty|0|1.4
drums|It could be||0|1
door|Henry's closing|closing|0|1.5
coins|Henry's closing|selling|0|1.5
thud|He tells her|meddled|0|1.2
lock|As far as||0.2|1.2
wind|And he'd already||0|1
bell|Henry Fitzroy||0|.6
trot|They took him||0|.8
glasstap|So count|two|0|1
stamp|So count|illegitimate|0|1.4
wind|He's forty|nobody|0|1
birds|And then, in||0|1.2
lute|Jane's preg||0|1
chirp|And she's crav|quails|0|1.5
wave|So the king|sent|0|1.2
chirp|So the king|fat|0|1.5
clock|She's in labor||0|1.5
clockloud|It's two||0|1.4
heart|It's two|morning|0|1.2
cry|It's a boy.||-0.5|.9
bells|They ring|bell|-0.4|1.5
crowd|It's a boy!||0|1.5
explosion|The Tower|fires|0|1.1
explosion|The Tower|thousand|0|1
fanfare|Twenty-eight years he's||0|1.1
glasstap|Twenty-eight years, three|three|0|1.1
crack|Twenty-eight years, three|church|0|1.1
cry|They call him||0|.6
splash|His rooms|washed|0|1.1
dog|And there are|dogs|0|1.5
choir|At the chris||0|.9
steps|She's four|carry|0|1.1
quill|She's the one|s|0|1.4
clock|He gets to|twelve|0|1.5
wind|Jane isn't||0|1
bell|On the twenty-fourth||0|.7
thud|But it's only|one|0|1
stamp|He was the|spare|0|1.5""",
6:"""crack|So the king|again|0|.9
wave|He asks the||0|1
murmur|He asks the|look|0|1
clang|Was it not|knights|0|1.1
trot|So he sends||0|1
cloth|He comes back|this|-0.2|1.6
lute|Anne of Cleves|cleves|0|1
stamp|Anne of Cleves|sold|0|1.4
churchbell|New Year's||0|1
trot|She's been|road|-0.3|1.1
crowd|She's at the|show|0|.8
door|And a very||-0.2|1.6
steps|And a very|hood|0|1.4
gasp|He grabs|grabs|0|1.4
boing|He grabs|kisses|0|1.2
air|So she does||0|1
pop|She says some|polite|0|1
crowd|She says some|window|0|.7
envelope|He's the knight||0|1.3
boing|Nobody had|told|0|1.1
fanfare|Nobody had|purple|-0.4|1.3
cloth|Nobody had|velvet|0|1.3
sting|And that's|ignoring|0|1.1
paper|I see nothing||0|1.1
bells|He marries|marries|0|.9
thud|I liked her|worse|0|1.3
steps|Six months||0|1.1
paper|One report|one|0|1.2
paper|One report|official|0|1.2
pop|Either way|yes|0|1.1
thud|And she walks|palace|0|1.1
thud|And she walks|castle|0|1.1
coins|And she walks|jewels|0|1.5
fanfare|The King's||0|1
glasstap|She outlives||0.5|1
lead|And yes|windows|0|1.5
paper|The man who||0|1
quill|Thomas Crom||0.5|1.3
bell|On the twenty-eighth||0|.7
bells|And on that|married|0|.8
glasstap|She's called|howard|0|.9
wind|She's a teen||0|1
pop|For a year||0.3|1
wind|And then it's||0|1
churchbell|Henry's at|mass|0|.9
envelope|And the arch|letter|0|1.4
paper|There'd been||0|1
wind|One of them||0|1
rustle|And then a note|note|0|1.3
quill|Yours||0|1.3
door|When the arch||0.2|1.1
quill|He writes||0|1.3
wind|In February||0|1
wind|She wanted||0|.9
bell|The thirteenth||0|.7
glasstap|That's five|five|0|1
wind|He's fifty|alone|-0.3|1
sting|And he's about|somebody|0|1""",
7:"""churchbell|Catherine Parr's|buried|0|.8
coins|And now|money|0|1.5
lute|and for the|choose|0|1
pop|She's picked|seymour|0|1
boing|She's picked|that|0|1
deep|And then the king|king|0|1.3
steps|And then the king|asks|0|1.2
thud|And nobody|no|0|1.3
wave|So Thomas|brussels|-0.3|1.3
bells|And in July|six|0|1
clang|One of his|armor|0|1.4
creak|measures|inches|0|1.4
boing|measures|waist|0|1
creak|His leg|push|0|1.3
wind|And this time||0|1
pop|Mary's a|marys|0|1
pop|Mary's a|elizabeths|0|1
pop|Mary's a|edwards|0|1
quill|He puts||0|1.4
stamp|Edward's first|edwards|0|1.2
stamp|Edward's first|mary|0|1.2
stamp|And then, dead|elizabeth|0|1.4
ping|It's one line|eye|0|1
cloth|There's a paint|painting|0|1.4
pop|There's Henry|wife|0|1
sting|Only that|jane|0|1.3
glasstap|She's been|eight|0|.9
envelope|She's the first|book|0|1.5
thud|And she likes|argue|0|1
door|The story|far|0|1.3
sizzle|And once she's|furious|0|1.4
quill|Her enemies|signs|0|1.6
paper|And then somebody|drops|0|1.6
steps|And then somebody||0|1
rustle|Somebody else|picks|0|1.5
heart|So now||0|1.3
glasstap|And she knows|boleyn|0|1
glasstap|And she knows|howard|0|1
steps|That night||0|1.1
heart|And he brings||0|1.1
heart|And she says|only|0|1
clock|And Henry says||0|1.3
lute|Then perfect|friends|0|.9
birds|The next day||0|1.3
drums|And forty|forty|0|1.5
clang|And forty|guards|0|1.3
thud|Arrant|arrant|0|1.1
thud|Arrant|beast|0|1.2
punch|Arrant|fool|0|1.3
crowd|She'd just|beaten|0|1.1
ping|about whether||0|1
glasstap|She lives||0|1
deep|He doesn't||0|1
bell|On the twenty-eighth|dies|0|.7
bolt|They keep it|secret|0|1.4
steps|And all that||0|1.2
plates|And all that|dinner|0|1.5
shovel|He'd planned|tomb|0|1.2
thud|He'd planned|nelson|0|1.1
wind|And Henry's||0|1
fanfare|There's a boy||0|1
glasstap|Two queens|beheaded|0|1
crack|Two queens|church|0|1.1
whoosh|Two queens|turned|0|1.3
wind|Didn't it||0|1.1""",
8:"""pop|Edward's nine|nine|0|1
envelope|He's bright||0|1.2
cough|And he can't|coughing|0|1.4
bell|He dies||0|.7
wind|He'd been||0|1
scratch|He leaves||0|1.5
pop|He leaves|lady|0|1
clock|He leaves|nine|-0.3|1.4
bells|And then Mary||0|1.1
crowd|And then Mary|rides|0|1.2
fanfare|She's the first|crowned|0|1.1
birds|And now Mary|spring|0|1.1
steps|And now Mary|everythings|0|1.1
creak|There's a cradle|cradle|0|1.2
quill|There's a cradle|letters|0|1.5
paper|They've written||0|1.3
rustle|And look|look|0|1.2
pop|Son, or|son|0|1
pop|Son, or|daughter|0|1
deep|They've left||0|1
ping|Even the|blank|0|1
fanfare|But a few|prince|0|1
churchbell|And on the thirt|thirtieth|0|1.1
bells|And on the thirt|bells|0|1.5
crowd|It's a boy||0|1.5
churchbell|In Antwerp|bell|0|1.5
explosion|In Antwerp|guns|0|1
wind|And there's no||0.1|1.1
wind|There never||0|1
glasstap|May goes|may|0|.8
glasstap|May goes|june|0|.8
glasstap|May goes|july|0|.8
creak|And then they||0|1
paper|And those||0|1.2
wind|with a gap||0|1
bell|Three years||0|.6
scratch|And that leaves|one|0|1.3
drums|And that leaves|last|0|1
crack|When she was|killed|0|.9
tear|They cut her|outgrown|0|1.3
quill|and her gov|write|0|1.5
birds|And at twenty||0|1.1
horse|and somebody's||0|1.2
gasp|and somebody's|queen|0|1.2
quill|The one with|s|0|1.4
fanfare|Elizabeth.||0|1.5
bells|Elizabeth.||0.2|1.3
pop|Edward got|six|0|1
pop|Edward got|five|0|1
riser|Elizabeth gets|elizabeth|0|1.3
crowd|Elizabeth gets|fortyfour|0|1.4
wave|And when Spain||0|1.3
drums|And when Spain|army|-0.6|1.2
crowd|I have the|king|0.3|1.2
domino|One brother|dies|0|1.7
domino|The widow|girl|0|1.7
domino|The Pope won't|yes|0|1.7
domino|The new wife|girl|0|1.7
domino|The third|boy|0|1.7
domino|So it's four|six|0|1.8
whoosh|The Pope won't|fires|0|1.4
glasstap|So it's four|four|0|1
glasstap|So it's four|five|0|1
deep|All of that|six|0|1
quill|They'd squeezed|squeezed|0|1.6
ping|She hardly|ring|0|1.2
click|And if you|opens|-0.15|1.7
glasstap|One of them|elizabeth|0|.9
heart|And the other|anne|-0.5|1
lead|They'd taken|windows|0|1.3
growl|They'd turned|leopards|0|1
wind|They thought||0|1
choir|They missed|one|0|1.6
bells|They missed|one|0.1|1
lead|If you'd like||0|1
pop|If you'd like|subscribe|0|1.2
paper|And if you want|banknote|-0.2|1.3
trot|the King of||0|1.1"""}
for c,t in F.items():
    o=[]
    for l in t.strip().split('\n'):
        n,p,w,dt,g=l.split('|'); o.append([n,p,w or None,float(dt),float(g)])
    json.dump(o,open(f'ch{c}/foley.json','w'),indent=0)
b=open('/tmp/boost.py').read().replace('20270101-mincemeat','20270102-henry-viii').replace('range(1,8)','range(1,9)');open('boost.py','w').write(b)
b=open('/tmp/soundcheck.py').read().replace('20270101-mincemeat','20270102-henry-viii').replace('range(1,8)','range(1,9)').replace('len(allx)==7','len(allx)==8');open('soundcheck.py','w').write(b)
b=open('/tmp/mixch.sh').read().replace('20270101-mincemeat','20270102-henry-viii');open('mixch.sh','w').write(b)
