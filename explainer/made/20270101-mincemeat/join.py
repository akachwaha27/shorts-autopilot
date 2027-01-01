import json,subprocess,os,re
W='/home/claude/xwork/20270101-mincemeat';os.chdir(W)
dur=lambda f:float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout.strip())
T=["Chapter 1: Idea Number 28","Chapter 2: Anyone But a Fool","Chapter 3: The Man With Everything","Chapter 4: One Eyelash","Chapter 5: Please Don't Give It Back","Chapter 6: The Last Three","Chapter 7: His Name"]
off=0;ch=[[0,"The man who never existed"]];ph=[]
for i in range(1,8):
    p=json.load(open(f'ch{i}/phrases_shift.json'))
    ch.append([round(next(q['s'] for q in p if q['text'].startswith("Because this whole"))-0.12,2) if i==1 else round(off,2),T[i-1]])
    for q in p: ph.append({'s':round(q['s']+off,2),'e':round(q['e']+off,2),'text':q['text'],'words':[[w,round(t+off,2)] for w,t in q['words']]})
    off+=dur(f'ch{i}/final.mp4')
json.dump(ph,open('phrases_all.json','w'))
f=lambda t:f"{int(t//3600):02d}:{int(t//60%60):02d}:{int(t%60):02d},{int(t*1000%1000):03d}"
open('captions.srt','w').write(''.join(f"{n}\n{f(q['s'])} --> {f(q['e'])}\n{q['text']}\n\n" for n,q in enumerate(ph,1)))
ts=lambda t:f"{int(t//60)}:{int(t%60):02d}"
desc="""How did a dead man fool Hitler in 1943? This animated Operation Mincemeat documentary follows one of the strangest spy stories of World War 2: a list with a future James Bond author's fingerprints on it, a briefcase full of lies, a love letter from a woman who did not exist, one eyelash, and six people who all had to believe it. It also tells you who the man really was: Glyndwr Michael.

"""+'\n'.join(f"{ts(a)} {b}" for a,b in ch)+"""

Sources:
https://www.iwm.org.uk/history/the-war-on-paper-operation-mincemeat
https://www.nationalww2museum.org/war/articles/secret-agents-secret-armies-operation-mincemeat
https://www.cwgc.org/find-war-dead/casualty/4041661
https://www.lrb.co.uk/v32/n14/charles-glass/whose-body
https://en.wikipedia.org/wiki/Operation_Mincemeat
https://www.wycombeabbey.com/from-the-archives-hester-leggatt-c37-barry-1924/

Notes: sources disagree on some details (the size of the 1939 list, who wrote the love letters, how much the letters changed the invasion), and the film says so. A few writers still argue the body was another man's; the Commonwealth War Graves record names Glyndwr Michael. Quoted lines are short and re-voiced. Letters, cards and signs on screen are illustrations, some of them jokes, and every character is an original drawing. Watch "How France Fell in Just 6 Weeks" on the channel next.

Music (edited to fit) by Kevin MacLeod (incompetech.com), licensed under Creative Commons: By Attribution 4.0 (creativecommons.org/licenses/by/4.0): MUSICLIST.
Sound: CC0 recordings (Kenney, rubberduck, OwlishMedia, StarNinjas and others) or made in code. Animated in a hand-coded stickman explainer style.

#ww2 #history #documentary"""
from sound import PLAN,M as MM
used=sorted({MM[m].replace('-',' ').title() for p in PLAN.values() for _,m,_ in p['sec']}); desc=desc.replace('MUSICLIST',', '.join(used))
script='\n'.join(re.sub(r'^@\w\s+','',re.sub(r'^(\[\w+\]\s*)+','',l)) for i in range(1,8) for l in open(f'ch{i}/script.txt').read().splitlines() if l.strip())
m=dict(kind='long',format='story',title="How a Dead Man Fooled Hitler in 1943",description=desc,hashtags=['#ww2','#history','#documentary'],
tags=['operation mincemeat','the man who never was','glyndwr michael','major william martin','ww2 documentary','world war 2','ian fleming','hitler','sicily 1943','spy story','animated history','history documentary','stickman history','deception','true story'],
pinned_comment="Six people had to believe him. Do you think number five, von Roenne, was really fooled, or did he see through it and pass it on anyway?",thumbnail_text="HE NEVER EXISTED",style='Stickman B5 Character Explainer (MOST SECRET file version: buff paper, navy ink, signal red, slab type)',engine='stickman-video-director',credits_used=0,
topic="Operation Mincemeat (1939-1943 and 1996), framed by two men in one body: Major Martin, who was given everything and never existed, and Glyndwr Michael, who had almost nothing and was hidden for 53 years; six people in a row who had to be fooled (fisherman, officer, doctor, spy, analyst, Hitler); one eyelash as the alarm",
series='Zorbly Explains',script=script,words=len(script.split()),voice='Kokoro bf_emma (speed 0.92); quoted lines bm_lewis, bf_isabella (Pam), bm_daniel (German order)',voice_speed=0.92,
key_facts=["Trout memo, 29 September 1939; idea 28 headed 'A suggestion (not a very nice one)' (National WWII Museum)","The plan was approved by the Prime Minister, letter of 16 April 1943 (Imperial War Museums)","HMS Seraph surfaced at 4:15 am on 30 April 1943 about a mile off Huelva","The letters offered Sicily as the 'cover target'; Greece and Sardinia as the real ones","Hitler's order of 12 May 1943 put Sardinia and the Peloponnese first","'Mincemeat swallowed rod, line and sinker by the right people'","About 160,000 troops and over 3,000 ships landed on the night of 9-10 July 1943; Sicily took 38 days","Glyndwr Michael, 34, identified in 1996 by Roger Morgan; the grave was updated in the late 1990s (CWGC)"],
category='27',chapters=ch,proven_by="Zack D. Films: A Dead Body That Fooled Hitler (15,007,653 views, vidIQ Jan 1 2027) https://www.youtube.com/watch?v=qx0Mbw-2nQY",
recipe="Proven-story documentary with our own frame: 'he never existed' at 0:00, a countable suspense engine (six people in a row must be fooled, ticked off on screen), a planted eyelash paid off 90% in, and the real man's name kept as the emotional spine; title shape 'How X Fooled Y in <year>' (title.py 100 with thumb HE NEVER EXISTED)",storyboard='none (unattended run)')
json.dump(m,open('meta.json','w'),indent=1,ensure_ascii=False)
open('list.txt','w').write(''.join(f"file 'ch{i}/final.mp4'\n" for i in range(1,8)))
print(round(off,1),ch,len(desc),m['words'])
