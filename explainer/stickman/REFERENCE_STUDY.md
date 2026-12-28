# Reference study: 5 Shorts Ashu sent (Dec 28 2026)

Ashu: "analyse the style, direction, animation, story line, camera angles, music, everything needed to make more improved versions."
Studied frame by frame (every 0.33-1 s + scene cuts) and by sound picture (waveform, spectrogram, EBU R128). Take the CRAFT, never the
gags, characters, titles or shots.

| video | length / cuts | story shape | look | sound |
|---|---|---|---|---|
| @avenuanimations "failed strategies of mosquito!" (the original reference) | 13.6 s, a new shot every ~1.7 s, white whoosh frames between fast shots | the VILLAIN's point of view: a mosquito tries to bite a sleeping man; it locks targets (face, belly) with HUD corner brackets, dives at the lens, fails, ends tied in a knot | grey-blue monochrome, one warm accent (the orange belly); flat bedroom; drooling sleeper | NO music. Sparse real sounds only: snore, the buzz (its pitch wobbles with every move), whooshes, one big hit. -29 LUFS, silence between sounds |
| @ricoanimations "How to easily lose your gf" | 9.8 s, 4 shots | ironic "how to" title; walk, shock close-ups, payoff, giant laughing faces fill the screen | warm cream background, loose thick hand-drawn line, rubbery bodies; one accent colour (pink dress, red cross); over-the-shoulder close-ups with a dark foreground head | quiet effects for 6.5 s, then a loud meme song DROPS on the punchline |
| @ricoanimations "Africa in Documentaries" | 20.4 s, 6 shots | parody of a genre ("X in documentaries") | same cream look; a crowd scene; ends on an extreme close-up face, bulging eyes | voice-like grunts and crowd |
| @ricoanimations "Papa is back" | 30 s, a new shot every ~1.2 s | family mini-story with a twist reveal; ends on the same frame it opened (loop) | cream + grey; mouths stretch to 2-3x the head height on screams; dark, blurred foreground silhouettes framing almost every shot; looking through a doorway | ONE meme track wall-to-wall (LRA 2 LU, a kick every ~0.55 s), cuts land on the beat |
| 3D creature short (Ollie, 4:5) | 71 s, a new shot every ~2.7 s | a goal (see under water) -> build a gadget (nut-shell helmet, reed snorkel, glue) -> fail -> improve -> fail -> wonder reveal | Pixar-like 3D, golden light, very shallow depth of field, macro inserts of the hands crafting, POV through the helmet | soft score + foley, very dynamic (LRA 15 LU), a quiet ambient reveal |

## What to take into every Zorbly Stickman Short
1. **Faces do the comedy.** The references stretch faces far past "on model": a scream is a head 2x tall with a mouth bigger than the eyes,
   shock is eyes that bulge out of the head. Use `ZStick` `headSY: 1.6-2.4` + face `mega` for the biggest reaction of each act
   (at least 2 per Short), and the extreme close-up face as the reaction shot after every big hit.
2. **Depth in every two-shot.** A dark, blurred foreground head or prop at the frame edge (`Film.fgHead`, `Film.dof`) in at least 3 shots.
   Shallow focus is what makes the 3D short feel expensive; in 2D a blurred foreground layer does the same.
3. **One accent colour.** Muted cream or grey world, ONE saturated accent that carries the story (the villain's eyes, the prop that matters).
   Our rooms have been too busy: fewer props, a plainer background, the characters bigger.
4. **Point-of-view gimmicks.** The villain's POV with a lock-on HUD (`Film.reticle`), POV through an object (a helmet, a keyhole, a screen),
   objects rushing at the lens with `Film.zoomLines`. Between two fast shots, 2-3 frames of `Film.flash` (whoosh frame) instead of a plain cut.
5. **Sound has two winning modes; pick one per video and commit.**
   (a) Mosquito mode: no music at all, every action a real sound, true silences, the villain has a signature sound that changes with its mood
   (the buzz). (b) Meme-drop mode: near-silent foley setup, then a loud upbeat track DROPS on the punchline and carries the payoff, cuts on its beat.
   Our current "bed that ducks" sits between the two; it is safe but less punchy. Alternate modes and compare the numbers.
6. **Story formats beyond "me vs X".** "failed strategies of <villain>" (told from the villain's side: our dog, cat, alarm, mosquito-like pests),
   "how to easily <lose at something>" (ironic tutorial), "<thing> be like" genre parodies (kind ones only), the build-a-gadget arc (goal ->
   build -> fail -> improve -> reveal), the family-twist mini-story. The title is the on-screen header, short and meme-shaped.
7. **Craft inserts.** Macro shots of hands doing something precise (gluing, tying, pressing one key) make a beat readable and satisfying.
8. **Loop and length.** All four 2D references are 10-30 s and loop; Ashu's rule for us is 35-60 s, so the 2D lesson is density: no beat longer
   than its laugh, and the closing frame must equal frame 0.

## What NOT to take
- Stereotypes of a people or country ("Africa in Documentaries") and violence-for-laughs (the gf short ends in an ambulance): against our
  rules (13+, kind, advertiser-friendly, slapstick without injury). Keep the craft, never the targets.
- Watermarks, their characters, gags, titles or shots.

New kit (Dec 28 2026): `ZStick` `headSY`/`headSX` + face `mega`; `Film.dof`, `Film.fgHead`, `Film.reticle`, `Film.flash`, `Film.zoomLines`.
