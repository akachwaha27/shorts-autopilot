import json,subprocess,os,re
W='/home/claude/xwork/20261228-prohibition';os.chdir(W)
dur=lambda f:float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout.strip())
T=["Chapter 1: The Smashing","Chapter 2: The Man on the Bicycle","Chapter 3: Half of One Percent","Chapter 4: The King of the Loopholes","Chapter 5: The Man in the Green Hat","Chapter 6: The Recipe","Chapter 7: The Bill"]
off=0;ch=[[0,"The brick with a warning"]];ph=[]
for i in range(1,8):
    p=json.load(open(f'ch{i}/phrases_shift.json'))
    ch.append([round(next(q['s'] for q in p if q['text'].startswith("The first round goes back"))-0.2,2) if i==1 else round(off,2),T[i-1]])
    for q in p: ph.append({'s':round(q['s']+off,2),'e':round(q['e']+off,2),'text':q['text'],'words':[[w,round(t+off,2)] for w,t in q['words']]})
    off+=dur(f'ch{i}/final.mp4')
json.dump(ph,open('phrases_all.json','w'))
f=lambda t:f"{int(t//3600):02d}:{int(t//60%60):02d}:{int(t%60):02d},{int(t*1000%1000):03d}"
open('captions.srt','w').write(''.join(f"{n}\n{f(q['s'])} --> {f(q['e'])}\n{q['text']}\n\n" for n,q in enumerate(ph,1)))
ts=lambda t:f"{int(t//60)}:{int(t%60):02d}"
desc="""Why did America ban alcohol for 13 years, and why did Prohibition fail? This animated Prohibition documentary follows the bar tab: Carry Nation's rocks, Wayne Wheeler's bicycle, wine bricks, whiskey prescriptions, George Remus robbing himself, Congress's own bootlegger, Al Capone, the poisoned alcohol of Christmas 1926, and the one boring thing that helped switch it all on and off.

"""+'\n'.join(f"{ts(a)} {b}" for a,b in ch)+"""

Sources:
https://www.smithsonianmag.com/history/wayne-b-wheeler-the-man-who-turned-off-the-taps-14783512/
https://www.smithsonianmag.com/history/during-prohibition-the-us-government-laced-industrial-alcohol-with-toxic-chemicals-around-10000-americans-died-from-drinking-the-poisoned-booze-180989991/
https://www.historynewsnetwork.org/article/127906
https://pmc.ncbi.nlm.nih.gov/articles/PMC1470475/
https://www.kansashistory.gov/kansapedia/carry-a-nation/15502
https://www.archives.gov/exhibits/american_originals/capone.html

The income tax did not cause Prohibition by itself: historians say it made the ban affordable, and that the Depression and the need for revenue did most to end it. The 10,000 deaths figure is an estimate. Real quotes are short and re-voiced; pictures are illustrations and every character is an original drawing. Watch "How Australia Lost a War to 20,000 Emus" on the channel next.

Music (edited to fit) by Kevin MacLeod (incompetech.com), licensed under Creative Commons: By Attribution 4.0 (creativecommons.org/licenses/by/4.0): MUSICLIST.
Sound: CC0 recordings (Kenney, rubberduck, OwlishMedia, StarNinjas and others) or made in code. Animated as a Stickman Character Explainer.

#prohibition #history #documentary"""
from sound import PLAN,M as MM
used=sorted({MM[m].replace('-',' ').title() for p in PLAN.values() for _,m,_ in p['sec']}); desc=desc.replace('MUSICLIST',', '.join(used))
script='\n'.join(re.sub(r'^@m\s+','',re.sub(r'^(\[\w+\]\s*)+','',l)) for i in range(1,8) for l in open(f'ch{i}/script.txt').read().splitlines() if l.strip())
m=dict(kind='long',format='story',title="Why America Banned Alcohol for 13 Years",description=desc,hashtags=['#prohibition','#history','#documentary'],
tags=['prohibition','prohibition documentary','why america banned alcohol','prohibition explained','1920s america','al capone','carry nation','wayne wheeler','bootleggers','speakeasy','wine brick','george remus','18th amendment','animated history','history documentary'],
pinned_comment="Be honest: when did you spot the envelope? 1913, the courtroom, or not until the end?",thumbnail_text="DO NOT MAKE WINE",style='Stickman B5 Character Explainer',engine='stickman-video-director',credits_used=0,
topic="Prohibition (1830-1936), told as a bar tab and a riddle: one boring thing (the income tax) helped switch Prohibition on in 1913 and off in 1933, framed by the grape brick whose warning label told buyers exactly how to make wine",
series='Zorbly Explains',script=script,words=len(script.split()),voice='Kokoro af_bella (speed 1.0); quoted lines am_fenrir',voice_speed=1.0,
key_facts=["Wine bricks warned buyers not to leave the dissolved juice in a cool cupboard for 21 days, or it would turn into wine (Smithsonian)","Before 1913 liquor taxes supplied up to 40 percent of federal revenue (Okrent, Smithsonian)","Intoxicating = over 0.5 percent alcohol; Volstead Act veto overridden 28 October 1919 (US Senate)","About 11 million whiskey prescriptions a year (Atlas Obscura)","Izzy Einstein and Moe Smith: 4,932 arrests, 1920-25 (Smithsonian)","George Cassiday made about 25 deliveries a day inside Congress (US Senate)","Christmas 1926: at least 23 dead and 89 in hospital in New York (Smithsonian)","Federal alcohol taxes: $483 million in 1919, $8.7 million in 1932 (Census data)","Utah became the 36th state to ratify repeal on 5 December 1933 at 3:32 pm local time (History.com)","Pierre du Pont, 1936: 'I acknowledge my mistake' (Okrent, HNN)"],
category='27',chapters=ch,proven_by="OverSimplified: Prohibition - OverSimplified (59,039,308 views, vidIQ Dec 28 2026) https://www.youtube.com/watch?v=AAGIi62-sAU",
recipe="Proven-story documentary with our own frame: a riddle opened at 0:47 ('it's going to walk right past you, see if you can spot it') paid off in the last 25 %, with the answer hiding in plain sight twice; a bar tab as the running causal chain; the opening label becomes the last line; title shape 'Why X for N Years' (title.py 100 with thumb DO NOT MAKE WINE)",storyboard='none (unattended run)')
json.dump(m,open('meta.json','w'),indent=1,ensure_ascii=False)
open('list.txt','w').write(''.join(f"file 'ch{i}/final.mp4'\n" for i in range(1,8)))
print(round(off,1),ch,len(desc),m['words'])
