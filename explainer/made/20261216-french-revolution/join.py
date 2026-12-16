import json,subprocess,os,re
W='/home/claude/xwork/20261216-french-revolution';os.chdir(W)
dur=lambda f:float(subprocess.run(['ffprobe','-v','error','-select_streams','v:0','-show_entries','stream=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout.strip())
T=["Chapter 1: A King With No Money","Chapter 2: The People Who Never Paid","Chapter 3: Bread, Hats and Tennis","Chapter 4: The Prison With Seven People","Chapter 5: Seven Thousand Women","Chapter 6: The Least Secret Escape in France","Chapter 7: A Little Too Late"]
off=0;ch=[[0,"Caught by his own money"]];ph=[]
for i in range(1,8):
    p=json.load(open(f'ch{i}/phrases_shift.json'))
    ch.append([round(next(q['s'] for q in p if q['text'].startswith('But it starts in a palace'))-0.1,2) if i==1 else round(off,2),T[i-1]])
    for q in p: ph.append({'s':round(q['s']+off,2),'e':round(q['e']+off,2),'text':q['text'],'words':[[w,round(t+off,2)] for w,t in q['words']]})
    off+=dur(f'ch{i}/final.mp4')
json.dump(ph,open('phrases_all.json','w'))
f=lambda t:f"{int(t//3600):02d}:{int(t//60%60):02d}:{int(t%60):02d},{int(t*1000%1000):03d}"
open('captions.srt','w').write(''.join(f"{n}\n{f(q['s'])} --> {f(q['e'])}\n{q['text']}\n\n" for n,q in enumerate(ph,1)))
ts=lambda t:f"{int(t//60)}:{int(t%60):02d}"
desc="""How did one banknote catch the King of France? This animated French Revolution documentary follows Louis XVI and Marie Antoinette from Versailles and the storming of the Bastille to the failed escape to Varennes in 1791, when a postmaster recognised the king from the face on his own money.

"""+'\n'.join(f"{ts(a)} {b}" for a,b in ch)+"""

Sources:
https://www.worldhistory.org/Flight%5Fto%5FVarennes/
https://www.revolution.chnm.org/d/313
https://www.worldhistory.org/Storming_of_the_Bastille
https://www.worldhistory.org/Women's_March_on_Versailles/
https://alphahistory.com/frenchrevolution/harvest-failures/
https://www.worldhistory.org/article/2085/trial-and-execution-of-louis-xvi

The banknote story is Drouet's own account to the National Assembly; some historians treat it with care, and the film says it is his version. Death tolls are historians' estimates. Characters, scenes and the jokes on signs are original illustrations. Watch "How One Wrong Turn Started World War 1" on the channel next. Animated in the style of an 18th-century hand-coloured engraving.

#frenchrevolution #history #documentary"""
script='\n'.join(re.sub(r'^(\[\w+\]\s*)+','',l) for i in range(1,8) for l in open(f'ch{i}/script.txt').read().splitlines() if l.strip())
m=dict(kind='long',format='story',title='How 1 Banknote Caught the King of France',description=desc,hashtags=['#frenchrevolution','#history','#documentary'],
tags=['french revolution','french revolution explained','louis xvi','marie antoinette','flight to varennes','storming of the bastille','affair of the diamond necklace','tennis court oath','womens march on versailles','versailles','robespierre','french revolution documentary','animated history','history documentary','zorbly explains'],
pinned_comment="When could Louis still have saved himself: the tennis court, the night he moved to Paris, or the moment he got into that giant yellow coach?",thumbnail_text='NICE DISGUISE',style='Copperplate Engraving (hand-coloured 18th-century print: royal blue vs madder red)',
topic='The French Revolution 1774-1794, framed by the flight to Varennes and the 50-livre assignat (debt and American war, balloon sheep, three estates, Necker and Calonne, diamond necklace affair, 1788 hail and bread, Estates-General, Tennis Court Oath, Bastille and the diary, August 4, Declaration of Rights, Women\'s March, Varennes, August 10, Valmy, trial of Louis XVI, calendar, Terror, Napoleon tease)',
series='Zorbly Explains French Revolution',part=1,script=script,words=len(script.split()),voice='bm_george',voice_speed=1.1,
key_facts=["About half of the 1780s budget went on interest, 6% on the court (McKay, A History of World Societies)","Over 1 billion livres spent on the American war (worldhistory.org, Wikipedia)","19 Sept 1783: sheep, duck and cockerel flew ~8 minutes; the sheep went to the royal menagerie (chateauversailles.fr)","Necklace: 647 diamonds, ~2,800 carats (worldhistory.org)","Hail 13 July 1788; 57 days of frost in Paris; bread 50% rising to 70-90% of a labourer's wage (alphahistory.com)","Estates-General: 175 years since 1614; 25,000+ lists of grievances; 576 of 577 took the Tennis Court Oath","Bastille: 7 prisoners, 250 barrels of powder, 82 attackers killed and 15 died later (worldhistory.org)","'Rien' was a hunting diary entry","Women's March: up to 7,000 women, 2 cannons, 13 miles, ~60,000 walked back (worldhistory.org)","Varennes: 31 miles short of Montmedy; Drouet's account names the assignat portrait (revolution.chnm.org)","Guilty 693-0; death 387-334 (alphahistory.com)","Terror: 16,594 formally executed, ~10,000 died in prison (worldhistory.org)"],
category='27',chapters=ch,proven_by="OverSimplified: The French Revolution - OverSimplified (Part 1) (51.0M views, outlierkit.com Dec 15 2026) https://www.youtube.com/watch?v=8qRZcXIODNU",
recipe="OverSimplified-style history format with our own script and an 18th-century-print look: the strangest true fact finished at t=0 (a disguised king next to the banknote with his face), left unfinished and paid off in chapter 6; one question asked at 0:52 and answered in the last minute by the same banknote; a new picture every ~2.5 s; subscribe ask inside a bread joke at the midpoint; every chapter ends on a turn",storyboard='none (unattended run)')
json.dump(m,open('meta.json','w'),indent=1,ensure_ascii=False)
open('list.txt','w').write(''.join(f"file 'ch{i}/final.mp4'\n" for i in range(1,8)))
print(round(off,1),ch,len(desc),m['words'])
