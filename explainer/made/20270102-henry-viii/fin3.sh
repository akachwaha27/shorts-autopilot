cd /home/claude/xwork/20270102-henry-viii; python3 join.py > join.log 2>&1; rm -f enc.done; bash enc.sh
python3 /home/claude/shorts-autopilot/explainer/scripts/validate.py $PWD $PWD/phrases_all.json > validate.log 2>&1; echo ok > fin.done
