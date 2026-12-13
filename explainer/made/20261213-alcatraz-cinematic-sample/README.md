# Alcatraz: cinematic evidence-wall sample (Dec 13 2026)

A 61-second sample in the cinematic-film engine (`explainer/skills/cinematic-film`, MIT), rendered as a 16:9 long-form opening and a 9:16 Short from the same wall. `VERT=1` switches to the Short framing.

- Voice: Kokoro bm_george via `explainer/scripts/kokoro_takes.py`.
- Prints: illustrations drawn with PIL and marked ILLUSTRATION (Wikimedia photos are blocked in the sandbox). The Bay map is also a drawn print, positioned via `mapfrac.json`.
- Sound: the engine's synthesised effects, plus a tense music bed from `music_bed.py`, mixed with `mix_soundtrack.py`.
- Facts are from the FBI's Alcatraz case page: https://www.fbi.gov/history/famous-cases/alcatraz-escape
- Render time: about 8 minutes per minute of video at 1080p on 2 CPUs.
- File size: the engine's film grain makes files large (about 30 MB per minute at CRF 26). Lower `film.look["grain"]` for long films.
