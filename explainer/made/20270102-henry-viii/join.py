import json,subprocess,os,re
W='/home/claude/xwork/20270102-henry-viii';os.chdir(W)
dur=lambda f:float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout.strip())
T=["Chapter 1: The Extra S","Chapter 2: Fifty-Two Days","Chapter 3: No","Chapter 4: One Month in Winter","Chapter 5: The Man Who Did the Windows","Chapter 6: Four and Five","Chapter 7: The One Who Talked Back","Chapter 8: The Last Name on the List"]
off=0;ch=[[0,"The letter with one extra S"]];ph=[]
for i in range(1,9):
    p=json.load(open(f'ch{i}/phrases_shift.json'))
    ch.append([round(next(q['s'] for q in p if q['text'].startswith("So how does one"))-0.12,2) if i==1 else round(off,2),T[i-1]])
    for q in p: ph.append({'s':round(q['s']+off,2),'e':round(q['e']+off,2),'text':q['text'],'words':[[w,round(t+off,2)] for w,t in q['words']]})
    off+=dur(f'ch{i}/final.mp4')
json.dump(ph,open('phrases_all.json','w'))
f=lambda t:f"{int(t//3600):02d}:{int(t//60%60):02d}:{int(t%60):02d},{int(t*1000%1000):03d}"
open('captions.srt','w').write(''.join(f"{n}\n{f(q['s'])} --> {f(q['e'])}\n{q['text']}\n\n" for n,q in enumerate(ph,1)))
ts=lambda t:f"{int(t//60)}:{int(t%60):02d}"
desc="""Why did Henry VIII have 6 wives? This animated Henry VIII documentary follows one letter: the 1533 birth announcement where somebody had to squeeze in an extra "s", because the prince was a girl. From Catherine of Aragon to Anne Boleyn, Jane Seymour, Anne of Cleves, Catherine Howard and Catherine Parr, it is the story of a king who broke a country to get a son, and the daughter who was there the whole time: Elizabeth I.

"""+'\n'.join(f"{ts(a)} {b}" for a,b in ch)+"""

Sources:
https://www.hrp.org.uk/hampton-court-palace/history-and-stories/henry-viii-s-wives-six-queens-six-women/
https://www.hrp.org.uk/tower-of-london/history-and-stories/anne-boleyn/
https://www.stgeorges-windsor.org/
https://www.british-history.ac.uk/letters-papers-hen8/vol13/no2/i-l
https://www.worldhistory.org/Henry_VIII_of_England/
https://en.wikipedia.org/wiki/Chequers_Ring

Notes: historians disagree on some details (the pregnancies of Catherine of Aragon, the 1536 fall, Catherine Howard's age, whose face is in the ring), and the film says so. The dropped-warrant story was written down later by John Foxe. Quoted lines are short, lightly modernized and re-voiced. Letters, signs and windows on screen are illustrations, some of them jokes, and every character is an original drawing. Watch "How 1 Banknote Caught the King of France" on the channel next.

Music (edited to fit) by Kevin MacLeod (incompetech.com), licensed under Creative Commons: By Attribution 4.0 (creativecommons.org/licenses/by/4.0): MUSICLIST.
Sound: CC0 recordings (Kenney, rubberduck, OwlishMedia, StarNinjas and others) or made in code. Animated in a hand-coded stained glass window style.

#henryviii #history #documentary"""
from sound import PLAN,M as MM
used=sorted({MM[m].replace('-',' ').title() for p in PLAN.values() for _,m,_ in p['sec']}); desc=desc.replace('MUSICLIST',', '.join(used))
script='\n'.join(re.sub(r'^@\w\s+','',re.sub(r'^(\[\w+\]\s*)+','',l)) for i in range(1,9) for l in open(f'ch{i}/script.txt').read().splitlines() if l.strip())
m=dict(kind='long',format='story',title="Why Henry VIII Really Had 6 Wives",description=desc,hashtags=['#henryviii','#history','#documentary'],
tags=['henry viii','six wives of henry viii','henry viii documentary','anne boleyn','catherine of aragon','jane seymour','anne of cleves','catherine howard','catherine parr','elizabeth i','tudors','tudor history','history documentary','animated history','english reformation'],
pinned_comment="Which of the six do you think played Henry best: Anne of Cleves, who walked off with a palace, or Catherine Parr, who talked her way out of an arrest?",thumbnail_text="IT'S A GIRL",style='Stained Glass Window (our own code: jewel glass panes, black lead lines, diamond quarry glazing, sun-ray skies)',
topic="Henry VIII and his six wives (1501-1603), framed by the 1533 birth letter where 'prince' got an extra 's', the king's glazier Galyon Hone who swapped the queens' badges, Mary I's 1555 birth letters with the sex left blank, and the Chequers ring; spine = a chain of causes each started by a missing boy, ending with Elizabeth",
series='Zorbly Explains',script=script,words=len(script.split()),voice='Kokoro af_heart (speed 0.95); quoted lines bm_lewis (men) and bf_emma (women)',voice_speed=0.95,
key_facts=["Letter of 7 September 1533 announcing the birth: 'Prince' altered to 'Princes' in two places (Harley MS 283 f.75)","Catherine and Henry's first son lived 52 days, 1 January to 22 February 1511","Blackfriars, 21 June 1529: 'I was a true maid, without touch of man'","17 love letters from Henry to Anne survive in the Vatican Library","Anne Boleyn executed 19 May 1536; Henry betrothed to Jane 20 May, married 30 May","43 of Anne's falcons survive in the Great Hall at Hampton Court (The Art Newspaper)","Edward born 12 October 1537 at 2 am; Jane died 24 October","Birth letters prepared for Mary I in 1555 left the sex and date blank (Calendar of State Papers)","Elizabeth I reigned 44 years, 1558-1603"],
category='27',chapters=ch,proven_by="OverSimplified: Henry VIII - OverSimplified (51,571,892 views, vidIQ Jan 2 2027) https://www.youtube.com/watch?v=ewLpXw6uN28",
recipe="Proven-story documentary with our own frame: one absurd object at 0:00 (a letter with one squeezed-in S), dramatic irony (the answer is already in the cradle), a repeat of the object with a darker twist at 75% (blank letters), and a domino replay before a quiet last reveal; title shape 'Why X Really Y' with the searched name in the first 3 words (title.py 100 with thumb IT'S A GIRL)",storyboard='none (unattended run)')
json.dump(m,open('meta.json','w'),indent=1,ensure_ascii=False)
open('list.txt','w').write(''.join(f"file 'ch{i}/final.mp4'\n" for i in range(1,9)))
print(round(off,1),ch,len(desc),m['words'])
