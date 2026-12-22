import json,subprocess,os,re
W='/home/claude/xwork/20261222-fall-of-rome';os.chdir(W)
dur=lambda f:float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout.strip())
T=["Chapter 1: The Empire for Sale","Chapter 2: Fifty Years of Chaos","Chapter 3: Four Emperors and a Cabbage","Chapter 4: The Dogs at the River","Chapter 5: The Boy Emperor and the Ransom","Chapter 6: The Scourge and the Right Hand","Chapter 7: The Little Emperor"]
off=0;ch=[[0,"Rome has perished (the emperor's chicken)"]];ph=[]
for i in range(1,8):
    p=json.load(open(f'ch{i}/phrases_shift.json'))
    ch.append([round(next(q['s'] for q in p if q['text'].startswith("To find the first push"))-0.2,2) if i==1 else round(off,2),T[i-1]])
    for q in p: ph.append({'s':round(q['s']+off,2),'e':round(q['e']+off,2),'text':q['text'],'words':[[w,round(t+off,2)] for w,t in q['words']]})
    off+=dur(f'ch{i}/final.mp4')
json.dump(ph,open('phrases_all.json','w'))
f=lambda t:f"{int(t//3600):02d}:{int(t//60%60):02d}:{int(t%60):02d},{int(t*1000%1000):03d}"
open('captions.srt','w').write(''.join(f"{n}\n{f(q['s'])} --> {f(q['e'])}\n{q['text']}\n\n" for n,q in enumerate(ph,1)))
ts=lambda t:f"{int(t//60)}:{int(t%60):02d}"
desc="""Why did the Roman Empire fall? This animated fall of Rome documentary follows the chain of dominoes from the day the Praetorian Guard sold the empire at auction in 193 to the teenage emperor Romulus Augustulus in 476, and the emperor who (the story goes) thought "Rome has perished" meant his chicken.

"""+'\n'.join(f"{ts(a)} {b}" for a,b in ch)+"""

Sources:
https://sourcebooks.web.fordham.edu/ancient/410alaric.asp
https://www.livius.org/sources/content/zosimus/zosimus-new-history-5/zosimus-new-history-5.41/
https://en.wikipedia.org/wiki/Didius_Julianus
https://www.worldhistory.org/article/1338
https://cts.perseids.org/read/latinLit/stoa0023/stoa001/perseus-eng2/31.4.11-31.5.3
https://www.history.com/articles/last-roman-emperor-romulus-augustulus

Honorius's chicken comes from Procopius, writing more than a century later, and is probably a legend; the film says so. Other reported moments (Julianus's last words, Severus's advice, the cabbages, the Valerian footstool claim, Attila's death, "your right hand with your left", Alaric's river burial, the third of Italy) come from single or later sources, and the film names them. Technically the emperor Julius Nepos, whom Orestes drove out, was still recognised in Dalmatia until 480. Numbers such as population and the Goths who crossed the Danube are estimates. Every character, map and scene is an original illustration. Watch "How 1 Banknote Caught the King of France" on the channel next.
Sound: effects are CC0 recordings (Kenney, rubberduck, antum, StarNinjas, EZduzziteh via OpenGameArt); music made in code. Narration voice: Kokoro (bf_isabella). Animated in a Historical Cartoon style (flat colour, bold ink outlines), our own code.

#romanempire #history #documentary"""
script='\n'.join(re.sub(r'^(\[\w+\]\s*)+','',l) for i in range(1,8) for l in open(f'ch{i}/script.txt').read().splitlines() if l.strip())
m=dict(kind='long',format='story',title='Why the Roman Empire Fell in 476',description=desc,hashtags=['#romanempire','#history','#documentary'],
tags=['fall of rome','fall of the roman empire','why did rome fall','roman empire','roman empire documentary','honorius chicken','didius julianus','crisis of the third century','diocletian','battle of adrianople','alaric sack of rome 410','attila','aetius','romulus augustulus','zorbly explains'],
pinned_comment="Which domino surprised you most: the auction, the dogs at the Danube, the pepper ransom, or the chicken?",thumbnail_text='MY CHICKEN?!',style='Historical Cartoon (A5-inspired, our own code: flat colour + bold ink outline, Pompeian red / imperial purple / gold, Cinzel headlines)',
topic="The fall of the Western Roman Empire 193-476 (and the East to 1453), framed by Procopius's story of Honorius and his chicken Roma (410) and a 7-domino chain: the 193 auction (Pertinax, Sulpicianus 20,000 vs Didius Julianus 25,000 sesterces, 66 days), Severus's advice, debasement (95% to 5% silver), the Crisis of the Third Century, Valerian captured 260, Gallic Empire and Palmyra, Aurelian's walls, Diocletian's tetrarchy, price edict 301, abdication 305 and cabbages, Constantine and Constantinople 330, Huns and Goths at the Danube 376, dogs for slaves (Ammianus), Marcianople, Adrianople 378, Theodosius 382 and 395 split, Stilicho executed 408, Alaric's ransom (gold, silver, silk, scarlet fleeces, pepper; Virtus melted), sack of 410 via the Salarian Gate, Jerome, Alaric's river burial, Vandals take Carthage 439, Attila's tribute, Catalaunian Plains 451, Pope Leo 452, Attila's death 453, Valentinian kills Aetius 454, Vandal sack 455, Ricimer, Orestes, Romulus Augustulus deposed 4 Sept 476, regalia to Constantinople, 1453",
series='Zorbly Explains',part=1,script=script,words=len(script.split()),voice='Kokoro bf_isabella (speed 1.0)',voice_speed=1.0,
key_facts=["Procopius (Vandal War 1.2): Honorius's fowl named Roma; 'And yet it has just eaten from my hands!' (likely legend)","28 March 193: Pertinax murdered; Sulpicianus 20,000, Didius Julianus 25,000 sesterces per soldier; reigned 66 days (Cassius Dio)","Denarius ~95% silver under Augustus, ~5% under Valerian and Gallienus (World History Encyclopedia)","Ammianus 31.4: generals exchanged every dog they could gather for one slave each","Adrianople 9 Aug 378: about two thirds of the army and Valens lost","Zosimus 5.41: 5,000 lb gold, 30,000 lb silver, 4,000 silk robes, 3,000 scarlet fleeces, 3,000 lb pepper","24 Aug 410: Goths enter by the Salarian Gate, three days","Carthage 19 Oct 439 during a truce","Romulus Augustulus deposed 4 Sept 476 by Odoacer"],
category='27',chapters=ch,proven_by="Historically: The ENTIRE History of ROME [No AI] (11,780,029 views, vidIQ Dec 22 2026) https://www.youtube.com/watch?v=EHLI2WZUtXs ; also Odyssey: The Complete History Of The Roman Empire In 4 Hours (14,240,132 views) https://www.youtube.com/watch?v=P3IIRiSTc3g",
recipe="Proven-story documentary with our own frame: the strangest true(ish, hedged) detail at t=0 (an emperor who thought 'Rome has perished' meant his chicken), a question opened in the first minute and answered at the end, a 7-domino causal chain as the spine with a fast replay in the finale, 7 chapters each ending on a named domino and a cliffhanger; title shape 'Why X in <year>' (title.py 100)",storyboard='none (unattended run)')
json.dump(m,open('meta.json','w'),indent=1,ensure_ascii=False)
open('list.txt','w').write(''.join(f"file 'ch{i}/final.mp4'\n" for i in range(1,8)))
print(round(off,1),ch,len(desc),m['words'])
