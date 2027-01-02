cd /home/claude/xwork/20270102-henry-viii
while ! grep -q "DONE $1 " render_done.txt; do sleep 3; done; bash render.sh "$2"
