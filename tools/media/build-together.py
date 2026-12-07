"""along. — /together/ media builder (Stage 08).
Masters: JPEGs converted from the HEIC originals in along/original-material (prefix SI_ = Slovenia, MA_/XX_ = Morocco)
and the brand editorial set in along/together (together-NN.jpg, provenance C: never shown as along. participants).
Videos: original iPhone clips (portrait 4K HEVC), cut to short silent loops.
Usage: python3 tools/media/build-together.py <masters dir> <videos dir>
Writes shared/media/together/<name>-{800,1600}.webp and <name>.mp4 (+ .webp poster). Provenance: docs/MEDIA-REGISTER.md (Stage 08)."""
import os, sys, subprocess
from PIL import Image

ROOT = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "shared", "media", "together"))
IMAGES = [
    # name                 master               aspect  fy    fx    max width
    # hero constellation · the people (authentic)
    ("p-rider-scarf",     "XX_IMG_1203.jpg",    4/5,    .30,  .5,   800),
    ("p-rider-smile",     "XX_IMG_1187.jpg",    4/5,    .22,  .5,   800),
    ("p-rider-pink",      "XX_IMG_1210.jpg",    4/5,    .30,  .5,   800),
    ("p-helmet",          "SI_IMG_6165.jpg",    1/1,    .30,  .5,   800),
    ("p-grass",           "SI_IMG_5803.jpg",    4/5,    .62,  .5,   800),
    ("p-rider-young",     "XX_IMG_1191.jpg",    4/5,    .30,  .5,   800),
    # how it all began
    ("movement",          "SI_IMG_6127.jpg",    4/5,    .55,  .5,   1600),
    ("group-dusk",        "MA_IMG_0981.jpg",    2/1,    .68,  .5,   1600),
    # manifesto · belief 01 (spread) and belief 02 (discovery index: one large panel per discovery)
    ("b-people",          "XX_IMG_1197.jpg",    4/5,    .3,   .5,   1600),
    ("d-ocean",           "MA_IMG_0698.jpg",    4/5,    .7,   .5,   1600),
    ("d-peaks",           "together-14.jpg",    4/5,    .3,   .5,   1600),
    ("d-volcanic",        "together-16.jpg",    4/5,    .5,   .5,   1600),
    ("d-cultures",        "XX_IMG_1493.jpg",    4/5,    .62,  .5,   1600),
    ("d-new",             "together-15.jpg",    4/5,    .5,   .42,  1600),
    # final invitation (brand editorial, mood only)
    ("i-together",        "together-13.jpg",    4/5,    .5,   .5,   1600),
    ("m-shore",           "MA_IMG_0697.jpg",    None,   .5,   .5,   1600),
    ("m-shore-w",         "MA_IMG_0697.jpg",    16/10,  .78,  .5,   1600),
    # there is room for you (authentic only)
    ("c-savasana",        "MA_IMG_0750.jpg",    4/5,    .65,  .5,   1600),
    ("c-rider",           "XX_IMG_1201.jpg",    4/5,    .3,   .5,   1600),
]
VIDEOS = [
    # name               source                  in    dur   crop (w:h of the portrait frame)   width
    ("v-circle",        "IMG_0647.MOV",          2.6,  3.8,  "1:1",  480),   # laughing in the argan cooperative (Morocco)
    ("v-arrival",       "IMG_0668.MOV",          1.0,  5.0,  "4:5",  720),   # arriving with suitcases, Essaouira
    ("v-park-yoga",     "IMG_5806.MOV",          2.4,  5.5,  "4:5",  720),   # movement on the road: yoga in the park (Slovenia)
    ("v-dance",         "IMG_1537.MOV",          20.7, 2.5,  "4:5",  720),   # clapping along at the dinner show (Marrakech)
    ("v-wetsuits",      "IMG_0890.MOV",          2.0,  4.5,  "4:5",  720),   # in wetsuits on the truck to the beach (Morocco)
    ("v-helmets",       "IMG_6156.MOV", 0.0, 2.2, "4:5", 720),   # helmets on, gorge walk (Slovenia)
]

def crop(im, aspect, fy, fx):
    if not aspect: return im
    w, h = im.size
    if w / h > aspect:
        nw = round(h * aspect); x = round((w - nw) * fx); return im.crop((x, 0, x + nw, h))
    nh = round(w / aspect); y = round((h - nh) * fy); return im.crop((0, y, w, y + nh))

def zoom(im, z, fy, fx):
    if z >= 1: return im
    w, h = im.size; nw, nh = round(w * z), round(h * z)
    x = round((w - nw) * fx); y = round((h - nh) * fy); return im.crop((x, y, x + nw, y + nh))

def find(src, name):
    for dp, _, fs in os.walk(src):
        if name in fs: return os.path.join(dp, name)
    raise SystemExit("missing " + name)

os.makedirs(ROOT, exist_ok=True)
masters, vids = sys.argv[1], sys.argv[2]
ZOOM = {"p-rider-scarf": (.72, .12, .5), "p-rider-smile": (.72, .12, .45), "p-rider-pink": (.72, .1, .5), "p-rider-young": (.72, .12, .5)}
CROP = {}
for name, master, aspect, fy, fx, mw in IMAGES:
    src = Image.open(os.path.join(masters, master)).convert("RGB")
    if name in CROP:
        l, t, r, b = CROP[name]; src = src.crop((round(src.width * l), round(src.height * t), round(src.width * r), round(src.height * b)))
    im = crop(src, aspect, fy, fx)
    for w in (800, 1600):
        if w > mw: continue
        if name in ZOOM and w == 800: im = zoom(im, *ZOOM[name])
        out = im if im.width <= w else im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
        out.save(os.path.join(ROOT, f"{name}-{w}.webp"), "WEBP", quality=78, method=6)
        print(name, w, out.size)
for name, src, t, d, ar, w in VIDEOS:
    a, b = map(int, ar.split(":"))
    vf = f"crop=iw:'min(ih,iw*{b}/{a})':0:(ih-oh)/2,scale={w}:-2:flags=lanczos,fps=25,eq=contrast=1.04:saturation=1.05,format=yuv420p"
    out = os.path.join(ROOT, name + ".mp4")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(t), "-t", str(d), "-i", find(vids, src), "-vf", vf, "-an",
                    "-c:v", "libx264", "-preset", "slow", "-crf", "31", "-maxrate", "1100k", "-bufsize", "2200k", "-profile:v", "high", "-movflags", "+faststart", out], check=True)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(t + min(1.5, d / 3)), "-i", find(vids, src), "-frames:v", "1", "-vf", vf.replace(",fps=25", ""),
                    "-c:v", "libwebp", "-quality", "74", os.path.join(ROOT, name + ".webp")], check=True)
    print(name, os.path.getsize(out) // 1024, "KB")
