"""All settings come from environment variables (GitHub Secrets / Variables)."""
import os


def env(name, default=None, cast=str):
    val = os.getenv(name)
    if val is None or val == "":
        return default
    if cast is bool:
        return val.strip().lower() in ("1", "true", "yes", "on")
    return cast(val)


# --- Required secrets ---
TELEGRAM_BOT_TOKEN = env("TELEGRAM_BOT_TOKEN")
TELEGRAM_CHAT_ID = env("TELEGRAM_CHAT_ID")          # your personal chat id
GEMINI_API_KEY = env("GEMINI_API_KEY")
YOUTUBE_API_KEY = env("YOUTUBE_API_KEY")             # for reading trends
PEXELS_API_KEY = env("PEXELS_API_KEY")               # free stock video/photos (optional)
PIXABAY_API_KEY = env("PIXABAY_API_KEY")             # free stock video/photos (optional)

# --- Publishing (any you leave blank is skipped) ---
YT_CLIENT_ID = env("YT_CLIENT_ID")
YT_CLIENT_SECRET = env("YT_CLIENT_SECRET")
YT_REFRESH_TOKEN = env("YT_REFRESH_TOKEN")
YT_PRIVACY = env("YT_PRIVACY", "private")            # set Variable YT_PRIVACY=public after Google approves your API audit

FB_PAGE_ID = env("FB_PAGE_ID")                       # Facebook Page that gets the Reels
FB_PAGE_TOKEN = env("FB_PAGE_TOKEN")                 # Page token from tools/get_meta_token.py (doesn't expire)
IG_USER_ID = env("IG_USER_ID")
IG_ACCESS_TOKEN = env("IG_ACCESS_TOKEN") or FB_PAGE_TOKEN  # the same Page token works for Instagram
IG_GRAPH_HOST = env("IG_GRAPH_HOST", "graph.facebook.com")
IG_API_VERSION = env("IG_API_VERSION", "v23.0")
CROSSPOST_ON_PUBLIC = env("CROSSPOST_ON_PUBLIC", True, bool)  # Reels go out when the Short turns public on YouTube
CROSSPOST_MAX_AGE_HOURS = env("CROSSPOST_MAX_AGE_HOURS", 48, int)  # skip videos that went public before this
# AK_ Dec 7 2026 (Ashu): also post the backlog of Shorts that went public before Instagram/Facebook were connected (or
# that the trimmed state forgot): best YouTube views first, spread out (the IG API can't schedule Reels, and dumping
# dozens at once hurts reach and can trip spam limits). 0 turns the backlog off.
CROSSPOST_BACKLOG_PER_DAY = env("CROSSPOST_BACKLOG_PER_DAY", 6, int)
# AK_ Dec 7 (Ashu: "best timing"): backlog Reels go out at these UTC times (evening/lunch peaks for Zorbly's three
# audiences, matching the YouTube slots): 00:00 = 7 PM New York, 03:30 = 9 AM India / 11:30 AM Singapore,
# 06:30 = noon India, 12:30 = 8:30 PM Singapore, 14:30 = 8 PM India, 17:00 = noon New York. The first
# CROSSPOST_BACKLOG_PER_DAY slots are used; a slot is caught up to 2 h late (the bot runs every 20 min).
CROSSPOST_BACKLOG_SLOTS_UTC = env("CROSSPOST_BACKLOG_SLOTS_UTC", "00:00,03:30,06:30,12:30,14:30,17:00")
# AK_ Dec 7 (Ashu): every Reel caption points to the YouTube channel
YT_CHANNEL_URL = env("YT_CHANNEL_URL", "https://www.youtube.com/@ZorblyAI")
CAROUSEL_DAILY = env("CAROUSEL_DAILY", True, bool)  # one IG/FB carousel a day from a Short that just went public

TIKTOK_ACCESS_TOKEN = env("TIKTOK_ACCESS_TOKEN")
TIKTOK_REFRESH_TOKEN = env("TIKTOK_REFRESH_TOKEN")
TIKTOK_CLIENT_KEY = env("TIKTOK_CLIENT_KEY")
TIKTOK_CLIENT_SECRET = env("TIKTOK_CLIENT_SECRET")
# draft = video lands in your TikTok inbox; you add a trending sound and tap Post (works without TikTok's audit).
# direct = posts straight to your profile (until TikTok audits the app this is private-only, SELF_ONLY).
TIKTOK_MODE = env("TIKTOK_MODE", "draft")
TIKTOK_PRIVACY = env("TIKTOK_PRIVACY", "SELF_ONLY")  # direct mode only; unaudited apps may only post SELF_ONLY
INSTAGRAM_HASHTAGS = env("INSTAGRAM_HASHTAGS", 5, int)  # Instagram allows at most 5 hashtags per post

# --- Optional AI images (free tier) instead of stock footage ---
CF_ACCOUNT_ID = env("CF_ACCOUNT_ID")
CF_API_TOKEN = env("CF_API_TOKEN")

# --- Behaviour (GitHub Variables) ---
NICHE = env("NICHE", "general interest: science, tech, nature, food, travel, sports highlights, how-to")
REGION = env("REGION", "US")
LANGUAGE = env("LANGUAGE", "en")
GEMINI_MODEL = env("GEMINI_MODEL")                      # blank = auto-pick newest free Flash model
VOICE = env("VOICE", "en-US-AndrewMultilingualNeural")  # fallback voice
VOICES = env("VOICES")                               # optional comma-separated pool; blank = built-in rotation
VISUALS = env("VISUALS", "stock")                    # stock | ai (Cloudflare) | mixed
VISUAL_RESEARCH = env("VISUAL_RESEARCH", True, bool)      # look at the top Shorts on each topic before choosing footage
VISUAL_SEARCHES_PER_DAY = env("VISUAL_SEARCHES_PER_DAY", 6, int)  # 100 YouTube quota units each; keeps uploads safe
VISUAL_CHECK = env("VISUAL_CHECK", True, bool)            # Gemini looks at every candidate clip before it's used
VISUAL_MIN_SCORE = env("VISUAL_MIN_SCORE", 7, float)      # 0-10: how clearly a clip must show the subject
# fal.ai AI video clips (paid): used where stock footage can't show the line's subject
FAL_KEY = env("FAL_KEY")                                   # GitHub secret; blank = never used
FAL_VIDEO_MODEL = env("FAL_VIDEO_MODEL", "minimax/h3-max-turbo/text-to-video")  # MiniMax H3 Max Turbo, 9:16 (~$0.016/s)
FAL_RESOLUTION = env("FAL_RESOLUTION", None)                # blank = per model: MiniMax 768P, Seedance 480p
FAL_PRICE_PER_SECOND = env("FAL_PRICE_PER_SECOND", None, float)  # budget tracking; blank = estimated per model
FAL_SEEDANCE_PRICE_PER_1K_TOKENS = env("FAL_SEEDANCE_PRICE_PER_1K_TOKENS", 0.0214, float)  # fal list price, Oct 2026
FAL_DAILY_BUDGET_USD = env("FAL_DAILY_BUDGET_USD", 10.0, float)  # hard stop for the day (one ~50 s 3D animated Short is ~$0.80-1.20 on MiniMax 768P)
FAL_MAX_CLIPS_PER_VIDEO = env("FAL_MAX_CLIPS_PER_VIDEO", 6, int)
FAL_FOR_STORIES = env("FAL_FOR_STORIES", True, bool)      # story videos: AI clips first (stock rarely fits a story)
CLIPS_PER_DAY = env("CLIPS_PER_DAY", 0, int)             # daily "funniest animal moments" ideas (off: free stock clips are rarely truly funny)
CLIP_MIN_FUNNY = env("CLIP_MIN_FUNNY", 5, float)         # 0-10: how funny AI must rate a clip to use it
CLIP_ORIGINAL_AUDIO = env("CLIP_ORIGINAL_AUDIO", False, bool)  # true = clips with their own sound get no voiceover (not monetizable: reused content)
CLIP_MAX_SECONDS = env("CLIP_MAX_SECONDS", 10, float)     # longest each clip plays in the no-voiceover version
TOPICS_PER_DAY = env("TOPICS_PER_DAY", 6, int)
RANKINGS_PER_DAY = env("RANKINGS_PER_DAY", 2, int)     # how many of the daily ideas are "Top 5" countdowns
FUNNY_PER_DAY = env("FUNNY_PER_DAY", 2, int)           # min funny ideas a day (1 funny short + 1 funny Top 5); 1+ is always made
MAX_VIDEOS_PER_DAY = env("MAX_VIDEOS_PER_DAY", 4, int)
AUTO_PICK_COUNT = env("AUTO_PICK_COUNT", 4, int)     # used if you don't reply
SELECT_TIMEOUT_HOURS = env("SELECT_TIMEOUT_HOURS", 3, float)
REQUIRE_APPROVAL = env("REQUIRE_APPROVAL", True, bool)
APPROVE_TIMEOUT_HOURS = env("APPROVE_TIMEOUT_HOURS", 2, float)  # auto-publish if you stay silent
TARGET_SECONDS = env("TARGET_SECONDS", 60, int)      # spoken length; videos land at ~55-65s
FACT_CHECK = env("FACT_CHECK", False, bool)          # check script facts against Wikipedia before rendering (set var FACT_CHECK=true to enable)
POLL_MINUTES = env("POLL_MINUTES", 12, float)        # how long each run stays online answering Telegram
# Peak Shorts viewing slots (local time of your audience). Each approved video takes the next free slot.
SCHEDULE_PUBLISH = env("SCHEDULE_PUBLISH", True, bool)
PUBLISH_TZ = env("PUBLISH_TZ", "America/New_York")
PUBLISH_SLOTS_WEEKDAY = env("PUBLISH_SLOTS_WEEKDAY", "12:15,15:15,19:15,21:15")
PUBLISH_SLOTS_WEEKEND = env("PUBLISH_SLOTS_WEEKEND", "10:15,14:15,19:15,21:15")
OWN_VIDEOS = env("OWN_VIDEOS", False, bool)        # bot makes its own daily videos too (off: Claude makes them all)
CLAUDE_DAILY_UPLOADS = env("CLAUDE_DAILY_UPLOADS", 6, int)  # Claude-made: Shorts = 1,600 units (no captions/comment), long = 1,650
YT_DAILY_UPLOADS = env("YT_DAILY_UPLOADS", 4, int)   # ~2,100 quota units each; free quota is 10,000/day
KEEP_VIDEOS_DAYS = env("KEEP_VIDEOS_DAYS", 60, int)  # AK_ Dec 7: 60 so the Reels backlog keeps its files  # delete stored video files older than this (your PC sync keeps copies)
STATS_EVERY_HOURS = env("STATS_EVERY_HOURS", 2, float)  # refresh YouTube views/likes/comments for the dashboard
LIBRARY_DIR = env("LIBRARY_DIR", "archive")  # permanent archive of every video + every daily idea list

# --- Look of the finished video ---
XFADE_SECONDS = env("XFADE_SECONDS", 0.25, float)     # soft crossfade between shots; 0 = hard cuts
PROGRESS_BAR = env("PROGRESS_BAR", True, bool)       # thin bar across the top that fills as the Short plays
PROGRESS_BAR_COLOR = env("PROGRESS_BAR_COLOR", "0xFFC107")  # Zorbly yellow
PROGRESS_BAR_HEIGHT = env("PROGRESS_BAR_HEIGHT", 10, int)

WIDTH, HEIGHT, FPS = 1080, 1920, 30
STATE_FILE = env("STATE_FILE", "state/state.json")
WORK_DIR = env("WORK_DIR", "work")
GITHUB_REPOSITORY = env("GITHUB_REPOSITORY")         # set automatically in Actions
