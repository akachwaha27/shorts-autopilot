import json,subprocess,os,re
W='/home/claude/xwork/20261221-emu-war';os.chdir(W)
dur=lambda f:float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout.strip())
T=["Chapter 1: The Promise","Chapter 2: Grow More Wheat","Chapter 3: The Invasion","Chapter 4: The First Shot","Chapter 5: The Emus Fight Back","Chapter 6: The Farce","Chapter 7: Who Won?"]
off=0;ch=[[0,"The war Australia lost to birds"]];ph=[]
for i in range(1,8):
    p=json.load(open(f'ch{i}/phrases_shift.json'))
    ch.append([round(next(q['s'] for q in p if q['text'].startswith("It's 1918"))-0.2,2) if i==1 else round(off,2),T[i-1]])
    for q in p: ph.append({'s':round(q['s']+off,2),'e':round(q['e']+off,2),'text':q['text'],'words':[[w,round(t+off,2)] for w,t in q['words']]})
    off+=dur(f'ch{i}/final.mp4')
json.dump(ph,open('phrases_all.json','w'))
f=lambda t:f"{int(t//3600):02d}:{int(t//60%60):02d}:{int(t%60):02d},{int(t*1000%1000):03d}"
open('captions.srt','w').write(''.join(f"{n}\n{f(q['s'])} --> {f(q['e'])}\n{q['text']}\n\n" for n,q in enumerate(ph,1)))
ts=lambda t:f"{int(t//60)}:{int(t%60):02d}"
desc="""How did Australia lose a war to 20,000 emus? This animated Emu War documentary tells the true story of 1932: broke soldier settlers in Western Australia, a broken government promise, two Lewis machine guns, 10,000 rounds, Major Meredith, and the birds that made fools of all of them.

"""+'\n'.join(f"{ts(a)} {b}" for a,b in ch)+"""

Sources:
https://en.wikipedia.org/wiki/Emu_War
https://historichansard.net/senate/1932/19321118_senate_13_137/
https://www.nma.gov.au/defining-moments/resources/soldier-settlement
https://press-files.anu.edu.au/downloads/press/p223611/pdf/ch056.pdf
https://www.harbourtrust.gov.au/discover-and-learn/harbour-history/historical-people-and-landmarks/brigadier-gwynydd-meredith/
https://inherit.dplh.wa.gov.au/public/inventory/printsinglerecord/d74c676f-9a29-4b73-89f4-9d81cc6f8060

It was never a declared war: the "army" was three men sent at the farmers' request. Kill counts come from Major Meredith's own report and are disputed, and accounts differ on details such as the size of the flock at the dam and the speed of the truck. Newspapers, letters and signs on screen are illustrations. Every character and scene is an original drawing. Watch "How a Bear Almost Started World War 3" on the channel next.

Music (edited to fit) by Kevin MacLeod (incompetech.com), licensed under Creative Commons: By Attribution 4.0 (creativecommons.org/licenses/by/4.0): Marty Gots a Plan, Sneaky Snitch, Investigations, Scheming Weasel (faster version), Heartbreaking, Morning, Decisions, Hitman, Sneaky Adventure, Jaunty Gumption, Meatball Parade, Teller of the Tales, Easy Lemon, Carefree, Quirky Dog, Volatile Reaction, Darkest Child, Merry Go, Impact Moderato.
Sound: horse gallops adapted by congusbongus (CC BY 4.0, opengameart.org); Nature Sounds Pack by Antoine Goumain (CC BY 4.0, opengameart.org); other effects CC0 or made in code. Animated in a stickman slice-of-life style.

#emuwar #history #documentary"""
script='\n'.join(re.sub(r'^@m\s+','',re.sub(r'^(\[\w+\]\s*)+','',l)) for i in range(1,8) for l in open(f'ch{i}/script.txt').read().splitlines() if l.strip())
m=dict(kind='long',format='story',title='How Australia Lost a War to 20,000 Emus',description=desc,hashtags=['#emuwar','#history','#documentary'],
tags=['emu war','the great emu war','emu war documentary','australia emu war','emu war 1932','australian history','major meredith','lewis gun','emus','soldier settlement','western australia','weird history','animated history','history documentary','zorbly explains'],
pinned_comment="Honest question: whose fault was the Emu War? The farmers, the politicians, or the emus?",thumbnail_text='ARMY 0 BIRDS 1',style='Stickman B10 Slice of Life',engine='stickman-video-director',credits_used=0,
topic="The Emu War, Western Australia 1932, framed by the promise made to 5,000 soldier settlers and the riddle 'one of the two sides is gone, and it isn't the emus' (the town of Campion, struck off the map in 1972): soldier settlement, Grow More Wheat 1930, the wheat strike, the 20,000 emus, boys on bicycles, Pearce's deal, Meredith, the dam ambush and the jam, the truck, Thorby's farce question, the telegram, the second campaign (986 birds, 9,860 rounds), O'Leary's letter, bounties, the 1933 secession vote, a domino replay",
series='Zorbly Explains',script=script,words=len(script.split()),voice='Kokoro af_heart (speed 0.95); quoted lines bm_lewis',voice_speed=0.95,
key_facts=["Two Lewis guns, 10,000 rounds, three soldiers from 2 Nov 1932 (Wikipedia, Harbour Trust)","4 Nov 1932 dam ambush: gun jammed after 12 birds (Wikipedia)","Thorby, 8 Nov 1932: 'who is responsible for this farce, and who is footing the bill?' (Hansard)","986 birds claimed with 9,860 rounds; disputed (Wikipedia, PopSci)","More than 5,000 soldier settlers in WA, about 3,500 left by 1929 (National Museum of Australia)","Record 213.6 million bushel crop, promised 48 pence, about 20 pence by Sept 1931 (ANU Press)","57,034 bounties in six months of 1934","Secession vote 8 April 1933: 66.23% yes","Campion townsite cancelled 24 Nov 1972; only railway ballast remains (Heritage Council WA)"],
category='27',chapters=ch,proven_by="OverSimplified: Emu War - OverSimplified (Mini-Wars #4) (29,026,971 views, vidIQ Dec 21 2026) https://www.youtube.com/watch?v=BXpu6tbFCsI",
recipe="Proven-story documentary with our own frame: absurd true statement at t=0 (ARMY vs BIRDS), a riddle opened at 0:28 (one side is gone, and it isn't the emus) and answered in the last 90 s, a causal chain replayed as dominoes, a running gag (the restaurant) that becomes the last line, boys on bicycles as the yardstick, a second voice for real 1932 quotes, a picture every ~2 s; title shape 'How X Lost a War to N Y' (title.py 94)",storyboard='none (unattended run)')
json.dump(m,open('meta.json','w'),indent=1,ensure_ascii=False)
open('list.txt','w').write(''.join(f"file 'ch{i}/final.mp4'\n" for i in range(1,8)))
print(round(off,1),ch,len(desc),m['words'])
