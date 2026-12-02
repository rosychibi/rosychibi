#!/usr/bin/env python3
"""Mengolah karya di bahan/ menjadi gambar web ringan di site/karya/.
Pakai (dari folder proyek): python3 -I alat/olah-gambar.py
- Memperkecil ke ukuran tampil, menyimpan sebagai WebP.
- Data tersembunyi (EXIF, nama software, lokasi) tidak ikut tersimpan.
- File resolusi penuh tetap di bahan/ dan tidak ikut tayang."""
import os, numpy as np
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
B = os.path.join(ROOT, "bahan")
OUT = os.path.join(ROOT, "site", "karya")
EMO = os.path.join(OUT, "emote")
os.makedirs(EMO, exist_ok=True)

def clean(im):
    """Salin piksel saja, tanpa metadata."""
    im = im.convert("RGBA") if im.mode in ("RGBA", "LA", "P") else im.convert("RGB")
    return Image.frombytes(im.mode, im.size, im.tobytes())

def flatten(im, bg=(255, 255, 255)):
    if im.mode == "RGBA":
        base = Image.new("RGB", im.size, bg)
        base.paste(im, mask=im.getchannel("A"))
        return base
    return im.convert("RGB")

def fit(im, longest):
    w, h = im.size
    s = min(1, longest / max(w, h))
    return im.resize((round(w * s), round(h * s)), Image.LANCZOS) if s < 1 else im

def save(im, path, q=82):
    im.save(path, "WEBP", quality=q, method=6)
    return os.path.getsize(path) // 1024

# --- karya galeri: (sumber, nama web, latar putih?) ---
WORKS = [
    ("emotes/Rosy rev.png", "rosy-chibi-emote-set-pink-vtuber", True),
    ("emotes/Rosy Kobo.png", "kobo-fan-art-chibi-emote-set", True),
    ("emotes/Rosy Graw Gura rev 2.png", "gura-fan-art-shark-emote-set", True),
    ("emotes/Rosy Marine.png", "marine-fan-art-pirate-emote-set", True),
    ("anime-art/redraw anime rosy finish.png", "anime-pfp-pink-hair-wink", True),
    ("anime-art/Retouch Anime.jpg", "anime-illustration-orca-girl-selfie", False),
    ("anime-art/mauvika fanart anime.jpg", "mavuika-fan-art-anime-illustration", False),
    ("anime-art/Holycosmic.png", "anime-bust-up-winged-oc-holycosmic", True),
    ("chibi/chibi art rosy.jpeg", "chibi-summer-swan-float", False),
    ("chibi/chibi art ironmuse.png", "chibi-demon-girl-ironmuse", True),
    ("chibi/Asset chibi Rosy 2.png", "chibi-water-gun-summer", True),
    ("fiverr-thumbs/img4.jpg", "character-reference-sheet-wolf-girl", False),
    ("dnd/dnd character tiefling.png", "dnd-tiefling-druid-full-body", True),
    ("dnd/Dnd Fiverr Rosy 3.png", "dnd-tabaxi-paladin-full-body", True),
    ("dnd/Dnd Fiverr Rosy 6.jpg", "dnd-tiefling-sorcerer-full-body", False),
    ("dnd/Dnd Fiverr Rosy 5.png", "dnd-elf-warlock-full-body", True),
    ("fiverr-thumbs/img5.jpg", "animated-emotes-red-hair-demon", False),
]
for src, name, white in WORKS:
    im = clean(Image.open(os.path.join(B, src)))
    im = flatten(im)
    big = fit(im, 1600); small = fit(im, 760)
    a = save(big, os.path.join(OUT, name + ".webp"), 80)
    b = save(small, os.path.join(OUT, name + "-kecil.webp"), 80)
    print(f"{name}: {big.size} {a}KB / {small.size} {b}KB")

# --- emote satuan dari lembar 3x2 (latar transparan) ---
def cells(path):
    im = clean(Image.open(path))
    arr = np.array(im)
    W, H = im.size
    xs = [0, W * 0.344, W * 0.666, W]; ys = [0, H * 0.48, H]
    out = []
    for r in range(2):
        for c in range(3):
            x0, x1, y0, y1 = int(xs[c]), int(xs[c + 1]), int(ys[r]), int(ys[r + 1])
            m = arr[y0:y1, x0:x1, 3] > 10
            yy, xx = np.where(m)
            bx0, bx1, by0, by1 = xx.min() + x0, xx.max() + x0, yy.min() + y0, yy.max() + y0
            side = max(bx1 - bx0, by1 - by0)
            cx, cy = (bx0 + bx1) // 2, (by0 + by1) // 2
            box = (cx - side // 2, cy - side // 2, cx - side // 2 + side, cy - side // 2 + side)
            out.append(im.crop(box))
    return out

SHEETS = {"rosy": "emotes/Rosy rev.png", "kobo": "emotes/Rosy Kobo.png",
          "gura": "emotes/Rosy Graw Gura rev 2.png", "marine": "emotes/Rosy Marine.png"}
for key, src in SHEETS.items():
    for i, e in enumerate(cells(os.path.join(B, src))):
        for size in (112, 224):
            save(e.resize((size, size), Image.LANCZOS), os.path.join(EMO, f"{key}-{i+1}-{size}.webp"), 90)
        if key == "rosy":
            save(e.resize((320, 320), Image.LANCZOS), os.path.join(EMO, f"{key}-{i+1}-320.webp"), 88)

# --- chibi besar untuk hero (transparan) ---
hero = clean(Image.open(os.path.join(B, "chibi/Asset chibi Rosy 2.png")))
hero = hero.crop(hero.getchannel("A").getbbox())
hero = fit(hero, 900)
print("hero", hero.size, save(hero, os.path.join(OUT, "rosy-chibi-hero.webp"), 82), "KB")

# --- karakter transparan untuk slide hero ---
CUTS = [("chibi/chibi art ironmuse.png", "slide-chibi-demon", 900),
        ("anime-art/redraw anime rosy finish.png", "slide-anime-pfp", 900),
        ("dnd/dnd character tiefling.png", "slide-dnd-tiefling", 1000)]
def cut_white(im):
    """Hapus latar putih yang menyambung ke tepi gambar (garis luar gelap jadi batas)."""
    from PIL import ImageDraw
    rgb = im.convert("RGB")
    W, H = rgb.size
    seeds = [(x, y) for x in range(0, W, 40) for y in (0, H - 1)] + \
            [(x, y) for y in range(0, H, 40) for x in (0, W - 1)]
    for seed in seeds:
        if rgb.getpixel(seed) != (255, 0, 255) and sum(rgb.getpixel(seed)) > 720:
            ImageDraw.floodfill(rgb, seed, (255, 0, 255), thresh=40)
    a = np.array(im.convert("RGBA"))
    m = np.all(np.array(rgb) == (255, 0, 255), axis=2)
    a[m, 3] = 0
    return Image.fromarray(a)

for src, name, h in CUTS:
    im = clean(Image.open(os.path.join(B, src)))
    if im.mode == "RGBA" and im.getchannel("A").getextrema()[0] == 255:
        im = cut_white(im)
    im = im.crop(im.getchannel("A").getbbox())
    im = fit(im, h)
    print(name, im.size, save(im, os.path.join(OUT, name + ".webp"), 82), "KB")

# --- gambar karakter dengan latar layout untuk banner hero ---
BANNERS = [("layout/Layout emotes 3.png", "banner-emotes-rosy", (1280, 215, 2226, 1366)),
           ("anime-art/Retouch Anime.jpg", "banner-anime-orca", None),
           ("layout/Layout dnd 2.png", "banner-dnd-party", None)]
for src, name, box in BANNERS:
    im = flatten(clean(Image.open(os.path.join(B, src))))
    if box:
        im = im.crop(box)
    im = fit(im, 1400)
    print(name, im.size, save(im, os.path.join(OUT, name + ".webp"), 80), "KB")

# --- display toko dan portofolio dari folder Drive "display" (gambar persegi berlayout) ---
DISPLAY = [
    ("custom emotes 2.png", "emotes-rosy-pink"),
    ("custom emotes.png", "emotes-shark-hoodie"),
    ("custom emotes 1.png", "emotes-blue-hair"),
    ("custom emotes 3.png", "emotes-pirate"),
    ("character sheet 1.png", "sheet-goblin-adventurer"),
    ("character sheet 2.png", "sheet-wolf-girl"),
    ("chibi character 1.png", "chibi-little-demon"),
    ("chibi character 2.png", "chibi-nezuko-fan-art"),
    ("chibi character 3.png", "chibi-hutao-fan-art"),
    ("chibi character 4.png", "chibi-summer-water-gun"),
    ("anime art.png", "anime-wink-selfie"),
    ("anime art 2.png", "anime-ace-of-hearts"),
    ("anime art 3.png", "anime-pink-wink-pfp"),
    ("dnd art.png", "dnd-tiefling-druid"),
    ("dnd art 1.png", "dnd-tiger-paladin"),
    ("dnd art 2.png", "dnd-tiefling-sorcerer"),
    ("dnd art 3.png", "dnd-elf-warlock"),
]
DOUT = os.path.join(OUT, "display")
os.makedirs(DOUT, exist_ok=True)
for src, name in DISPLAY:
    im = flatten(clean(Image.open(os.path.join(B, "display", src))))
    a = save(fit(im, 1400), os.path.join(DOUT, name + ".webp"), 82)
    b = save(fit(im, 640), os.path.join(DOUT, name + "-kecil.webp"), 80)
    print(f"{name}: {a}KB / {b}KB")

# --- slider portfolio (bingkai 16:9; gambar disimpan utuh, ditampilkan pas di bingkai) ---
PORTFOLIO = [
    ("layout/Layout emotes 3.png", "emotes-rosy-free-animated"),
    ("layout/Layout emotes 1.png", "emotes-blue-hair-free-animated"),
    ("layout/Layout emotes 2.png", "emotes-pirate-free-animated"),
    ("layout/Package Emotes.png", "emotes-package-examples"),
    ("anime-art/Retouch Anime.jpg", "anime-wink-selfie-wide"),
    ("anime-art/mauvika fanart anime.jpg", "anime-mavuika-fan-art-wide"),
    ("display/anime art 3.png", "anime-pink-wink-pfp"),
    ("anime-art/Holycosmic.png", "anime-winged-oc-bust"),
    ("display/chibi character 1.png", "chibi-little-demon"),
    ("display/chibi character 4.png", "chibi-summer-water-gun"),
    ("display/chibi character 3.png", "chibi-hutao-fan-art"),
    ("display/chibi character 2.png", "chibi-nezuko-fan-art"),
    ("display/character sheet 1.png", "sheet-goblin-adventurer"),
    ("display/character sheet 2.png", "sheet-wolf-girl"),
    ("fiverr-thumbs/img4.jpg", "sheet-wolf-girl-turnaround"),
]
POUT = os.path.join(OUT, "portfolio")
os.makedirs(POUT, exist_ok=True)
for src, name in PORTFOLIO:
    im = flatten(clean(Image.open(os.path.join(B, src))))
    big = fit(im, 1600)
    w, h = big.size
    # versi kecil 16:9 untuk kartu beranda (dipotong ke tengah)
    t = big.copy()
    tw, th = t.size
    if tw / th > 16 / 9:
        nw = int(th * 16 / 9); t = t.crop(((tw - nw) // 2, 0, (tw - nw) // 2 + nw, th))
    else:
        nh = int(tw * 9 / 16); top = int((th - nh) * 0.45); t = t.crop((0, top, tw, top + nh))
    t = t.resize((720, 405), Image.LANCZOS)
    print(name, big.size, save(big, os.path.join(POUT, name + ".webp"), 82), "KB", save(t, os.path.join(POUT, name + "-kartu.webp"), 80), "KB")
