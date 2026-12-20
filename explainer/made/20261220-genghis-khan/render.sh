# render.sh "1 3 5" : build + full render each chapter, one after the other
W=/home/claude/xwork/20261220-genghis-khan; cd /home/claude/shorts-autopilot/explainer
for c in $1; do echo "START ch$c $(date +%T)" >> $W/render_done.txt; bash $W/build.sh ch$c > $W/ch$c/build.log 2>&1
 node scripts/render.js $W/ch$c/out.render.html $W/ch$c/out --w 1920 --h 1080 > $W/ch$c/render.log 2>&1; echo "DONE ch$c $(date +%T) $(tail -1 $W/ch$c/render.log | cut -c1-80)" >> $W/render_done.txt; done
