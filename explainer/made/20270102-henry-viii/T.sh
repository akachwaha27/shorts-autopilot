cd /home/claude/xwork/20270102-henry-viii; c=$1; shift; t=$(python3 tfind.py $c "$@"); bash test.sh ch$c $t 4 | tail -1; cp ch$c/t/sheet.jpg chk/c$c.jpg
