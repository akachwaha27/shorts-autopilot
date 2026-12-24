cd /home/claude/xwork/20261224-pompeii
for c in 1 2 3 4 5 6 7; do bash build.sh ch$c > /dev/null 2>&1; if [ $c = 1 ]; then bash patch.sh 1 1330 1485; else bash patch.sh $c 0 90; fi; bash mixch.sh $c; done
echo ALLDONE
