import json,subprocess,os,re
W='/home/claude/xwork/20261229-alcatraz';os.chdir(W)
dur=lambda f:float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout.strip())
T=["Chapter 1: The Rock","Chapter 2: Four Neighbors","Chapter 3: Music Hour","Chapter 4: The Workshop","Chapter 5: 9:37","Chapter 6: The Search","Chapter 7: What Time Was It?"]
off=0;ch=[[0,"The head on the floor"]];ph=[]
for i in range(1,8):
    p=json.load(open(f'ch{i}/phrases_shift.json'))
    ch.append([round(next(q['s'] for q in p if q['text'].startswith("First, though"))-0.12,2) if i==1 else round(off,2),T[i-1]])
    for q in p: ph.append({'s':round(q['s']+off,2),'e':round(q['e']+off,2),'text':q['text'],'words':[[w,round(t+off,2)] for w,t in q['words']]})
    off+=dur(f'ch{i}/final.mp4')
json.dump(ph,open('phrases_all.json','w'))
f=lambda t:f"{int(t//3600):02d}:{int(t//60%60):02d}:{int(t%60):02d},{int(t*1000%1000):03d}"
open('captions.srt','w').write(''.join(f"{n}\n{f(q['s'])} --> {f(q['e'])}\n{q['text']}\n\n" for n,q in enumerate(ph,1)))
ts=lambda t:f"{int(t//60)}:{int(t%60):02d}"
desc="""How did three men escape from Alcatraz in 1962, and did they survive? This animated Alcatraz escape documentary tells it through the fourth man, Allen West, who helped plan the breakout and got stuck in his own cell: the spoons, the vacuum-cleaner drill, the raincoat raft, the dummy heads, 9:37 PM, and the tide that may hold the answer.

"""+'\n'.join(f"{ts(a)} {b}" for a,b in ch)+"""

Sources:
https://www.fbi.gov/history/famous-cases/alcatraz-escape
https://www.alcatrazhistory.com/alcesc4.htm
https://www.bop.gov/about/history/alcatraz.jsp
https://www.sciencenews.org/article/alcatraz-escapees-could-have-made-it-safely-shore
https://www.cbsnews.com/news/alcatraz-inmate-escape-letter-nephew-speaks-out-new-details
https://en.wikipedia.org/wiki/June_1962_Alcatraz_escape

Nobody knows for certain what time the raft was launched, or whether Frank Morris and the Anglin brothers survived; officially they are missing, presumed drowned. Some workshop details (such as the blankets) are told by tours and former staff. Quoted lines are short and re-voiced. Documents and scenes on screen are illustrations, and every character is an original drawing. Watch "How 2 Words Helped Sink the Titanic" on the channel next.

Music (edited to fit) by Kevin MacLeod (incompetech.com), licensed under Creative Commons: By Attribution 4.0 (creativecommons.org/licenses/by/4.0): MUSICLIST.
Sound: CC0 recordings (Kenney, rubberduck, OwlishMedia, StarNinjas and others) or made in code. Animated in a 1962 cut-paper title-sequence style.

#alcatraz #truestory #documentary"""
from sound import PLAN,M as MM
used=sorted({MM[m].replace('-',' ').title() for p in PLAN.values() for _,m,_ in p['sec']}); desc=desc.replace('MUSICLIST',', '.join(used))
script='\n'.join(re.sub(r'^@m\s+','',re.sub(r'^(\[\w+\]\s*)+','',l)) for i in range(1,8) for l in open(f'ch{i}/script.txt').read().splitlines() if l.strip())
m=dict(kind='long',format='story',title="Why the 4th Man Never Left Alcatraz",description=desc,hashtags=['#alcatraz','#truestory','#documentary'],
tags=['alcatraz','alcatraz escape','escape from alcatraz','alcatraz documentary','frank morris','anglin brothers','allen west','alcatraz 1962','did they survive alcatraz','prison escape','alcatraz mystery','raincoat raft','animated history','history documentary','true story'],
pinned_comment="What time do you think they hit the water: 10:00, 11:30, or later? And did they make it?",thumbnail_text="3 GOT OUT",style='1962 Cut-Paper Title Sequence (our own code: scissor-cut paper shapes, hard flat shadows, jumping cut-out letters; bay teal, prison green, alarm orange, mustard)',credits_used=0,
topic="The June 1962 Alcatraz escape told through Allen West, the fourth man, trapped by the cement he used to patch his own vent; one unknown number (what time the raft was launched) decides whether they lived, joined to the 2014 Delft/Deltares tide model; soap-domino chain salt, spoon, vacuum, curtain, raincoats, cement, time",
series='Zorbly Explains',script=script,words=len(script.split()),voice='Kokoro am_michael (speed 0.96); quoted lines bm_lewis',voice_speed=0.96,
key_facts=["FBI report: they left at about 9:37 PM on June 11, 1962, 'supposedly to return and help finish West's hole' (alcatrazhistory.com)","Raft 6 x 14 ft from more than 50 raincoats, seams sealed on hot pipes (FBI)","West's cement hardened, narrowed his vent and fixed the grille (Wikipedia, Sky History)","14 escape attempts by 36 men in 29 years (Bureau of Prisons)","A life vest was found with heavy teeth marks on its valve (alcatrazhistory.com)","2014 tide model: around 11:30 PM to midnight was the best window; earlier meant the Pacific (Science News, AIP)","John Paul Scott swam to Fort Point on December 16, 1962","FBI closed the case on December 31, 1979"],
category='27',chapters=ch,proven_by="Mark Rober: How to Escape Alcatraz With Basic Engineering (43,796,360 views, vidIQ Dec 29 2026) https://www.youtube.com/watch?v=pLtHyLlLt4Y ; BuzzFeed Unsolved: The Incredible Alcatraz Prison Break (17,281,299 views) https://www.youtube.com/watch?v=qr4MSVxfYBE",
recipe="Proven-story documentary with our own frame: the man who did NOT get out; a soap head falls off a bed at 0:00; two planted objects (cement, a clock with no hands) that only meet in the last 20%; the known answer (10 PM = drowned) flipped by the tide; title shape 'Why the Nth X Never Y' (title.py 100 with thumb 3 GOT OUT)",storyboard='none (unattended run)')
json.dump(m,open('meta.json','w'),indent=1,ensure_ascii=False)
open('list.txt','w').write(''.join(f"file 'ch{i}/final.mp4'\n" for i in range(1,8)))
print(round(off,1),ch,len(desc),m['words'])
