"""along. — authentic Tenerife photographs in use before the WordPress entry exists (final media update, 2026-12-23).
Founder portrait of /together/, the Tenerife prints of the /stories/ Memory Wall and its two moments on the Light Table. Crop, exposure / white balance and
web export only: no retouching of people. Originals stay outside the repo.

  python3 tools/media/build-tenerife.py <folder with the IMG_*.HEIC / .DNG originals>
"""
import io, os, subprocess, sys
import numpy as np
from PIL import Image, ImageCms, ImageOps
import pillow_heif

pillow_heif.register_heif_opener()
Image.MAX_IMAGE_PIXELS = None
ROOT = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "shared", "media"))
# name, source, crop box in source px, widths (file label -> max px), gamma, contrast, saturation, warmth, blue saturation
ITEMS = [
    ("together/founder/founder-tenerife", "IMG_3033.DNG", (2090, 3370, 3990, 5745), (800, 1600), 1.03, 1.0, .97, .006, .85),
    ("tenerife/van-laughs", "IMG_2873.JPG.jpeg", (0, 600, 1179, 2074), (800, 1600), 1.0, 1.06, 1.04, .008, 1),
    ("tenerife/cliffs-from-the-boat", "WhatsApp Image 2026-12-22 at 21.26.08.jpeg", (0, 330, 1200, 1130), (800, 1600), 1.06, 1.0, .98, .008, .88),
    ("tenerife/surfer-shore", "IMG_3415.HEIC", (500, 1150, 2700, 3900), (800, 1600), 1.04, 1.05, 1.02, .016, .8),
    ("tenerife/open-arms", "IMG_3084.HEIC", (0, 1550, 2120, 4000), (800, 1600), 1.06, 1.04, 1.02, .012, .85),
]
# silent loops (720x900, cropped to the subject): name, source (SDR, 720x1280), start s, length s; the last XF seconds dissolve into the first, so the loop has no cut
CLIPS = [("tenerife/v-pilot-whales", "IMG_3345.MOV", 5.9, 4.4)]
XF = .4


def load(path):
    if path.endswith(".DNG"):  # ProRAW: the full-size rendering that the phone embeds (48 MP, Display P3)
        import rawpy
        with rawpy.imread(path) as r: im = Image.open(io.BytesIO(r.extract_thumb().data)); im.load()
    else:
        im = Image.open(path)
    icc = im.info.get("icc_profile")
    im = ImageOps.exif_transpose(im).convert("RGB")
    return ImageCms.profileToProfile(im, ImageCms.ImageCmsProfile(io.BytesIO(icc)), ImageCms.createProfile("sRGB"), renderingIntent=1) if icc else im


def grade(im, g, c, s, t, b):
    x = np.power(np.asarray(im, np.float32) / 255, 1 / g) * np.array([1 + t, 1, 1 - t], np.float32)
    lum = (x @ np.array([.2126, .7152, .0722], np.float32))[..., None]
    blue = np.clip((x[..., 2:3] - np.maximum(x[..., 0:1], x[..., 1:2] * .97)) * 6, 0, 1)
    x = .46 + (lum + (x - lum) * s * (1 + (b - 1) * blue) - .46) * c
    return Image.fromarray((np.clip(x, 0, 1) * 255 + .5).astype(np.uint8))


for name, src, box, widths, *look in ITEMS:
    im = load(os.path.join(sys.argv[1], src)).crop(box)
    os.makedirs(os.path.dirname(os.path.join(ROOT, name)), exist_ok=True)
    for w in widths:
        k = min(w, im.width)
        out = grade(im.resize((k, round(im.height * k / im.width)), Image.LANCZOS), *look)
        p = os.path.join(ROOT, "%s-%d.webp" % (name, w))
        out.save(p, quality=82 if w == 800 else 80, method=6)
        print(p, out.size, "%d KB" % (os.path.getsize(p) // 1024))

for name, src, start, length in CLIPS:
    p = os.path.join(ROOT, name)
    graph = ("[0:v]trim=%g:%g,setpts=PTS-STARTPTS,fps=30,crop=720:900:0:300,hqdn3d=2:1.5:4:4,split[a][b];[a]trim=%g,setpts=PTS-STARTPTS[body];"
             "[b]trim=0:%g,setpts=PTS-STARTPTS[head];[body][head]xfade=duration=%g:offset=%g,format=yuv420p[v]"
             % (start, start + length, XF, XF, XF, length - 2 * XF))
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", os.path.join(sys.argv[1], src), "-filter_complex", graph, "-map", "[v]", "-an",
                    "-map_metadata", "-1", "-c:v", "libx264", "-preset", "slow", "-crf", "31", "-movflags", "+faststart", p + ".mp4"], check=True)
    frame = subprocess.run(["ffmpeg", "-v", "error", "-i", p + ".mp4", "-frames:v", "1", "-f", "image2pipe", "-c:v", "png", "-"], check=True, capture_output=True).stdout
    Image.open(io.BytesIO(frame)).convert("RGB").save(p + ".webp", quality=80, method=6)
    print(p, "%d KB" % (os.path.getsize(p + ".mp4") // 1024))
