cd /home/claude/xwork/20261230-pig-war
for c in 3 2 5 4 6 7; do until grep -q "DONE ch$c" render_done.txt && grep -q "ch $c" snd2.log; do sleep 10; done; bash mixch.sh $c; python3 soundcheck.py $c; python3 /home/claude/shorts-autopilot/explainer/scripts/qc.py ch$c/final.mp4 ch$c/phrases_shift.json; echo "MIXED $c"; done
