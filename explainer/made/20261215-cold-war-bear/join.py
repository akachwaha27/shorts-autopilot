import json,subprocess,os,re
W='/home/claude/xwork/20261215-cold-war-bear';os.chdir(W)
dur=lambda f:float(subprocess.run(['ffprobe','-v','error','-select_streams','v:0','-show_entries','stream=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout.strip())
T=["Chapter 1: Friends for Five Minutes","Chapter 2: The City That Was an Island","Chapter 3: Duck and Cover","Chapter 4: Beep","Chapter 5: The Wall","Chapter 6: Thirteen Days","Chapter 7: Black Saturday"]
off=0;ch=[[0,"A bear at the fence"]];ph=[];srt=[]
for i in range(1,8):
    p=json.load(open(f'ch{i}/phrases_shift.json'))
    if i==1: ch.append([round(next(q['s'] for q in p if q['text'].startswith('But it starts with'))-0.1,2),T[0]])
    else: ch.append([round(off,2),T[i-1]])
    for q in p: ph.append({'s':round(q['s']+off,2),'e':round(q['e']+off,2),'text':q['text'],'words':[[w,round(t+off,2)] for w,t in q['words']]})
    off+=dur(f'ch{i}/final.mp4')
json.dump(ph,open('phrases_all.json','w'))
f=lambda t:f"{int(t//3600):02d}:{int(t//60%60):02d}:{int(t%60):02d},{int(t*1000%1000):03d}"
open('captions.srt','w').write(''.join(f"{n}\n{f(q['s'])} --> {f(q['e'])}\n{q['text']}\n\n" for n,q in enumerate(ph,1)))
ts=lambda t:f"{int(t//60)}:{int(t%60):02d}"
desc="""How did a bear almost start World War 3? This animated Cold War documentary explains the whole story, from the 1945 handshake and the Berlin Airlift to the Berlin Wall, the Cuban Missile Crisis and the night in October 1962 when the wrong alarm rang.

"""+'\n'.join(f"{ts(a)} {b}" for a,b in ch)+"""

Sources:
https://military.com/off-duty/how-one-black-bear-almost-set-off-world-war-iii-during-cold-war.html
https://history.state.gov/milestones/1961-1968/cuban-missile-crisis
https://ahf.nuclearmuseum.org/ahf/history/nuclear-close-calls-cuban-missile-crisis
https://airandspace.si.edu/stories/editorial/supplying-city-air-berlin-airlift
https://www.history.com/articles/berlin-wall-construction
https://www.smithsonianmag.com/history/there-never-was-such-a-thing-as-a-red-phone-in-the-white-house-1129598/

The bear story comes from Scott Sagan's book The Limits of Safety. Accounts of submarine B-59 and some death tolls differ, and the film says so. Characters and scenes are original illustrations. Watch "How One Wrong Turn Started World War 1" on the channel next. Animated in a Mid-century Cartoon style.

#coldwar #history #documentary"""
script='\n'.join(re.sub(r'^(\[\w+\]\s*)+','',l) for i in range(1,8) for l in open(f'ch{i}/script.txt').read().splitlines() if l.strip())
m=dict(kind='long',format='story',title='How a Bear Almost Started World War 3',description=desc,hashtags=['#coldwar','#history','#documentary'],
tags=['cold war','cold war explained','cuban missile crisis','how a bear almost started world war 3','volk field bear','berlin airlift','berlin wall','vasily arkhipov','u-2 incident','sputnik','checkpoint charlie','cold war documentary','animated history','history documentary','zorbly explains'],
pinned_comment="Which close call scares you most: the bear, the lost U-2 pilot, or the submarine? And would you have said no, like Arkhipov?",thumbnail_text='WRONG ALARM',style='Mid-century Cartoon (1950s print palette: powder blue vs tomato)',
topic='The Cold War 1945-1963, framed by the Duluth bear / Volk Field false alarm of 25 October 1962 (Elbe, Great Seal bug, Berlin Airlift, Korea, H-bomb, Sputnik, Project A119, Khrushchev and Disneyland, U-2, Bay of Pigs, Berlin Wall, Checkpoint Charlie, Tsar Bomba, Cuban Missile Crisis, Maultsby, Anderson, B-59 / Arkhipov, hotline)',
series='Zorbly Explains Cold War',part=1,script=script,words=len(script.split()),voice='bm_george',voice_speed=1.08,
key_facts=["25 Oct 1962, about midnight: a guard at Duluth shot at a figure on the fence; at Volk Field the wrong alarm sent pilots to nuclear-armed jets; an officer drove onto the runway to stop them; the intruder was reported as a bear (Sagan; military.com)","Berlin Airlift: 278,228 flights, 2.3 million tons, ~23 tons of candy (af.mil, Smithsonian)","1,383 flights over Easter 1949 (Smithsonian)","Korean War deaths: estimates from over 2 million to nearly 5 million, more than half civilians (history.com)","Project A119, 1958 (history.com)","Tsar Bomba ~50 Mt, 8 km fireball, cloud 60-70 km (RFE/RL)","158 Soviet nuclear warheads in Cuba (FAS)","B-59: accounts differ; Arkhipov's refusal is the best-known version (Nuclear Museum, USNI)","Jupiters left Turkey in April 1963 (State Dept)","Messages took up to 12 hours; the hotline was a teletype (Smithsonian)"],
category='27',chapters=ch,proven_by="OverSimplified: The Cold War - OverSimplified (Part 1) (70M views, glasp.co Dec 15 2026) https://www.youtube.com/watch?v=I79TpDe3t2g",
recipe="OverSimplified-style history format with our own script and 1950s-print look: cold open on the strangest true fact finished at t=0 (a bear on the fence), left unfinished and paid off in chapter 6; one question asked at 0:53 and answered in the last minute; a new picture every ~2.7 s; subscribe ask at 7:00-ish inside a joke; every chapter ends on a turn",storyboard='none (unattended run)')
json.dump(m,open('meta.json','w'),indent=1,ensure_ascii=False)
open('list.txt','w').write(''.join(f"file 'ch{i}/final.mp4'\n" for i in range(1,8)))
print(round(off,1),ch,len(desc),m['words'])
