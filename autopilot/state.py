"""Tiny persistent state, committed back to the repo by the workflow."""
import json
import os
from datetime import datetime, timezone

from . import config


def now():
    return datetime.now(timezone.utc)


def iso(dt=None):
    return (dt or now()).isoformat()


def parse(s):
    return datetime.fromisoformat(s)


def load():
    if os.path.exists(config.STATE_FILE):
        with open(config.STATE_FILE) as f:
            return json.load(f)
    return {"tg_offset": 0, "batches": {}, "videos": {}, "history": []}


def _awaits_crosspost(v):
    if v.get("status") != "published" or v.get("crosspost_done") or v.get("package", {}).get("format") == "long":
        return False
    res = v.get("results") or {}
    return any(not (res.get(p) or [None])[0] and "not configured" not in str((res.get(p) or ["", ""])[1])
               for p in ("Instagram", "Facebook"))


def save(st):
    os.makedirs(os.path.dirname(config.STATE_FILE), exist_ok=True)
    try:  # permanent archive first (state below is trimmed); never let it break a run
        from . import library
        library.record(st)
    except Exception as e:  # noqa: BLE001
        print("library update failed:", e)
    try:  # mark content-plan rows Sent / Making / Preview / Published ...
        from . import plan
        plan.sync(st)
    except Exception as e:  # noqa: BLE001
        print("content plan update failed:", e)
    # keep the file small: last 60 history entries, last 7 batches
    st["history"] = st.get("history", [])[-60:]
    for k in sorted(st.get("batches", {}))[:-7]:
        st["batches"].pop(k, None)
    done = [k for k, v in st.get("videos", {}).items() if v["status"] in ("published", "rejected", "failed")]
    # AK_ Dec 7 2026: keep Shorts still waiting to go public (their Reels post then); trimming them after 30 videos
    # (~a week) meant Shorts scheduled a week ahead were forgotten before they could be cross-posted.
    waiting = [k for k in done if _awaits_crosspost(st["videos"][k])]
    keep = set(sorted(done)[-30:]) | set(sorted(waiting)[-120:])
    for k in done:
        if k not in keep:
            st["videos"].pop(k, None)
    with open(config.STATE_FILE, "w") as f:
        json.dump(st, f, indent=2)
