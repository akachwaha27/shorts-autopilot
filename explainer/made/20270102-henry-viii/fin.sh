cd /home/claude/xwork/20270102-henry-viii
for c in 1 3 5 4 2 8 7 6; do while ! grep -q "DONE ch$c " render_done.txt; do sleep 5; done; bash mixch.sh $c > ch$c/mix.log 2>&1; python3 /home/claude/shorts-autopilot/explainer/scripts/qc.py ch$c/final.mp4 ch$c/phrases_shift.json > ch$c/qc.txt 2>&1; done
python3 soundcheck.py > sc.log 2>&1; python3 join.py > join.log 2>&1; rm -f enc.done; bash enc.sh; python3 /home/claude/shorts-autopilot/explainer/scripts/validate.py $PWD $PWD/phrases_all.json > validate.log 2>&1; echo ok > fin.done
