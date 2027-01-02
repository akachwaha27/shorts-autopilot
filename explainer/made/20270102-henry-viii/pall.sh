cd /home/claude/xwork/20270102-henry-viii; rm -f patch_done.txt
w(){ for c in $1; do r=$(python3 autop.py $c 2>> chk/ap.log); echo "ch$c: $r" >> patch_done.txt; [ -n "$r" ] && python3 mpatch.py $c $r >> chk/mp.log 2>&1; echo "PDONE ch$c" >> patch_done.txt; done; }
w "1 3 5 7" & w "2 4 6 8" & wait; echo ok > pall.done
