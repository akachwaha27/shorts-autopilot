import json,subprocess,os,re
W='/home/claude/xwork/20261226-chernobyl';os.chdir(W)
dur=lambda f:float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout.strip())
T=["Chapter 1: The Stop Button","Chapter 2: The Phone Call","Chapter 3: Thirty Megawatts","Chapter 4: Three Point Six","Chapter 5: A Beautiful Saturday","Chapter 6: The People Who Went In","Chapter 7: The Truth About the Button"]
off=0;ch=[[0,"The button that blew up a reactor"]];ph=[]
for i in range(1,8):
    p=json.load(open(f'ch{i}/phrases_shift.json'))
    ch.append([round(next(q['s'] for q in p if q['text'].startswith("It starts in a town"))-0.7,2) if i==1 else round(off,2),T[i-1]])
    for q in p: ph.append({'s':round(q['s']+off,2),'e':round(q['e']+off,2),'text':q['text'],'words':[[w,round(t+off,2)] for w,t in q['words']]})
    off+=dur(f'ch{i}/final.mp4')
json.dump(ph,open('phrases_all.json','w'))
f=lambda t:f"{int(t//3600):02d}:{int(t//60%60):02d}:{int(t%60):02d},{int(t*1000%1000):03d}"
open('captions.srt','w').write(''.join(f"{n}\n{f(q['s'])} --> {f(q['e'])}\n{q['text']}\n\n" for n,q in enumerate(ph,1)))
ts=lambda t:f"{int(t//60)}:{int(t%60):02d}"
desc="""How did Chernobyl really explode? This animated Chernobyl documentary follows the emergency stop button, AZ-5, that helped blow up reactor 4 on April 26, 1986: the secret flaw in the control rods, the safety test, the phone call that delayed it, the night shift, Pripyat, the three divers, the roof, and the day the button was used again.

"""+'\n'.join(f"{ts(a)} {b}" for a,b in ch)+"""

Sources:
https://pub.iaea.org/MTCD/publications/PDF/Pub913e_web.pdf
https://world-nuclear.org/information-library/safety-and-security/safety-of-plants/chernobyl-accident
https://chnpp.gov.ua/en/42-about/accident-of-1986/528-2012-02-01-08-01-38528
https://sverigesradio.se/artikel/25-years-after-chernobyl-how-sweden-found-out
https://www.who.int/news/item/05-09-2005-chernobyl-the-true-scale-of-the-accident
https://www.themoscowtimes.com/2000/12/15/one-button-ends-a-nightmare-a256631

Why the button was pressed, and who insisted on the test, is still disputed: witnesses disagree, and Anatoly Dyatlov denied some accounts until his death. The long-term death toll is disputed too. In 1986 Ukraine and Lithuania were part of the Soviet Union. Documents and scenes on screen are illustrations, and every character is an original drawing. Watch "How 2 Words Helped Sink the Titanic" on the channel next.

Music (edited to fit) by Kevin MacLeod (incompetech.com), licensed under Creative Commons: By Attribution 4.0 (creativecommons.org/licenses/by/4.0): Darkest Child, Investigations, Volatile Reaction, Decisions, Teller of the Tales, Morning, Impact Moderato, Easy Lemon, Cipher, Heartbreaking, Carefree, Sneaky Snitch, Ambler, Hitman, Five Armies, Temple of the Manes.
Sound: CC0 recordings (Kenney, rubberduck, OwlishMedia, StarNinjas and others) or made in code. Animated in a 1980s screenprint-poster style.

#chernobyl #history #documentary"""
script='\n'.join(re.sub(r'^@m\s+','',re.sub(r'^(\[\w+\]\s*)+','',l)) for i in range(1,8) for l in open(f'ch{i}/script.txt').read().splitlines() if l.strip())
m=dict(kind='long',format='story',title='How 1 Button Blew Up Chernobyl',description=desc,hashtags=['#chernobyl','#history','#documentary'],
tags=['chernobyl','chernobyl documentary','how chernobyl exploded','chernobyl explained','chernobyl disaster','az-5','rbmk reactor','pripyat','reactor 4','chernobyl divers','leonid toptunov','elephants foot','animated history','history documentary','zorbly explains'],
pinned_comment="Seven links in the chain. If you could go back and break just ONE of them, which one would you pick?",thumbnail_text="DON'T PRESS",style='Soviet Screenprint (1980s poster look, our own code: flat matte inks on bone paper, printed-line shade, brick red / petrol / ochre)',credits_used=0,
topic="Chernobyl, 1983-2000, framed by the AZ-5 stop button that helped blow the reactor up and was used again on 15 December 2000; a chain of seven human links: the secret (rod effect seen in Dec 1983), the signature, the phone call, keeping going, the button, the wrong number (3.6), the silence; Toptunov (25, two months in the job), Khodemchuk, Pravyk, Vorobyov, the Pripyat wedding, Cliff Robinson's shoe, Ananenko/Bespalov/Baranov, 3,828 men on the roof, the 1992 report",
series='Zorbly Explains',script=script,words=len(script.split()),voice='Kokoro bf_emma (speed 0.92); quoted lines bm_lewis',voice_speed=0.92,
key_facts=["AZ-5 pressed at 1:23:40 am, 26 April 1986; power excursion signals 3 s later; explosions at about 1:23:46-47 (World Nuclear Association; Dyatlov)","The positive scram effect was seen in Dec 1983 at Ignalina 1 and Chernobyl 4 (Chernobyl NPP); the chief designer said changes would follow: 'He made no such changes' (IAEA INSAG-7)","Rods needed 18 s to go in; later cut to 12 s, plus a fast system (WNA)","Test delayed about nine hours at the request of the Kyiv grid controller","Leonid Toptunov, 25, two months as senior reactor operator","Dosimeters at hand went off scale at 3.6 roentgen an hour; roof levels were in the thousands","Forsmark, Sweden, 28 April: a worker's shoe showed reactor isotopes (Swedish Radio)","Three men opened the valves on foot in knee-deep water and survived","3,828 men cleared the roof, 40 s to 2 min each","2 killed by the explosions, 28 of acute radiation syndrome in 1986; WHO 2005: up to 4,000 eventual deaths, disputed","Unit 3 stopped with AZ-5 on 15 Dec 2000 at 13:17"],
category='27',chapters=ch,proven_by="Dhruv Rathee: Chernobyl Nuclear Disaster | Why it happened? (19,414,828 views, vidIQ Dec 26 2026) https://www.youtube.com/watch?v=t_cSk9tQQkk ; also Kyle Hill: The Elephant's Foot - Corpse of Chernobyl (20,015,703 views) https://www.youtube.com/watch?v=hIWu8rbWLGo",
recipe="Proven-story documentary with our own frame: one object (the stop button) opens the film as a paradox and closes it 23 minutes later when the same command finally works; physics in three home objects (kettle, bicycle wheel, brake pedal); seven human links instead of a lecture; legends corrected as reveals (the 'divers' lived); title shape 'How 1 X Did Y' (title.py 100 with thumb DON'T PRESS)",storyboard='none (unattended run)')
json.dump(m,open('meta.json','w'),indent=1,ensure_ascii=False)
open('list.txt','w').write(''.join(f"file 'ch{i}/final.mp4'\n" for i in range(1,8)))
print(round(off,1),ch,len(desc),m['words'])
