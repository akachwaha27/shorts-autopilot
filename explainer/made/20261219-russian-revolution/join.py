import json,subprocess,os,re
W='/home/claude/xwork/20261219-russian-revolution';os.chdir(W)
dur=lambda f:float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout.strip())
T=["Chapter 1: The Germ on the Train","Chapter 2: The Angry Brother","Chapter 3: A Short Victorious War","Chapter 4: The Holy Man and the Great War","Chapter 5: Five Days in February","Chapter 6: The Sealed Train","Chapter 7: The October Revolution in November"]
off=0;ch=[[0,"Germany sends its enemy a train"]];ph=[]
for i in range(1,8):
    p=json.load(open(f'ch{i}/phrases_shift.json'))
    ch.append([round(next(q['s'] for q in p if q['text'].startswith("It's 1894"))-0.1,2) if i==1 else round(off,2),T[i-1]])
    for q in p: ph.append({'s':round(q['s']+off,2),'e':round(q['e']+off,2),'text':q['text'],'words':[[w,round(t+off,2)] for w,t in q['words']]})
    off+=dur(f'ch{i}/final.mp4')
json.dump(ph,open('phrases_all.json','w'))
f=lambda t:f"{int(t//3600):02d}:{int(t//60%60):02d}:{int(t%60):02d},{int(t*1000%1000):03d}"
open('captions.srt','w').write(''.join(f"{n}\n{f(q['s'])} --> {f(q['e'])}\n{q['text']}\n\n" for n,q in enumerate(ph,1)))
ts=lambda t:f"{int(t//60)}:{int(t%60):02d}"
desc="""Why did Germany put Lenin on a sealed train into Russia in the middle of World War 1? This animated Russian Revolution documentary explains how the last tsar, Nicholas II, lost his throne, how Rasputin rose, how the February and October Revolutions happened, and how the Bolsheviks took power.

"""+'\n'.join(f"{ts(a)} {b}" for a,b in ch)+"""

Sources:
https://swissinfo.ch/eng/swiss-politics/reliving-lenin-s-journey_a-revolutionary-train-ride-across-wartime-europe/43740628
https://www.themoscowtimes.com/2016/11/29/lenin-on-the-train-recreating-the-most-monumentous-train-journey-in-history-a56337
https://www.rbth.com/history/326637-fall-of-winter-palace-how-1917
https://russianlife.com/magazine/nov-dec-2017/17-myths-of-the-revolution
https://en.wikipedia.org/wiki/Khodynka_Tragedy

Dates before February 1918 follow the old Russian (Julian) calendar, 13 days behind ours. Death tolls are commonly cited figures and some are disputed (Bloody Sunday, the war dead), and the film says so. A few famous moments (Churchill's "plague germ" line, Nicholas saying he wasn't ready, Rasputin's poisoned cakes, Kerensky's embassy car) come from later accounts or legends, and the film says so. Characters, scenes and documents are original illustrations. Watch "How a Bear Almost Started World War 3" on the channel next. Animated in the Watercolor Brush style (ink and wash).

#russianrevolution #history #documentary"""
script='\n'.join(re.sub(r'^(\[\w+\]\s*)+','',l) for i in range(1,8) for l in open(f'ch{i}/script.txt').read().splitlines() if l.strip())
m=dict(kind='long',format='story',title='How 1 Train Started the Russian Revolution',description=desc,hashtags=['#russianrevolution','#history','#documentary'],
tags=['russian revolution','russian revolution documentary','lenin','sealed train','lenin sealed train','tsar nicholas ii','rasputin','bolsheviks','october revolution','february revolution','romanov','winter palace','bloody sunday 1905','animated history','zorbly explains'],
pinned_comment="If you were Germany in 1917, would you have put Lenin on that train?",thumbnail_text='SENT BY HIS ENEMY',style='Watercolor Brush (ink and wash, winter Petrograd palette: imperial green and gold vs revolution red)',
topic="The Russian Revolution 1894-1918, framed by Lenin's sealed train of April 1917 (Germany sends its enemy's most dangerous man home; Churchill's 'plague germ'): the empire and serfdom, Alexander II and III, Nicholas II, Khodynka, Lenin's brother, Marx, Bolsheviks vs Mensheviks, Russo-Japanese War, Dogger Bank, Tsushima, Bloody Sunday, 1905 and the Duma, Alexei and Rasputin, WW1, Tannenberg, Nicholas in command, Rasputin's killing, February 1917, abdication, dual power, the sealed train, April Theses, July Days, Kornilov, October 1917, Winter Palace, Constituent Assembly, Brest-Litovsk, the Romanovs, the Kaiser's fall",
series='Zorbly Explains Russian Revolution',part=1,script=script,words=len(script.split()),voice='bm_george',voice_speed=1.05,
key_facts=["Sealed train left Zurich 9 April 1917 with Lenin and about 30 exiles; ~2,000 miles in 8 days; chalk line; toilet and smoking passes; arrived Finland Station 3/16 April (swissinfo, Moscow Times/Merridale)","Aurora fired a blank at 9:40 p.m.; the Winter Palace fell with few deaths; Eisenstein's storming is staged (RBTH, Russian Life)","Germany gave money that partly reached the Bolsheviks; channels and amounts unclear (Russian Life)","Khodynka 1896: officially 1,389 died in the crush","Russian Empire 1897 census ~125 million, about 80% peasants","Tannenberg Aug 1914: ~90,000+ Russian prisoners","Abdication 2/15 March 1917; Romanov rule 1613-1917 (304 years)","Constituent Assembly: Bolsheviks ~24%, dissolved after one day (Jan 1918)","Kaiser Wilhelm II abdicated 9 Nov 1918, one year and two days after 7 Nov 1917"],
category='27',chapters=ch,proven_by="OverSimplified: The Russian Revolution - OverSimplified (Part 1) (49,757,608 views, vidIQ Dec 19 2026) https://www.youtube.com/watch?v=Cqbleas1mmo",
recipe="OverSimplified-style history format with our own script in a new ink-and-watercolour look: the strangest true moment finished at t=0 (Germany sends its enemy's most dangerous man home in a sealed train), the question left open and paid off in the last minute (the Kaiser caught the germ too, 1 year and 2 days later), a new picture every ~3 s, subscribe ask at the midpoint tied to the train gag, every chapter ends on a turn, last line points to the Cold War film; title shape copies our 'How 1 Banknote Caught the King of France'",storyboard='none (unattended run)')
json.dump(m,open('meta.json','w'),indent=1,ensure_ascii=False)
open('list.txt','w').write(''.join(f"file 'ch{i}/final.mp4'\n" for i in range(1,8)))
print(round(off,1),ch,len(desc),m['words'])
