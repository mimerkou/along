"""along. — web image builder (Stage 05.2).
Reads full-resolution JPEG masters (converted from the HEIC originals, which stay outside the repo)
and writes WebP renditions to shared/media/<category>/<name>-{800,1600}.webp.

Usage: python3 tools/media/build-photos.py <masters_dir>
Each entry: name, source master, target aspect (w/h, None = keep), vertical focus 0..1, horizontal focus 0..1.
The provenance of every asset is recorded in docs/MEDIA-REGISTER.md.
"""
import os, sys
from PIL import Image, ImageFilter

ROOT = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "shared", "media"))
ASSETS = [
    # category/name                  master                aspect  fy    fx
    ("slovenia/vintgar-boardwalk",   "SI_IMG_6175.jpg",    4/3,   .64,  .5),
    ("slovenia/bled-lake-church",    "SI_IMG_6360.jpg",    1/1,   .56,  .5),
    ("slovenia/bled-castle",         "SI_IMG_6430.jpg",    None,  .5,   .5),
    ("slovenia/bled-island",         "SI_IMG_6006.jpg",    None,  .5,   .5),
    ("morocco/quads-sunset",         "MA_IMG_0989.jpg",    4/5,   .55,  .5),
    ("morocco/riders-sunset",        "MA_IMG_0972.jpg",    None,  .5,   .5),
    ("morocco/souk-lanterns",        "XX_IMG_1603.jpg",    None,  .5,   .5),
    ("morocco/riad-courtyard",       "XX_IMG_1571.jpg",    None,  .5,   .5),
    ("morocco/shared-breakfast",     "MA_IMG_0762.jpg",    None,  .5,   .5),
    ("morocco/mint-tea",             "XX_IMG_1481.jpg",    4/5,   .62,  .5),
    # ---- Stage 06.1: single trip pages (reserved shots, never reused elsewhere; see MEDIA-REGISTER) ----
    # hero: landscape band + "-p" portrait art direction for phones; "+" adds a 2400 rendition
    ("slovenia/hero-pletna",         "SI_IMG_6382.jpg",    16/10, .56,  .5),
    ("slovenia/hero-pletna-p",       "SI_IMG_6382.jpg",    4/5,   .55,  .5),
    ("slovenia/vintgar-gorge",       "SI_IMG_6203.jpg",    4/5,   .5,   .5),
    ("slovenia/alpine-barn",         "SI_IMG_6336.jpg",    4/5,   .62,  .5),
    ("slovenia/vintgar-waterfall",   "SI_IMG_6249.jpg",    4/5,   .45,  .5),
    ("slovenia/meadow-yoga",         "SI_IMG_6131.jpg",    4/5,   .55,  .5),
    ("slovenia/ljubljana-evening",   "SI_IMG_6595.jpg",    4/5,   .45,  .5),
    ("slovenia/lake-boats",          "SI_IMG_6426.jpg",    None,  .5,   .5),
    ("slovenia/g-group-walk",        "SI_IMG_6074.jpg",    None,  .5,   .5),
    ("slovenia/g-forest-trail",      "SI_IMG_6309.jpg",    None,  .5,   .5),
    ("slovenia/g-meadow-path",       "SI_IMG_6315.jpg",    None,  .5,   .5),
    ("slovenia/g-through-glasses",   "SI_IMG_6264.jpg",    None,  .5,   .5),
    ("slovenia/g-yoga-group",        "SI_IMG_5794.jpg",    None,  .5,   .5),
    ("slovenia/g-yoga-stretch",      "SI_IMG_6112.jpg",    None,  .5,   .5),
    ("slovenia/g-park-rest",         "SI_IMG_6070.jpg",    None,  .5,   .5),
    ("slovenia/g-lakeside",          "SI_IMG_5825.jpg",    None,  .5,   .5),
    ("slovenia/g-castle-cliff",      "SI_IMG_5957.jpg",    None,  .5,   .5),
    ("slovenia/g-lake-view",         "SI_IMG_5966.jpg",    None,  .5,   .5),
    ("slovenia/g-handstand",         "SI_IMG_6117.jpg",    None,  .5,   .5),
    ("slovenia/g-dinner",            "SI_IMG_6027.jpg",    None,  .5,   .5),
    ("morocco/hero-beach-riders",    "MA_IMG_0968.jpg",    16/10, .55,  .5),
    ("morocco/hero-beach-riders-p",  "MA_IMG_0968.jpg",    4/5,   .55,  .5),
    ("morocco/riad-pool",            "XX_IMG_1494.jpg",    4/5,   .55,  .5),
    ("morocco/medina-gate",          "MA_IMG_0667.jpg",    4/5,   .45,  .5),
    ("morocco/surf-crew",            "MA_IMG_0870.jpg",    4/5,   .5,   .42),
    ("morocco/beach-horses",         "XX_IMG_1220.jpg",    4/5,   .6,   .5),
    ("morocco/yoga-studio",          "MA_IMG_0744.jpg",    4/5,   .55,  .5),
    ("morocco/argan-cooperative",    "MA_IMG_0655.jpg",    4/5,   .6,   .5),
    ("morocco/koutoubia-night",      "XX_IMG_1707.jpg",    4/5,   .5,   .5),
    ("morocco/quad-dusk",            "MA_IMG_1041.jpg",    None,  .5,   .5),
    ("morocco/g-wetsuits",           "MA_IMG_0793.jpg",    None,  .5,   .5),
    ("morocco/g-surf-team",          "MA_IMG_0796.jpg",    None,  .5,   .5),
    ("morocco/g-beach-yoga",         "MA_IMG_0707.jpg",    None,  .5,   .5),
    ("morocco/g-atlantic-sunset",    "MA_IMG_0962.jpg",    None,  .5,   .5),
    ("morocco/g-horses-shore",       "XX_IMG_1235.jpg",    None,  .5,   .5),
    ("morocco/g-two-horses",         "XX_IMG_1236.jpg",    None,  .5,   .5),
    ("morocco/g-beach-selfie",       "XX_IMG_1254.jpg",    None,  .5,   .5),
    ("morocco/g-surfboards",         "XX_IMG_1264.jpg",    None,  .5,   .5),
    ("morocco/g-seafood",            "XX_IMG_1276.jpg",    None,  .5,   .5),
    ("morocco/g-dinner-room",        "XX_IMG_1405.jpg",    None,  .5,   .5),
    ("morocco/g-riad-palms",         "XX_IMG_1491.jpg",    None,  .5,   .5),
    ("morocco/g-shop-crew",          "XX_IMG_1505.jpg",    None,  .5,   .5),
    ("morocco/g-garden-group",       "XX_IMG_1635.jpg",    None,  .5,   .5),
    ("morocco/g-zellige-arch",       "XX_IMG_1590.jpg",    None,  .5,   .5),
    ("morocco/g-camel",              "MA_IMG_0894.jpg",    None,  .5,   .5),
    ("morocco/g-helmet-sunset",      "MA_IMG_0995.jpg",    None,  .5,   .5),
    # Dolomites–Venice: demo destination photography supplied by along. (not trip records), masters DV_xx
    ("dolomites-venice/tre-cime",          "DV_08.jpg",  16/10, .5,  .55),
    ("dolomites-venice/tre-cime-p",        "DV_08.jpg",  4/5,   .5,  .56),
    ("dolomites-venice/cadini-path",       "DV_11.jpg",  None,  .5,  .5),
    ("dolomites-venice/dolomites-trail",   "DV_09.jpg",  None,  .5,  .5),
    ("dolomites-venice/venice-palazzo",    "DV_07.jpg",  None,  .5,  .5),
    ("dolomites-venice/snow-ridge-dusk",   "DV_06.jpg",  None,  .5,  .5),
    ("dolomites-venice/venice-reflection", "DV_05.jpg",  4/5,   .5,  .5),
    ("dolomites-venice/grand-canal",       "DV_03.jpg",  None,  .5,  .5),
    ("dolomites-venice/venice-campo",      "DV_10.jpg",  None,  .5,  .5),
    ("dolomites-venice/venice-rio",        "DV_12.jpg",  None,  .5,  .5),
    ("dolomites-venice/venice-gondola",    "DV_01.jpg",  None,  .5,  .5),
    ("dolomites-venice/alpine-meadow",     "DV_02.jpg",  None,  .5,  .5),
    ("dolomites-venice/dolomites-peaks",   "DV_04.jpg",  None,  .5,  .5),
]
HERO = ("slovenia/hero-pletna", "morocco/hero-beach-riders", "dolomites-venice/tre-cime", "dolomites-venice/grand-canal")

def crop(im, aspect, fy, fx):
    if not aspect: return im
    w, h = im.size
    if w / h > aspect:
        nw = round(h * aspect); x = min(max(round(fx * w - nw / 2), 0), w - nw); return im.crop((x, 0, x + nw, h))
    nh = round(w / aspect); y = min(max(round(fy * h - nh / 2), 0), h - nh); return im.crop((0, y, w, y + nh))

def main(src, only=""):
    for name, master, aspect, fy, fx in ASSETS:
        if only and not name.startswith(only): continue
        im = crop(Image.open(os.path.join(src, master)).convert("RGB"), aspect, fy, fx)
        os.makedirs(os.path.dirname(os.path.join(ROOT, name)), exist_ok=True)
        for w in ((800, 1600, 2400) if name in HERO and im.width >= 2000 else (800, 1600)):
            r = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS) if im.width > w else im
            r = r.filter(ImageFilter.GaussianBlur(0 if name.startswith("dolomites") else .5 if w >= 1600 else .35))  # tame phone sensor noise
            out = os.path.join(ROOT, "%s-%d.webp" % (name, w))
            r.save(out, "WEBP", quality=64 if w >= 1600 else 70, method=6)
            print(out, r.size, os.path.getsize(out) // 1024, "KB")

if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else "")
