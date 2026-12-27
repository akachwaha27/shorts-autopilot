import json,subprocess,os,re
W='/home/claude/xwork/20261227-apollo-11';os.chdir(W)
dur=lambda f:float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout.strip())
T=["Chapter 1: The Promise","Chapter 2: The Hatch","Chapter 3: The List","Chapter 4: The Leak","Chapter 5: The Puff of Air","Chapter 6: Two and a Half Hours","Chapter 7: The Switch"]
off=0;ch=[[0,"The broken switch on the Moon"]];ph=[]
for i in range(1,8):
    p=json.load(open(f'ch{i}/phrases_shift.json'))
    ch.append([round(next(q['s'] for q in p if q['text'].startswith("And it starts with a president"))-0.7,2) if i==1 else round(off,2),T[i-1]])
    for q in p: ph.append({'s':round(q['s']+off,2),'e':round(q['e']+off,2),'text':q['text'],'words':[[w,round(t+off,2)] for w,t in q['words']]})
    off+=dur(f'ch{i}/final.mp4')
json.dump(ph,open('phrases_all.json','w'))
f=lambda t:f"{int(t//3600):02d}:{int(t//60%60):02d}:{int(t%60):02d},{int(t*1000%1000):03d}"
open('captions.srt','w').write(''.join(f"{n}\n{f(q['s'])} --> {f(q['e'])}\n{q['text']}\n\n" for n,q in enumerate(ph,1)))
ts=lambda t:f"{int(t//60)}:{int(t%60):02d}"
desc="""Why did Apollo 11 almost not come home? This animated Apollo 11 documentary follows the first Moon landing as a chain of seven links: Kennedy's promise, the Apollo 1 hatch, a handwritten list of computer alarms, a rocket leak plugged with ice, a puff of air, the last seconds of fuel, and the broken switch that could have left Neil Armstrong and Buzz Aldrin on the Moon.

"""+'\n'.join(f"{ts(a)} {b}" for a,b in ch)+"""

Sources:
https://www.nasa.gov/history/alsj/a11/a11.landing.html
https://www.nasa.gov/wp-content/uploads/static/history/alsj/a11/a11.posteva.html
https://www.smithsonianmag.com/smart-news/buzz-aldrin-used-this-humble-felt-tip-pen-to-save-the-apollo-ii-astronauts-it-just-sold-for-more-than-850000-180989142/
https://www.archives.gov/files/presidential-libraries/events/centennials/nixon/images/exhibit/rn100-6-1-2.pdf
https://www.nasa.gov/missions/apollo/55-years-ago-tragedy-on-the-launch-pad
https://www.space.com/34135-jack-garman-apollo-11-obituary.html

Nobody knows for certain which astronaut bumped the switch, and NASA's chief historian believed Mission Control would have worked hard to find another way to close the circuit. Real quotes are short and re-voiced. Documents and scenes on screen are illustrations, and every character is an original drawing. Watch "How 1 Button Blew Up Chernobyl" on the channel next.

Music (edited to fit) by Kevin MacLeod (incompetech.com), licensed under Creative Commons: By Attribution 4.0 (creativecommons.org/licenses/by/4.0): MUSICLIST.
Sound: CC0 recordings (Kenney, rubberduck, OwlishMedia, StarNinjas and others) or made in code. Animated in an embroidered mission-patch style.

#apollo11 #moonlanding #documentary"""
from sound import PLAN,M as MM
used=sorted({MM[m].replace('-',' ').title() for p in PLAN.values() for _,m,_ in p['sec']}); desc=desc.replace('MUSICLIST',', '.join(used))
script='\n'.join(re.sub(r'^@m\s+','',re.sub(r'^(\[\w+\]\s*)+','',l)) for i in range(1,8) for l in open(f'ch{i}/script.txt').read().splitlines() if l.strip())
m=dict(kind='long',format='story',title="Why Apollo 11 Almost Didn't Come Home",description=desc,hashtags=['#apollo11','#moonlanding','#documentary'],
tags=['apollo 11','apollo 11 documentary','moon landing','first moon landing','apollo 11 explained','neil armstrong','buzz aldrin','michael collins','1202 alarm','apollo 1','margaret hamilton','lunar module','space race','animated history','history documentary'],
pinned_comment="Seven links in the chain. Which one would have scared you the most: the alarm, the fuel, or the broken switch?",thumbnail_text="STUCK?",style='Embroidered Mission Patch (our own code: satin-stitch thread and stitched borders on navy twill, patch red / gold / cream)',credits_used=0,
topic="Apollo 11 as Michael Collins's 'long and fragile daisy chain of events': seven links (promise, hatch, list, leak, puff of air, fuel, switch), each held by somebody little known (Koos, Garman, Hamilton, Laning, the pad crew), framed by the broken engine-arm switch found on the cabin floor and the felt-tip pen that pushed it in, sold in July 2026 for $857,600",
series='Zorbly Explains',script=script,words=len(script.split()),voice='Kokoro af_heart (speed 0.94); quoted lines am_michael',voice_speed=0.94,
key_facts=["The engine-arm breaker knob was reported broken at 112:56 mission time; Houston asked to leave it open until needed (Apollo Lunar Surface Journal)","The pen and the switch sold for $857,600 at Sotheby's in July 2026 (Smithsonian Magazine)","Safire's memo 'In Event of Moon Disaster' is dated 18 July 1969 (National Archives)","Apollo 1 fire, 27 January 1967: Grissom, White, Chaffee; inward-opening hatch, pure oxygen (NASA)","5 July 1969 simulation: alarm 1201, wrong abort, then Garman's handwritten list (Monash, Space.com)","1202 alarm at 102:38:26; 'We're go on that alarm' 27 s later","The Eagle landed about 4 miles long; air left in the tunnel was one cause (Kranz)","Luna 15 crashed at 15:50 UT on 21 July, about two hours before the Eagle's liftoff (Jodrell Bank)","Splashdown 24 July 1969"],
category='27',chapters=ch,proven_by="Dhruv Rathee: The Apollo 11 Moon Landing Mystery | Neil Armstrong (38,117,044 views, vidIQ Dec 27 2026) https://www.youtube.com/watch?v=TTGczb8uLA0",
recipe="Proven-story documentary with our own frame: a broken switch at 0:00 and a withheld fix ('you've probably got one in a drawer at home') paid off 20 minutes later; Collins's daisy chain as seven links; each close call held by one unknown person; the unread disaster speech as a shadow; title shape 'Why X Almost Didn't Y' (title.py 100 with thumb STUCK?)",storyboard='none (unattended run)')
json.dump(m,open('meta.json','w'),indent=1,ensure_ascii=False)
open('list.txt','w').write(''.join(f"file 'ch{i}/final.mp4'\n" for i in range(1,8)))
print(round(off,1),ch,len(desc),m['words'])
