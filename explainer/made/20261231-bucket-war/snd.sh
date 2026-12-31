cd /home/claude/xwork/20261231-bucket-war
echo "{}" > boost.json; python3 sound.py 1 2 3 4 5 6 7 > snd.log 2>&1; for i in 1 2; do python3 evl.py 1 2 3 4 5 6 7 > evl.log; python3 sound.py 1 2 3 4 5 6 7 > snd.log 2>&1; done; python3 evl.py 1 2 3 4 5 6 7 > evl.log; echo done > snd.done
