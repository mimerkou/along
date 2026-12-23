"""along. — «Life Along the Way», the homepage hero film (final media update, 2026-12-23).
A short cinematic sequence made only from authentic photographs of the Slovenia, Morocco and Tenerife trips.
Replaces the clip montage of build-film.py (kept for reference and rollback).

  python3 tools/media/build-brand-film.py --tenerife <dir> --out <dir> [--originals <dir>] [--format wide|tall|both]
                                          [--height 1080|2160] [--stills] [--web]

  --tenerife   folder with the original iPhone files (IMG_2975.HEIC ...). Never committed.
  --originals  optional folder with the Slovenia / Morocco camera originals (IMG_6006.HEIC ...). When a file is found
               there it replaces the 1600px web version of the site, with the same framing. This is the way to a true 4K master.
  --stills     only writes start / middle / end frames of every shot (contact sheet for review), no video
  --web        after the master, encodes the web files (one single compression from the master) and the posters

Every shot: view = (centre x, centre y, width) in fractions of the source, start -> end. The width is relative to the
widest crop the aspect ratio allows (1 = full). Zoom is interpolated exponentially and frames are resampled with
sub-pixel accuracy, so slow moves stay free of jitter. The last dissolve lands on the first shot: the loop has no seam.
Requires: opencv-python-headless, numpy, Pillow, pillow-heif, ffmpeg.
"""
import argparse, os, subprocess, sys
import cv2
import numpy as np
from PIL import Image, ImageCms, ImageOps
import pillow_heif

pillow_heif.register_heif_opener()
Image.MAX_IMAGE_PIXELS = None
ROOT = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "shared", "media"))
FPS = 30

# grade: g gamma (>1 lifts mids), c contrast, s saturation, b saturation of the blues only, t warmth (+) / coolness (-)
# low: burns the lower part of the 16:9 frame (like a graduated ND) where the photograph is bright under the site copy.
# crop: (aspect, vertical focus) of the web version, used only with --originals.
# xf: dissolve into the NEXT shot in seconds, 0 = clean cut. dur: screen time up to the middle of the next transition.
SHOTS = [
    dict(id="road",      src="T:IMG_2975.HEIC", place="Tenerife", role="Opening", dur=2.1, xf=.6,
         wide=((.54, .57, 1.0), (.60, .655, .84)), tall=((.62, .52, .98), (.66, .56, .84)),
         g=1.0, c=1.06, s=1.04, b=.80, t=.012),
    dict(id="island",    src="slovenia/bled-island", orig="IMG_6006.HEIC", low=0.16, place="Slovenia", role="Discover", dur=1.9, xf=.6,
         wide=((.50, .52, .94), (.50, .45, 1.0)), tall=((.50, .54, .92), (.50, .50, 1.0)),
         g=1.02, c=1.05, s=.94, b=.90, t=.010),
    dict(id="gate",      src="morocco/medina-gate", orig="IMG_0667.HEIC", crop=(4/5, .45), low=0.12, place="Morocco", role="Discover", dur=1.7, xf=.5,
         wide=((.50, .42, 1.0), (.50, .49, .93)), tall=((.50, .50, 1.0), (.50, .52, .92)),
         g=1.06, c=1.02, s=1.02, b=.90, t=.004),
    dict(id="valley",    src="T:IMG_3104.HEIC", place="Tenerife", role="Discover", dur=1.9, xf=.5,
         wide=((.50, .57, .98), (.47, .68, .93)), tall=((.52, .48, .96), (.46, .54, .90)),
         g=1.10, c=1.03, s=1.10, b=1.0, t=.012),
    dict(id="boardwalk", src="slovenia/vintgar-boardwalk", orig="IMG_6175.HEIC", crop=(4/3, .64), place="Slovenia", role="Experience", dur=1.7, xf=.5,
         wide=((.50, .42, 1.0), (.505, .53, .96)), tall_src="slovenia/vintgar-waterfall", tall_orig="IMG_6249.HEIC", tall_crop=(4/5, .45),
         tall=((.37, .50, 1.0), (.45, .50, .96)),
         g=1.04, c=1.02, s=.98, b=1.0, t=.006),
    dict(id="boards",    src="morocco/g-surfboards", orig="IMG_1264.HEIC", low=0.36, place="Morocco", role="Experience", dur=1.2, xf=0,
         wide=((.50, .70, 1.0), (.50, .62, 1.0)), tall=((.42, .50, .96), (.56, .50, .96)),
         g=1.02, c=1.04, s=.98, b=.88, t=.010),
    dict(id="surfer",    src="T:IMG_3415.HEIC", place="Tenerife", role="Experience", dur=1.8, xf=.5,
         wide=((.50, .64, .94), (.54, .645, .79)), tall=((.54, .56, .98), (.55, .59, .84)),
         g=1.04, c=1.05, s=1.02, b=.80, t=.016),
    dict(id="quads",     src="morocco/quads-sunset", orig="IMG_0989.HEIC", crop=(4/5, .55), place="Morocco", role="Experience", dur=1.7, xf=.5,
         wide=((.52, .56, .94), (.50, .54, 1.0)), tall=((.66, .52, .92), (.66, .50, 1.0)),
         g=1.08, c=1.02, s=.90, b=1.0, t=-.004),
    dict(id="walk",      src="slovenia/g-group-walk", orig="IMG_6074.HEIC", place="Slovenia", role="Connect", dur=1.6, xf=0,
         wide=((.50, .55, 1.0), (.50, .575, .93)), tall=((.46, .52, .98), (.47, .55, .88)),
         g=1.04, c=.98, s=.92, b=.78, t=.012),
    dict(id="breakfast", src="morocco/shared-breakfast", orig="IMG_0762.HEIC", low=0.26, place="Morocco", role="Connect", dur=1.6, xf=.5,
         wide=((.50, .56, 1.0), (.50, .47, .96)), tall_src="morocco/g-beach-selfie", tall_orig="IMG_1254.HEIC",
         tall=((.37, .52, 1.0), (.45, .56, .94)),
         g=1.02, c=1.02, s=1.0, b=.85, t=.004),
    dict(id="salute",    src="morocco/g-beach-yoga", orig="IMG_0707.HEIC", place="Morocco", role="Connect", dur=1.8, xf=.6,
         wide=((.50, .50, 1.0), (.50, .43, .97)), tall=((.44, .52, .96), (.54, .50, .96)),
         g=1.06, c=1.04, s=1.04, b=.95, t=.010),
    dict(id="group",     src="T:IMG_3030.DNG", place="Tenerife", role="Connect", dur=2.3, xf=.6,
         wide=((.48, .535, .94), (.48, .55, .80)), tall=((.47, .55, .98), (.47, .59, .86)),
         g=1.03, c=1.05, s=1.03, b=.86, t=.014),
    dict(id="riders",    src="morocco/riders-sunset", orig="IMG_0972.HEIC", place="Morocco", role="Closing", dur=2.5, xf=.8,
         wide=((.50, .65, 1.0), (.52, .675, .94)), tall=((.62, .52, .95), (.66, .50, 1.0)),
         g=1.02, c=1.02, s=.90, b=1.0, t=-.002),
]


def load(shot, fmt, a):
    """sRGB float image. Camera originals win over the web versions when they are available."""
    tall = fmt == "tall"
    src = shot.get("tall_src") if tall and shot.get("tall_src") else shot["src"]
    orig = shot.get("tall_orig") if tall and shot.get("tall_src") else shot.get("orig")
    crop = None  # the web version's own crop (build-photos.py), repeated on the original so the framing stays the same
    if src.startswith("T:"):
        path = os.path.join(a.tenerife, src[2:])
    else:
        path = os.path.join(ROOT, src + "-1600.webp")
        if a.originals and orig:
            stem = os.path.splitext(orig)[0]
            found = sorted(n for n in os.listdir(a.originals) if os.path.splitext(n)[0] == stem and not n.lower().endswith((".mov", ".mp4")))
            if found:
                path = os.path.join(a.originals, found[0])
                crop = shot.get("tall_crop" if tall and shot.get("tall_src") else "crop")
    im = Image.open(path)
    icc = im.info.get("icc_profile")
    im = ImageOps.exif_transpose(im).convert("RGB")
    if icc:  # iPhone files are Display P3
        import io
        im = ImageCms.profileToProfile(im, ImageCms.ImageCmsProfile(io.BytesIO(icc)), ImageCms.createProfile("sRGB"), renderingIntent=1)
    if crop:
        w, h = im.size
        nh = round(w / crop[0]); nw = round(h * crop[0])
        im = im.crop((0, round((h - nh) * crop[1]), w, round((h - nh) * crop[1]) + nh)) if nh <= h else im.crop(((w - nw) // 2, 0, (w - nw) // 2 + nw, h))
    return np.asarray(im), os.path.basename(path)


def grade(x, s):
    """One gentle look for all devices: neutral skin, calm blues, soft shoulder, slightly warm (cocoa) blacks."""
    x = x.astype(np.float32) / 255
    x = np.power(x, 1 / s["g"])
    x *= np.array([1 + s["t"], 1, 1 - s["t"]], np.float32)
    lum = (x @ np.array([.2126, .7152, .0722], np.float32))[..., None]
    blue = np.clip((x[..., 2:3] - np.maximum(x[..., 0:1], x[..., 1:2] * .97)) * 6, 0, 1)
    sat = s["s"] * (1 + (s["b"] - 1) * blue)
    x = lum + (x - lum) * sat
    x = .46 + (x - .46) * s["c"]
    hi = x > .82  # soft shoulder: highlights roll off instead of clipping
    x[hi] = .82 + .18 * np.tanh((x[hi] - .82) / .18 * .92) / np.tanh(1.05)
    lo = np.clip(1 - x.max(axis=2, keepdims=True) / .22, 0, 1)
    x += lo * np.array([.010, .006, .004], np.float32)
    return np.clip(x, 0, 1)


def prepare(shot, fmt, W, H, a):
    x, name = load(shot, fmt, a)
    h, w = x.shape[:2]
    full = min(w, h * W / H)  # widest view this aspect allows, in source px
    views = [(cx * w, cy * h, vw * full) for cx, cy, vw in shot[fmt]]
    out = []
    for cx, cy, vw in views:  # keep the view inside the photograph
        vh = vw * H / W
        out.append((min(max(cx, vw / 2 + 1), w - vw / 2 - 1), min(max(cy, vh / 2 + 1), h - vh / 2 - 1), vw))
    k = W / min(v[2] for v in out)
    if k < 1:  # large source: area-reduce once so the tightest view is 1:1, never aliased
        x = cv2.resize(x, None, fx=k, fy=k, interpolation=cv2.INTER_AREA)
        out = [(cx * k, cy * k, vw * k) for cx, cy, vw in out]
    x = grade(x, shot)
    if k > 1:  # small source: a light capture-sharpen restores edge contrast before the upscale, no halos
        x = np.clip(x + (x - cv2.GaussianBlur(x, (0, 0), 1.0)) * .35, 0, 1)
    return (x * 65535 + .5).astype(np.uint16), out, name, k


def frame(x, v, p, W, H):
    (x0, y0, w0), (x1, y1, w1) = v
    w = w0 * (w1 / w0) ** p
    q = (w - w0) / (w1 - w0) if abs(w1 - w0) > 1e-6 else p  # centre follows the zoom, so the move has one fixed point
    cx, cy, s = x0 + (x1 - x0) * q, y0 + (y1 - y0) * q, w / W
    M = np.array([[s, 0, cx - s * W / 2 + (s - 1) / 2 + .5 - .5 * s], [0, s, cy - s * H / 2 + (s - 1) / 2 + .5 - .5 * s]], np.float64)
    return cv2.warpAffine(x, M, (W, H), flags=cv2.INTER_CUBIC | cv2.WARP_INVERSE_MAP, borderMode=cv2.BORDER_REPLICATE)


def timeline():
    """[(start, end)] of every shot in frames, including its share of the dissolves. Frame 0 is the end of the closing dissolve."""
    t, out, n = 0.0, [], len(SHOTS)
    for i, s in enumerate(SHOTS):
        pre = SHOTS[i - 1]["xf"]
        out.append((round((t - (pre if i else 0)) * FPS), round((t + s["dur"]) * FPS), round(pre * FPS)))
        t += s["dur"]
    return out, round(t * FPS)


def render(fmt, a):
    H = a.height if fmt == "wide" else a.height * 16 // 9
    W = a.height * 16 // 9 if fmt == "wide" else a.height
    tl, total = timeline()
    os.makedirs(a.out, exist_ok=True)
    if a.stills:
        rows = []
        for s in SHOTS:
            x, v, name, k = prepare(s, fmt, W, H, a)
            print("%-10s %-28s upscale x%.2f" % (s["id"], name, max(1, k)))
            cells = [cv2.resize((frame(x, v, p, W, H) >> 8).astype(np.uint8), None, fx=a.scale, fy=a.scale, interpolation=cv2.INTER_AREA) for p in (0, 1)]
            rows.append(np.hstack(cells))
        cols = 2 if fmt == "wide" else 4
        while len(rows) % cols: rows.append(np.zeros_like(rows[0]))
        sheet = np.vstack([np.hstack(rows[i:i + cols]) for i in range(0, len(rows), cols)])
        Image.fromarray(sheet).save(os.path.join(a.out, "stills-%s.jpg" % fmt), quality=88)
        return
    master = os.path.join(a.out, "life-along-the-way-master-%s-%d.mp4" % (fmt, a.height))
    ff = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb48le", "-s", "%dx%d" % (W, H), "-r", str(FPS), "-i", "-",
        "-vf", "scale=out_color_matrix=bt709:out_range=tv:flags=accurate_rnd+full_chroma_int:sws_dither=ed,format=yuv420p", "-an",
        "-c:v", "libx264", "-preset", "medium", "-crf", "8", "-profile:v", "high",
        "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-movflags", "+faststart", master], stdin=subprocess.PIPE)
    cache, n = {}, len(SHOTS)

    def shot_at(i, f, wrap=False):
        if i not in cache:
            for j in list(cache):
                if j != 0 and j < i - 1: del cache[j]
            cache[i] = prepare(SHOTS[i], fmt, W, H, a)
        x, v, _, _ = cache[i]
        st, en, _ = tl[i]
        if i == 0: st -= round(SHOTS[-1]["xf"] * FPS)  # its head plays under the closing dissolve
        im = frame(x, v, (f - st) / (en - st), W, H)
        low = SHOTS[i].get("low") if fmt == "wide" else 0
        if low:
            r = np.clip((np.linspace(0, 1, H, dtype=np.float32) - .45) / .35, 0, 1); r = 1 - low * r * r * (3 - 2 * r)
            im = (im * r[:, None, None] + .5).astype(np.uint16)
        return im

    for f in range(total):
        i = max(j for j in range(n) if f >= tl[j][0])
        st, en, pre = tl[i]
        if i and f < st + pre:  # incoming dissolve from the previous shot
            m = (f - st + .5) / pre; m = m * m * (3 - 2 * m)
            im = cv2.addWeighted(shot_at(i - 1, f), 1 - m, shot_at(i, f), m, 0)
        elif i == n - 1 and f >= en - round(SHOTS[-1]["xf"] * FPS):  # closing dissolve into the opening shot
            xf = round(SHOTS[-1]["xf"] * FPS)
            m = (f - (en - xf) + .5) / xf; m = m * m * (3 - 2 * m)
            im = cv2.addWeighted(shot_at(i, f), 1 - m, shot_at(0, f - total), m, 0)
        else:
            im = shot_at(i, f)
        ff.stdin.write(im.tobytes())
    ff.stdin.close()
    if ff.wait(): sys.exit("ffmpeg failed")
    print(master, "%.2fs" % (total / FPS), "%.1f MB" % (os.path.getsize(master) / 1e6))
    if a.web: web(master, fmt, a)


def web(master, fmt, a):
    name, crf, rate, size = {"wide": ("along-film-1920", "29", "3600k", "1920:1080"), "tall": ("along-film-portrait-1080", "30", "2600k", "1080:1920")}[fmt]
    out = os.path.join(a.out, name + ".mp4")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", master, "-vf", "scale=%s:flags=lanczos" % size, "-an", "-c:v", "libx264", "-preset", "slow",
        "-crf", crf, "-maxrate", rate, "-bufsize", "8000k", "-profile:v", "high", "-level", "4.1", "-pix_fmt", "yuv420p", "-g", "60",
        "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-movflags", "+faststart", out], check=True)
    png = os.path.join(a.out, name + "-poster.png")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", master, "-frames:v", "1", "-vf", "scale=%s:flags=lanczos" % size, png], check=True)
    Image.open(png).save(os.path.join(a.out, name + "-poster.webp"), quality=76, method=6); os.remove(png)
    print(out, "%.2f MB" % (os.path.getsize(out) / 1e6))


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--tenerife", required=True); ap.add_argument("--originals"); ap.add_argument("--out", required=True)
    ap.add_argument("--format", default="both", choices=["wide", "tall", "both"]); ap.add_argument("--height", type=int, default=1080)
    ap.add_argument("--stills", action="store_true"); ap.add_argument("--scale", type=float, default=.25); ap.add_argument("--web", action="store_true")
    ap.add_argument("--web-only", action="store_true", help="re-encode the web files from the existing master")
    a = ap.parse_args()
    for f in (["wide", "tall"] if a.format == "both" else [a.format]):
        if a.web_only: web(os.path.join(a.out, "life-along-the-way-master-%s-%d.mp4" % (f, a.height)), f, a)
        else: render(f, a)
