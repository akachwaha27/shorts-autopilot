cd /home/claude/xwork/20261231-bucket-war
( python3 mpatch.py 1 0-57 2096-2146 3261-3303; python3 mpatch.py 7 2621-2671; python3 mpatch.py 4 4915-4974 ) > pa.log 2>&1 &
( python3 mpatch.py 6 2901-2942 3599-3722 4167-4269; python3 mpatch.py 5 2040-2147 ) > pb.log 2>&1 &
wait
while [ ! -f snd.done ]; do sleep 5; done
for c in 1 2 3 4 5 6 7; do bash mixch.sh $c > ch$c/mix.log 2>&1; done
python3 soundcheck.py > sc.log 2>&1; python3 join.py > join.log 2>&1; rm -f enc.done; bash enc.sh; python3 /home/claude/shorts-autopilot/explainer/scripts/validate.py $PWD $PWD/phrases_all.json > validate.log 2>&1; echo ok > fin2.done
