# mids.sh chN : contact sheets of every scene middle -> chN/t/mA.jpg mB.jpg
W=$(cd $(dirname $0); pwd); c=$1; bash $W/build.sh $c >/dev/null 2>&1; bash $W/cuts.sh $c > $W/$c/cuts.txt 2>/dev/null; M=$(grep ^MIDS $W/$c/cuts.txt | cut -c6-); n=$(echo $M | tr , '\n' | wc -l); h=$(( (n+1)/2 ))
bash $W/test.sh $c $(echo $M | cut -d, -f1-$h) 7 >/dev/null 2>&1; cp $W/$c/t/sheet.jpg $W/$c/t/mA.jpg; bash $W/test.sh $c $(echo $M | cut -d, -f$((h+1))-) 7 >/dev/null 2>&1; cp $W/$c/t/sheet.jpg $W/$c/t/mB.jpg; echo $c $n
