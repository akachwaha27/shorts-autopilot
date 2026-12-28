import json
P=json.load(open('phrases.json'))
open('story.js','w').write("window.PHRASES="+json.dumps([dict(t=p['text'],s=p['s'],e=p['e'],w=p['words']) for p in P])+";\n"+open('story_src.js').read()+"\n"+open('scenes.js').read())
