import json,subprocess,os,re
W='/home/claude/xwork/20261231-bucket-war';os.chdir(W)
dur=lambda f:float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout.strip())
T=["Chapter 1: Two Cities, One Road","Chapter 2: The King They Kept","Chapter 3: The Little Sparrow","Chapter 4: The Hawk and the River","Chapter 5: Two Hours of Daylight","Chapter 6: The Party at the Gate","Chapter 7: The Last One Standing"]
off=0;ch=[[0,"The man on the hippo"]];ph=[]
for i in range(1,8):
    p=json.load(open(f'ch{i}/phrases_shift.json'))
    ch.append([round(next(q['s'] for q in p if q['text'].startswith("First, though"))-0.12,2) if i==1 else round(off,2),T[i-1]])
    for q in p: ph.append({'s':round(q['s']+off,2),'e':round(q['e']+off,2),'text':q['text'],'words':[[w,round(t+off,2)] for w,t in q['words']]})
    off+=dur(f'ch{i}/final.mp4')
json.dump(ph,open('phrases_all.json','w'))
f=lambda t:f"{int(t//3600):02d}:{int(t//60%60):02d}:{int(t%60):02d},{int(t*1000%1000):03d}"
open('captions.srt','w').write(''.join(f"{n}\n{f(q['s'])} --> {f(q['e'])}\n{q['text']}\n\n" for n,q in enumerate(ph,1)))
ts=lambda t:f"{int(t//60)}:{int(t%60):02d}"
desc="""Did Italy really fight a war over a stolen bucket? This animated War of the Bucket documentary tells the true story of Modena, Bologna and the Battle of Zappolino in 1325: a king who was never given back, a lord called the Little Sparrow, a castle gate opened from the inside, and the poet who made the bucket famous.

"""+'\n'.join(f"{ts(a)} {b}" for a,b in ch)+"""

Sources:
https://en.wikipedia.org/wiki/Battle_of_Zappolino
https://www.treccani.it/enciclopedia/bonacolsi-rainaldo-detto-passerino_(Dizionario-Biografico)/
https://www.treccani.it/enciclopedia/enzo-di-svevia-re-di-sardegna_(Dizionario-Biografico)/
https://www.treccani.it/enciclopedia/alessandro-tassoni_(Dizionario-Biografico)/
https://www.finestresullarte.info/en/travelnotebooks/1988v_what-a-seventeenth-century-wunderkammer-looked-like-the-gonzaga-s-metamorphosis-gallery.php
https://www.thecollector.com/medieval-legend-war-bucket/

Historians disagree on the numbers (20,000 or 30,000 men on foot for Bologna; about 2,000 to 3,000 dead), and nobody can prove when the bucket was taken. The night at the castle gate is pictured, not recorded; the barrel escape, the prophecy and the duchess are legends. Quoted lines are short, translated and re-voiced. Every picture is an original drawing. Watch "How 1 Pig Almost Started a War in 1859" on the channel next.

Music (edited to fit) by Kevin MacLeod (incompetech.com), licensed under Creative Commons: By Attribution 4.0 (creativecommons.org/licenses/by/4.0): MUSICLIST.
Sound: CC0 recordings (Kenney, rubberduck, OwlishMedia, StarNinjas and others) or made in code. Animated in an illuminated manuscript style.

#history #medieval #documentary"""
from sound import PLAN,M as MM
used=sorted({MM[m].replace('-',' ').title() for p in PLAN.values() for _,m,_ in p['sec']}); desc=desc.replace('MUSICLIST',', '.join(used))
script='\n'.join(re.sub(r'^@m\s+','',re.sub(r'^(\[\w+\]\s*)+','',l)) for i in range(1,8) for l in open(f'ch{i}/script.txt').read().splitlines() if l.strip())
m=dict(kind='long',format='story',title="How 1 Bucket Started a War (It Didn't)",description=desc,hashtags=['#history','#medieval','#documentary'],
tags=['war of the bucket','battle of zappolino','modena vs bologna','medieval history','weird wars','strange wars in history','guelphs and ghibellines','passerino bonacolsi','king enzo','la secchia rapita','history documentary','animated history','medieval italy','true story','1325'],
pinned_comment="Should Modena give the bucket back after 700 years? Yes or no, and why?",thumbnail_text="SO WHAT DID?",style='Illuminated Manuscript (our own code: ink outline, flat pigment, gold-leaf and lapis diaper grounds, ivy frame, marginalia rabbits and snails)',credits_used=0,
topic="The War of the Bucket (Modena vs Bologna, 1249-1328 and the 1622 poem), told as a mystery: who is the man on the stuffed hippo, what really started the war, and who made up the bucket; chain of falling towers king, sparrow, pope, gate, hawk, river, sunset, ending at the bucket",
series='Zorbly Explains',script=script,words=len(script.split()),voice='Kokoro bf_isabella (speed 1.0); quoted lines bm_lewis',voice_speed=1.0,
key_facts=["Battle of Zappolino, 15 November 1325, about two hours around sunset (Wikipedia, Il Resto del Carlino)","Bologna about 20,000-30,000 foot and 2,000+ horse; Modena about 5,000 foot and up to 2,800 horse","The likely trigger was the betrayal of Monteveglio castle in September 1325","Peace of January 1326 gave Bologna its castles back","King Enzo was held in Bologna for more than 22 years; guards were forbidden to talk to him in 1262 (Treccani)","Passerino Bonacolsi was killed 16 August 1328 by Luigi Gonzaga's coup (Treccani)","A German traveler's account of 1626 describes his body standing on a stuffed hippopotamus behind a curtain (Finestre sull'Arte)","Bologna's chronicler Griffoni does not mention a bucket","Tassoni began his mock epic in 1614 and it was printed in Paris in 1622"],
category='27',chapters=ch,proven_by="OverSimplified: The War of the Bucket (29,927,819 views, vidIQ Dec 31 2026) https://www.youtube.com/watch?v=Cln0J87vulU",
recipe="Proven-story documentary with our own frame: a mystery object at 0:00 (a man on a stuffed hippo), the famous legend told and doubted in the first minute, a spine of falling towers that ends at the only thing left standing; myth vs reality title shape",storyboard='none (unattended run)')
json.dump(m,open('meta.json','w'),indent=1,ensure_ascii=False)
open('list.txt','w').write(''.join(f"file 'ch{i}/final.mp4'\n" for i in range(1,8)))
print(round(off,1),ch,len(desc),m['words'])
