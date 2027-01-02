cd /home/claude/xwork/20270102-henry-viii
echo "{}" > boost.json; python3 sound.py 1 2 3 4 5 6 7 8 > snd.log 2>&1; for i in 1 2; do python3 boost.py > boost.log 2>&1; python3 sound.py 1 2 3 4 5 6 7 8 > snd.log 2>&1; done; echo done > snd.done
