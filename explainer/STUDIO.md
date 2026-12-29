# Explainer studio: one video made entirely inside Claude

The scheduled tasks "Zorbly explainer Shorts" and "Zorbly explainer long videos" follow this file. Each run makes ONE
video from start to finish in the Claude sandbox, for free (no paid APIs): a script, a Kokoro voiceover, a canvas
animation written from one of Ashu's AI Style Atlas prompts (picked at random), a headless render, and then it
hands the MP4 to the bot through a `drop/<id>` branch. The bot (autopilot/drops.py) takes it from there: Telegram
preview with Publish / Skip, YouTube upload within the free quota, peak-time slot.

The runs are unattended: no storyboard approval, no "ship it?" questions. Ashu's Telegram Publish button is the gate.

| | Short | Long |
|---|---|---|
| Canvas | 1080x1920 (`shell-9x16.html`) | 1920x1080 (see "Daily documentaries") |
| Script | 100-150 words, 20-35 phrases | 420-540 words (3-4 min), 70-110 phrases |
| Voice + tail | 35-60 s (Ashu, Dec 19 2026) | 3-4 min |
| Beats / scenes | 7-10 | 20-35, a new scene every 6-12 s |

## Working method: make-the-film (installed Dec 5 2026 at Ashu's request)
Every run (Shorts, long videos, Tuesday story documentaries, Saturday compilations) also follows the
**make-the-film** skill in `explainer/skills/make-the-film/` (`SKILL.md`, plus `TOOLING.md` for render, encode and
sound facts; Apache-2.0, vendored unchanged; if the Skill tool lists `make-the-film`, loading it is the same thing).
Read SKILL.md before building. How it fits with this file:
- **This file and the scheduled task prompt still decide WHAT the film is**: topic and proven-topic rules, script
  length, voice, styles (see "Styles and the growth goal" below), canvas size, meta.json and the
  drop. Where SKILL.md says the subject, look or sound are "yours to decide", those rules are the decision.
- **make-the-film decides HOW to work**, and adds these steps:
  1. *Find what happens*: before writing story.js, say the video in two sentences ("this happens, so that happens").
  2. *Proof your biggest doubt*: test the riskiest shot or transition alone (a single `--test` frame or a short
     render) before building the rest.
  3. *Workprint*: for long videos and documentaries, render the whole film once at half size (`--w 960 --h 540`),
     mix it with the voice and look at it before the full-size render. Keep it to compare against.
  4. *Look, name, change*: check the first frame, the last frame, both sides of every scene change, the fastest
     motion at full size and all small text. Name what a viewer would miss there, fix the cause, look again.
  5. *Deliver what you saw*: on final.mp4 run the decode check, duration and A/V-length check, and loudness/true-peak
     check from TOOLING.md ("Tested commands"); pull frames from the delivered file at the places checked in step 4.
     Put the loudness numbers in the log row (`loudness`), and say in the reply that the sound was measured, not heard.

## Styles and the growth goal (Ashu, Dec 5 2026)
**Goal of every video: go viral and grow the channel**: more views, followers/subscribers, likes and comments on
YouTube and Instagram. Judge every choice (topic, first frame, style, title, ending question) by that.
**Business target (Ashu, Dec 7 2026): get the YouTube channel monetized and start income on Instagram/Facebook.**
- YouTube fan-funding tier first: 500 subs (done), 3 uploads in 90 days (done), and 3M Shorts views in 90 days OR 3,000
  long-form watch hours in 12 months. Then ads: 1,000 subs + 4,000 watch hours or 10M Shorts views (from Feb 1 2027
  new applicants need 8,000 h or 20M). Long videos exist to earn WATCH HOURS: optimise them for retention.
- YouTube's "inauthentic content" rule refuses or removes monetization for mass-produced, repetitive, template-like
  videos. Every video must be clearly different from the last (topic, look, structure, script wording), with real
  value and a voice that does not sound like a robot reading. Never reuse a script shape or phrase; never upload
  near-duplicates.
- Meta: Reels go to Instagram and Facebook automatically; Facebook Stars needs 500 Page followers for 30 days;
  Facebook Content Monetization is invite-only and pays more for original content.
- **Removed styles, never use**: 16-Bit Pixel Odyssey (and any pixel-art look; Ashu, Dec 19 2026), Kawaii Anime (and any chibi/pastel kawaii look), Synthwave Outrun, and every neon look
  (neon signs at night, glowing neon lines, magenta/cyan glow on black, grid horizons, heavy bloom). This replaces the
  Nov 24 "anime look for everything" rule.
- **Shorts**: use the style `pick.py` returns. It now picks from all allowed styles, weighted by `style_scores`
  (each style's public Shorts on YouTube: views + 25 x likes + 50 x comments, median, smoothed), so styles that earn
  more engagement come up more often and untried ones still get turns. Vary palettes, settings and character designs.
- **Story documentaries**: one consistent non-anime look per film that fits the story and its tone: e.g. Copperplate
  Engraving or Halftone Dossier for war, crime and history (serious, muted palette, no jokes about deaths or
  victims), Mid-century Cartoon or Cut-Paper Diorama for lighter stories (backfired plans, "what if you were born
  as..."). Prefer styles with high `style_scores`; record the style in meta.json and the log.
- **Compilations**: each Short keeps its own look, but leave out Shorts made in a removed style (Kawaii Anime,
  Synthwave Outrun, neon).
- **Style samples from Ashu**: reference clips or stills of the animation styles he wants go in
  `explainer/style-samples/<style-name>/` (see its README). When a sample folder exists for the style you are using,
  or Ashu's sample fits the topic better than the picked style, study it before writing story.js: line weight,
  colours, character design, camera, pacing, transitions, text treatment. Match its LOOK in your own code; never copy
  its characters, story, logos or exact shots. Note the sample folder in the log row (`style_sample`).

- **Viral recipes**: `explainer/viral-recipes.md` holds the researched recipes (Shorts that hit 10-21M views, the
  OverSimplified-style documentary recipe, and how to turn real documentaries into animated long videos plus Shorts).
  Read it before choosing the topic and writing the script.

## Editor's rules: sound human, never sit still (Ashu, Dec 6 2026)
Ashu's review of the first Fable videos: "the audio sounds like AI reading a book" and "the animations are not up to
the mark". Measured: every pause between sentences was 0.35-0.46 s (a metronome), there was no music under the voice,
the audio was mono, and the WW2 film's picture was frozen 21% of the time. These rules fix that and are checked.
**Voice and sound**
- Write for the ear, like a funny friend telling you something, not an essay: contractions, fragments ("It's
  dinner. And homework."), questions to the viewer, one reaction line now and then ("Yep.", "Seriously.", "Bad
  idea."). Read every line out loud in your head; rewrite anything you would never say.
- Direct the performance with tags at the start of script.txt lines (scripts/tts.py strips them): [beat] before every
  punchline/reveal, [quick] for lists and throwaway lines, [slow] for the key fact, [soft] for asides, [up] for
  excitement. Every Short needs at least 2 [beat] and 2 [quick]; a long video one [beat] every 30-45 s. Lines starting
  with And/But/So run straight on.
- Always a music bed: `python3 explainer/scripts/music_bed.py $W/bed.wav <seconds> --mood playful|curious|serious|tense`
  then pass it as the 5th argument to mix.sh (ducked under the voice, stereo). War/crime: serious or tense; pets and
  funny facts: playful; science/body: curious. Foley on every on-screen action (scoreSound).
**Picture**
- Nothing ever sits still: every shot has a camera move (slow push, drift or pan) AND motion in the subject
  (characters blink every 2-4 s, breathe, shift weight; tails, ears and hands move; papers flutter; map arrows crawl;
  counters tick). A held pose longer than 0.5 s is a bug.
- Every spoken line gets a visible ACTION, not just a pose or a card: show the thing happening, with a visual gag
  where it fits (the winners: cat paints at an easel, rides a scooter, hits the owner with a bowl).
- Fill the frame: the subject or the main graphic covers at least 60% of it; no small card alone on an empty
  background. One text system at a time: in Shorts the burned captions ARE the text (hook text only for the first
  1.5 s, then gone); in long videos keep labels big and few.
- No cropped or overlapping text: measure every label (ctx.measureText) and keep it inside the frame with a 40 px
  margin; map labels must not collide with markers or each other.
**Sound human, with emotion (Ashu, Dec 19 2026: "documentaries should sound human, not AI: emotions, highs and lows, suspense,
domino effect")**
- *Write the emotion in*: before the script, draw each chapter's emotional curve in $W/emotion.md, one line per beat:
  calm / curious / rising / tense / shock / quiet grief / relief / triumph / dread, with its intensity 1-5. A chapter rises
  to ONE peak, drops to a low (a quiet, human moment) at least once, and never stays at one level for more than ~60 s.
- *Suspense craft*: open questions the viewer wants answered (tell them something is coming before it comes: "He had no
  idea that in nine days..."), ticking clocks (dates, countdowns, "by morning..."), withheld reveals (show the setup, cut
  away, pay off later), dramatic irony (the viewer knows what the character doesn't), and cliffhangers at every chapter end.
- *Domino effect*: make causality the spine. Every big event is shown as a link in a chain ("this happened, SO this
  happened, which meant..."); name the chain on screen when it matters (a falling-dominoes visual, a chain of cards that
  topple, a map arrow that triggers the next), and in the finale replay the whole chain fast, from the first push to the end.
- *Performance in the script*: vary sentence length hard (a long build, then three words); use [slow] and [beat] before
  reveals and grief, [quick] and [up] for action and chases, [soft] for intimate or sad lines; let a reveal land with a
  silence of 0.8-1.5 s; short reaction lines in a human voice ("Think about that." "He was nineteen."). Read each chapter
  out loud in your head; rewrite any line that sounds like a textbook or a list.
- *Music follows the curve*: do not lay one flat bed under a chapter. Render music_bed.py segments per emotion section
  (calm = curious/serious, rising and tense = tense, grief = serious at low level, triumph = curious/serious brighter),
  join them with 1-2 s crossfades (ffmpeg acrossfade), cut the music to silence for ~1 s just before each big reveal,
  bring it back on the next beat, and lift it 2-3 dB into each chapter peak. Spot real sounds on key actions (see "Sound").
- *Picture follows the curve too*: slow push-ins and longer holds (3-5 s) in tension and grief, fast cuts (1.5-2.5 s) and
  camera punches in action, a wide quiet shot after a shock.

**Review every video several times before the drop (Ashu, Dec 19 2026: "go through it multiple times, including the sound")**
Every Short and documentary gets at least 3 review passes on the finished file, each written to $W/review.md as
"pass N: found / fixed":
1. *Picture pass*: pull a frame every 2 s (Shorts) or every 6 s (documentaries) plus both sides of every cut from final.mp4
   into contact sheets and look at all of them: cropped or overlapping text, empty or weak frames, wrong names/dates,
   anything that does not read in one second, off-style shots.
2. *Sound pass* (we cannot hear, so measure): loudness and true peak of the whole file and per minute (no section more than
   ~3 LU quieter than the rest), voice always above music and effects (measure in the voice gaps and under the voice), every
   spotted sound event clearly audible (0.25 s RMS within ~10 dB of the loudest event), music silences and swells where the
   emotion map puts them, no clicks or cut-off words at cuts and chapter joins (check the last 0.5 s of each chapter), no
   long dead air (> 2 s) unless it is a planned silence.
3. *Story pass*: a separate agent (Agent tool) that did not make the video gets the frame sheets, the script and the sound
   measurements and reviews it as a picky viewer and editor: where would you swipe away or get bored, what is confusing,
   what feels robotic or flat, which detail is wrong. Fix every real issue.
Fix, re-render only the parts that changed, and repeat the passes on the new file until a pass finds nothing that
matters (at most 3 rounds for a Short, 2 full rounds for a documentary). Put the pass summary in the log row (`review`).
After the drop, the one lesson in lessons.md comes from what the review caught.

**Check before shipping** (both must pass; fix and re-render if not):
`python3 explainer/scripts/qc.py $W/final.mp4 $W/phrases.json` (frozen picture, metronome pauses, loudness, stereo,
decode). Put its PASS output in the log row (`qc`).

## Daily documentaries (Ashu, Dec 12 2026; replaces the Tue story / Sat compilation long videos)
One 20-25 minute documentary every day, made by the scheduled task "Zorbly daily documentary". Long videos exist to
earn watch hours, so retention decides every choice.
- **Proven at 10M+.** Every film retells a story that already has a documentary/animated-history video on YouTube
  with 10,000,000+ views (Ashu prefers 20M+). Confirm it with vidIQ (vidiq_youtube_search / vidiq_get_videos_by_ids)
  or web search and record it as `proven_by` ("<channel>: <title> (<views> views) <url>"). Record every film in
  explainer/stories.json and never repeat a story.
- **Learn from the reference, never copy it.** Study the top 1-3 reference videos (vidiq_video_transcript /
  vidiq_video_watch, its description and chapters): how the cold open hooks, chapter lengths, where the turns and
  jokes land, the pacing of cuts and camera moves, the kind of visuals (maps, characters, counters, an evidence
  board). Write that down as a structure sheet in the workdir. Then research the facts yourself (sources in the
  description) and write a NEW script in Zorbly's voice with your own wording, jokes, visuals and characters.
  Never paste, translate, paraphrase line by line or reorder their script, and never reuse their characters,
  artwork, title or thumbnail: that is copyright infringement and YouTube's reused/inauthentic-content rule
  removes monetization for it.
- **Length:** 20-25 min = about 2,900-3,500 words (bm_george reads ~2.4 words/s; other voices ~2.6). 6-8 chapters
  of 3-4 min, each ending on a question or twist, a pattern interrupt every 60-90 s, a cold open with the strangest
  true fact on screen at t=0, a payoff that answers the opening, and a last line pointing to another Zorbly video.
- **Good script, good details (Ashu, Dec 19 2026).** The script is the film; write it like a storyteller who did the
  reading.
  1. *Research first, into $W/facts.md*: 6+ sources (3+ of them historians, museums, encyclopaedias, major news or official
     records), one line per fact with its source URL. Collect the TEXTURE, not just the outline: exact dates and places,
     names with one telling trait each, numbers, objects, what people said or wrote (short, attributed quotes), odd true
     details a viewer will repeat to a friend (Lenin's toilet tickets, the chalk line), each side's stated reasons, and where
     sources disagree or a popular story is a myth.
  2. *Plot before prose*: each chapter = one question it opens, 3-5 beats of cause and effect ("this happened, SO..., BUT..."),
     and the turn it ends on. Every big event is explained by WHY it happened and what it changed, through the people who
     decided it (what they wanted, what they feared), never as a list of dates.
  3. *Detail density*: every 30-40 s of narration carries at least one concrete specific (name, number, date, place, object,
     quote, sensory detail). Cut generic lines ("things got worse", "tensions rose", "it was a turning point") or replace them
     with the specific that shows it. Each chapter has at least one surprising true detail and one human moment.
  4. *Honest and clear*: hedge disputed numbers and legends in the narration ("historians think", "the legend says"); explain
     any term the first time (soviet, Duma, serf); keep one storyline per chapter; humour comes from true details and
     reactions, never from victims.
  5. *Fact-check pass before voicing*: a separate agent (Agent tool) that has not seen your drafting reads every script.txt
     against facts.md and the sources, and lists wrong or unsupported claims, missing hedges, vague lines and confusing
     jumps; fix every one, then run preflight_script.py. Note the pass in the log row (`fact_check`).
  6. *Details on screen*: chapter writers get facts.md with the shot list; names, dates and numbers on screen match it
     exactly, and each specific gets its own visual on its word.
- **Narrator voices (Ashu, Dec 19 2026: "for longer videos you can use different voices as well").** Rotate the narrator:
  each documentary uses a different Kokoro voice from the last documentary in explainer/log.json (record it in the log row as
  `voice`). Pick the narrator's gender at random first (Ashu, Dec 19 2026: "randomize the voice male/female"). Good narrators: bm_george, bm_lewis, bm_daniel, bm_fable, bf_emma, bf_isabella (British storytellers), am_michael,
  am_fenrir, am_onyx, am_eric, af_heart, af_bella, af_nicole. Pick one that fits the story (grave and low for war and disaster,
  warm and bright for lighter stories). Voice 20-30 s of chapter 1 first and check it reads well before voicing the rest;
  budget words from its measured words per second (bm_george ~2.4, most others ~2.5-2.7). One narrator for the whole film.
  A second voice is allowed for short quoted lines (a letter, telegram, diary entry or speech): voice that line separately with
  tts.py and place it in the chapter's voice track; never more than ~1 quoted line a minute.
- **Build it as chapters.** Each chapter is its own film: its own script.txt, voice (tts.py, the film's narrator for all),
  phrases.json and story.js, all drawing from ONE shared kit file (`$W/kit.js`, passed with `build.js --pre`)
  that holds the palette, type, characters, map helpers and transitions, so the whole documentary has one look.
  Write the kit and chapter 1 yourself; subagents may write the other chapters in parallel from the kit and a
  shot list (2 CPUs: at most 2 renders at a time). Each chapter: test frames (t=0, every scene change, every key
  number), full render, mix.sh with a music_bed.py bed, then concatenate the chapters with the ffmpeg concat
  demuxer and re-encode once.
- **Engines.** Either this repo's canvas harness (styles from pick.py long; ~8 fps for two 1080p renders) or the
  vendored **cinematic-film** skill (`explainer/skills/cinematic-film/`, MIT): Skia "one camera over one evidence
  wall" films (cork wall, slate, paper, blueprint looks; prints, clippings, stamps, red string, maps, counters,
  word-timed hits). It suits true crime, heists, escapes, spies and investigations. Notes for it here:
  its approval gates are skipped (unattended run); voice it with Kokoro via
  `tts_say.py --cmd "python3 /home/claude/shorts-autopilot/explainer/scripts/kokoro_takes.py {txt} {out} --voice bm_george"`;
  Wikimedia Commons and cdn.jsdelivr.net are blocked in the sandbox, so draw documents yourself (labelled
  recreations) and load map boundaries from npm (`npm i world-atlas us-atlas`, then point map.json `source` at
  node_modules/.../countries-50m.json); it renders ~4.5 fps for two 1080p workers, so a 22-min film needs ~2.5 h
  (render chapters with `--t0/--t1` in parallel halves if time is short). Do not burn captions (YouTube gets the SRT).
- **Evidence wall: some documentaries, not all (Ashu, Dec 13 2026).** Use the cinematic-film engine only when the story
  fits it (true crime, heists, escapes, spies, investigations, mysteries) and at most one documentary in three, never
  two in a row: check the `style` of the last documentaries in explainer/log.json. Every other documentary uses another
  allowed style. Regular Shorts never use it; a Short cut from an evidence-wall documentary may, with its own 9:16
  camera path (not the 16:9 keys zoomed in).
  When used, follow `explainer/made/20261213-alcatraz-cinematic-sample/` (Ashu approved its v2): **every spoken
  detail gets its own visual on its word** (three things named = three items or three label cards; a number = a
  Counter, Chalk tallies or a DotField; a place = an XMarker or Route; a change of status = a strike or a Stamp); the
  camera and spotlight move together (call `film.focus` with every `film.cam`); give items a negative t_in so frame 0
  shows the finished hook; raise a DotField's `z` above the print it fills; halve `film.look["grain"]`. Prints are
  drawn illustrations marked ILLUSTRATION unless Wikimedia is reachable.
- **Gates (Ashu, Dec 14 2026; borrowed from KeyFrame's pre-flight / art-direction / validator agents, MIT):**
  1. *Look sheet first:* before any story.js, write `$W/LOOK.md` (one screen): palette hex values and what each ink
     means, fonts, character rules (sizes, outfits per side), map colours per country, what a chapter card, a stamp
     and a quiet (deaths) card look like, and 3 things never to draw. Every chapter writer (you or a subagent) gets
     it with the kit, so all chapters keep one look.
  2. *Pre-flight the script* before voicing: `python3 explainer/scripts/preflight_script.py long $W/ch*/script.txt`
     (mid-line tags that would be spoken, word budget, [beat] density, repeated phrasing). Fix every FAIL.
  3. *Pre-flight every built chapter* before its full render: `node explainer/scripts/preflight.js $W/chN/out.render.html`
     (page or draw errors in any scene, unknown sound names, near-flat frames at cuts, scenes over 15 s). ~20 s per
     chapter instead of losing a 15-minute render. Fix every FAIL; look at the warned times.
  4. *Validate before the drop:* `python3 explainer/scripts/validate.py $W [$W/phrases_all.json]` (decode, 20-25 min,
     A/V length, loudness, qc.py, meta, chapters in the description, sources, hashtags, thumbnail). make_drop.py only
     after VALIDATE PASS; put its first line in the log row (`validate`).
- **Delivery:** encode the joined film at 1920x1080, `-crf 23 -maxrate 1300k -bufsize 2600k` (about 200-250 MB for
  22 min). make_drop.py sends long videos over 95 MB as 90 MB parts and the bot joins them.
- Thumbnail: a `thumbnail` frame with 2-4 huge words and one clear subject in the film's look. Titles: 10 in
  proven shapes ("How X...", "Why X...", "The X That Y"), scored with tools/yt_skill/title.py, under 60 characters.

## Stickman videos (Ashu, Dec 18 2026)
Ashu added the **Stickman Video Director** skill (github.com/doorlessai/stickman-video-director, MIT): one Stickman Short EVERY day
(its own scheduled task, "Zorbly Stickman Short", a 4th Short on top of the 3 explainer Shorts) and a Stickman documentary on
**Monday, Wednesday and Friday** (the "Zorbly daily documentary" run, by the America/New_York date of the run; the other days keep
the rotating documentary styles).
- **Get it at run time, never vendor it**: `git clone -q --depth 1 https://github.com/doorlessai/stickman-video-director /home/claude/stickman-video-director`
  (or `git pull`), then `cd .../skills/directing-stickman-videos && npm i --no-audit --no-fund && node scripts/autopilot.mjs doctor`.
  Its assets are ~720 MB: never copy them, its scripts or its example art into this repo (made/<id>/ keeps only our small text files).
- **Read** its `SKILL.md`, `references/mode-execution-boundaries.md` and the reference file(s) for the chosen style before planning;
  its docs are partly Chinese, which is fine. Use its kits, checks and acceptance lists (style-check, caption-check, action review,
  stroke-schedule check for B9, delivery checks). **Skip its user-approval stops** (unattended run, like the cinematic-film engine):
  make the routine choices yourself, keep every visual and audio check, and never treat a test as publishing approval: Ashu's
  Telegram Publish button is the gate.
- **Allowed styles (Ashu, Dec 18 2026): A1-A10, B4, B5, B6, B8, B9, B10.** Not B1, B2, B3, B7.
  - **Ashu's favourites (Dec 19 2026): A5 Historical Cartoon, A7 Rubber Hose Animation, A8 Studio Ghibli.** On Stickman days try
    them first, in rotation, whenever a connected generator already has the credits for the whole video (quote first; same
    paid-generation rules below). When credits are short, use a free style for that Stickman video, and on the other days
    bring the favourite LOOKS into our own code instead: Rubber Hose (Lemo Rubber Hose / rubber-hose look: bouncy pie-eye
    1930s cartoon, greyscale or warm sepia), Historical Cartoon (flat OverSimplified-style figures on maps, like our WW2
    films), and a hand-painted storybook-landscape look inspired by A8 (soft painted skies, lush backgrounds, gentle
    characters; our own designs, never copies of a studio's characters, films or shots). Kawaii/chibi pastel stays banned.
  - Free (default): **B9 Whiteboard** (pure code, `scripts/b9_sketch_kit.py`), **B10 Slice of Life** (local layered scenes),
    **B5 Character Explainer** with an original stick host drawn in code, **B6** only with a bundled, reviewed character pack,
    **B8 Greek Mythology** only for Greek-myth stories and only with exact poses from the bundled approved Olympian cast sheet.
  - Paid generation (A1-A10 need a video model; B4 and any NEW B6/B8 art need an image model): use them only when a connected
    generator (Fal, higgsfield, Everygen, vidIQ) ALREADY has enough credits for the whole video, with a quote first. Never buy
    credits or enter payment details; never exceed the credits on hand; record `credits_used` in meta.json and the log row. If credits
    are short, fall back to a free style rather than shipping a half-made video.
  - Rotate: never the same Stickman style twice in a row within its kind (check the `style` of the last Stickman rows in log.json);
    log style as `Stickman <ID> <name>` (e.g. `Stickman B9 Whiteboard`).
- **Our rules still win on format and content**: Shorts are 9:16 1080x1920, 35-60 s (Ashu, Dec 19 2026), proven topic (1M+ views), Why/How title, hook
  in the first 3 s, the comment question at the end; documentaries are 16:9 1920x1080, 20-25 min, proven story (10M+), chapters,
  sources, the war/crime/disaster rules, and every gate in "Daily documentaries" (look sheet, script pre-flight, validate.py).
  Voice: Kokoro via scripts/tts.py (free) unless the chosen style's own reference says no narration (B10 defaults to none: for a
  documentary keep narration).
- **The daily Stickman Short is a WORDLESS physical-comedy Short (Ashu, Dec 18 2026)**, after the reference
  @avenuanimations "failed strategies of mosquito!" (youtube.com/shorts/ipxkqTZj6P8). **The character is now ZED, the house
  stickman (Ashu, Dec 27 2026, from his own reference drawing)**: white round head with three hair tufts, dot eyes and
  expressive brows, a sly half-smile, black T-shirt, cuffed blue denim shorts, thin outlined limbs, white sneakers. Never
  redraw him by hand: load `explainer/stickman/zorbly_stick.js` with build.js `--pre` and draw him with
  `ZStick.draw(ctx, x, y, s, ZStick.pose('<pose>', t), t)` (47 poses incl. walk/run/jump/sit/type/fall/push/carry, 33 faces,
  front/side/back views, IK hand/foot targets, `blend()` between poses). Character sheet:
  `explainer/stickman/zed_character_sheet.png` (re-render with sheet.html). Add a pose or face to the rig when a story
  needs one, never a one-off copy. Other people in his world use the same rig in costume (Dec 28 2026: hair, hat, face2, front, long, longSleeve,
  skirt, wide, shoes; 60 ready costumes in `explainer/made/20261228-prohibition/kit_z.js` WHO). The old
  grey round-head look is retired. Set him in a lit, living place (see "Motion, light, camera, nature, emotion"); one relatable everyday conflict with an escalating
  gag and a payoff that loops; a hard cut every 1-2 s and a new camera setup on almost every shot (wide, Dutch extreme
  close-up, macro on the eyes, overhead POV, low-angle villain/hero, object flying at the lens, wide payoff), continuous camera
  drift and living characters (breathing, blinks, squash and stretch); no narration and no captions, only a small white title
  badge at the top from frame 0; sound effects for every action plus a comedy music bed (see "Sound"). 35-60 s (Ashu, Dec 19 2026: "funny Stickman videos are
  good, keep learning from them, a little longer"): a mini story in 3 acts, setup (5-8 s) -> 4-6 escalating gags, each bigger
  and with a new tool or twist, a mid-point surprise at 50-70 % -> payoff that flips it and loops to the first frame. Never
  pad: every 6-8 s must bring a new gag, prop or reversal. Never draw-on.
  Worked example (Ashu approved the look): `explainer/made/20261218-stickman-alarm-sample/story.js` + `sound.py`. Use your
  own premise every day, never the reference's gags.
- **Keep learning (Ashu, Dec 19 2026: the funny Stickman Shorts work)**: before writing each Stickman Short, read the log rows and
  made/<id>/sound.md of every earlier Stickman Short, and their public numbers in archive/videos.json (views, likes, comments,
  and the Studio retention export when content/retention/<youtube_id>.csv exists). Write down what the best ones share (premise
  kind, first gag time, number of gags, payoff, length) and what the weakest share, apply it, and say it in the log row
  (`learned_from`). After the drop add ONE comedy lesson (timing, camera, sound or premise) to lessons.md.
- **The Zorbly zoo (Ashu, Dec 28 2026)**: 27 original flat-style animals with poses and faces (`stickman/zorbly_zoo.js`, guide in `stickman/CAST.md`). Use them for any animal in a Stickman Short instead of drawing a custom rig.
- **The Zorbly cast (Ashu, Dec 28 2026)**: 18 original supporting characters in 7 styles (line, bean, scribble, kid, crayon, doodle,
  sticker) in `explainer/stickman/zorbly_cast.js` (`ZCast`, guide `stickman/CAST.md`, sheet `stickman/cast_sheet.jpg`). They take Zed's
  poses and face names, so any Short can give Zed a family, friends, a boss or a crowd. Pick one style per video for the side cast.
- **Studio brief (Ashu, Dec 29 2026)**: every Stickman Short also follows `explainer/studio/SHORT_STUDIO.md` (see "Studio briefs: every video"): write production.md first, lock the bible from our cast, costume and zoo kits, energy-tag every scene, a pattern interrupt every 1.5-3 s, a 0.2-0.4 s silence before each punchline, a twist plus seamless loop, and record `studio_audit`.
- **Reference study (Ashu, Dec 28 2026)**: Ashu sent 5 reference Shorts (@avenuanimations mosquito, three @ricoanimations stickman memes, a 3D
  creature short). Read `explainer/stickman/REFERENCE_STUDY.md` before every Stickman Short and apply it: stretch-scream faces (`headSY` + face
  `mega`) on the biggest reaction of each act, a blurred foreground layer (`Film.fgHead`/`Film.dof`) in 3+ shots, a muted world with ONE accent
  colour, villain/object POV shots (`Film.reticle`, `Film.zoomLines`), whoosh frames (`Film.flash`) between fast shots, and ONE sound mode per
  video: no-music real-sound mode or a meme-drop on the punchline (alternate them and log `sound_mode`). Try the new story formats it lists
  (failed strategies of <villain>, how to easily..., the build-a-gadget arc). Never their stereotypes or violence.
- **Frame 0** (Shorts monetization rule A): B9 draws ideas stroke by stroke, so start on a FINISHED first drawing plus the 2-4 word
  hook (draw-on begins from the next idea), and test t = 0, 0.3, 1.0 like every Short.
- Deliver through the same path: final.mp4 + meta.json (`kind`, `style`, `engine: "stickman-video-director"`, `proven_by`, `recipe`),
  qc.py / validate.py, `make_drop.py`, log.json, stories.json (documentaries) and explainer/made/<id>/ (text files only).

## Studio briefs: every video (Ashu, Dec 29 2026)
Ashu wants every Short and every long video planned and made like a full studio, still fully unattended. Before building, read and follow the matching brief: `explainer/studio/SHORT_STUDIO.md` for every Short (Stickman and explainer), `explainer/studio/LONG_STUDIO.md` for every documentary. Each run writes `production.md` (concept and packaging, locked character bible, scene-by-scene sheet with energy levels, build notes, self-audit), builds from it, checks the audit against the render, copies production.md to made/<id>/ and records `studio_audit` in the log row. The task prompt and this file still decide format, length, voice and proven-topic rules.

## Retention and reward: every video (Ashu, Dec 18 2026)
Keep the viewer rewarded the whole way through. Check these in the script and again on the test frames; note in the log row
(`retention_plan`) where each one lands.
- **Novelty every few seconds** (already in the rules): a new picture every 1-1.5 s in Shorts, 2.5-4.5 s in documentaries.
- **Open loop at 0 s, closed at the end**: the hook asks something the video only answers in its last seconds. Documentaries
  also open a smaller loop in each chapter and close it inside that chapter.
- **Mid-point reward (Shorts)**: at 50-70 % of the runtime put the biggest surprise: the twist, the funniest gag or the most
  surprising fact, with a hit sound and a camera punch-in. Never let the middle be the calm part.
- **Escalation (documentaries)**: every chapter builds to ONE peak in its last 30-45 s: the biggest picture, sound and reveal of
  that chapter (a slower push-in, music swells, then a beat of silence before the turn). The film's single biggest peak is in
  the last 20 %, where it answers the cold open.
- **Reward for finishing**: the last 2-3 s always give something extra: a final twist, a callback to the opening gag, or a teaser
  of the next video. Never end on a plain summary or a fade.
- **Seamless loop (Shorts)**: the last frame flows straight into the first: same set and framing, the last line or action
  leading back into the opening one, so a replay feels continuous (replays count as views).
- **Measure**: when a Studio retention export exists (content/retention/<youtube_id>.csv), the weekly review names the exact
  second viewers leave and what was on screen there; the next videos fix that pattern, and the finding goes into lessons.md.

## Motion, light, camera, nature, emotion: every video (Ashu, Dec 27 2026)
Ashu: "the videos are good, but make the animations more smooth, add lighting, add camera direction, add more realistic
nature, and more realistic voice reactions, put emotion in the talk wherever it's needed." Shared kit:
`explainer/stickman/film.js` (window.Film); load it with `--pre` (concatenate with zorbly_stick.js when both are used).
Worked example: Zed motion test, 8 s at 60 fps (golden-hour field, push-in, punch-in + shake on the reaction, wind, leaves).
- **Smooth**: render Shorts at `--fps 60` (documentaries stay 30 for render time). No linear moves: every position, scale
  and camera move uses `Film.ease` (inOut for moves, out for arrivals, back/elastic for pop-ins and landings) or
  `Film.track` keyframes. Things that stop settle with `Film.spring` (overshoot then rest). Secondary motion on hair,
  tails, cloth, antennas, leaves (`Film.follow` lag or `wind`). Anticipation before big actions (crouch before a jump,
  wind-up before a throw), squash on landing. Blend poses with `ZStick.blend` instead of cutting between them. A whip or
  very fast move gets `Film.smear` blur.
- **Light**: every scene picks a time of day / light (`Film.light(ctx, W, H, 'morning|noon|golden|dusk|night|indoor|lamp|storm|studio', t)`
  as the last pass, then `Film.grade`). The characters' `light` (-1..1) matches the scene's key-light side, with a `rim`
  colour for golden hour, night and lamp scenes. Contact shadows under everything that stands (`Film.contactShadow`,
  shrinking in the air). God rays through windows and trees where they fit; lamps may flicker. Check contrast on the
  test frames: white stays white on the face, the scene must not look foggy.
- **Camera direction**: write a shot list with a purpose per beat and drive it with `Film.Camera` keys (focus x/y, zoom,
  roll), handheld `hand: 1` for life (0 for calm documentary diagrams). Establish wide, push in slowly while tension
  builds, PUNCH IN (+25-40 % zoom in 0.15 s, ease out) with `shake` on the hit / reveal / mid-point reward, reaction
  close-ups at zoom 1.6-2.2 on the face, dutch roll for panic, low angle for a villain or a triumph, follow moves for
  chases. Never hold a static frame longer than 1.5 s in a Short: either the camera or something in frame moves.
- **Nature and life**: outdoor scenes have depth: sky gradient, sun glow, drifting clouds (two depths), layered hills
  (far = paler), trees and grass swaying in one shared wind (`Film.wind`), and weather/ambient particles (leaves,
  petals, rain, snow, dust in sunbeams, fireflies at night, bubbles underwater). Indoors: dust in the light, a curtain
  that breathes, a ticking clock hand, steam from a mug. Characters breathe, blink and shift weight when idle. Animals
  move with real gaits (look up reference footage of the real animal for every animal Short).
- **Emotional voice**: tag the narration lines where the feeling turns with tts.py's emotion tags: `[excited] [happy]
  [amazed] [shocked] [funny] [sad] [serious] [scared] [nervous] [angry] [whisper] [suspense]` (pitch, pace, loudness, a
  pause before, and texture). At least 3 tagged lines per Short (the hook, the mid-point reward, the payoff) and the peak
  of every documentary chapter; leave plain explaining lines untagged so the emotional ones stand out. Write the feeling
  into words and punctuation too ("Wait... what?!", "No. Way."). Match the faces on screen to the tag on that line.

## Sound: every action makes the sound it would really make (Ashu, Dec 18 2026)
Applies to every video (Shorts, Stickman, documentaries). Worked example: `explainer/made/20261218-stickman-alarm-sample/`
(`sound.py`, `sound.md`).
- **Spot first.** Before mixing, list every on-screen action with its time and the sound it would REALLY make: the object, its
  material and the force (a hand slamming a plastic alarm clock = punch + plastic clack + wood thump of the nightstand; a lamp
  falling = soft hit + metal base + glass bulb). Layer 2-3 recordings for big hits (impact + material + surface). Keep that spot
  list in `made/<id>/sound.md`.
- **Recordings first.** Use the free, licensed library bundled with stickman-video-director (890 files, 825 CC0: Kenney impacts,
  punches, wood/glass/metal/plastic/cloth foley, swishes, boings, laughs, room tones, stingers, 31 music tracks). Clone it as in
  "Stickman videos", then `node scripts/audio-library.mjs search <word>` / `list --kind music` and
  `export --ids a,b,c --out $W/lib` (copies the files, their license evidence and CREDITS.md). Synthesize ONLY what has no
  recording, modelled on the real source (see sound.py: mechanical alarm bell, snore, trumpet, air-rush whoosh). The
  lib/sound.js beeps (pop, ding, blip, whoosh...) are small UI accents only, never stand-ins for real objects.
- **Music that fits and reacts.** Choose a track whose mood fits the story (comedy: Fluffing a Duck, Monkeys Spinning Monkeys,
  Sneaky Snitch, Merry Go; suspense: Decisions, Investigations; history: Teller of the Tales, Five Armies; or music_bed.py).
  Duck it under big sound moments, cut it to a beat of silence right after the punchline hit, bring it back on the next beat.
  Kevin MacLeod tracks are CC BY: put the credit line from CREDITS.md in the description.
- **Check by numbers** (we cannot listen): measure every spotted event (0.25 s RMS from the mix); each key action must be
  clearly audible (within ~10 dB of the loudest event; short library swishes need a longer synthesized air-rush under them);
  then qc.py. vidIQ's sound-effect search is free, but its files cannot be downloaded in the sandbox.

## Get better every run (Ashu, Dec 5 2026)
- Before building, read `explainer/lessons.md` and apply every lesson that fits this video.
- Check how the last videos did: in `archive/videos.json`, compare Zorbly's top 10 and bottom 10 public videos of your
  kind by views and likes from the last 30 days (title shape, first frame, style, length). Copy what the winners share.
- After the drop, add ONE short, specific lesson to `explainer/lessons.md` (what you found and fixed in step 4, or a
  pattern the numbers showed), dated, with the video id. Keep the file under ~80 lines: merge or delete lessons that are
  repeated or no longer true. Commit it with the log.

## 0. Setup
```bash
cd /home/claude/shorts-autopilot && git pull --rebase   # or: git clone https://github.com/akachwaha27/shorts-autopilot
pip install -q kokoro-onnx soundfile --break-system-packages
mkdir -p ~/.claude/youtube && cp content/voice.md ~/.claude/youtube/voice.md
```
The style prompts and their two library files are third-party (Futurepedia's AI Style Atlas), so they are NOT in
this public repo. Fetch them from Ashu's private **Explainer Toolkit** artifact with the Artifact tool:
`action: "read"`, `url: "https://claude.ai/artifact/LS2xddGa8sUMVQHLQKXG49"`,
`paths: ["lib/harness.js", "lib/sound.js", "<the template from step 1>"]`, then copy them into `explainer/lib/` and
`explainer/templates/` (both git-ignored). Never commit them.

## 1. Pick
`python3 explainer/scripts/pick.py short` (or `long`) prints the next topic from the **explainer topic sheet**
(`explainer/topics/queue.csv`, `topic_row`), a style for it (from the row's `styles` when it lists any, never one of the
last 4 styles), its template, shell and canvas size, and the topics made recently. Read the whole template
(`MY CONTENT` / `MY VOICEOVER TIMING` are the slots, the `REFERENCE STYLE SOURCE` is the style guide; the H library and
sound kit are the files in `lib/`).

### 1b. Lemo-Opuscar styles (added Nov 8)
About half the picks (`share` in `explainer/lemo_styles.json`) come from **Lemo-Opuscar**
(github.com/lemomo-ai/lemo-opuscar, MIT): 12 film styles such as Whiteboard Explainer, Copperplate Engraving, Watercolor
Brush, Isometric Infographic, Mid-century Cartoon, Halftone Dossier and Brick Toy. pick.py then prints
`"source": "lemo"`, `lemo_slug`, and `lemo_lane` (the topics it suits). For those runs:
```bash
LEMO_OPUSCAR_HOME=/home/claude/lemo-opuscar sh -c 'git clone -q --depth 1 --filter=blob:none --sparse https://github.com/lemomo-ai/lemo-opuscar "$LEMO_OPUSCAR_HOME" 2>/dev/null; cd "$LEMO_OPUSCAR_HOME" && sh plugin/skills/lemo-opuscar/scripts/setup.sh demo <lemo_slug>'
```
- **The style guide is `styles/<slug>/STYLE.md`** (read all of it: essence, materials, colour logic, type, motion,
  camera grammar, sound palette, native moves, what to avoid). It replaces the Atlas template's REFERENCE STYLE SOURCE.
- **`styles/<slug>/DEMO.md` and `demo/*.js`** are a working film in that style: read them for *technique* (how strokes,
  textures, materials and camera are actually drawn), then write your own code. Never reuse the demo's story, shots,
  props, characters, timings, music or voice. Its demo assets are CC BY and are not to be copied into the video.
- **Use the style's engine when it ships one** (MIT, so it may be bundled into the video): 
  `bash explainer/scripts/lemo_engine.sh <slug> $W/engine.js` bundles `demo/engine/index.js` or `demo/engine.js` into
  a plain script exposing `window.LEMO` (e.g. Copperplate Engraving gives `LEMO.B` line engine, `drawSheet`,
  `engraveText`, `writeScript`, `roundelFrame`, `leader`, `Wash`), then build with
  `node scripts/build.js <shell> $W/story.js $W/out.html --pre $W/engine.js`. It prints `none` when there is no
  engine entry (Whiteboard, Mid-century Cartoon, Brick Toy, One-line, Rubber Hose, Halftone ship loose files): then port
  the drawing technique from `demo/*.js` into story.js yourself. A worked example is
  `explainer/examples/lemo-engraving-horse/story.js` (engraving engine: figure from SVG paths + `formTone`
  hatching, occlusion with a paper fill, roundel, wash colouring, camera as a loupe in 1/z).
- Draw every figure yourself (SVG paths fed to the engine); never copy the demo's subjects, story or layout.
- Also skim `DIRECTOR.md` sections on hooks, rhythm and self-checks in the Lemo repo; this file still wins on format.
- **The contract doesn't change.** story.js is written for this repo's harness (`H` helpers, `SOUND` kit from the
  Explainer Toolkit `lib/`, still fetched as in step 0), with the same `window.BEATS / DURATION / explainer /
  scoreSound / thumbnail` and the Shorts safe zones in step 4. Lemo styles are designed at 1920x1080: re-lay them out
  for 1080x1920 (Shorts) or scale to 1280x720 (long). Draw with Canvas 2D only (no WebGL/three.js; the harness has none).
  Where a STYLE.md asks for burned subtitles, skip them, as with the Atlas styles (captions.srt goes to YouTube as
  the caption track); keep its type for on-screen labels.
- Fonts: if the style names a font that isn't in `explainer/fonts/`, add it from npm (`npm i @fontsource/<name>`,
  copy the `*-latin-<weight>-<normal|italic>.woff2` files into explainer/fonts/ and add them to FONTS in render.js;
  a 4th entry sets italic) or use the nearest one already listed. Bodoni Moda and Pinyon Script (engraving) are in.
- Pick the topic first as usual; if the style clearly fights the topic (e.g. Rubber Hose for a sad animal fact),
  re-run `python3 explainer/scripts/pick.py <kind> --lemo` once for another Lemo style.
- meta.json description ends "Animated in the <style> style." like the others; log.json `style` = the Lemo style name.

The topic sheet holds explainer ideas only, short and long, in the shape of "How Romans Heated Their Floors 2,000 Years
Ago": one "How did X work? / Why does X happen? / How is X made?" question, one mechanism, one key number, one visual
payoff. Ashu can edit it on GitHub (add rows, reorder, set `status` to `skip`). Rules:
- **Proven topics only (Ashu, Nov 24; this overrides the "never the subject itself" and "never reuse a Zack D
  Films subject" lines below).** Every video's SUBJECT must already be a proven winner: a video on that same subject
  has 1,000,000+ views. Sources: Shorts in `content/reference_signals.json` with `views` >= 1,000,000 (a Short run
  takes Shorts; a long run takes any format), ranked by `multiple`, then `views`. You can also use web search for
  million-view videos on the subject. Use the subject only, never the script, characters, scenes, shots or title
  wording: re-verify every fact, write the script fresh in the Zorbly voice, draw your own visuals. Keep the lane and
  content rules below (animals, food and body first; nothing gory, violent, tragic, political or about real living
  people), so skip proven subjects that break them (e.g. bullets, skydiving, disasters). Before taking a sheet row,
  check that its subject is proven. If it isn't, take the next row that is, or append a proven row first (fill
  `inspired_by` with the million-view source: "<channel>: <title> (<views> views, <multiple>x)"). Record the source
  in meta.json and the log row as `proven_by`.
- Make the `topic_row` pick.py gives you (the first `ready` row of your kind). Its `mechanism` and `key_number` are
  ideas, not facts: verify everything in step 2, fix the angle if the sources disagree, and if the premise turns out
  to be false, set that row's `status` to `skip` with a reason in `notes` and take the next one.
- If no row of your kind is ready, pick a fresh topic yourself (rules below) and append it to the sheet as you make it.
- Ideas come from what is breaking out. The bot saves `content/reference_signals.json` every day: the recent uploads
  of the explainer channels Ashu follows (`content/reference_channels.json`: Zack D Films, Peekaboo Kidz / Dr Binocs,
  Science ABC and similar), each with `multiple` = views / that channel's median for the same format and
  `views_per_day`. Before you start, if that file is from the last 2 days and `trend_rows_ready` is under 3, add 2-3
  new rows of your kind built from its breakouts (multiple >= 2 first, then the highest views_per_day; Shorts for a
  short run, long videos for a long run): take the TITLE SHAPE and the KIND OF QUESTION or subject area that is
  winning, never the subject itself, its script, characters or scenes. Fill `inspired_by` with
  "<channel>: <title> (<multiple>x, <views_per_day>/day)". pick.py serves rows with `inspired_by` first, so re-run it
  after adding them. Read it with the **yt-viral** skill (invoke it with the Skill tool), Shorts and long ranked
  separately against their own channel+format median:
  `python3 -c "import json;json.dump([dict(v,channel=v['channel']+' ('+v['format']+')',duration=v['seconds']) for v in json.load(open('content/reference_signals.json'))['videos']],open('/tmp/swipe.json','w'))" && python3 tools/yt_skill/swipe.py /tmp/swipe.json --min 2.0`
  Also see `reference_shapes` in content/reference_channels.json (e.g. the LEGO origin-story shape for long videos).
  If vidIQ has credits you may also use vidiq_channel_videos / vidiq_outliers on those channels.
- Keep the sheet stocked: when `ready_left` (counting the row you take) is under 6, append 3 new rows of your kind
  the same way (next free id: S### for shorts, L### for long; status `ready`; topic, mechanism, key_number, 2-3
  fitting styles joined with `|`; inspired_by; notes "idea only: verify every fact with a web search when making it").

Topic rules (for new rows and fallback picks): match the style (ancient tech → ukiyo-e / cut-paper / claymation /
low-poly; machines → isometric / pixel / flat-vector; nature → low-poly / cut-paper / napkin; body → flat-vector /
cut-paper / mid-century cartoon). Never repeat a topic from pick.py's `recent_topics`, the sheet, explainer/log.json or
archive/videos.json (titles), even reworded. Never reuse a Zack D Films subject, script, character or scene. Content
rules (content/voice.md): 13+, nothing gory, medical-advice, violent, tragic, political, religious, or about real
living people. More ideas: `explainer/topics/zack-d-films-style-explainers.md`.
Long videos: one bigger question walked through 4-6 chapters (history → how it works → a surprising detail → the
numbers → why it matters today), each chapter with its own scenes.

## Growth target (set by Ashu, Oct 26): 1,000 subscribers in 30 days
- Stay in the lane that already wins for Zorbly: animal, food and body curiosities ("Weirdest Ways Animals Sleep" 1,007
  views / 28 likes, "Foods That Smell Terrible" 768, "Animals That Fail At Camouflage" 711). At least 2 of every 3 new
  sheet rows are animal, food or body questions; history and machines fill the rest. A viewer subscribes when the next
  video is predictably the same kind of fun, so keep the lane narrow.
- Hook: the first line names the surprising thing in its first five words, with no "You'd think" / "Here's" warm-up.
  Aim for a hookscore of 50+; re-word the opening (not the facts) before recording if it scores under 40.
- Shorts end on ONE question that loops back to the first line and makes people answer in the comments (comments
  push Shorts). Long videos end with a 5-second teaser of the next question.
- Title: the question or the surprising number; one emoji at most; title.py 90+.

## 2. Facts and script
Verify every claim with a web search; keep the URLs for the description. Use commonly cited numbers and hedge
("historians think") where sources disagree. Voice per content/voice.md: friendly, curious, "you", contractions,
numbers as said. Hook first (<3 s, the question itself), the key number spoken, payoff last; Shorts end on ONE
comment question that loops back to the hook. Save `script.txt` with one phrase per line (split at commas/colons
where a narrator breathes; a phrase is 3-12 words).

### 2b. Proven-recipe check (every run, added Nov 24 at Ashu's request)
Before recording, load the **yt-viral** and **yt-shorts** skills with the Skill tool and check the script and
packaging against what is actually winning. Don't skip this because `trend_rows_ready` is already 3.
- Run the swipe (the command in step 1) and read only YOUR format's outliers (Shorts for a short run). Write down
  the ONE structural thing the top 5 share: title shape, title length, whether a number or emoji shows up, and the
  kind of question. Then compare with Zorbly's own top 10 by views in `archive/videos.json` (`youtube_stats.views`,
  public videos only). Copy the shared title shape, never the subject.
- yt-shorts rules for the script: the first line must make sense with no context, there is a turn (a claim, then
  something that complicates it), the video ends on a line and not a trail-off, and the last line sets up a loop back
  to the first. On-screen text for the first 2 seconds uses DIFFERENT words from the spoken hook (say the stakes or
  the number, not the same sentence).
- Description: the first 2 sentences hold the exact question people search for, plus the main keyword. Hashtags:
  `#shorts` plus 3 topic tags that the channel's best performers use (check them in archive/videos.json).
- Put a `recipe` field in meta.json and in the log row: one line on the pattern you copied and where it came from
  (for example "MinuteEarth Shorts 7.2x: plain 'Why do X?' 5-6 words, no number").

## 3. Voiceover (free, offline)
```bash
W=/home/claude/xwork/<id>   # <id> = YYYYMMDD-<slug>, e.g. 20261026-roman-hypocaust
python3 explainer/scripts/tts.py $W/script.txt $W --voice am_michael   # voice.wav, phrases.json, captions.srt
```
Natural mode (default since Nov 8): every whole sentence is spoken in one go, so it sounds like someone talking,
not reading comma-chunks; phrase times are snapped to the real pauses (~0.1 s). Uses the full-quality model and adds
light warmth and room tone. `--mode phrase` restores the old one-phrase-at-a-time voice if timing ever drifts.
A Short must come out at 35-60 s (Ashu, Dec 19 2026; add or cut words to land there). Voices: am_michael (default), af_heart (most natural,
warm female), bm_george (British storyteller, good for history), am_fenrir, af_bella, bf_emma. Speed 1.0-1.05.
Write for the ear so it sounds human: contractions, "you", short and long sentences mixed, one aside now and then
("and honestly, that's kind of genius"), questions the viewer would ask. Fewer commas inside a sentence: a line
break is a breath, not a full stop.

## 4. Build the animation
Write `$W/story.js` exactly as the template's WHAT TO BUILD section asks, with MY CONTENT = script.txt and MY
VOICEOVER TIMING = phrases.json, and with these house rules (the template wins on style, these win on format):
- Expose `window.BEATS`, `window.DURATION` (last phrase end + 1 s), `window.explainer(ctx, W, H_, t)`,
  `window.scoreSound(k)` and, for long videos, `window.thumbnail(ctx, W, H_)` (a still frame in the style with
  2-4 huge words; for Shorts it is optional). Wrap it in an IIFE like `examples/ice-in-the-desert/flat-vector-vertical.js`.
- The reference sources are 1280x720. For Shorts, re-lay everything out for 1080x1920: subject in the middle
  60%, headlines >=100px, labels >=44px, key numbers >=120px, nothing important in the top 150 px or bottom 260 px.
- BEATS at the top, copied from phrases.json; every visual lands on its word (<=0.2 s early, never late).
- Every scene its own background; change scenes the medium's own way; mix continuous camera moves and cuts.
- Pure function of t, seeded randomness only, cache static layers (the render seeks frames out of order).
- Sound in voiceover mode (`{ voiceover: true }`), minor sounds marked minor.
- No storyboard step (unattended run); say so in the log.

## 5. Render and check
```bash
cd explainer
node scripts/build.js <shell> $W/story.js $W/out.html
node scripts/render.js $W/out.render.html $W/out --w <W> --h <H> --test 1,<4 more times spread over the video>
```
Read every `shot_*.jpg`. Fix cropped subjects, overlapping or tiny labels, empty frames, text in the Shorts
UI zones, anything that doesn't look like the style. Re-test until clean (max 3 rounds), then:
```bash
node scripts/render.js $W/out.render.html $W/out --w <W> --h <H> --thumb <t>   # full render (~2 min per minute) + thumbnail.jpg
bash scripts/mix.sh $W/out/video.mp4 $W/voice.wav $W/out/effects_vo.wav $W/final.mp4
```
Check `final.mp4` with ffprobe (duration, audio stream as long as the video: mix.sh and make_drop.py refuse a short one) and look at 2 frames pulled with ffmpeg.

## 6. Package and send
Write `$W/meta.json`: `kind`, `title` (<=60 chars, the question; Shorts may end with one emoji), `description`
(2 sentences in search words; blank line; "Sources:" + up to 3 URLs; blank line; "Animated in the <style> style."),
`hashtags` (Shorts: exactly 4 starting `#shorts`; long: 3 without #shorts), `tags` (10-15), `pinned_comment`
(one real question), `thumbnail_text` (<=3 words), `style`, `topic`, `script` (the text), `key_facts`, `category: "27"`.
Score the title with `python3 tools/yt_skill/title.py --title "..." --thumb "..." --json` and the hook with
`python3 tools/yt_skill/hookscore.py --hook "<first line>"`; improve weak ones before sending.
```bash
python3 explainer/scripts/make_drop.py $W <id>   # pushes drop/<id>; the bot picks it up within ~20 min
```
Then append a row to `explainer/log.json` — `{"date", "id", "kind", "style", "topic", "title", "seconds", "words"}` —
and copy `story.js`, `script.txt`, `phrases.json`, `meta.json` into `explainer/made/<id>/` (small text files only,
never video, audio, lib/ or templates/). Mark the sheet row made: `python3 explainer/scripts/pick.py --done <row id> <id>`
(add `"sheet_id"` to the log row too). Commit and push to main:
`git add explainer/log.json explainer/made explainer/topics/queue.csv && git commit -m "explainer: <title>" && git pull --rebase && git push`.

## If something breaks
Fix it and carry on if you can (a bad frame, a long Short, a missing font). If the run can't finish (template
artifact unreadable, push refused, render crash you can't fix), push nothing half-made and send a push
notification saying which step failed and why.
