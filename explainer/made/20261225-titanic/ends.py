import subprocess
for i in range(1,8):
    l=[x for x in open(f'ch{i}/cuts.txt') if x.startswith('ENDS')][0][5:]
    fr=sorted({int(float(t)*30) for t in l.split(',')}); e='+'.join(f'eq(n\\,{f})' for f in fr); r=(len(fr)+8)//9
    subprocess.run(['ffmpeg','-nostdin','-y','-loglevel','error','-i',f'ch{i}/final.mp4','-vf',f"select='{e}',scale=330:-1,tile=9x{r}",'-frames:v','1','-vsync','0',f'rv/e{i}.jpg'])
