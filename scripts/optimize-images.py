#!/usr/bin/env python3
"""Make web-sized WebP copies of public/devansh/* in public/img/.
Run after adding or replacing photos:  python3 scripts/optimize-images.py  (needs Pillow)
"""
from pathlib import Path
from PIL import Image, ImageOps

PUBLIC = Path(__file__).resolve().parent.parent / "public"
SOURCE = PUBLIC / "devansh"
# folder name -> (longest side in px, WebP quality)
SIZES = {"full": (1600, 80), "mid": (1100, 76), "thumb": (320, 70)}

for src in sorted(SOURCE.rglob("*")):
    if src.suffix.lower() not in {".jpg", ".jpeg", ".png"}:
        continue
    with Image.open(src) as original:
        icc = original.info.get("icc_profile")  # keep iPhone wide-gamut colours right
        upright = ImageOps.exif_transpose(original).convert("RGB")
    for name, (side, quality) in SIZES.items():
        out = PUBLIC / "img" / name / src.relative_to(SOURCE).with_suffix(".webp")
        out.parent.mkdir(parents=True, exist_ok=True)
        copy = upright.copy()
        copy.thumbnail((side, side), Image.LANCZOS)
        copy.save(out, "WEBP", quality=quality, method=6, icc_profile=icc)
