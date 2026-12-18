import json,subprocess,os,re
W='/home/claude/xwork/20261218-american-revolution';os.chdir(W)
dur=lambda f:float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout.strip())
T=["Chapter 1: A Very Expensive Win","Chapter 2: Snowballs, Then Tea","Chapter 3: Two Lanterns","Chapter 4: The Man in the Uniform","Chapter 5: Signing Your Own Death Warrant","Chapter 6: Christmas Night","Chapter 7: The World Turned Upside Down"]
off=0;ch=[[0,"342 chests of the cheapest tea in America"]];ph=[]
for i in range(1,8):
    p=json.load(open(f'ch{i}/phrases_shift.json'))
    ch.append([round(next(q['s'] for q in p if q['text'].startswith("It's 1763"))-0.1,2) if i==1 else round(off,2),T[i-1]])
    for q in p: ph.append({'s':round(q['s']+off,2),'e':round(q['e']+off,2),'text':q['text'],'words':[[w,round(t+off,2)] for w,t in q['words']]})
    off+=dur(f'ch{i}/final.mp4')
json.dump(ph,open('phrases_all.json','w'))
f=lambda t:f"{int(t//3600):02d}:{int(t//60%60):02d}:{int(t%60):02d},{int(t*1000%1000):03d}"
open('captions.srt','w').write(''.join(f"{n}\n{f(q['s'])} --> {f(q['e'])}\n{q['text']}\n\n" for n,q in enumerate(ph,1)))
ts=lambda t:f"{int(t//60)}:{int(t%60):02d}"
desc="""Why did the American Revolution start with people throwing away the cheapest tea in America? This animated American Revolution documentary explains the Boston Tea Party, the Stamp Act, Lexington and Concord, the Declaration of Independence, Washington crossing the Delaware and the surrender at Yorktown.

"""+'\n'.join(f"{ts(a)} {b}" for a,b in ch)+"""

Sources:
https://www.history.com/articles/boston-tea-party
https://www.battlefields.org/learn/articles/guns-ticonderoga
https://www.battlefields.org/learn/battles/trenton
https://www.history.com/this-day-in-history/october-19/victory-at-yorktown
https://founders.archives.gov/documents/Adams/04-01-02-0087
https://www.monticello.org/slavery/

Numbers are commonly cited historians' figures and some are estimates (casualties, copies of Common Sense, Valley Forge deaths). A few famous moments (von Steuben's swearing, the tune at Yorktown, Lord North's and King George's words) come from later accounts, and the film says so. Characters, scenes and signs are original illustrations. Watch "How 1 Banknote Caught the King of France" on the channel next. Animated in the Flat-Vector style.

#americanrevolution #history #documentary"""
script='\n'.join(re.sub(r'^(\[\w+\]\s*)+','',l) for i in range(1,8) for l in open(f'ch{i}/script.txt').read().splitlines() if l.strip())
m=dict(kind='long',format='story',title='How 342 Chests of Tea Started the American Revolution',description=desc,hashtags=['#americanrevolution','#history','#documentary'],
tags=['american revolution','american revolution documentary','boston tea party','revolutionary war','george washington','declaration of independence','paul revere','battle of lexington','washington crossing the delaware','battle of yorktown','king george iii','stamp act','no taxation without representation','animated history','zorbly explains'],
pinned_comment="It's 1773 and someone offers you the cheapest tea in Boston, tax included. Do you drink it, or throw it in the harbour?",thumbnail_text='TOO CHEAP?',style='Flat-Vector Science (colonial print palette: Continental blue and buff vs redcoat red)',
topic="The American Revolution 1754-1783, framed by the Boston Tea Party paradox (the Tea Act made the tea cheaper, tax and all): Jumonville 1754, Seven Years' War debt, Proclamation Line, Stamp Act and repeal, Declaratory Act, Townshend Acts, Boston Massacre and Adams' defence, Tea Act and Tea Party, Intolerable Acts, First Continental Congress, Revere/Dawes/Prescott, Lexington and Concord, Washington chosen, Bunker Hill, Olive Branch, Knox's guns, Common Sense, the Declaration, New York 1776, Paine's Crisis, Trenton, Princeton, Saratoga, the French alliance, Valley Forge, von Steuben, Charleston, Arnold, Yorktown, Treaty of Paris, Washington resigns",
series='Zorbly Explains',part=1,script=script,words=len(script.split()),voice='bm_george',voice_speed=1.05,
key_facts=["Boston Tea Party 16 Dec 1773: 342 chests, more than 90,000 lb (history.com)","Tea Act let the East India Company sell cheaper even with the duty (history.com)","Knox: ~60 guns, 60 tons, 40 days, Hudson crossed four times, British left Boston 17 March 1776 (battlefields.org)","Trenton: ~2,400 crossed; 22 Hessians killed, ~800-900 captured; no Americans killed in the fight (battlefields.org)","Yorktown 19 Oct 1781: ~8,000 soldiers and seamen; O'Hara carried the sword; 'The World Turned Upside Down' (history.com)","Adams to Abigail 6 July 1774: tea must be universally renounced; he drank coffee every afternoon (founders.archives.gov)","Jefferson enslaved more than 600 people during his life (monticello.org)","Lexington: ~77 militia, 8 killed; British ~273 casualties on 19 April 1775","Bunker Hill: British ~1,054 casualties","Saratoga: Burgoyne surrendered ~5,900 men","Valley Forge: ~2,000 died, mostly of disease"],
category='27',chapters=ch,proven_by="OverSimplified: The American Revolution - OverSimplified (Part 1) (64.0M views, outlierkit.com Dec 17 2026) https://www.youtube.com/watch?v=gzALIXcY4pg",
recipe="OverSimplified-style history format with our own script and a new flat-vector colonial look: the strangest true moment finished at t=0 (342 chests of the CHEAPEST tea dumped), left as an open question and paid off in the last minute (it was never about the price), a new picture every ~2.6 s, subscribe ask inside the Knox cannon joke at the midpoint, every chapter ends on a turn, last line points to the French Revolution film",storyboard='none (unattended run)')
json.dump(m,open('meta.json','w'),indent=1,ensure_ascii=False)
open('list.txt','w').write(''.join(f"file 'ch{i}/final.mp4'\n" for i in range(1,8)))
print(round(off,1),ch,len(desc),m['words'])
