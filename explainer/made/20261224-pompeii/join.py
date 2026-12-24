import json,subprocess,os,re
W='/home/claude/xwork/20261224-pompeii';os.chdir(W)
dur=lambda f:float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout.strip())
T=["Chapter 1: The Town That Didn't Know","Chapter 2: The Warnings","Chapter 3: The Pine Tree","Chapter 4: Stone Rain","Chapter 5: The Surge","Chapter 6: The Dark","Chapter 7: Found Again"]
off=0;ch=[[0,"The boy who took notes while a volcano erupted"]];ph=[]
for i in range(1,8):
    p=json.load(open(f'ch{i}/phrases_shift.json'))
    ch.append([round(next(q['s'] for q in p if q['text'].startswith("But to feel what was lost"))-0.2,2) if i==1 else round(off,2),T[i-1]])
    for q in p: ph.append({'s':round(q['s']+off,2),'e':round(q['e']+off,2),'text':q['text'],'words':[[w,round(t+off,2)] for w,t in q['words']]})
    off+=dur(f'ch{i}/final.mp4')
json.dump(ph,open('phrases_all.json','w'))
f=lambda t:f"{int(t//3600):02d}:{int(t//60%60):02d}:{int(t%60):02d},{int(t*1000%1000):03d}"
open('captions.srt','w').write(''.join(f"{n}\n{f(q['s'])} --> {f(q['e'])}\n{q['text']}\n\n" for n,q in enumerate(ph,1)))
ts=lambda t:f"{int(t//60)}:{int(t%60):02d}"
desc="""How did Pompeii really die? This animated Pompeii documentary follows the eruption of Mount Vesuvius in AD 79 hour by hour: why most people escaped, why about 2,000 stayed, why it was not lava that killed them, and how a 17-year-old's letters became the only eyewitness account.

"""+'\n'.join(f"{ts(a)} {b}" for a,b in ch)+"""

Sources:
https://www.yorku.ca/pswarney/2100/pliny-6-16-20.htm
https://pompeiisites.org/en/?p=3614
https://www.scientificamerican.com/blog/rosetta-stones/how-pompeii-perished/
https://www.smithsonianmag.com/history/resurrecting-pompeii-109163501/
https://www.nationalgeographic.com/history/article/mount-vesuvius-victims-herculaneum-archival
https://www.npr.org/2024/11/08/g-s1-33553/pompeii-dna-evidence-vesuvius-victims

The date is traditionally 24 August 79, but a charcoal inscription found in 2018 and a 2022 study point to late October; the film gives both. Death tolls, the column height, the surge temperatures, the amphitheatre's size and the year of the earthquake (62 or 63) are estimates or disputed, and the narration says so. Quotes from Pliny the Younger follow the York University and University of Arkansas translations of letters 6.16 and 6.20, lightly shortened. No victims, bodies or casts are shown; every character, map and scene is an original illustration. Next on the channel: "Why the Roman Empire Fell in 476".
Sound: effects are CC0 recordings (Kenney, rubberduck, antum, ylmir, isaiah658, kresiek, StarNinjas via OpenGameArt); music made in code. Narration voice: Kokoro (af_bella). Animated in a Rubber Hose style (1930s cartoon, warm sepia), our own code.

#pompeii #history #documentary"""
script='\n'.join(re.sub(r'^(\[\w+\]\s*)+','',l) for i in range(1,8) for l in open(f'ch{i}/script.txt').read().splitlines() if l.strip())
m=dict(kind='long',format='story',title='How Pompeii Really Died in 19 Hours',description=desc,hashtags=['#pompeii','#history','#documentary'],
tags=['pompeii','pompeii documentary','mount vesuvius','vesuvius eruption 79 ad','how did pompeii die','pliny the younger','pliny the elder','herculaneum','pyroclastic surge','plinian eruption','ancient rome','roman history','pompeii animation','zorbly explains'],
pinned_comment="Would you have run, or stayed under your roof? And did you know it wasn't lava?",thumbnail_text='NOT LAVA',style='Rubber Hose (1930s cartoon, warm sepia film: thick boiling ink line, pie eyes, white gloves; our own code)',
topic="The eruption of Vesuvius and the end of Pompeii and Herculaneum (AD 79), framed by Pliny the Younger (17) reading Livy while his uncle Pliny the Elder sailed to the rescue and died at Stabiae; domino chain: a mountain nobody recognised -> warnings that felt normal (62/63 quake, 600 sheep, tremors) -> a wind that chose Pompeii -> a column that fell (surges, Herculaneum boat sheds, Pompeii ~7:30) -> a town buried -> forgotten (La Civita) -> found (Fontana canal, 1748, 1763, Fiorelli 1863 casts, 2024 DNA, 1944 eruption, scrolls 'purple') -> 670,000 in the red zone; the letters that named the Plinian eruption",
series='Zorbly Explains',part=1,script=script,words=len(script.split()),voice='Kokoro af_bella (speed 1.0); coin flip = female; last doc was bm_fable',voice_speed=1.0,
key_facts=["Pliny the Younger was 17 and stayed at Misenum reading Livy (letter 6.20)","Column 'like a pine tree', ~30 km high (estimates 32-33 km)","Pumice fell on Pompeii ~15 cm an hour; 394 bodies in the pumice layer, mostly from roof collapses (Scientific American)","Most residents probably escaped; 200+ survivors traced to 12 cities (Steven Tuck)","Herculaneum boat sheds dug from 1982: about 300 people (NPR: more than 300; Smithsonian: nearly 300)","Surge at Pompeii ~7:30 next morning (Archaeological Park); ~650 in the final layer; ~1,150 bodies found; ~2,000 died (estimates)","Date: traditionally 24 August 79; 2018 charcoal inscription 17 October; 2022 study 24 October","2024 DNA from 14 of 86 casts: the 'mother and child' was a man and an unrelated child","670,000 people in the official red zone, 25 municipalities, 72-hour evacuation plan (Italian Civil Protection)","Plinian eruptions are named for Pliny the Younger (USGS)"],
category='27',chapters=ch,proven_by="ZERO ONE: A Day in Pompeii - Full-length animation (33,458,115 views, vidIQ Dec 24 2026) https://www.youtube.com/watch?v=dY_3ggKg0Bc ; also Astraway: The Destruction of Pompeii (Documentary) (11,352,224 views) https://www.youtube.com/watch?v=f2n9Nbt_jMk",
recipe="Proven-story documentary with our own frame: the strangest true detail at t=0 (a teenager taking notes while a volcano buries two cities), four promises in the first minute each answered by name later, a 6-domino causal chain plus a 7th that never fell (the letters), finale replay, payoff = 'Plinian eruption' named after the boy; title shape 'How X Really Died in <number> Hours' (title.py 100)",storyboard='none (unattended run)',engine='canvas harness (kit_p.js rubber hose)')
json.dump(m,open('meta.json','w'),indent=1,ensure_ascii=False)
open('list.txt','w').write(''.join(f"file 'ch{i}/final.mp4'\n" for i in range(1,8)))
print(round(off,1),ch,len(desc),m['words'])
