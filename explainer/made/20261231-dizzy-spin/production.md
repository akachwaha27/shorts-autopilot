# Production sheet: 20261231-dizzy-spin (explainer Short, 55.5 s)
## 1. Concept and packaging
- Genre: body explainer, secret mechanism ("how your ear tricks your brain"). Proven: CdeCiencia "¿Por qué te mareas al girar?" 7.2M views.
- Why it can trend: universal childhood experience (spinning on a chair), a visual metaphor anyone gets (tea keeps swirling), a twist (ballet dancers' brains differ), a comment question everyone can answer with a number.
- Titles: Why Do You Get Dizzy When You Spin? 😵‍💫 (picked, 94) | Why Does Spinning Make You Dizzy? (94) | How Do Ballet Dancers Not Get Dizzy? (94)
- 0-1.5 s hook: finished frame: dizzy kid on a swivel chair with rolling eyes + ear cutaway plate with fluid still swirling; text THE ROOM / ISN'T MOVING; voice "Why do you get dizzy? Your ears keep spinning after you stop."
## 2. Bible (locked)
- Kid: terracotta hoodie #cf6a4c, jeans #3f5a78, skin #e0a985, dark brown hair; blue swivel chair (#5d7fa0 back, #3f5f80 seat).
- Dancer: pink leotard #c98fa0, tutu #eec3c8, bun, skin #b98264. Rower: teal-blue top with oar.
- Inner ear: coral membrane loop #eab4a6, blue fluid #7fb6cc, white particles, cream hair tuft in a jelly sail; wall notches show the wall's motion, particles show the fluid.
- Direction rule: the loop turns clockwise; start = hairs bend RIGHT, stop = hairs bend LEFT.
- Sets: sage-teal den, coral ear set, honey kitchen, slate night (brain), mauve stage, dark test room, blue-grey river. No neon.
## 3. Scenes (energy)
hook 0-3.7 HIGH (wobble, push to ear plate) | loops 3.7-7.0 RISING (push into clay ear, 3 loops pop, fill blue) | hairs 7.0-10.3 LOW (dive to hair tuft, seaweed) | start 10.3-14.5 RISING (wall spins, fluid lags, hairs bend right, PIP kid) | signal 14.5-16.7 HIGH (zap up nerve, brain arrow) | catchup 16.7-20.8 LOW (fluid rides with wall, hairs spring straight) | stop 20.8-22.2 HIGH (chair slams, dust, shake) | doesnt 22.2-23.8 HIGH (STOPPED stamp, fluid races) | tea 23.8-26.7 LOW (spoon lifts, tea keeps swirling) | other 26.7-28.9 RISING (hairs bend left, arrow) | ghost 28.9-31.5 LOW (thought bubble spins, STILL stamp on real chair) | eyes/room/wobble 31.5-35.3 HIGH (eye close-up flicks, room rolls, kid wobbles) | ballet 35.3-38.4 HIGH mid-point (impact, "?", pirouette, walks the line, check) | study 38.4-43.6 RISING (dark room, 2013, 29 dancers pop, lights dim) | rowers 43.6-46.6 (bars: how long it lasted, dancers empty first) | brain 46.6-50.0 HIGH (cerebellum area glows, ROWERS dashed vs DANCERS smaller) | training 50.0-52.0 (DIZZY knob turned down) | end 52.0-55.5 (hook staging + 5? 10? 20+? chips, loop)
## 4. Build notes
Clay engine + rig from made/20261226-eiffel-sold (bake() heightfield clay); new: turntable person(turn), chairKid(), canal()/ampulla(), brain folds, teacup, tutu, knob. Sound: lib/sound.js synth foley (creaks, sloshes, whooshes, impacts, stamps, clinks) + music_bed.py curious. Rendered at 30 fps (animation on twos, 12 fps; 60 fps would take ~90 min at 0.6 fps).
## 5. Self-audit (filled after render)
(a) hook 0-1.5 s: YES, finished dizzy kid + swirling ear cutaway + THE ROOM ISN'T MOVING at full size from frame 0 (checked t=0, 0.3, 1).
(b) continuity: YES, kid/chair/ear plate identical in hook, stop, ghost, eyes, end; loop turns clockwise and the hair-bend direction follows the rule in every canal shot.
(c) high/low: YES, quiet tea and hair shots between the stop hit and the ballet impact; music bed under, FX peaks at stop, doesn't, ballet, smaller.
(d) loop/ending: YES, last frame = hook composition; number chips ask for a comment.
