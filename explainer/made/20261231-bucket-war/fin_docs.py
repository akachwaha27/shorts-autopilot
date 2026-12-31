import json,re,shutil,os,glob
W='/home/claude/xwork/20261231-bucket-war';R='/home/claude/shorts-autopilot/explainer';ID='20261231-bucket-war';D=f'{R}/made/{ID}';os.makedirs(D,exist_ok=True)
m=json.load(open(W+'/meta.json'));val=open(W+'/validate.log').read().splitlines();qc=os.popen(f'python3 {R}/scripts/qc.py {W}/final.mp4 {W}/phrases_all.json').read().split('\n');open(W+'/qc_final.txt','w').write('\n'.join(qc))
g=lambda k:next((l.strip(' -') for l in qc if k in l),'')
row=dict(date='2026-12-31',id=ID,kind='long',style=m['style'],topic=m['topic'],title=m['title'],seconds=round(float(re.search(r'([\d.]+)s\)',val[0]).group(1)),1),words=m['words'],proven_by=m['proven_by'],recipe=m['recipe'],chapters=m['chapters'],
qc=' '.join([qc[0],g('loudness'),g('true peak'),g('frozen')]),validate=val[0],loudness=f"{g('loudness')}, {g('true peak')} (measured, not heard)",
engine='canvas harness; new kit made/20261231-bucket-war/kit_i.js + kit_j.js (670 scenes); ch2-7 written by 3 subagents from BRIEF.md',stickman_day=False,credits_used=0,
voice='Kokoro bf_isabella (speed 1.0), coin flip = female; last doc was bm_daniel; 2 short quoted passages in bm_lewis',
music='Kevin MacLeod library tracks (CC BY 4.0, credited) per emotion section, 1.2 s crossfades, planned silences, +2.5 dB swells; foley from the drawn sets plus word-timed key actions',title_score='100 (title.py)',thumbnail_text=m['thumbnail_text'],
retention_plan='t=0 stuffed hippo + bucket; a man on its back at 13 s; legend told and doubted by 0:52; master loop (who is he, what started it, who made it up); chapter peaks: they catch a king, golden curl, the gate opens, "now", the cavalry behind the line, taking the bucket, tower-domino replay with the bucket left standing (last 6%); extra: they have not given it back; pig bridge + 7.5 s end screen',
fact_check='separate agent (factcheck.md, 15 web lookups): 17 must / 40 should / 10 nice, applied before voicing; preflight_script PASS',review='review.md: story agent before the render (45 items, 42 fixed), sound measured and re-mixed, new agent on 1,340 frames of final.mp4 (10 must/should, all fixed)',
studio_audit='0-5 s confirms title: yes (hippo + bucket, fixed after review); re-hook every 60-90 s: yes; high/low contrast: yes; nothing static over 7 s: yes; curiosity-bridge ending: yes',drop='drop/'+ID,storyboard='none (unattended run)')
p=R+'/log.json';L=json.load(open(p));A=L if isinstance(L,list) else L[[k for k in L if isinstance(L[k],list)][0]];A[:]=[r for r in A if r.get('id')!=ID];A.append(row);json.dump(L,open(p,'w'),indent=1,ensure_ascii=False)
p=R+'/stories.json';S=json.load(open(p));K=S if isinstance(S,list) else S[[k for k in S if isinstance(S[k],list)][0]];K[:]=[r for r in K if r.get('id')!=ID];K.append(dict(date='2026-12-31',id=ID,bank_topic='The War of the Bucket (Modena vs Bologna; King Enzo 1249, Zappolino 1325, Passerino on the hippo, Tassoni 1622); not from the bank',title=m['title'],series='Zorbly Explains',part=1,proven_by=m['proven_by']));json.dump(S,open(p,'w'),indent=1,ensure_ascii=False)
for f in glob.glob(W+'/*.md')+glob.glob(W+'/*.sh')+glob.glob(W+'/*.py')+[W+'/'+x for x in('kit_a.js','kit_d.js','kit_i.js','kit_j.js','spot.js','thumb.js','meta.json','boost.json','sound_measure.txt','validate.log','qc_final.txt')]: shutil.copy(f,D)
for c in range(1,8):
    os.makedirs(f'{D}/ch{c}',exist_ok=True)
    for x in('script.txt','phrases.json','story.js'): shutil.copy(f'{W}/ch{c}/{x}',f'{D}/ch{c}/')
open(D+'/KIT.md','w').write('kit.js = kit_a.js + made/20261215-cold-war-bear/geo.json (as const GEO) + kit_i.js + kit_d.js + kit_j.js (rekit.sh). Fonts: Almendra, Uncial Antiqua, Grenze Gotisch (added to render.js). lib = symlink to stickman-video-director assets/b-audio-library. phrases.json = padded voice (pad.py).\n')
print(row['qc'],row['validate'],row['seconds'])
