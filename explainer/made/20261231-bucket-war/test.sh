# usage: test.sh chN t1,t2,... [cols] : build + test frames + contact sheet at chN/t/sheet.jpg
W=$(cd $(dirname $0); pwd); bash $W/build.sh $1 || exit 1; rm -f $W/$1/t/shot_*.jpg; cd /home/claude/shorts-autopilot/explainer && node scripts/render.js $W/$1/out.render.html $W/$1/t --w 1920 --h 1080 --test $2 | grep -v "frame at"; python3 $W/sheet.py $W/$1/t ${3:-4}
