#!/usr/bin/env python3
"""Menggambar kursor piksel panah + pita untuk web (site/karya/kursor-pita.png, 32x32, titik klik di pojok kiri atas).
Pakai (dari folder proyek): python3 -I alat/kursor.py"""
import os
from PIL import Image, ImageDraw

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
GARIS = (196, 86, 139, 255)
ISI = (255, 240, 246, 255)
BAYANG = (246, 196, 220, 255)
PITA = (243, 160, 198, 255)
SIMPUL = (251, 214, 231, 255)

im = Image.new("RGBA", (32, 32), (0, 0, 0, 0))
d = ImageDraw.Draw(im)
# panah
panah = [(0, 0), (0, 21), (5, 16), (9, 25), (13, 23), (9, 15), (15, 15)]
d.polygon(panah, fill=ISI, outline=GARIS)
d.line([(2, 17), (5, 14), (8, 14)], fill=BAYANG)          # bayangan dalam
d.line([(9, 17), (11, 22)], fill=BAYANG)
# pita di sisi miring panah
d.ellipse((5, 1, 12, 8), fill=PITA, outline=GARIS)
d.ellipse((15, 1, 22, 8), fill=PITA, outline=GARIS)
d.rectangle((11, 2, 16, 7), fill=SIMPUL, outline=GARIS)
d.point([(7, 3), (17, 3)], fill=SIMPUL)                     # kilap kecil
out = os.path.join(ROOT, "site", "karya", "kursor-pita.png")
im.save(out)
im.resize((160, 160), Image.NEAREST).save(os.path.join(ROOT, "alat", "kursor-pratinjau.png"))
print("ok", os.path.getsize(out), "bytes")
