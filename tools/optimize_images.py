#!/usr/bin/env python3
"""Optimize source photos into responsive WebP files for ColtDeTara.ro.

Usage:
  python -m pip install Pillow
  python tools/optimize_images.py ./fotografii-sursa assets/images/gorj
"""
from pathlib import Path
import argparse
from PIL import Image, ImageOps

MAX_WIDTH = 2000
QUALITY = 82
SUPPORTED = {".jpg", ".jpeg", ".png", ".tif", ".tiff", ".webp"}

def main():
    parser = argparse.ArgumentParser(description="Convert photos to optimized WebP.")
    parser.add_argument("source", type=Path, help="Folder containing original photos")
    parser.add_argument("destination", type=Path, help="Repository image folder")
    args = parser.parse_args()

    if not args.source.is_dir():
        parser.error(f"Source folder does not exist: {args.source}")

    args.destination.mkdir(parents=True, exist_ok=True)
    files = [p for p in args.source.rglob("*") if p.is_file() and p.suffix.lower() in SUPPORTED]
    if not files:
        print("No supported images found.")
        return

    for path in files:
        try:
            with Image.open(path) as original:
                image = ImageOps.exif_transpose(original).convert("RGB")
                if image.width > MAX_WIDTH:
                    height = round(image.height * MAX_WIDTH / image.width)
                    image = image.resize((MAX_WIDTH, height), Image.Resampling.LANCZOS)
                target = args.destination / f"{path.stem}.webp"
                image.save(target, "WEBP", quality=QUALITY, method=6)
                before = path.stat().st_size / 1024
                after = target.stat().st_size / 1024
                print(f"{path.name} -> {target} ({before:.0f} KB -> {after:.0f} KB)")
        except Exception as exc:
            print(f"SKIP {path}: {exc}")

if __name__ == "__main__":
    main()
