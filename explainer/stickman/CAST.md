# Zorbly cast (Dec 28 2026)
Our own stick-character family, built in code (`explainer/stickman/zorbly_cast.js`, `window.ZCast`) from Ashu's reference
study (his 12 reference images + the project's Zorbly folder sheets). Original designs: never trace or copy the reference art.
Sheet: `stickman/cast_sheet.jpg` (lineup, poses, faces).

Load: `cat zorbly_stick.js film.js zorbly_cast.js > pre.js` then `build.js ... --pre pre.js`.
Draw: `ZCast.draw(ctx, x, y, scale, ZCast.cast.mia, ZStick.pose('walk', t), t)`; x,y = ground point. Same pose fields as Zed
(armL/armR, legL/legR, hL/hR IK, lean, headTilt, rot, air, flip, squash, look, armsOver, heldL/heldR, headSY) and the same face
names (+ `idea` light bulb). New one-off character: `ZCast.make({ style, body, hair, hairColor, skin, top, pants, outfit, shoe, tie, ... })`.

| style | look (reference) | cast |
|---|---|---|
| line | thick ink limbs, white mitten hands with fingers, coloured hair + shoes (image 1) | mia, leo, ivy |
| bean | coloured bean body, thin legs, ring hands, dark shoes, ground shadow (image 2) | sunny, pip |
| scribble | bean body filled with colour hatching, tie option (image 3) | kiwi, boss |
| kid | stick kids in T-shirt/shorts/dress/pants, hair styles, 3-finger hands (image 4) | tom, lily, ray, rosa |
| crayon | coloured-pencil wobble that boils at 8 fps, hatched clothes, blush, tie (images 5-6) | mrbanks, poppy, gus |
| doodle | loose navy ink, big oval head, loop hands and feet (image 12, hand-drawn collection) | dot |
| sticker | big glossy eyes, small patterned body, white sticker outline (kids-exercise sheet) | nori, max, bea |

Hair: side, ponytail, pigtails, bob, long, short, spiky, tuft, curl, mop, bun, cap, headband. Extras on faces: tears, sweat,
!, ?, zzz, vein, steam, sparkle, blush, bulb. Zed (zorbly_stick.js) stays the channel's hero; the cast are the people around him.
Not built yet: the fully illustrated cartoon kids (images 7-11, set-people sheet), police costumes and a chibi style (vecteezy police/chibi sheets).

## Costumes (zorbly_cast.js)

Any character can wear these; mix freely: `C.make({ style: 'bean', wear: 'robber', hat: 'beanie', mask: 'bandit' })`.

- `hat`: beanie, copcap, hardhat, chef, crown, party, cowboy, cap, tophat, helmet, slouch (Australian slouch hat) (`hatColor` to recolour). Hats replace front hair; set `hairUnderHat: 1` to keep it.
- `mask`: bandit, shades, goggles.
- `wear` (bean and scribble bodies): robber, prisoner (`number`), cop (belt, buttons, star badge), vest (hi-vis), apron, suit, doctor, sport (`number`), soldier (khaki, 1910s-30s).
- Ready-made: `cast.robber`, `cast.cop`, `cast.digger` (Australian soldier, Emu War test) (first used in the 10 s test "the guard dog has a price").
- Add new costumes when a script needs them: a hat goes in `hatWear`, a body costume in `bodyWear`.

## The Zorbly zoo (zorbly_zoo.js)

28 original animals in the soft flat two-tone style of Ashu's vecteezy animal sheet (our own designs built from parts, never traced). Sheet: `zoo_sheet.jpg`.

- Load after the cast: `cat zorbly_stick.js film.js zorbly_cast.js zorbly_zoo.js > pre.js`.
- `ZZoo.draw(ctx, x, y, s, 'dog', { pose: 'walk', face: 'happy', flip: -1 }, t)`: x,y is the ground point; faces right unless `flip: -1`. Returns `{ mouth }` in canvas px (for a held prop or a bark puff).
- Quadrupeds (dog, puppy, cat, fox, lion, tiger, bear, polarbear, panda, redpanda, elephant, giraffe, zebra, deer, moose, rhino, hippo, camel, bison) take poses stand, walk, run, sit, lie, beg, jump (`u` 0..1 = jump progress), sleep.
- Upright animals (penguin, monkey, gorilla, koala, kangaroo, owl) take stand, walk, wave, cheer. croc (`mouthOpen` 0..1), flamingo and emu (stand, walk, run, peck) are one-off shapes.
- Faces: happy, grin, laugh, sad, cry, shocked, surprised, scared, angry, furious, confused, love, sleepy, asleep, excited, smug, wink, yawn, puppy, determined, suspicious, eating, disgust, tongue. Extras `['!','?','zzz','sweat','tears','hearts']`.
- Other options: `wag`, `earDrop` (sad flop ears), `trunkUp`, `headTilt`, `look:[dx,dy]`, `squash`, `rot`, `shadow:false`.
- Scale: about 0.4 for a quadruped next to a Zed at s≈0.6; the gorilla and croc are big, so scale them down.
