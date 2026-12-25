import json,subprocess,os,re
W='/home/claude/xwork/20261225-titanic';os.chdir(W)
dur=lambda f:float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout.strip())
T=["Chapter 1: The Boys With the Headphones","Chapter 2: The Night the Radio Died","Chapter 3: Keep Out","Chapter 4: Twelve Square Feet","Chapter 5: The Coat","Chapter 6: Eight White Rockets","Chapter 7: Never Stop Listening"]
off=0;ch=[[0,"The last warning: Shut up"]];ph=[]
for i in range(1,8):
    p=json.load(open(f'ch{i}/phrases_shift.json'))
    ch.append([round(next(q['s'] for q in p if q['text'].startswith("It starts with"))-0.7,2) if i==1 else round(off,2),T[i-1]])
    for q in p: ph.append({'s':round(q['s']+off,2),'e':round(q['e']+off,2),'text':q['text'],'words':[[w,round(t+off,2)] for w,t in q['words']]})
    off+=dur(f'ch{i}/final.mp4')
json.dump(ph,open('phrases_all.json','w'))
f=lambda t:f"{int(t//3600):02d}:{int(t//60%60):02d}:{int(t%60):02d},{int(t*1000%1000):03d}"
open('captions.srt','w').write(''.join(f"{n}\n{f(q['s'])} --> {f(q['e'])}\n{q['text']}\n\n" for n,q in enumerate(ph,1)))
ts=lambda t:f"{int(t//60)}:{int(t%60):02d}"
desc="""How did the Titanic really sink? This animated Titanic documentary follows the last ice warning, which was told to "shut up", and the four young radio operators at the centre of the night of April 14, 1912: Jack Phillips, Harold Bride, Cyril Evans of the Californian and Harold Cottam of the Carpathia.

"""+'\n'.join(f"{ts(a)} {b}" for a,b in ch)+"""

Sources:
https://www.titanicinquiry.org/USInq2/AmInq08EvansCF01.php
https://titanicinquiry.org/BOTInq/BOTInq08Groves02.php
https://www.titanicinquiry.org/USInq2/AmInq14Bride01.php
https://www.titanicinquiry.org/BOTInq/BOTReport/botRepMessages.php
https://www.titanicinquiry.org/USInq2/AmInq01Rostron01.php
https://assets.publishing.service.gov.uk/media/54c15bf240f0b6158d000027/MAIBReport_ReappraisalOfEvidence-SSCalifornian-Titanic-1992.pdf

About 1,500 people died and a little over 700 were saved; sources differ by a few. How far away the Californian was, and whether she could have helped, is still disputed. Evans gave the "shut up" reply to the US inquiry and "keep out" to the British one. Clock times are ship's times and differ between ships. Documents and scenes on screen are illustrations, and every character is an original drawing. Watch "How Pompeii Really Died in 19 Hours" on the channel next.

Music (edited to fit) by Kevin MacLeod (incompetech.com), licensed under Creative Commons: By Attribution 4.0 (creativecommons.org/licenses/by/4.0): Darkest Child, Heartbreaking, Morning, Investigations, Impact Moderato, Easy Lemon, Decisions, Jaunty Gumption, Volatile Reaction, Carefree, Marty Gots a Plan, Sneaky Snitch, Hitman, Quirky Dog, Five Armies, Ambler, Teller of the Tales, Temple of the Manes.
Sound: CC0 recordings (Kenney, rubberduck, OwlishMedia, StarNinjas and others) or made in code. Animated in a stickman slice-of-life style.

#titanic #history #documentary"""
script='\n'.join(re.sub(r'^@m\s+','',re.sub(r'^(\[\w+\]\s*)+','',l)) for i in range(1,8) for l in open(f'ch{i}/script.txt').read().splitlines() if l.strip())
m=dict(kind='long',format='story',title='How 2 Words Helped Sink the Titanic',description=desc,hashtags=['#titanic','#history','#documentary'],
tags=['titanic','titanic documentary','how the titanic sank','titanic sinking','titanic explained','jack phillips','harold bride','ss californian','carpathia','titanic radio','titanic sos','titanic iceberg','animated history','history documentary','zorbly explains'],
pinned_comment="If just ONE of the seven dominoes had stayed standing, which one would have changed the most?",thumbnail_text='SHUT UP!',style='Stickman B10 Slice of Life',engine='stickman-video-director',credits_used=0,
topic="The Titanic, 10-15 April 1912, framed by the last ice warning being told to 'shut up' and four radio operators aged 20-25 (Phillips, Bride, Evans, Cottam); 7 dominoes: the Olympic/Hawke dent and three-week delay, the burnt-out radio wire and telegram backlog, full speed, 'shut up', the Californian's operator going to bed, the 1894 lifeboat rules, eight rockets and nobody waking the radio man; Groves and the dead headphones; Cottam's coat; Rostron's dash; Phillips staying at the key; round-the-clock radio watch",
series='Zorbly Explains',script=script,words=len(script.split()),voice='Kokoro bf_isabella (speed 0.97); quoted lines bm_lewis',voice_speed=0.97,
key_facts=["Evans (Californian), about 11 pm: 'Say, old man, we are stopped and surrounded by ice.' Reply: 'Shut up, shut up, I am busy; I am working Cape Race.' (US Senate inquiry; 'Keep out' in the British inquiry)","Evans turned in about 11:30-11:35 pm; Titanic struck at 11:40 pm","Third Officer Groves put on Evans's headphones at 12:15-12:20 am for 15-30 seconds and heard nothing (British inquiry); in 1957 he wrote that the clockwork detector had run down","The set failed the night before and took nearly six hours to repair with rubber tape (Bride's report)","About 12 square feet of openings along 300 feet (Wilding, British inquiry)","20 boats, 1,178 places, about 2,200 aboard; first boat left with 27-28 people of 65","Cottam: 'I would have waited a couple of minutes.' (US Senate inquiry)","About eight rockets fired, eight seen from the Californian; distance disputed (1912 inquiry; MAIB 1992)","712 (or 705) saved, about 1,500 died","Radio Act of 1912 and SOLAS 1914: round-the-clock radio watch, boats for all, ice patrol"],
category='27',chapters=ch,proven_by="Titanic: Honor & Glory: Titanic Sinks REAL TIME (97,631,741 views, vidIQ Dec 25 2026) https://www.youtube.com/watch?v=rs9w5bgtJC8 ; also Dhruv Rathee: Mystery of Titanic (36,904,945 views) https://www.youtube.com/watch?v=id00R-3OmJ0",
recipe="Proven-story documentary with our own frame: the strangest true line at t=0 ('Shut up'), one human spine (four radio operators) instead of a ship tour, a repair that both hurt and saved, mirrored bedtimes (headphones off / coat off), a 7-domino causal chain with a fast replay, a midpoint of near-silence (dead headphones), last line answers the first ('now, somebody always is'); title shape 'How <number> X Helped Y' (title.py 100 with thumb SHUT UP!)",storyboard='none (unattended run)')
json.dump(m,open('meta.json','w'),indent=1,ensure_ascii=False)
open('list.txt','w').write(''.join(f"file 'ch{i}/final.mp4'\n" for i in range(1,8)))
print(round(off,1),ch,len(desc),m['words'])
