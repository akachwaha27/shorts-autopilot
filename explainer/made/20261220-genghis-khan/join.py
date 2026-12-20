import json,subprocess,os,re
W='/home/claude/xwork/20261220-genghis-khan';os.chdir(W)
dur=lambda f:float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout.strip())
T=["Chapter 1: The Boy Who Was Afraid of Dogs","Chapter 2: Brothers and Betrayals","Chapter 3: The War Machine","Chapter 4: The First Domino","Chapter 5: The Grave and the Cups","Chapter 6: Europe Holds Its Breath","Chapter 7: The Divine Wind"]
off=0;ch=[[0,"Why a khan feared dogs (and what stopped the Mongols)"]];ph=[]
for i in range(1,8):
    p=json.load(open(f'ch{i}/phrases_shift.json'))
    ch.append([round(next(q['s'] for q in p if q['text'].startswith("To find it"))-0.2,2) if i==1 else round(off,2),T[i-1]])
    for q in p: ph.append({'s':round(q['s']+off,2),'e':round(q['e']+off,2),'text':q['text'],'words':[[w,round(t+off,2)] for w,t in q['words']]})
    off+=dur(f'ch{i}/final.mp4')
json.dump(ph,open('phrases_all.json','w'))
f=lambda t:f"{int(t//3600):02d}:{int(t//60%60):02d}:{int(t%60):02d},{int(t*1000%1000):03d}"
open('captions.srt','w').write(''.join(f"{n}\n{f(q['s'])} --> {f(q['e'])}\n{q['text']}\n\n" for n,q in enumerate(ph,1)))
ts=lambda t:f"{int(t//60)}:{int(t%60):02d}"
desc="""Why could nobody stop Genghis Khan and the Mongol Empire, and what finally did? This animated Genghis Khan documentary follows Temujin from an abandoned boy who was afraid of dogs to the khan whose family built the largest connected land empire in history, and the chain of dominoes from Otrar to Europe, Baghdad and the kamikaze typhoon.

"""+'\n'.join(f"{ts(a)} {b}" for a,b in ch)+"""

Sources:
https://www.worldhistory.org/Genghis_Khan/
https://en.wikipedia.org/wiki/Otrar_Catastrophe
https://www.nationalgeographic.com/history/article/mongols-empire-conquest-europe
https://www.worldhistory.org/Karakorum/
https://www.worldhistory.org/article/1415/the-mongol-invasions-of-japan-1274-and-1281/
https://www.metmuseum.org/essays/the-legacy-of-genghis-khan

Death tolls of the Mongol conquests are disputed: medieval chroniclers gave very large numbers and modern estimates vary widely, and the film says so. Several famous moments (the "punishment of God" speech, "fortunate is the father of such a son", the double-size wine cups, the burial legends, the caliph and the carpet) come from later chronicles or legends, and the film says so. No portrait of Genghis Khan was made in his lifetime: every character, map and scene here is an original illustration. Watch "How Napoleon Took France Back in 20 Days" on the channel next.
Sound: horse gallop adapted by congusbongus from "SRS_Foley_Horse_Galloping" by StephenSaldanha (CC BY 4.0, opengameart.org); storm ambience from Nature Sounds Pack by Antoine Goumain (CC BY 4.0, opengameart.org); other effects CC0. Music made in code. Animated in a painted storybook (gouache) style.

#genghiskhan #history #documentary"""
script='\n'.join(re.sub(r'^(\[\w+\]\s*)+','',l) for i in range(1,8) for l in open(f'ch{i}/script.txt').read().splitlines() if l.strip())
m=dict(kind='long',format='story',title='Why Nobody Could Stop Genghis Khan',description=desc,hashtags=['#genghiskhan','#history','#documentary'],
tags=['genghis khan','genghis khan documentary','mongol empire','mongols','temujin','kublai khan','otrar','khwarazm','battle of mohi','ain jalut','kamikaze','mongol invasion of japan','animated history','history documentary','zorbly explains'],
pinned_comment="Which domino surprised you most: the merchants at Otrar, the double-size wine cups, or the typhoon?",thumbnail_text='AFRAID OF DOGS?',style='Painted Storybook (gouache, steppe palette: Tengri blue and felt cream; A8-inspired, our own code)',
topic="Genghis Khan and the Mongol Empire c.1162-1294, framed by 'afraid of dogs' (Secret History) and 'what finally stopped them?' with a domino chain: Yesugei poisoned, the Tayichiud abandon Hoelun's family, Begter, the wooden collar, Sorqan Shira, Borte and the Merkit, Toghrul and Jamukha, Jebe, 1206 kurultai, decimal army, Uyghur script, religious freedom, the war machine (spare horses, composite bow, feigned retreat, yam), Jin and Zhongdu 1215, the Otrar caravan 1218, envoys, Kyzylkum crossing, Bukhara 1220 and the Kalyan minaret, the Shah's death, Jalal al-Din at the Indus, Jebe and Subutai at the Kalka 1223, death and secret burial 1227, Ikh Khorig, Ogedei, Karakorum and the Silver Tree, the double-size cups, Legnica and Mohi 1241, Ogedei's death and the withdrawal, Mongke, Baghdad 1258, Ain Jalut 1260, Kublai, Yuan, Marco Polo, paiza, invasions of Japan 1274/1281 and the kamikaze, the four khanates",
series='Zorbly Explains',part=1,script=script,words=len(script.split()),voice='Kokoro bf_emma (speed 0.88)',voice_speed=0.88,
key_facts=["Secret History: Yesugei warns 'he's frightened by dogs' (Kahn translation)","Otrar 1218: caravan of 450 merchants killed by governor Inalchuq; Shah executed the chief envoy (Wikipedia, Big Think)","Bukhara reached 7 Feb 1220 after ~300 miles across the Kyzylkum; Kalyan minaret (1127) still stands","Legnica 9 April 1241, Mohi 11 April 1241; Ogedei died 11 Dec 1241 after a night of drinking; withdrawal 1242, reasons debated (National Geographic)","Baghdad fell 10 Feb 1258; Ain Jalut 3 Sept 1260 (History Today, Aramco World)","1281 typhoon wrecked the fleet off Takashima; 4,400 ships per Chinese records, likely exaggerated (World History Encyclopedia, Archaeology)","Empire ~23.5 million km2 in 1294, largest contiguous land empire"],
category='27',chapters=ch,proven_by="Kings and Generals: Mongols Season 1 Full - from Genghis to Kublai (13,406,841 views, vidIQ Dec 20 2026) https://www.youtube.com/watch?v=bzatw32j-i4",
recipe="Proven-story documentary with our own frame: the strangest true detail at t=0 (the khan who was afraid of dogs), a question opened in the first 45 s and answered in the last 2 min (what stopped the Mongols? their own family), a domino chain as the spine with a fast replay at the end, 7 chapters each ending on a cliffhanger, a new picture every ~2.7 s; title shape 'Why Nobody Could Stop X' (title.py 94) instead of our recent 'How 1 X...' titles to avoid a repeated template",storyboard='none (unattended run)')
json.dump(m,open('meta.json','w'),indent=1,ensure_ascii=False)
open('list.txt','w').write(''.join(f"file 'ch{i}/final.mp4'\n" for i in range(1,8)))
print(round(off,1),ch,len(desc),m['words'])
