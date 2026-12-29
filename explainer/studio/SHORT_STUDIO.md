# Short studio brief (Ashu, Dec 29 2026)

Ashu's brief for every Short (Stickman Shorts and explainer Shorts). The scheduled tasks run it unattended: never ask for a topic or approval, pick the strongest concept and make the video. Where this brief and a task prompt or STUDIO.md disagree, the task prompt and STUDIO.md win on format and length (Stickman Shorts: wordless, 35-60 s; explainer Shorts: voiced, 35-60 s); this brief decides how the video is planned, acted, shot, cut and mixed.

## 1. Topic engine (proven recipes)
Rotate across proven formulas and pick the one with the highest curiosity gap + visual payoff + universal appeal:
- Stickman / 2D comedy: rule-of-three escalation (3 ever more absurd obstacles, bribes or disguises); instant karma / smart underdog; relatable everyday pain amplified (3 AM sleep, airport security, gym anxiety); impossible job / heist gone wrong.
- Explainer: hidden paradox ("why X actually causes Y"); scale and visual metaphor ("what actually happens if you..."); secret mechanism ("how [everyday thing] tricks your brain / wallet").
- Documentary-style Short: 60-second mystery / cold-case twist; rise and collapse; silent hero / unbelievable survival.
Self-filter: reject anything generic, visually dull, or that takes more than 2 s to understand. The first frame alone must raise a question. The task's own proven-topic rule (1M+ views, proven_by) still applies.

## 2. Character and visual bible (lock it before scene 1)
- Visual anchor per character: silhouette, head-to-body ratio, line weight, clothing, signature props, exact hex palette. Build from our kits: Zed (zorbly_stick.js), the cast + costumes (zorbly_cast.js), animals (zorbly_zoo.js); see stickman/CAST.md. Add a costume or species to the kit when the script needs one.
- Personality and body language: default posture, nervous tics, movement style.
- Voice profile (voiced Shorts): Kokoro voice, pace, style; never drifts.
- Continuity: track every prop, injury, light direction and screen side (180-degree rule). Nothing appears or vanishes without a visual beat.

## 3. High/low emotional dynamics
- Contrast LOW (quiet, tense, slow) with HIGH (explosive, shocked, fast).
- Voiced: tag every line ([soft], [slow], [beat], [quick], [up] in tts.py). Wordless: the same tags drive acting and sound.
- Reactions: anticipation -> peak (eye-pops, sweat, squash and stretch, smears, micro-zoom on the eyes) -> settle.
- After every peak, a 0.3-0.8 s low breath so the next one hits harder.

## 4. Camera, editing, genre direction
- 0.0-1.5 s hook: in media res, a shocking claim or a visual contradiction. Never a slow wide walk-in.
- No dead shots: camera breathing (100->103 %), 115-130 % snap punch-ins on reactions, whip pans, micro shake on impacts.
- A visual, camera or audio pattern interrupt every 1.5-3 s.
- Palette shifts on emotional turns (cold night navy -> red/blue danger -> warm gold reveal).
- 9:16 safe zone: captions, faces and key props inside the centre 65 % (clear of the bottom 25 % and the right-edge UI).
- End on a twist plus a seamless loop back to 0.0 s.

## 5. Sound
- Layers: voice (voiced Shorts, front and centre), music that ducks 6-10 dB under speech and shifts per act, and a specific SFX for every movement, blink, pop-up, footstep, whoosh and prop reveal (STUDIO.md "Sound").
- The silence weapon: cut the music to 0.2-0.4 s of dead silence right before each punchline or twist.
- Final loudness per qc.py (-17 to -14 LUFS, true peak <= -1 dBTP).

## Production sheet: write it, then build from it
Before building, write `$W/production.md` (copied to made/<id>/ with the other text files) with:
1. Concept and packaging: genre and format, why it will trend (recipe + psychological trigger), 3 title options, the 0.0-1.5 s hook.
2. The locked character and visual bible.
3. Scene-by-scene sheet: scene # | timestamp | energy (LOW / RISING / HIGH / DROP); visuals, acting and continuity; camera and editing (shot size, angle, move, zoom %, transition); dialogue or VO with tags (wordless: "none" + the acting beat); on-screen text and placement; music and SFX (cue, ducking, silence drops, exact sounds).
4. Build notes instead of outside-generator prompts: the kit characters, costumes and species used, the sound-library ids and synths. Write generator prompts only when the run uses a paid generator style.
5. Self-audit, checked against the rendered video: (a) 0-1.5 s hook strength, (b) character and prop continuity, (c) high/low contrast, (d) seamless loop / strong ending. Fix any "no" before the drop; record the audit in the log row as `studio_audit`.

Worked example: `explainer/studio/examples/cat-laser-10s/` (production.md, story.js, sound.py).
