#!/usr/bin/env python3
"""Menyalin bagian bersama (pita pengumuman, header, Chat Me, footer) dari alat/bagian-bersama.html
ke semua halaman di site/. Halaman yang sedang dibuka ditandai aria-current="page" di menu.
Pakai (dari folder proyek): python3 -I alat/samakan-menu.py"""
import os, re, glob

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src = open(os.path.join(ROOT, "alat", "bagian-bersama.html"), encoding="utf-8").read()
BLOCKS = [
    r'<div class="xmas" id="xmas".*?\n</div>',
    r'<header class="topbar">.*?</header>',
    r'<div class="chatme">.*?\n</div>',
    r'<footer class="foot">.*?</footer>',
]
parts = [re.search(p, src, re.S).group(0) for p in BLOCKS]

for path in sorted(glob.glob(os.path.join(ROOT, "site", "*.html"))):
    name = os.path.basename(path)[:-5]
    url = "/" if name == "index" else "/" + name
    page = open(path, encoding="utf-8").read()
    for pat, block in zip(BLOCKS, parts):
        if pat.startswith("<header") and url != "/":
            block = block.replace(f'<a href="{url}">', f'<a href="{url}" aria-current="page">', 1)
        page, n = re.subn(pat, lambda m: block, page, count=1, flags=re.S)
        if not n:
            print("PERINGATAN: bagian tidak ditemukan di", name, pat[:30])
    open(path, "w", encoding="utf-8").write(page)
    print("ok", name)
