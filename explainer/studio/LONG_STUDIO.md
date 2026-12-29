# Long-form studio brief (Ashu, Dec 29 2026)

Ashu's brief for every long video (the daily documentary, Stickman days included). The scheduled task runs it unattended: never ask for a topic or approval. Where this brief and the task prompt or STUDIO.md disagree, the task prompt and STUDIO.md win on runtime, story bank, styles, voice and the 10M+ proven-story rule; this brief decides packaging, retention architecture, the bible, emotion and the mix.

## 1. Topic and packaging
- Proven long-form recipes: untold collapse / disaster (one tiny mistake -> massive downfall); impossible heist / con / escape (step-by-step cat and mouse); dark history / forgotten experiment (true, with a psychological twist); hidden system ("how X actually controls Y"); scale and paradox deep dive; myth vs brutal reality; long stickman storytime (multi-chapter, recurring cast, escalating gags).
- Never pick a topic unless it pairs with a thumbnail of 3 elements max and a curiosity title under 55 characters that reinforce, never repeat, each other.

## 2. Retention architecture
1. 0:00-0:05 confirm the title and thumbnail promise; 0:05-0:20 drop into the highest-stakes moment or a shocking paradox; 0:20-0:30 plant the master open loop ("To understand how X happened, we have to go back to Y..."). Never "welcome back" or "in this video we will".
2. Causal chaining: "but" / "therefore", never "and then". Every chapter is caused by the one before.
3. A micro re-hook every 60-90 s and a mini-cliffhanger at the end of every chapter.
4. A visual pattern interrupt every 4-7 s: stickman skit, animated diagram, map zoom, photo-style parallax (drawn stand-ins while archive sites are blocked), kinetic text, lighting shift. Nothing static for more than 7 s.
5. Ending: the final payoff, then a curiosity bridge to another Zorbly video in the last 10 s. No "thanks for watching" / "bye".

## 3. Character, visual and colour-arc bible
- Narrator persona: Kokoro voice (per the task's voice rules), tone, pace, personality, recurring visual avatar if any.
- Story characters: silhouette, clothing, props, palette, quirks, identical from minute 1 to the end (use and extend our kits: stickman/CAST.md).
- Colour arc per act, e.g. act 1 warm/normal -> act 2 desaturated/tense -> act 3 dark high-contrast climax -> act 4 dawn/resolution.

## 4. Emotion and audio
- Alternate LOW (intimate, [soft] [slow], [beat] before the key word; music down to a drone or silence), RISING (steady, building; pulsing underscore), HIGH (urgent, crisp, [up] [quick]; full swell + impacts) and BREATH (0.8-1.5 s pause after a revelation).
- J-cuts and L-cuts: the next scene's music or SFX leads the picture cut by 0.5-1.0 s at chapter transitions.
- Mix: voice clear on top, music ducked 8-12 dB under narration, foley on every pop-up, map pin and character action; finished loudness per the task's checks.

## Production sheet: write it, then build from it
Before building, write `$W/production.md` (copied to made/<id>/) with:
1. Packaging and retention blueprint: genre, runtime, 16:9; 3 titles under 55 characters; thumbnail blueprint (foreground subject, background contrast, 1-3 words, expression or focal point); the 0:00-0:30 cold open and master open loop.
2. The locked character, visual and colour-arc bible.
3. Chapter-by-chapter sheet (cold open, acts, climax, resolution/bridge). Per scene: chapter and scene # | timestamp | energy (LOW / RISING / HIGH / BREATH); full narration with delivery tags; visuals, acting, continuity; camera and editing (shot type, parallax, J/L-cut, interrupt cue); on-screen graphics and captions; music and SFX (stem changes, ducking, silence drops, exact sounds); the chapter re-hook line.
4. Build notes instead of outside-generator prompts: voice direction summary, per-act music plan (music_bed.py moods), kit characters and styles. Write generator prompts only on a paid-generator Stickman style.
5. Long-form retention audit, checked against the finished film: (a) 0-5 s click confirmation, (b) a re-hook every 60-90 s, (c) high/low contrast, (d) no static stretch over 7 s, (e) a clean curiosity-bridge ending. Fix any "no" before the drop; record it in the log row as `studio_audit`.

Worked example (cold open only): `explainer/studio/examples/emu-war-cold-open/` (production.md, script.txt, story.js, sound.py).
