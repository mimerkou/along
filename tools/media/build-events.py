"""along. — /events/ image builder (Stage 07.1).
Masters: the along/events-pics folder (OneDrive). Writes shared/media/<name>-{800,1600}.webp.
Small masters are never upscaled: the 1600 rendition then keeps the master's own width.
Usage: python3 tools/media/build-events.py <events-pics dir>
Provenance and use: docs/MEDIA-REGISTER.md (Stage 07.1)."""
import os, sys
from PIL import Image

ROOT = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "shared", "media"))
ASSETS = [
    # name                       master                         aspect   fy    fx
    ("events/hero-leap",         "10.jpg",                      None,    .5,   .5),
    ("events/swim-laugh",        "06.jpg",                      1/1,     .42,  .5),
    ("events/forest-hikers",     "01-Outdoor-Adventures.jpg",   4/5,     .5,   .55),
    ("events/yoga-rocks",        "09.jpg",                      4/5,     .6,   .5),
    ("events/friends-trail",     "05.jpg",                      None,    .5,   .5),
    ("events/beach-walk",        "02-Weekend-Escapes.jpg",      None,    .5,   .5),
    ("events/terrace-yoga",      "03-Movement-&-Wellbeing.jpg", 4/5,     .5,   .5),
    ("events/long-table",        "04. Shared-Moments.jpg",      1/1,     .5,   .5),
    ("events/olive-table",       "11.jpg",                      None,    .5,   .5),
    ("events/sunset-picnic",     "07.jpg",                      None,    .5,   .5),
    ("foinikounta/bay",          "08.jpg",                      None,    .5,   .5),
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
        print(name, w, out.size)
