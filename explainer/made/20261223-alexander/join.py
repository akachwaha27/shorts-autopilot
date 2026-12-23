import json,subprocess,os,re
W='/home/claude/xwork/20261223-alexander';os.chdir(W)
dur=lambda f:float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout.strip())
T=["Chapter 1: The Horse Afraid of Its Shadow","Chapter 2: King at Twenty","Chapter 3: The Knot and the King Who Ran","Chapter 4: The City Made of Barley","Chapter 5: The Battle He Overslept","Chapter 6: The River He Never Crossed","Chapter 7: The Last Days in Babylon"]
off=0;ch=[[0,"The body that did not rot (Babylon, 323 BC)"]];ph=[]
for i in range(1,8):
    p=json.load(open(f'ch{i}/phrases_shift.json'))
    ch.append([round(next(q['s'] for q in p if q['text'].startswith("Macedonia, around"))-0.2,2) if i==1 else round(off,2),T[i-1]])
    for q in p: ph.append({'s':round(q['s']+off,2),'e':round(q['e']+off,2),'text':q['text'],'words':[[w,round(t+off,2)] for w,t in q['words']]})
    off+=dur(f'ch{i}/final.mp4')
json.dump(ph,open('phrases_all.json','w'))
f=lambda t:f"{int(t//3600):02d}:{int(t//60%60):02d}:{int(t%60):02d},{int(t*1000%1000):03d}"
FIX=[('Oh pie dee on','O paidion'),('Oh pie dee oss','O pai Dios'),('Ghee yan Barray','Guillain-Barre'),('ox head','ox-head')]
fx=lambda s: [s:=s.replace(a,b) for a,b in FIX][-1]
open('captions.srt','w').write(''.join(f"{n}\n{f(q['s'])} --> {f(q['e'])}\n{fx(q['text'])}\n\n" for n,q in enumerate(ph,1)))
ts=lambda t:f"{int(t//60)}:{int(t%60):02d}"
desc="""How did Alexander the Great conquer an empire from Greece to India in 11 years, and why did it fall apart the moment he died? This animated Alexander the Great documentary follows seven dominoes, from a horse afraid of its own shadow to a fever in Babylon in 323 BC, and the doctor who thinks he may not have been dead yet.

"""+'\n'.join(f"{ts(a)} {b}" for a,b in ch)+"""

Sources:
https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Plutarch/Lives/Alexander*/3.html
https://www.worldhistory.org/Alexander_the_Great/
https://www.livius.org/sources/content/arrian/anabasis/the-death-of-alexander?level=1.3
https://www.otago.ac.nz/news/newsroom/otago-academic-offers-new-explanation-for-alexander-the-greats-death
https://livius.org/articles/battle/gaugamela-331-bce

Most of the colourful stories (Bucephalus and the shadow, Olympias's dream, the Gordian knot, Diogenes, the barley city, the Siwa slip of the tongue, oversleeping at Gaugamela, "to the strongest", the undecayed body, Augustus and the nose) come from Plutarch, Arrian, Curtius, Diodorus and Cassius Dio, writing 300-500 years later; the film says so where it matters. Army sizes and death tolls are ancient or modern estimates. The Guillain-Barre idea is one doctor's hypothesis (Katherine Hall, Ancient History Bulletin 2018), interesting but unprovable. Every drawing is an original whiteboard illustration. Watch "Why the Roman Empire Fell in 476" on the channel next.
Animated in the Stickman B9 Whiteboard style (after the stickman-video-director skill, MIT; our own code). Narration voice: Kokoro (bm_fable). Music made in code. Sound effects: CC0 recordings (Kenney, rubberduck, antum, Isaiah658, StarNinjas, EZduzziteh, Antoine, expl0it3r via OpenGameArt) and "ground" horse gallop by congusbongus (adaptation of D4XX), CC BY 4.0, https://opengameart.org/content/horse-gallop-on-different-surfaces

#alexanderthegreat #history #documentary"""
script='\n'.join(re.sub(r'^(\[\w+\]\s*)+','',l) for i in range(1,8) for l in open(f'ch{i}/script.txt').read().splitlines() if l.strip())
m=dict(kind='long',format='story',title='How Alexander the Great Built an Empire in 11 Years',description=desc,hashtags=['#alexanderthegreat','#history','#documentary'],
tags=['alexander the great','alexander the great documentary','how did alexander the great die','alexander the great death','bucephalus','gordian knot','battle of gaugamela','battle of issus','siege of tyre','darius iii','persian empire','diogenes and alexander','hephaestion','guillain barre alexander','zorbly explains'],
pinned_comment="Which domino surprised you most: the horse, the knife, Issus, the son of Zeus, Gaugamela, the river, or no heir?",thumbnail_text='NOT DEAD YET?',
style='Stickman B9 Whiteboard',engine='stickman-video-director',credits_used=0,
topic="Alexander the Great 356-323 BC, framed by the undecayed body in Babylon and the 2018/19 Guillain-Barre pseudo-death hypothesis; 7 dominoes: Bucephalus + 'Macedonia is too small', Philip's murder at Aegae 336, Issus 333, Siwa 'son of Zeus' 331, Gaugamela 331, the Hyphasis mutiny 326, no heir + 'to the strongest' 323",
series='Zorbly Explains',part=1,script=script,words=len(script.split()),voice='Kokoro bm_fable (speed 1.0)',voice_speed=1.0,
key_facts=["Died in Babylon 10/11 June 323 BC aged 32 (WHE, Livius)","Plutarch 77.5: body 'remained pure and fresh' for many days; Curtius: about a week","Katherine Hall (Otago): Guillain-Barre, possible pseudothanatos","Bucephalus 13 talents, afraid of its shadow (Plut. 6)","Philip murdered by Pausanias at Aegae 336 BC","Darius offered 10,000 talents, land west of the Euphrates and his daughter (Arrian 2.25)","Tyre: 7 months, 332 BC","Gaugamela 1 Oct 331 BC; eclipse 20 Sept","Hyphasis mutiny 326 BC, 3 days in the tent (Arrian 5.28)","Ptolemy hijacked the funeral cart 321 BC; Augustus and the nose (Cassius Dio 51.16)"],
category='27',chapters=ch,proven_by="Epic History: The Greatest General in History? Alexander the Great (All Parts) (29,827,023 views, vidIQ Dec 23 2026) https://www.youtube.com/watch?v=K7lb6KWBanI ; also Zack D. Films: Was Alexander the Great Actually Dead? (21,922,256 views) https://www.youtube.com/watch?v=K4uCtT71Rck",
recipe="Proven-story documentary with our own frame: the strangest true(ish, hedged) detail at t=0 (a body that did not rot), a 'not dead yet?' question opened in the first minute and answered at the end, a 7-domino causal spine with a fast replay in the finale, chapter cliffhangers; title shape 'How X Built Y in 11 Years' (title.py 98 with thumb)",storyboard='none (unattended run)')
json.dump(m,open('meta.json','w'),indent=1,ensure_ascii=False)
open('list.txt','w').write(''.join(f"file 'ch{i}/final.mp4'\n" for i in range(1,8)))
print(round(off,1),ch,len(desc),m['words'])
