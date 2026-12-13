# New Coke 3D sample (Dec 13 2026)

A 59-second documentary cold open, made to test 3D quality for Zorbly. Every frame is computed by C++ code: no AI images or video, no paid tools.

- Renderer: style #482 from [petergpt/cpp-3d-styles](https://github.com/petergpt/cpp-3d-styles) (MIT License, Copyright (c) 2026 petergpt and contributors). Its kitchen set, shading and character rig are reused.
- `diner.hpp` is new for Zorbly: a 1985 soda-counter scene, re-dressed character, props (cans, cups, letters, bottle crate), acting and camera for 7 shots timed to `phrases.json`.
- To rebuild:
  1. `git clone --depth 1 https://github.com/petergpt/cpp-3d-styles`, then `python3 styles.py extract 482 study`.
  2. Copy `diner.hpp` into `study/src/50/`.
  3. In `studio.cpp`, include `diner.hpp`, then add `if(id=='n'){prints[0]=prints[1]=V{100,9,100};diner::perform(*this);}`.
  4. In `light.hpp`, let `id=='n'` use `kitchen::paint`. In `lens.hpp`, skip `contours()` for `'n'`.
  5. Build: `clang++ -std=c++20 -O3 -ffast-math studio.cpp -o render`.
  6. Render: `./render n 1280 720 <first frame> <count>` (raw RGB24 to stdout, 24 fps).
- Speed: about 1 s per frame at 1280x720 per CPU, so ~12 minutes for 59 s on 2 CPUs.
- Finishing: text cards and the upscale to 1080p were added with ffmpeg; voice from Kokoro bm_george; music from music_bed.py.
- Facts are from [Coca-Cola's own history page](https://www.coca-colacompany.com/about-us/history/new-coke-the-most-memorable-marketing-blunder-ever): nearly 200,000 taste tests, April 23 to July 11 1985 (79 days), 1,500 calls a day by June, and the "Chief Dodo" letter.
