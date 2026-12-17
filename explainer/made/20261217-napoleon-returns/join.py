import json,subprocess,os,re
W='/home/claude/xwork/20261217-napoleon-returns';os.chdir(W)
dur=lambda f:float(subprocess.run(['ffprobe','-v','error','-select_streams','v:0','-show_entries','stream=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout.strip())
T=["Chapter 1: A Boy With the Wrong Name","Chapter 2: Pugs, Pyramids and Oops","Chapter 3: Men in Red Togas","Chapter 4: The Emperor and the Rabbits","Chapter 5: The Worst Road Trip in History","Chapter 6: You Had One Job, Neil","Chapter 7: This Time, They Fire"]
off=0;ch=[[0,"The man who told an army to shoot him"]];ph=[]
for i in range(1,8):
    p=json.load(open(f'ch{i}/phrases_shift.json'))
    ch.append([round(next(q['s'] for q in p if q['text'].startswith('So, Corsica'))-0.1,2) if i==1 else round(off,2),T[i-1]])
    for q in p: ph.append({'s':round(q['s']+off,2),'e':round(q['e']+off,2),'text':q['text'],'words':[[w,round(t+off,2)] for w,t in q['words']]})
    off+=dur(f'ch{i}/final.mp4')
json.dump(ph,open('phrases_all.json','w'))
f=lambda t:f"{int(t//3600):02d}:{int(t//60%60):02d}:{int(t%60):02d},{int(t*1000%1000):03d}"
open('captions.srt','w').write(''.join(f"{n}\n{f(q['s'])} --> {f(q['e'])}\n{q['text']}\n\n" for n,q in enumerate(ph,1)))
ts=lambda t:f"{int(t//60)}:{int(t%60):02d}"
desc="""How did Napoleon take France back in 20 days without firing a single shot? This animated Napoleon documentary follows Napoleon Bonaparte from Corsica to emperor, through Austerlitz, the rabbit ambush and the invasion of Russia, to his escape from Elba, the Hundred Days and Waterloo.

"""+'\n'.join(f"{ts(a)} {b}" for a,b in ch)+"""

Sources:
https://www.worldhistory.org/Napoleon_Bonaparte/
https://www.worldhistory.org/Hundred_Days/
https://shannonselin.com/?p=3597
https://militaryhistorynow.com/2023/12/14/soldiers-of-the-fifth-meet-the-regiment-famously-sent-to-stop-napoleons-return-from-exile/
https://www.worldhistory.org/Napoleon's_Invasion_of_Russia/
https://www.worldhistory.org/article/2303/battle-of-waterloo

Some famous scenes (Lucien's sword, the rabbits, Laffrey, the palace carpet) come from memoirs and may have been polished in the telling; the film says so where it matters. Death tolls are historians' estimates. Characters, scenes and the jokes on signs are original illustrations. Watch "How 1 Banknote Caught the King of France" on the channel next. Animated in the style of a cut-paper toy theatre.

#napoleon #history #documentary"""
script='\n'.join(re.sub(r'^(\[\w+\]\s*)+','',l) for i in range(1,8) for l in open(f'ch{i}/script.txt').read().splitlines() if l.strip())
m=dict(kind='long',format='story',title='How Napoleon Took France Back in 20 Days',description=desc,hashtags=['#napoleon','#history','#documentary'],
tags=['napoleon','napoleon bonaparte','napoleon documentary','hundred days','battle of waterloo','napoleon elba escape','napoleon russia 1812','battle of austerlitz','napoleon rabbits','josephine','marshal ney','french history','animated history','history documentary','zorbly explains'],
pinned_comment="You're in that line at Laffrey with a loaded musket, and Napoleon is walking at you. Do you shoot, freeze, or cheer?",thumbnail_text='GO ON. SHOOT.',style='Cut-Paper Diorama (cut-paper toy theatre: deep blue vs brick red on warm construction paper)',
topic="Napoleon's rise and fall 1769-1821, framed by the standoff at Laffrey on 7 March 1815 (Corsica, Toulon, Josephine and the pug, Italy and Arcole, Egypt, 18-19 Brumaire, Code, slavery reinstated and Haiti, Louisiana, the mule, coronation, Trafalgar, Austerlitz, Tilsit, the rabbits, Spain, Russia 1812, Leipzig, Elba, the Hundred Days, Waterloo, St Helena)",
series='Zorbly Explains Napoleon',part=1,script=script,words=len(script.split()),voice='bm_george',voice_speed=1.1,
key_facts=["Laffrey 7 March 1815: battalion of the 5th Line; advance guard had talked with them for hours (militaryhistorynow.com)","Toulon 1793: brigadier general at 24 (worldhistory.org)","Marriage certificate: Josephine minus 4 years, Napoleon plus 18 months; two hours late (mentalfloss.com)","Arcole: attack failed, he was pushed into the water and pulled out (napoleon-empire.org)","Egypt: about 38,000 soldiers, 167 scholars, 11 of 13 ships of the line lost (worldhistory.org)","Plebiscite 1804: officially 99.93% yes (worldhistory.org)","Austerlitz: about 27,000 Allied dead, wounded or captured (worldhistory.org)","Height about 1.67 m, just under 5 ft 6 (history.com)","Rabbits: General Thiebault's memoirs (mentalfloss.com)","Russia: 615,000 crossed, fewer than 100,000 returned; Borodino about 80,000 killed or wounded (worldhistory.org)","Escape: about 1,150 people left Elba 26 Feb 1815; the Zephir captain asked after 'the great man' (shannonselin.com)","Paris 20 March 1815 without a shot (worldhistory.org)","Waterloo: 71,947 French, 67,000 Allies; 25,000-33,000 French and 24,000 Allied casualties (worldhistory.org)","'He's gone to dine' board at Torbay (torbay.gov.uk)"],
category='27',chapters=ch,proven_by="OverSimplified: The Napoleonic Wars - OverSimplified (Part 1) (69.0M views, outlierkit.com Dec 16 2026) https://www.youtube.com/watch?v=zqllxbPWKNI",
recipe="OverSimplified-style history format with our own script and a cut-paper toy-theatre look: the strangest moment finished at t=0 (a man in a grey coat daring an army to shoot), left unfinished and paid off in chapter 6, then mirrored at Waterloo in chapter 7 (this time they fire); one question ('why did nobody pull the trigger?') answered in the last minute; a new picture every ~2.5 s; subscribe ask inside the rabbit joke at the midpoint; every chapter ends on a turn",storyboard='none (unattended run)')
json.dump(m,open('meta.json','w'),indent=1,ensure_ascii=False)
open('list.txt','w').write(''.join(f"file 'ch{i}/final.mp4'\n" for i in range(1,8)))
print(round(off,1),ch,len(desc),m['words'])
