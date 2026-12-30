import json,subprocess,os,re
W='/home/claude/xwork/20261230-pig-war';os.chdir(W)
dur=lambda f:float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout.strip())
T=["Chapter 1: One Lazy Sentence","Chapter 2: All Quiet","Chapter 3: The Pig","Chapter 4: The Wrong General","Chapter 5: The Order to Land","Chapter 6: The Politest War on Earth","Chapter 7: The Second Order"]
off=0;ch=[[0,"This pig is about to eat a potato"]];ph=[]
for i in range(1,8):
    p=json.load(open(f'ch{i}/phrases_shift.json'))
    ch.append([round(next(q['s'] for q in p if q['text'].startswith("Washington, D.C."))-0.12,2) if i==1 else round(off,2),T[i-1]])
    for q in p: ph.append({'s':round(q['s']+off,2),'e':round(q['e']+off,2),'text':q['text'],'words':[[w,round(t+off,2)] for w,t in q['words']]})
    off+=dur(f'ch{i}/final.mp4')
json.dump(ph,open('phrases_all.json','w'))
f=lambda t:f"{int(t//3600):02d}:{int(t//60%60):02d}:{int(t%60):02d},{int(t*1000%1000):03d}"
open('captions.srt','w').write(''.join(f"{n}\n{f(q['s'])} --> {f(q['e'])}\n{q['text']}\n\n" for n,q in enumerate(ph,1)))
ts=lambda t:f"{int(t//60)}:{int(t%60):02d}"
desc="""How did one pig almost start a war between the United States and Britain in 1859? This animated Pig War documentary follows the real chain of dominoes on San Juan Island: a lazy sentence in a treaty, 1,369 sheep, a sheriff's midnight ram raid, a potato patch, General Harney, Captain Pickett, five warships, and Geoffrey Hornby, the captain who was ordered to land the troops and didn't.

"""+'\n'.join(f"{ts(a)} {b}" for a,b in ch)+"""

Sources:
https://www.nps.gov/sajh/learn/historyculture/the-pig-war.htm
https://www.sos.wa.gov/sites/default/files/2025-05/SL_unitedmessage1860.pdf
https://bcgenesis.uvic.ca/V59031.html
https://www.historylink.org/File/5037
https://www.nps.gov/people/jimmie-pickett.htm
https://history.state.gov/historicaldocuments/frus1872p2v5/d156

Sources disagree on some numbers (Pickett's men are given as 64 or 66; the British guns as 52 or 167), and the most famous lines, including the "squabble about a pig", have no 1859 record that we could find; the film says so. Quoted lines are short and re-voiced. Documents and scenes on screen are illustrations, and every character is an original drawing. San Juan Island is part of the traditional lands of the Coast Salish peoples. Watch "How Australia Lost a War to 20,000 Emus" on the channel next.

Music (edited to fit) by Kevin MacLeod (incompetech.com), licensed under Creative Commons: By Attribution 4.0 (creativecommons.org/licenses/by/4.0): MUSICLIST.
Sound: CC0 recordings (Kenney, rubberduck, OwlishMedia, StarNinjas and others) or made in code. Animated in a hand-coded stickman slice-of-life style.

#pigwar #history #documentary"""
from sound import PLAN,M as MM
used=sorted({MM[m].replace('-',' ').title() for p in PLAN.values() for _,m,_ in p['sec']}); desc=desc.replace('MUSICLIST',', '.join(used))
script='\n'.join(re.sub(r'^@[mb]\s+','',re.sub(r'^(\[\w+\]\s*)+','',l)) for i in range(1,8) for l in open(f'ch{i}/script.txt').read().splitlines() if l.strip())
m=dict(kind='long',format='story',title="How 1 Pig Almost Started a War in 1859",description=desc,hashtags=['#pigwar','#history','#documentary'],
tags=['pig war','the pig war','pig war 1859','san juan island','us vs britain','george pickett','hornby','weird wars','funny history','strange history','animated history','history documentary','stickman history','oregon treaty','true story'],
pinned_comment="Hornby was ordered to land the troops and didn't. Hero, or a captain who disobeyed an order? What would you have done?",thumbnail_text="5 WARSHIPS FOR THIS?",style='Stickman B10 Slice of Life (warm island branch: faceless soft-white stick people, big-eyed pig, Pacific Northwest light)',engine='stickman-video-director',credits_used=0,
topic="The Pig War (San Juan Island, 1846-1872), framed by the order to land troops that Captain Geoffrey Hornby did not carry out, and by the second order Captain George Pickett met at Gettysburg; ten dominoes with the pig as number six; Griffin's 'All quiet' journal; Marcy's letter; the Coast Salish shell bank; Jimmie Pickett",
series='Zorbly Explains',script=script,words=len(script.split()),voice='Kokoro bm_daniel (speed 0.94); quoted lines am_fenrir (American) and bm_lewis (British)',voice_speed=0.94,
key_facts=["Oregon Treaty signed 15 June 1846; the pig was shot 15 June 1859 (Smithsonian, NPS)","The treaty's 'middle of the channel' fits both Haro and Rosario Strait (NPS)","Belle Vue farm began in December 1853 with 1,369 sheep (NPS)","March 1855: 34 rams lost in the sheriff's raid; the Company claimed nearly 3,000 pounds (Washington Secretary of State scans)","Douglas ordered Hornby on 2 August 1859 to land troops for a joint occupation; Hornby 'did not deem it advisable' (BC Genesis)","31 August 1859: 461 American soldiers (NPS); five British warships with 167 guns by one count (HistoryLink)","Kaiser Wilhelm I ruled for the Haro line on 21 October 1872 (FRUS)","The name 'Pig War' was first printed in 1958 (BC Studies)"],
category='27',chapters=ch,proven_by="OverSimplified: The Pig War - OverSimplified (40,485,779 views, vidIQ Dec 30 2026) https://www.youtube.com/watch?v=QLq6GEiHqR8",
recipe="Proven-story documentary with our own frame: the pig at 0:00, 'the order was given, somebody just didn't obey it' opened at 0:23 and paid at 55%; ten dominoes with the pig as number SIX; a two-word journal as running gag and last line; famous quotes honestly debunked; title shape 'How 1 X Almost Started Y' (title.py 100 with thumb 5 WARSHIPS FOR THIS?)",storyboard='none (unattended run)')
json.dump(m,open('meta.json','w'),indent=1,ensure_ascii=False)
open('list.txt','w').write(''.join(f"file 'ch{i}/final.mp4'\n" for i in range(1,8)))
print(round(off,1),ch,len(desc),m['words'])
