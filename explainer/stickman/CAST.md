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
Not built yet: the fully illustrated cartoon kids (images 7-11, set-people sheet) and animals (vecteezy folders, pending).
