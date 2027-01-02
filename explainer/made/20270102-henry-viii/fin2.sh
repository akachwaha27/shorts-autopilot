cd /home/claude/xwork/20270102-henry-viii
while [ ! -f pall.done ]; do sleep 4; done
for c in 1 2 3 4 5 6 7 8; do bash mixch.sh $c > ch$c/mix.log 2>&1; done
python3 soundcheck.py > sc.log 2>&1; python3 join.py > join.log 2>&1; rm -f enc.done; bash enc.sh
python3 /home/claude/shorts-autopilot/explainer/scripts/validate.py $PWD $PWD/phrases_all.json > validate.log 2>&1; echo ok > fin.done
