"""along. — hero film montage (Stage 05.2).
Builds the homepage hero film from authentic trip clips (portrait 4K iPhone footage, pre-cut to 1080x1920
selects in media-library/video-selects on the owner's drive; originals stay outside the repo).

  python3 tools/media/build-film.py <selects_dir> <out_dir> [--sheet]

Outputs: film-1280.mp4 (16:9, desktop; a horizontal band of each portrait clip, centred on fy),
         film-portrait-720.mp4 (9:16, phones; the full native frame), posters as WebP.
Cross-dissolves of XF seconds; every clip gets the same gentle grade so the sequence reads as one film.
"""
import subprocess, sys, os

XF = .45
# (file, in-point s, duration s, vertical focus of the 16:9 band 0..1)  — rhythm: land -> path -> people -> water -> play -> sunset -> table -> land
CLIPS = [
    ("IMG_6007-1080.mp4", 1.2, 3.3, .60),  # Bled from above, island in the mist (Slovenia)
    ("IMG_6161-1080.mp4", 0.5, 2.3, .62),  # Vintgar river
    ("IMG_6204-1080.mp4", 0.6, 2.5, .50),  # helmets on, walking the gorge path
    ("IMG_6081-1080.mp4", 0.3, 2.5, .52),  # the group walking together
    ("IMG_6385-1080.mp4", 1.0, 2.7, .58),  # pletna boat on Lake Bled
    ("IMG_0840.MOV",      4.0, 2.3, .62),  # surf lesson, Essaouira (Morocco)
    ("IMG_0882.MOV",      2.0, 2.1, .58),  # wetsuits, briefing on the beach
    ("IMG_1106-1080.mp4", 0.5, 2.5, .60),  # horses along the shore
    ("IMG_0969-1080.mp4", 0.2, 2.5, .58),  # riders at sunset
    ("IMG_0959-1080.mp4", 0.5, 2.5, .64),  # quads into the dunes
    ("IMG_1541-1080.mp4", 0.5, 2.1, .45),  # laughter at the dinner table, Marrakech
    ("IMG_6331-1080.mp4", 1.0, 3.2, .50),  # back on the road, mountains ahead (Slovenia)
]
GRADE = "eq=contrast=1.04:saturation=1.06:gamma=0.98"

def build(src, out, w, h, band):
    args = ["ffmpeg", "-v", "error", "-y"]
    for f, s, d, fy in CLIPS:
        args += ["-ss", str(s), "-t", str(d), "-i", os.path.join(src, f)]
    parts = []
    for i, (f, s, d, fy) in enumerate(CLIPS):
        if band:  # 1080x1920 -> 1080x608 band centred on fy
            ch = 608; y = max(0, min(1920 - ch, round(fy * 1920 - ch / 2)))
            crop = "crop=1080:%d:0:%d," % (ch, y)
        else:
            crop = ""
        parts.append("[%d:v]scale=1080:1920,setsar=1,%sscale=%d:%d:flags=lanczos,fps=25,%s,setsar=1,format=yuv420p,settb=AVTB[v%d]" % (i, crop, w, h, GRADE, i))
    chain, prev, t = [], "v0", CLIPS[0][2]
    for i in range(1, len(CLIPS)):
        off = t - XF
        chain.append("[%s][v%d]xfade=transition=fade:duration=%s:offset=%.3f[x%d]" % (prev, i, XF, off, i))
        prev, t = "x%d" % i, off + CLIPS[i][2]
    fc = ";".join(parts + chain)
    args += ["-filter_complex", fc, "-map", "[%s]" % prev, "-an", "-c:v", "libx264", "-preset", "slow",
             "-crf", "26", "-maxrate", "950k" if band else "850k", "-bufsize", "1900k", "-profile:v", "high", "-movflags", "+faststart", "-pix_fmt", "yuv420p", out]
    subprocess.run(args, check=True)
    return t

if __name__ == "__main__":
    src, dst = sys.argv[1], sys.argv[2]
    os.makedirs(dst, exist_ok=True)
    print("desktop", build(src, os.path.join(dst, "film-1280.mp4"), 1280, 720, True))
    print("portrait", build(src, os.path.join(dst, "film-portrait-720.mp4"), 720, 1280, False))
