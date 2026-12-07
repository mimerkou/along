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
]

def crop(im, aspect, fy, fx):
    if not aspect: return im
    w, h = im.size
    if w / h > aspect:
        nw = round(h * aspect); x = min(max(round(fx * w - nw / 2), 0), w - nw); return im.crop((x, 0, x + nw, h))
    nh = round(w / aspect); y = min(max(round(fy * h - nh / 2), 0), h - nh); return im.crop((0, y, w, y + nh))

def main(src):
    for name, master, aspect, fy, fx in ASSETS:
        im = crop(Image.open(os.path.join(src, master)).convert("RGB"), aspect, fy, fx)
        os.makedirs(os.path.dirname(os.path.join(ROOT, name)), exist_ok=True)
        for w in (800, 1600):
            r = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS) if im.width > w else im
            r = r.filter(ImageFilter.GaussianBlur(.5 if w == 1600 else .35))  # tame phone sensor noise
            out = os.path.join(ROOT, "%s-%d.webp" % (name, w))
            r.save(out, "WEBP", quality=64 if w == 1600 else 70, method=6)
            print(out, r.size, os.path.getsize(out) // 1024, "KB")

if __name__ == "__main__":
    main(sys.argv[1])
