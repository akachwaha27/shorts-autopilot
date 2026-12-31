cd /home/claude/xwork/20261231-bucket-war
for c in 5 4 1 6; do while ! grep -q "DONE ch$c " render_done.txt; do sleep 5; done; bash mixch.sh $c > ch$c/mix.log 2>&1; python3 /home/claude/shorts-autopilot/explainer/scripts/qc.py ch$c/final.mp4 ch$c/phrases_shift.json > ch$c/qc.txt 2>&1; done
python3 /home/claude/shorts-autopilot/explainer/scripts/qc.py ch7/final.mp4 ch7/phrases_shift.json > ch7/qc.txt 2>&1
python3 soundcheck.py > sc.log 2>&1; python3 join.py > join.log 2>&1; rm -f enc.done; bash enc.sh; echo ok > fin.done
