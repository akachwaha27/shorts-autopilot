cd /home/claude/xwork/20261228-prohibition; rm -f enc.done validate.log final.mp4
for c in 1 3 4 5 7; do bash mixch.sh $c; done > mix.log 2>&1
python3 soundcheck.py > sc.log 2>&1; python3 join.py > join.log 2>&1
bash enc.sh
python3 /home/claude/shorts-autopilot/explainer/scripts/validate.py /home/claude/xwork/20261228-prohibition phrases_all.json > validate.log 2>&1; echo end >> validate.log
