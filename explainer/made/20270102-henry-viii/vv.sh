export NAR=af_heart SPD=0.95
(python3 voice.py ch3 ch4 ch8 > va.log 2>&1) & (python3 voice.py ch6 ch7 > vb.log 2>&1) & wait
python3 pad.py 3 4 6 7 8 > pad.log 2>&1; echo ok > vv.done
