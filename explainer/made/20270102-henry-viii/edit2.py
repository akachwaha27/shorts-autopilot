import re
D={1:["[quick] The last king went","[beat] And he's only getting","So Dad's","And the new one's","[quick] while two"],
2:["[funny] You couldn't","One poor knight","[funny] They get all","[quick] And a sailor","[quick] So as far","The ambassador from","But England's tried","Her name was Mat","What they got"],
3:["We've still got","And Henry, who can't","[funny] Henry decides","[quick] They haven't","And who's the Emperor's","They shout for","[soft] She never stops","[beat] He's turned"],
4:["And people have to","[beat] And there's still","And some historians","[beat] And one of Anne's","[beat] Except now"],
5:["In the chapel","They paint it","And somebody looks","And Henry knows","[funny] Fat ones"],
6:["[quick] So out he","[soft] We don't know","[beat] He marries her anyway","[beat] And then they find","@f Yours","[funny] And the reviews"],
7:["[beat] But Catherine Parr's got","There was a time","[slow] Nobody's saying","There's Henry, there's","[funny] He's shouting"],
8:["[beat] And at the very","He hands the crown","[quick] She's queen for","At twenty, her own","She hardly","[beat] She hardly","The news goes"]}
R={1:{"[up] ":None},2:{"And Henry tells":"And Henry tells an ambassador,","No law says":"No law says she can't. But England tried it once, and got nearly twenty years of civil war."},
3:{"Seventeen of them":"So Henry starts writing love letters. Seventeen of them survive.","And you'll never":"And you'll never guess where they ended up.","So whose army":"So whose army is it?","[beat] Catherine.":"The Emperor's. And his aunt's called Catherine.","It belongs to":None,"Then she stands":"","[beat] Then she stands":"[beat] Then she stands up, and she walks out.","She says it's not":"They shout for her to come back. She keeps on walking."},
4:{"[beat] One of the people who":"[beat] People have to swear an oath to it. One who won't is an old friend, Sir Thomas More.","Her name's Jane":"[beat] And one of Anne's own ladies has caught his eye. Her name's Jane.","We're young. There's":"We're young. There's time. The boys will follow. Except now, he's forty-two."},
5:{"[funny] you know what":"[funny] And somebody thinks, you know what, we can work with this.","And she's craving":"And the king of England writes off to Calais, for quails, because she's craving them.","So the king of England":None,"[slow] But it's only":"[slow] But it's only one boy. And Henry knows exactly what that's worth."},
6:{"She's a teenager":None,"[slow] She's a teen":"[slow] She's a teenager. Nobody even wrote down how old she was.","And the next morning":"He marries her anyway. And the next morning, he says,","[beat] If this":None,"It's a game, you":None,"[funny] Nobody had told":"[funny] Nobody had told her. So back he comes, in purple velvet."},
7:{"And then the king asks":None},
8:{"[beat] And then Mary":"[beat] His cousin, Lady Jane Grey, gets nine days. And then Mary rides into London.","They cut her off":"They cut her off so fast that she'd outgrown her clothes,","But there's a ring":"[beat] She hardly ever talked about her mother. But there's a ring."}}
tot=0
for c in range(1,9):
    L=open(f'ch{c}/script.txt').read().strip().split('\n'); used=set(); out=[]
    for l in L:
        d=next((p for p in D[c] if l.startswith(p)),None)
        if d: used.add(d); continue
        r=next((p for p in R[c] if l.startswith(p) and R[c][p] is not None),None)
        if r is not None: used.add(r); out+= [R[c][r]] if R[c][r] else []; continue
        out.append(l)
    print(c,'unused',[x for x in D[c]+list(R[c]) if x not in used])
    open(f'ch{c}/script.txt','w').write('\n'.join(out)+'\n'); n=len(re.sub(r'\[\w+\]|@\w','',' '.join(out)).split()); tot+=n; print(c,n)
print(tot)
