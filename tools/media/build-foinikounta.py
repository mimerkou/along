"""along. — Full Moon SUP Yoga (Foinikounta) single event images (Stage 07.2).
Masters: the along/"full moon sup yoga" folder (OneDrive). Writes shared/media/foinikounta/<name>-{800,1600}.webp.
All masters here are TEMPORARY AI-generated illustrations (source: "ai" in shared/experiences.js), never a record of the event.
Replacing them with Konstantinos' authentic photos = new masters + new names in the data; layout and motion stay as they are.
Usage: python3 tools/media/build-foinikounta.py <"full moon sup yoga" dir>
Provenance: docs/MEDIA-REGISTER.md (Stage 07.2)."""
import os, sys
from PIL import Image

ROOT = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "shared", "media"))
ASSETS = [
    # name                               master                                                  aspect  fy   fx
    ("foinikounta/ai-moon-salute",       "a_wide_cinematic_moody_sunset_twilight_seascape.png",  None,   .5,  .5),
    ("foinikounta/ai-moon-salute-p",     "a_wide_cinematic_moody_sunset_twilight_seascape.png",  4/5,    .5,  .62),  # keeps the moon in frame
    ("foinikounta/ai-beach-circle",      "a_warm_golden_hour_beach_scene_a_group_of_young_a.png", None,  .5,  .5),
    ("foinikounta/ai-sunset-board",      "a_cinematic_golden_hour_seascape_at_sunset_near_a.png", None,  .5,  .5),
    ("foinikounta/ai-moon-sup",          "a_wide_cinematic_night_dusk_scene_a_calm_ocean_w.png",  None,  .5,  .5),
    ("foinikounta/ai-moon-meditation",   "a_cinematic_photorealistic_twilight_night_seascap.png", None,  .5,  .5),
    ("foinikounta/ai-moon-sea",          "a_cinematic_night_seascape_a_tranquil_mediterrane.png", None,  .5,  .5),
    ("foinikounta/ai-morning-paddle",    "a_cinematic_sunlit_outdoor_scene_of_people_paddle.png", None,  .5,  .5),
    ("foinikounta/ai-sunset-paddler",    "a_cinematic_sunset_sunrise_seascape_photo_a_low_w.png", None,  .5,  .5),
]

def crop(im, aspect, fy, fx):
    if not aspect: return im
    w, h = im.size
    if w / h > aspect:
        nw = round(h * aspect); x = round((w - nw) * fx); return im.crop((x, 0, x + nw, h))
    nh = round(w / aspect); y = round((h - nh) * fy); return im.crop((0, y, w, y + nh))

src = sys.argv[1]
for name, master, aspect, fy, fx in ASSETS:
    im = crop(Image.open(os.path.join(src, master)).convert("RGB"), aspect, fy, fx)
    os.makedirs(os.path.join(ROOT, os.path.dirname(name)), exist_ok=True)
    for w in (800, 1600):
        out = im if im.width <= w else im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
        out.save(os.path.join(ROOT, f"{name}-{w}.webp"), "WEBP", quality=80, method=6)
        print(name, w, out.size, round(out.width / out.height, 3))
