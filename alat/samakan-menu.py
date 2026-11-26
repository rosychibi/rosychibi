#!/usr/bin/env python3
"""Menyalin menu atas dan footer dari alat/bagian-bersama.html ke semua halaman di site/.
Pakai (dari folder proyek): python3 -I alat/samakan-menu.py
Halaman yang sedang dibuka ditandai aria-current="page" di menu."""
import os, re, glob

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src = open(os.path.join(ROOT, "alat", "bagian-bersama.html"), encoding="utf-8").read()
header = re.search(r'<header class="topbar">.*?</header>', src, re.S).group(0)
footer = re.search(r'<footer class="foot">.*?</footer>', src, re.S).group(0)

for path in sorted(glob.glob(os.path.join(ROOT, "site", "*.html"))):
    name = os.path.basename(path)[:-5]
    url = "/" if name == "index" else "/" + name
    h = header
    if url != "/":
        h = h.replace(f'<a href="{url}">', f'<a href="{url}" aria-current="page">', 1)
    page = open(path, encoding="utf-8").read()
    page = re.sub(r'<header class="topbar">.*?</header>', lambda m: h, page, count=1, flags=re.S)
    page = re.sub(r'<footer class="foot">.*?</footer>', lambda m: footer, page, count=1, flags=re.S)
    open(path, "w", encoding="utf-8").write(page)
    print("ok", name)
